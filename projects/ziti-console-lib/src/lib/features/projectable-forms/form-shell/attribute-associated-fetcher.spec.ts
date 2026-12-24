import {attributeFetcher} from './attribute-associated-fetcher';

describe('attributeFetcher', () => {
  const all = Array.from({length: 12}, (_, i) => ({name: `r${i}`}));
  const zitiService: any = {
    DEFAULT_PAGING: {page: 1, total: 10},
    getRoleFilter: (roles: string[]) => [{columnId: 'roleAttributes', value: roles}],
    get: jasmine.createSpy('get').and.callFake((_t: string, paging: any) =>
      Promise.resolve({data: all.slice((paging.page - 1) * paging.total, paging.page * paging.total), meta: {pagination: {totalCount: all.length}}})),
  };
  const make = (roles: string[], named: string[]) => attributeFetcher({zitiService, type: 'edge-routers', roles: () => roles, named: () => named, semantic: () => 'AnyOf'});

  beforeEach(() => zitiService.get.calls.reset());

  it('pages picked names locally without a request when no role attribute is set', async () => {
    const result = await make([], ['b', 'a', 'c']).call(null, 1, 2, '');
    expect(result).toEqual({items: ['a', 'b'], total: 3});
    expect(zitiService.get).not.toHaveBeenCalled();
  });

  it('requests one controller page per page of 5 when only roles are set', async () => {
    const second = await make(['x'], []).call(null, 2, 5, '');
    expect(second.items.map((i: any) => i.name)).toEqual(['r5', 'r6', 'r7', 'r8', 'r9']);
    expect(second.total).toBe(12);
    expect(zitiService.get).toHaveBeenCalledTimes(1);
  });

  it('puts picked names first and continues with controller results', async () => {
    const fetch = make(['x'], ['n1', 'n2']);
    const first = await fetch(1, 5, '');
    expect(first.items.map((i: any) => i.name ?? i)).toEqual(['n1', 'n2', 'r0', 'r1', 'r2']);
    const second = await fetch(2, 5, '');
    expect(second.items.map((i: any) => i.name)).toEqual(['r3', 'r4', 'r5', 'r6', 'r7']);
    expect(first.total).toBe(14);
  });

  it('asks the controller to leave out the picked names so none is listed twice', async () => {
    await make(['x'], ['n"1', 'n2'])(1, 5, '');
    const filters = zitiService.get.calls.mostRecent().args[2];
    expect(filters.find((f: any) => f.type === 'RAW').value).toBe('not (name in ["n\\"1","n2"])');
  });

  it('adds no exclusion when nothing is picked', async () => {
    await make(['x'], [])(1, 5, '');
    expect(zitiService.get.calls.mostRecent().args[2].some((f: any) => f.type === 'RAW')).toBe(false);
  });
});
