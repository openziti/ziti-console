/*
    Copyright NetFoundry Inc.

    Licensed under the Apache License, Version 2.0 (the "License");
    you may not use this file except in compliance with the License.
    You may obtain a copy of the License at

    https://www.apache.org/licenses/LICENSE-2.0

    Unless required by applicable law or agreed to in writing, software
    distributed under the License is distributed on an "AS IS" BASIS,
    WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
    See the License for the specific language governing permissions and
    limitations under the License.
*/

import {ComponentFixture, TestBed, fakeAsync, tick} from '@angular/core/testing';
import {NO_ERRORS_SCHEMA} from '@angular/core';
import {BehaviorSubject} from 'rxjs';

import {ListTableComponent} from './list-table.component';
import {ListColumn} from './list-column';
import {DataTableFilterService} from '../data-table/data-table-filter.service';

/** Minimal stand-in for DataTableFilterService so the component can init without
 *  pulling in Router/Location/ActivatedRoute. Only the surface the component touches. */
class FilterServiceStub {
    pageSize = 50;
    currentPage = 1;
    filtersChanged = new BehaviorSubject<any[]>([]);
    filtering = new BehaviorSubject<boolean>(false);
    updateFilter = jasmine.createSpy('updateFilter');
    changePage = jasmine.createSpy('changePage');
    changePageSize = jasmine.createSpy('changePageSize');
    clearAllFilters = jasmine.createSpy('clearAllFilters');
}

