import {AssociatedFetcher} from './associated-pager';

// Page fetcher for a policy's role-matched entities: picked @names first (kept locally), then one controller request per page of entities matching the role attributes.
export function attributeFetcher(opts: {
  zitiService: any;
  type: string;
  roles: () => string[] | undefined;
  named: () => any[] | undefined;
  semantic: () => string | undefined;
}): AssociatedFetcher {
  return async (page, size, search) => {
    const q = search.trim().toLowerCase();
    const named = Array.from(new Set((opts.named() || []).filter((n) => n != null).map(String)))
      .sort((a, b) => a.localeCompare(b))
      .filter((n) => !q || n.toLowerCase().includes(q));
    const start = (page - 1) * size;
    const end = start + size;
    const namedSlice = named.slice(start, end);
    const roles = opts.roles() || [];
    if (!roles.length) {
      return {items: namedSlice, total: named.length};
    }
    const filters: any[] = [...opts.zitiService.getRoleFilter(roles, opts.semantic() || 'AnyOf')];
    if (search) {
      filters.push({columnId: 'name', value: search.replace(/["\\]/g, '\\$&'), label: search, filterName: 'Name', type: 'TEXTINPUT', verb: 'icontains'});
    }
    // Picked names are listed above, so keep the controller from returning them again.
    const picked = Array.from(new Set((opts.named() || []).filter((n) => n != null).map(String)));
    if (picked.length) {
      const list = picked.map((n) => `"${n.replace(/["\\]/g, '\\$&')}"`).join(',');
      filters.push({columnId: 'name', type: 'RAW', value: `not (name in [${list}])`});
    }
    // Position in the controller's own list, after the picked names ahead of it.
    const from = Math.max(start - named.length, 0);
    const to = end - named.length;
    const firstPage = Math.floor(from / size) + 1;
    const lastPage = to > 0 ? Math.floor((to - 1) / size) + 1 : firstPage;
    const results: any[] = await Promise.all(
      Array.from({length: lastPage - firstPage + 1}, (_, i) =>
        opts.zitiService.get(opts.type, {...opts.zitiService.DEFAULT_PAGING, page: firstPage + i, total: size, noSearch: filters.length === 0}, filters)),
    );
    const fetched = results.flatMap((r) => r?.data || []);
    const offset = from - (firstPage - 1) * size;
    const serverItems = to > 0 ? fetched.slice(offset, offset + (to - from)) : [];
    const serverTotal = results[0]?.meta?.pagination?.totalCount ?? fetched.length;
    return {items: [...namedSlice, ...serverItems], total: named.length + serverTotal};
  };
}