describe('ListTableComponent', () => {
    let fixture: ComponentFixture<ListTableComponent>;
    let component: ListTableComponent;
    let filterStub: FilterServiceStub;

    const cols = (): ListColumn[] => [
        {key: 'name', label: 'Name'},
        {key: 'os', label: 'OS'},
        {key: 'type', label: 'Type'},
    ];

    beforeEach(() => {
        // the service persists per-table state in localStorage; start each test clean
        try {
            localStorage.clear();
        } catch {
            /* ignore */
        }
        filterStub = new FilterServiceStub();
        TestBed.configureTestingModule({
            imports: [ListTableComponent],
            providers: [{provide: DataTableFilterService, useValue: filterStub}],
            // the template hosts many lib-* children/directives; we never render it
            // (no detectChanges), and this keeps createComponent from choking regardless
            schemas: [NO_ERRORS_SCHEMA],
        });
        fixture = TestBed.createComponent(ListTableComponent);
        component = fixture.componentInstance;
    });

    /** Set inputs then run ngOnInit, without detectChanges (so no DOM/children render). */
    function init(opts: {columns?: ListColumn[]; rowData?: any[]; options?: any; tableId?: string} = {}): void {
        if (opts.tableId !== undefined) {
            component.tableId = opts.tableId;
        }
        if (opts.options !== undefined) {
            component.options = opts.options;
        }
        if (opts.columns !== undefined) {
            component.columns = opts.columns;
        }
        if (opts.rowData !== undefined) {
            component.rowData = opts.rowData;
        }
        component.ngOnInit();
    }

    it('creates', () => {
        expect(component).toBeTruthy();
    });

    describe('loading phases', () => {
        it('shows the skeleton on the first load and not once rows have arrived', () => {
            component.isLoading = true;
            expect(component.isInitialLoad).toBeTrue();
            expect(component.showRefreshBar).toBeFalse();

            component.rowData = [{id: 1, name: 'a'}];
            expect(component.hasLoadedOnce).toBeTrue();
            expect(component.isInitialLoad).toBeFalse();
        });

        it('latches hasLoadedOnce and never flips it back on a later empty result', () => {
            component.rowData = [{id: 1}];
            expect(component.hasLoadedOnce).toBeTrue();
            component.rowData = [];
            expect(component.hasLoadedOnce).toBeTrue();
        });

        it('does not show the skeleton when rows are already present', () => {
            component.rowData = [{id: 1}];
            component.isLoading = true; // a reload, not a first load
            expect(component.isInitialLoad).toBeFalse();
        });
    });

    describe('skeleton show-delay', () => {
        it('never shows the skeleton for a first load shorter than the show-delay', fakeAsync(() => {
            component.isLoading = true;
            tick(80);
            expect(component.showSkeleton).toBeFalse();
            component.rowData = [{id: 1}]; // rows arrive before the delay fires
            component.isLoading = false;
            tick(300);
            expect(component.showSkeleton).toBeFalse();
        }));

        it('shows the skeleton once a first load runs past the show-delay', fakeAsync(() => {
            component.isLoading = true;
            tick(160);
            expect(component.showSkeleton).toBeTrue();
        }));

        it('hides the skeleton the moment rows arrive, with no minimum hold', fakeAsync(() => {
            component.isLoading = true;
            tick(160);
            expect(component.showSkeleton).toBeTrue();
            component.rowData = [{id: 1}];
            expect(component.showSkeleton).toBeFalse();
        }));
    });

    describe('refresh bar debounce', () => {
        beforeEach(() => {
            // simulate "rows already loaded" so loads count as refreshes, not first load
            component.rowData = [{id: 1}];
        });

        it('never shows for a reload shorter than the show-delay', fakeAsync(() => {
            component.isLoading = true;
            tick(80);
            component.isLoading = false;
            tick(400);
            expect(component.showRefreshBar).toBeFalse();
        }));

        it('shows after the show-delay for a longer reload', fakeAsync(() => {
            component.isLoading = true;
            tick(149);
            expect(component.showRefreshBar).toBeFalse();
            tick(1);
            expect(component.showRefreshBar).toBeTrue();
            // clear the pending state so fakeAsync has no dangling timers
            component.isLoading = false;
            tick(500);
            expect(component.showRefreshBar).toBeFalse();
        }));

        it('holds the bar for the minimum visible time so it does not blink', fakeAsync(() => {
            component.isLoading = true;
            tick(150); // bar shows now
            expect(component.showRefreshBar).toBeTrue();
            component.isLoading = false; // ended almost immediately after showing
            tick(449);
            expect(component.showRefreshBar).toBeTrue(); // still held
            tick(1);
            expect(component.showRefreshBar).toBeFalse();
        }));

        it('coalesces back-to-back reloads without hiding between them', fakeAsync(() => {
            component.isLoading = true;
            tick(150);
            expect(component.showRefreshBar).toBeTrue();
            component.isLoading = false; // schedules the hide
            tick(100);
            component.isLoading = true; // new reload cancels the hide
            tick(1000);
            expect(component.showRefreshBar).toBeTrue();
            component.isLoading = false;
            tick(500);
            expect(component.showRefreshBar).toBeFalse();
        }));

        it('clears pending timers on destroy', fakeAsync(() => {
            component.isLoading = true; // arms the show timer
            component.ngOnDestroy();
            tick(500);
            expect(component.showRefreshBar).toBeFalse();
        }));
    });

    describe('skeleton helpers', () => {
        it('produces at least one skeleton row and honours the count', () => {
            component.skeletonRowCount = 5;
            expect(component.skeletonRows.length).toBe(5);
            component.skeletonRowCount = 0;
            expect(component.skeletonRows.length).toBe(1);
        });

        it('keeps skeleton bar widths within bounds and stable across calls', () => {
            for (let r = 0; r < 10; r++) {
                for (let c = 0; c < 10; c++) {
                    const w = component.skeletonBarWidth(c, r);
                    expect(w).toBeGreaterThanOrEqual(30);
                    expect(w).toBeLessThanOrEqual(92);
                    expect(component.skeletonBarWidth(c, r)).toBe(w); // deterministic
                }
            }
        });
    });

    describe('columns + chooser', () => {
        it('splits declared columns into visible and hidden', () => {
            init({columns: [{key: 'a', label: 'A'}, {key: 'b', label: 'B', hidden: true}]});
            expect(component.visibleColumns.map((c) => c.key)).toEqual(['a']);
            expect(component.hiddenColumns.map((c) => c.key)).toEqual(['b']);
            expect(component.columnsAtDefault).toBeTrue();
        });

        it('hides and shows a column via the chooser and tracks the default state', () => {
            init({columns: cols()});
            const os = component.allColumns.find((c) => c.key === 'os')!;
            component.toggleColumnVisible(os);
            expect(component.visibleColumns.map((c) => c.key)).toEqual(['name', 'type']);
            expect(component.columnsAtDefault).toBeFalse();
            component.toggleColumnVisible(os);
            expect(component.visibleColumns.map((c) => c.key)).toEqual(['name', 'os', 'type']);
            expect(component.columnsAtDefault).toBeTrue();
        });

        it('refuses to hide the last visible column', () => {
            init({columns: [{key: 'only', label: 'Only'}]});
            const only = component.allColumns[0];
            expect(component.isLastVisibleColumn(only)).toBeTrue();
            component.toggleColumnVisible(only);
            expect(component.visibleColumns.length).toBe(1);
        });

        it('counts only user-hidden columns beyond the defaults in the badge', () => {
            init({columns: [{key: 'a', label: 'A'}, {key: 'b', label: 'B'}, {key: 'c', label: 'C', hidden: true}]});
            expect(component.hiddenColumnCount).toBe(0); // c is hidden by default
            component.toggleColumnVisible(component.allColumns.find((col) => col.key === 'a')!);
            expect(component.hiddenColumnCount).toBe(1); // a hidden by the user (b still visible)
        });
    });

    describe('tree mode', () => {
        const tree = () => [
            {id: 'g1', name: 'g1', children: [{id: 's1', name: 's1', leaf: true}]},
            {id: 'g2', name: 'g2', leaf: true},
        ];

        it('renders only roots until a node is expanded', () => {
            init({columns: cols(), options: {tree: true}, rowData: tree()});
            expect(component.isTreeMode).toBeTrue();
            expect(component.flatRows.map((r) => r.id)).toEqual(['g1', 'g2']);
        });

        it('expands and collapses a node, flattening its children in order', () => {
            init({columns: cols(), options: {tree: true}, rowData: tree()});
            const g1 = component.flatRows.find((r) => r.id === 'g1');
            expect(component.canExpand(g1)).toBeTrue();
            component.toggleNode(g1);
            expect(component.flatRows.map((r) => r.id)).toEqual(['g1', 's1', 'g2']);
            component.toggleNode(g1);
            expect(component.flatRows.map((r) => r.id)).toEqual(['g1', 'g2']);
        });

        it('treats a leaf as non-expandable', () => {
            init({columns: cols(), options: {tree: true}, rowData: tree()});
            const g2 = component.flatRows.find((r) => r.id === 'g2');
            expect(component.canExpand(g2)).toBeFalse();
        });
    });

    describe('selection', () => {
        beforeEach(() => init({columns: cols(), rowData: [{id: 1}, {id: 2}, {id: 3}]}));

        it('toggles a single row and reports the selection', () => {
            const selected: any[] = [];
            component.selectionChanged.subscribe((rows) => (selected.length = 0, selected.push(...rows)));
            component.toggleItem(component.rowData[0]);
            expect(component.rowData[0].selected).toBeTrue();
            expect(selected.map((r) => r.id)).toEqual([1]);
            expect(component.someSelected).toBeTrue();
        });

        it('select-all toggles every row and clears again', () => {
            component.toggleAll();
            expect(component.rowData.every((r) => r.selected)).toBeTrue();
            expect(component.allToggled).toBeTrue();
            expect(component.someSelected).toBeFalse(); // all on, not indeterminate
            component.toggleAll();
            expect(component.rowData.some((r) => r.selected)).toBeFalse();
        });
    });

    describe('pagination', () => {
        it('computes total pages from the total count and page size', () => {
            init({columns: cols()});
            filterStub.pageSize = 25; // set after init: ngOnInit restores page size from storage
            component.totalCount = 60;
            expect(component.totalPages).toBe(3);
        });

        it('builds a windowed page list with gap sentinels for long lists', () => {
            init({columns: cols()});
            filterStub.pageSize = 10;
            filterStub.currentPage = 5;
            component.totalCount = 100; // 10 pages
            const w = component.pageWindow;
            expect(w[0]).toBe(1);
            expect(w[w.length - 1]).toBe(10);
            expect(w).toContain(0); // at least one gap sentinel
            expect(w).toContain(5); // current page present
        });

        it('disables prev on the first page and next on the last', () => {
            init({columns: cols()});
            component.startCount = 1;
            component.endCount = 25;
            component.totalCount = 100;
            expect(component.prevDisabled).toBeTrue();
            expect(component.nextDisabled).toBeFalse();

            component.startCount = 76;
            component.endCount = 100;
            expect(component.prevDisabled).toBeFalse();
            expect(component.nextDisabled).toBeTrue();
        });

        it('only changes to a valid, different page', () => {
            init({columns: cols()});
            filterStub.currentPage = 2;
            filterStub.pageSize = 10; // 10 pages
            component.totalCount = 100;
            component.goToPage(2); // same page - ignored
            component.goToPage(0); // out of range - ignored
            expect(filterStub.changePage).not.toHaveBeenCalled();
            component.goToPage(4);
            expect(filterStub.changePage).toHaveBeenCalledWith(4);
        });
    });

    describe('clear filters', () => {
        it('clears the search box and drops every active filter (not the no-op clearFilters)', () => {
            init({columns: cols(), tableId: 'services'});
            component.searchString = 'abc';
            component.clearTableFilters();
            expect(component.searchString).toBe('');
            expect(filterStub.clearAllFilters).toHaveBeenCalled();
        });
    });

    describe('auto-refresh page hook', () => {
        it('defaults to off (0) so pages are unchanged unless they opt in', () => {
            init({columns: cols(), tableId: 'services'});
            expect(component.autoRefreshSeconds).toBe(0);
        });

        it('lets a page set the starting interval', () => {
            component.autoRefreshSeconds = 30;
            init({columns: cols(), tableId: 'services'});
            expect(component.autoRefreshSeconds).toBe(30);
        });
    });

    describe('row hover', () => {
        it('emits the row on hover and null on leave, and does not re-emit the same row', () => {
            init({columns: cols(), rowData: [{name: 'a'}, {name: 'b'}]});
            const seen: any[] = [];
            component.rowHover.subscribe((v) => seen.push(v));
            const row = component.rowData[0];

            component.onRowHover(row);
            component.onRowHover(row); // same row -> no second emit
            component.onRowLeave(row);

            expect(seen).toEqual([row, null]);
        });
    });

    describe('sort', () => {
        it('sets the sort direction on the target column and clears the others', () => {
            init({columns: cols()});
            component.onHeaderSort({colId: 'name', dir: 'asc'});
            expect(component.allColumns.find((c) => c.key === 'name')!.sortDir).toBe('asc');
            expect(component.allColumns.find((c) => c.key === 'os')!.sortDir).toBeUndefined();

            component.onHeaderSort({colId: 'os', dir: 'desc'});
            expect(component.allColumns.find((c) => c.key === 'name')!.sortDir).toBeUndefined();
            expect(component.allColumns.find((c) => c.key === 'os')!.sortDir).toBe('desc');
        });
    });

    describe('detail panels', () => {
        class AppsPanel {}
        class ConnPanel {}
        const twoPanels = () => ({
            detailPanels: [
                {key: 'apps', component: AppsPanel as any},
                {key: 'connections', component: ConnPanel as any},
            ],
        });

        it('toggles each panel independently, several open on one row at once', () => {
            init({columns: cols(), options: twoPanels(), rowData: [{id: 1}, {id: 2}]});
            const row = component.rowData[0];
            expect(component.isDetailOpen(row, 'apps')).toBeFalse();

            component.toggleDetail(row, 'apps');
            component.toggleDetail(row, 'connections');
            expect(component.isDetailOpen(row, 'apps')).toBeTrue();
            expect(component.isDetailOpen(row, 'connections')).toBeTrue();

            component.toggleDetail(row, 'apps');
            expect(component.isDetailOpen(row, 'apps')).toBeFalse();
            expect(component.isDetailOpen(row, 'connections')).toBeTrue(); // the other stays open
        });

        it('openDetailPanels returns the open, available panels in declared order (the render list)', () => {
            init({columns: cols(), options: twoPanels(), rowData: [{id: 1}]});
            const row = component.rowData[0];
            expect(component.openDetailPanels(row)).toEqual([]);

            component.toggleDetail(row, 'connections');
            component.toggleDetail(row, 'apps');
            // declared order (apps, connections), not the order they were opened in
            expect(component.openDetailPanels(row).map((p) => p.key)).toEqual(['apps', 'connections']);

            component.toggleDetail(row, 'apps');
            expect(component.openDetailPanels(row).map((p) => p.key)).toEqual(['connections']);
        });

        it('scopes open panels to their own row', () => {
            init({columns: cols(), options: twoPanels(), rowData: [{id: 1}, {id: 2}]});
            component.toggleDetail(component.rowData[0], 'apps');
            expect(component.isDetailOpen(component.rowData[1], 'apps')).toBeFalse();
        });

        it('emits detailToggled on open and on close', () => {
            init({columns: cols(), options: twoPanels(), rowData: [{id: 1}]});
            const events: any[] = [];
            component.detailToggled.subscribe((e) => events.push(e));
            const row = component.rowData[0];
            component.toggleDetail(row, 'apps');
            component.toggleDetail(row, 'apps');
            expect(events).toEqual([
                {row, key: 'apps', open: true},
                {row, key: 'apps', open: false},
            ]);
        });

        it('keeps a panel open across a rowData refresh (new row object, same id)', () => {
            init({columns: cols(), options: twoPanels(), rowData: [{id: 1}]});
            component.toggleDetail(component.rowData[0], 'apps');
            // a background refresh replaces the row object with a fresh one of the same id
            component.rowData = [{id: 1}];
            expect(component.isDetailOpen(component.rowData[0], 'apps')).toBeTrue();
            expect(component.openDetailPanels(component.rowData[0]).length).toBe(1);
        });

        it('opens a panel on a nested row, keyed by its branch-unique tree key', () => {
            const data = [{id: 'g1', name: 'g1', children: [{id: 's1', name: 's1', leaf: true}]}];
            init({columns: cols(), options: {tree: true, ...twoPanels()}, rowData: data});
            const g1 = component.flatRows.find((r) => r.id === 'g1');
            component.toggleNode(g1);
            const s1 = component.flatRows.find((r) => r.id === 's1');
            expect(s1.__treeRowKey).toBeTruthy();
            component.toggleDetail(s1, 'apps');
            expect(component.isDetailOpen(s1, 'apps')).toBeTrue();
            expect(component.openDetailPanels(s1).length).toBe(1);
        });

        it('treats an unavailable panel as not open, and isDetailOpen agrees', () => {
            const opts = {detailPanels: [{key: 'apps', component: AppsPanel as any, available: (r: any) => r.id !== 1}]};
            init({columns: cols(), options: opts, rowData: [{id: 1}, {id: 2}]});
            component.toggleDetail(component.rowData[0], 'apps'); // id 1 -> unavailable
            expect(component.isDetailOpen(component.rowData[0], 'apps')).toBeFalse(); // cell state matches render
            expect(component.openDetailPanels(component.rowData[0])).toEqual([]); // and nothing renders
            component.toggleDetail(component.rowData[1], 'apps'); // id 2 -> available
            expect(component.isDetailOpen(component.rowData[1], 'apps')).toBeTrue();
            expect(component.openDetailPanels(component.rowData[1]).length).toBe(1);
        });

        it('keeps a panel open when its row pages out and back (server-fed pages)', () => {
            init({columns: cols(), options: twoPanels(), rowData: [{id: 1}, {id: 2}]});
            component.toggleDetail(component.rowData[0], 'apps');
            component.rowData = [{id: 3}, {id: 4}]; // page 2: row 1 is not on this page
            component.rowData = [{id: 1}, {id: 2}]; // back to page 1
            expect(component.isDetailOpen(component.rowData[0], 'apps')).toBeTrue();
        });

        it('builds panel inputs from the parent row context', () => {
            const opts = {detailPanels: [{key: 'apps', component: AppsPanel as any, inputs: (ctx: any) => ({parentId: ctx.row.id})}]};
            init({columns: cols(), options: opts, rowData: [{id: 7}]});
            expect(component.detailInputs(opts.detailPanels[0] as any, component.rowData[0], 0)).toEqual({parentId: 7});
        });
    });

    describe('virtual scroll', () => {
        it('virtualizes a flat table that opts in', () => {
            init({columns: cols(), options: {virtual: true}, rowData: [{id: 1}]});
            expect(component.useVirtual).toBeTrue();
        });

        it('falls back to the standard table for detail panels, warning once', () => {
            const warn = spyOn(console, 'warn');
            const opts = {virtual: true, detailPanels: [{key: 'apps', component: class {} as any}]};
            init({columns: cols(), options: opts, rowData: [{id: 1}]});
            expect(component.useVirtual).toBeFalse();
            expect(component.useVirtual).toBeFalse(); // repeated reads during change detection
            expect(warn).toHaveBeenCalledTimes(1);
        });

        it('builds grid tracks: a select gutter, each column, then a menu gutter', () => {
            init({
                columns: [{key: 'a', label: 'A', width: 120}, {key: 'b', label: 'B'}],
                options: {virtual: true},
                rowData: [{id: 1}],
            });
            const g = component.GUTTER_COL_PX;
            expect(component.virtualGridTemplate()).toBe(`${g}px 120px minmax(${component.DEFAULT_MIN_WIDTH}px, 1fr) ${g}px`);
        });
    });

    describe('controlled selection', () => {
        it('derives row.selected and select-all from the selection input (row objects)', () => {
            init({columns: cols(), rowData: [{id: 1}, {id: 2}, {id: 3}]});
            component.selection = [{id: 1}, {id: 2}, {id: 3}];
            expect(component.rowData.every((r) => r.selected)).toBeTrue();
            expect(component.allToggled).toBeTrue();
        });

        it('accepts bare ids and leaves select-all off when only some are selected', () => {
            init({columns: cols(), rowData: [{id: 1}, {id: 2}]});
            component.selection = [1];
            expect(component.rowData[0].selected).toBeTrue();
            expect(component.rowData[1].selected).toBeFalse();
            expect(component.allToggled).toBeFalse();
            expect(component.someSelected).toBeTrue();
        });

        it('lets a host clear the selection and reset select-all', () => {
            init({columns: cols(), rowData: [{id: 1}, {id: 2}]});
            component.selection = [1, 2];
            expect(component.allToggled).toBeTrue();
            component.selection = []; // a page "Clear" button
            expect(component.rowData.some((r) => r.selected)).toBeFalse();
            expect(component.allToggled).toBeFalse();
        });

        it('re-stamps the selection across a rowData refresh', () => {
            init({columns: cols(), rowData: [{id: 1}, {id: 2}]});
            component.selection = [1];
            component.rowData = [{id: 1}, {id: 2}]; // refreshed objects, same ids
            expect(component.rowData[0].selected).toBeTrue();
            expect(component.rowData[1].selected).toBeFalse();
        });

        it('stays uncontrolled (table-owned) when selection is never set', () => {
            init({columns: cols(), rowData: [{id: 1}, {id: 2}]});
            component.toggleAll();
            expect(component.allToggled).toBeTrue();
            expect(component.rowData.every((r) => r.selected)).toBeTrue();
        });

        it('keeps an in-table toggle across a refresh even if the host does not echo it back', () => {
            init({columns: cols(), rowData: [{id: 1}, {id: 2}]});
            component.selection = []; // controlled, nothing selected yet
            component.toggleItem(component.flatRows[0]); // user ticks row 1 directly in the table
            expect(component.rowData[0].selected).toBeTrue();
            // a refresh arrives while the host's selection array is still [] (not round-tripped)
            component.rowData = [{id: 1}, {id: 2}];
            expect(component.rowData[0].selected).toBeTrue(); // the tick is not reverted
        });

        it('preserves off-page selections when ticking rows on another page (non-echoing host)', () => {
            init({columns: cols(), rowData: [{id: 1}, {id: 2}]});
            component.selection = []; // controlled, host does not round-trip selectionChanged back
            component.toggleItem(component.flatRows[0]); // tick id 1 on page 1
            component.rowData = [{id: 3}, {id: 4}]; // page 2 arrives
            component.toggleItem(component.flatRows[0]); // tick id 3 on page 2
            component.rowData = [{id: 1}, {id: 2}]; // page back
            expect(component.rowData[0].selected).toBeTrue(); // id 1 is still selected
            component.rowData = [{id: 3}, {id: 4}];
            expect(component.rowData[0].selected).toBeTrue(); // id 3 is still selected
        });

        it('stamps lazily-loaded children from the controlled selection', fakeAsync(() => {
            component.loadChildren = () => Promise.resolve([{id: 's1', name: 's1', leaf: true}]);
            init({columns: cols(), options: {tree: true, selectChildren: true}, rowData: [{id: 'g1', name: 'g1'}]});
            component.selection = ['s1']; // host pre-selects a child that is not loaded yet
            const g1 = component.flatRows.find((r) => r.id === 'g1');
            component.toggleNode(g1);
            tick(); // flush the loader promise
            const s1 = component.flatRows.find((r) => r.id === 's1');
            expect(s1).toBeTruthy();
            expect(s1.selected).toBeTrue();
        }));

        it('clears stamped marks when selection goes back to undefined (uncontrolled)', () => {
            init({columns: cols(), rowData: [{id: 1}, {id: 2}]});
            component.selection = [1, 2];
            expect(component.rowData.every((r) => r.selected)).toBeTrue();
            component.selection = undefined; // host drops controlled mode
            expect(component.rowData.some((r) => r.selected)).toBeFalse();
            expect(component.allToggled).toBeFalse();
        });
    });

    describe('autosize', () => {
        const colObj = (key: string): ListColumn => component.allColumns.find((c) => c.key === key)!;

        it('sizes a column to its measured content width and persists it', () => {
            init({columns: cols(), rowData: [{id: 1}]});
            spyOn(component as any, 'measureColumnContentWidth').and.returnValue(123);
            const save = spyOn(component.svc, 'saveWidth');
            component.autoSizeColumn(colObj('os'));
            expect(colObj('os').width).toBe(123);
            expect(save).toHaveBeenCalledWith('os', 123, component.allColumns);
        });

        it('clamps to the column minWidth when the content is narrower', () => {
            const c = cols();
            c[1].minWidth = 90;
            init({columns: c, rowData: [{id: 1}]});
            spyOn(component as any, 'measureColumnContentWidth').and.returnValue(30);
            component.autoSizeColumn(colObj('os'));
            expect(colObj('os').width).toBe(90);
        });

        it('does nothing for a non-resizable column', () => {
            const c = cols();
            c[1].resizable = false;
            init({columns: c, rowData: [{id: 1}]});
            const measure = spyOn(component as any, 'measureColumnContentWidth');
            const save = spyOn(component.svc, 'saveWidth');
            component.autoSizeColumn(colObj('os'));
            expect(measure).not.toHaveBeenCalled();
            expect(colObj('os').width).toBeUndefined();
            expect(save).not.toHaveBeenCalled();
        });

        it('leaves the column unchanged when nothing is on screen to measure', () => {
            init({columns: cols(), rowData: [{id: 1}]});
            spyOn(component as any, 'measureColumnContentWidth').and.returnValue(null);
            const save = spyOn(component.svc, 'saveWidth');
            component.autoSizeColumn(colObj('os'));
            expect(colObj('os').width).toBeUndefined();
            expect(save).not.toHaveBeenCalled();
        });

        it('fitColumns: trades the delta with a sink column so total width is unchanged', () => {
            init({columns: cols(), options: {fitColumns: true}, rowData: [{id: 1}]});
            spyOn(component as any, 'measureColumnContentWidth').and.returnValue(100);
            spyOn(component as any, 'measuredHeaderWidth').and.callFake((k: string) => (k === 'os' ? 200 : 150));
            spyOn(component.svc, 'saveWidth');
            component.autoSizeColumn(colObj('os'));
            // os shrinks 200 -> 100; the sink ('type') grows by the same 100, so the table is unchanged
            expect(colObj('os').width).toBe(100);
            expect(colObj('type').width).toBe(250);
        });

        it('autoSizeAllColumns fits every visible column, but is a no-op in fitColumns mode', () => {
            init({columns: cols(), rowData: [{id: 1}]});
            const one = spyOn(component, 'autoSizeColumn');
            component.autoSizeAllColumns();
            expect(one).toHaveBeenCalledTimes(component.visibleColumns.length);

            one.calls.reset();
            component.options = {fitColumns: true};
            component.autoSizeAllColumns();
            expect(one).not.toHaveBeenCalled();
        });

        it('autoSizeChildColumn persists the width under its level', () => {
            component.childColumnsByLevel = [[], [{key: 'sensor', label: 'Sensor'}, {key: 'reading', label: 'Reading'}]];
            init({columns: cols(), options: {tree: true}, rowData: [{id: 'g1', name: 'g1'}]});
            spyOn(component as any, 'measureChildColumnContentWidth').and.returnValue(88);
            const save = spyOn(component.svc, 'saveChildWidth');
            const child = component.columnsForLevel(1).find((c) => c.key === 'reading')!;
            component.autoSizeChildColumn(child, 1);
            expect(child.width).toBe(88);
            expect(save).toHaveBeenCalledWith(1, 'reading', 88, (component as any)._childColumnsByLevel[1]);
        });
    });

    describe('resize persistence', () => {
        const colObj = (key: string): ListColumn => component.allColumns.find((c) => c.key === key)!;
        const press = (detail: number): any => ({
            detail,
            clientX: 10,
            preventDefault: () => {},
            stopPropagation: () => {},
            target: null,
        });

        it('does not persist a grip press that never moved', () => {
            init({columns: cols(), rowData: [{id: 1}]});
            const save = spyOn(component.svc, 'saveWidth');
            component.startResize(colObj('os'), press(1));
            (component as any).handleResizeEnd();
            expect(save).not.toHaveBeenCalled();
            expect(colObj('os').width).toBeUndefined();
        });

        it('ignores the second press of a double-click (detail 2) so autosize can handle it', () => {
            init({columns: cols(), rowData: [{id: 1}]});
            component.startResize(colObj('os'), press(2));
            expect((component as any).resizing).toBeUndefined();
        });
    });

    describe('table min width', () => {
        const D = () => component.DEFAULT_MIN_WIDTH;
        const G = () => component.GUTTER_COL_PX;

        it('floors each flexible column and adds the select and menu gutters', () => {
            init({columns: cols()});
            expect(component.tableMinWidth()).toBe(3 * D() + 2 * G());
        });

        it('uses a fixed column width in place of the floor', () => {
            const c = cols();
            c[0].width = 200;
            init({columns: c});
            expect(component.tableMinWidth()).toBe(200 + 2 * D() + 2 * G());
        });

        it('uses a column minWidth in place of the default floor', () => {
            const c = cols();
            c[0].minWidth = 160;
            init({columns: c});
            expect(component.tableMinWidth()).toBe(160 + 2 * D() + 2 * G());
        });

        it('drops the select gutter when the select column is off', () => {
            init({columns: cols(), options: {noSelect: true}});
            expect(component.tableMinWidth()).toBe(3 * D() + G());
        });

        it('counts no gutters when both select and menu are off', () => {
            init({columns: cols(), options: {noSelect: true, noMenu: true}});
            expect(component.tableMinWidth()).toBe(3 * D());
        });

        it('leaves a hidden column out of the total', () => {
            const c = cols();
            c[1].hidden = true;
            init({columns: c});
            expect(component.tableMinWidth()).toBe(2 * D() + 2 * G());
        });
    });

    describe('grid template floors', () => {
        const flex = () => `minmax(${component.DEFAULT_MIN_WIDTH}px, 1fr)`;

        it('floors a flexible column with minmax instead of letting it reach zero', () => {
            init({columns: cols()});
            expect(component.gridTemplate(0)).toBe([flex(), flex(), flex()].join(' '));
        });

        it('uses a column minWidth as the flexible floor', () => {
            const c = cols();
            c[1].minWidth = 150;
            init({columns: c});
            expect(component.gridTemplate(0)).toBe([flex(), 'minmax(150px, 1fr)', flex()].join(' '));
        });

        it('keeps a fixed-width column as a px track, not a floor', () => {
            const c = cols();
            c[0].width = 120;
            init({columns: c});
            expect(component.gridTemplate(0)).toBe(['120px', flex(), flex()].join(' '));
        });
    });

    describe('filter overflow split', () => {
        const fcols = (): ListColumn[] => [
            {key: 'a', label: 'A', filterType: 'SELECT'},
            {key: 'b', label: 'B', filterType: 'SELECT'},
            {key: 'c', label: 'C', filterType: 'SELECT'},
        ];
        const keys = (list: ListColumn[]): string[] => list.map((c) => c.key);

        // Build the left toolbar row with stubbed sibling widths; the zone's own width is never counted.
        function layout(opts: {width: number; search?: number; clear?: number}): void {
            const left = document.createElement('div');
            Object.defineProperty(left, 'clientWidth', {value: opts.width, configurable: true});
            const child = (w: number): HTMLElement => {
                const el = document.createElement('div');
                el.getBoundingClientRect = (() => ({width: w})) as any;
                return el;
            };
            if (opts.search != null) {
                left.appendChild(child(opts.search));
            }
            const zone = child(0);
            left.appendChild(zone);
            if (opts.clear != null) {
                left.appendChild(child(opts.clear));
            }
            component.filterZone = {nativeElement: zone} as any;
        }

        beforeEach(() => {
            init({columns: fcols()});
            (component as any).filterWidths = new Map([['a', 100], ['b', 100], ['c', 100]]);
        });

        it('keeps every filter inline when the row has room', () => {
            // budget 400 - search 50 - gap 8 = 342 >= 3 filters (316), so nothing overflows
            layout({width: 400, search: 50});
            (component as any).applyFilterSplit();
            expect(keys(component.visibleFilterColumns)).toEqual(['a', 'b', 'c']);
            expect(component.overflowFilterColumns).toEqual([]);
        });

        it('subtracts the Clear filters button from the budget, overflowing filters that no longer fit', () => {
            // same row and filters, but the Clear filters button now shares the row and is counted
            layout({width: 400, search: 50, clear: 80});
            (component as any).applyFilterSplit();
            expect(keys(component.visibleFilterColumns)).toEqual(['a']);
            expect(keys(component.overflowFilterColumns)).toEqual(['b', 'c']);
        });

        it('overflows inactive filters before an active one so the active filter stays visible', () => {
            component.activeFilters = [{columnId: 'b'}] as any;
            layout({width: 308, search: 50});
            (component as any).applyFilterSplit();
            expect(keys(component.visibleFilterColumns)).toEqual(['b']);
            expect(keys(component.overflowFilterColumns)).toEqual(['a', 'c']);
        });
    });
});
