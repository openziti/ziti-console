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

import {ComponentFixture, TestBed} from '@angular/core/testing';
import {NO_ERRORS_SCHEMA} from '@angular/core';
import {BehaviorSubject} from 'rxjs';

import {ListFilterCellComponent} from './list-filter-cell.component';
import {ListColumn} from '../list-column';
import {DataTableFilterService} from '../../data-table/data-table-filter.service';
import {ListTableService} from '../list-table.service';

// The new list-table's attribute filter must offer both role attributes ("#name") and
// named entities ("@name" -> "@id"), and emit the prefixed value the controller matches.
describe('ListFilterCellComponent attribute filter', () => {
    let component: any;
    let updateFilter: jasmine.Spy;

    const attributeColumn = {
        key: 'serviceRoles',
        field: 'serviceRoles',
        label: 'Service Attributes',
        filterType: 'ATTRIBUTE',
        headerParams: {
            getRoleAttributes: () => ['adv-svc', 'example-svc'],
            getNamedAttributes: () => ['Test Service 1'],
            getNamedAttributesMap: () => ({'Test Service 1': 'svc-id-1'}),
        },
    };

    beforeEach(() => {
        updateFilter = jasmine.createSpy('updateFilter');
        const filterService: any = {updateFilter, filtersChanged: new BehaviorSubject([])};
        const listSvc: any = {notifyMenuOpened: () => {}, menuOpened$: new BehaviorSubject(null)};
        component = new ListFilterCellComponent(filterService, listSvc);
        component.column = attributeColumn;
        component.mode = 'multi';
    });

    it('prefixes role attributes with # and named entities with @id', () => {
        const options = component.resolveOptions();

        expect(options).toEqual([
            {label: '#adv-svc', value: '#adv-svc'},
            {label: '#example-svc', value: '#example-svc'},
            // label shows the friendly name, value carries the entity id the controller matches
            {label: '@Test Service 1', value: '@svc-id-1'},
        ]);
    });

    it('does not double-prefix a role attribute already starting with #', () => {
        component.column = {
            ...attributeColumn,
            headerParams: {getRoleAttributes: () => ['#already']},
        };

        expect(component.resolveOptions()).toEqual([{label: '#already', value: '#already'}]);
    });

    it('emits the selected prefixed values as an ATTRIBUTE filter', () => {
        component.options = component.resolveOptions();
        component.selectedValues = ['#adv-svc', '@svc-id-1'];

        component.emitMulti();

        expect(updateFilter).toHaveBeenCalledTimes(1);
        const emitted = updateFilter.calls.mostRecent().args[0];
        expect(emitted.columnId).toBe('serviceRoles');
        expect(emitted.type).toBe('ATTRIBUTE');
        expect(emitted.semantic).toBe('AnyOf');
        expect(emitted.value).toEqual(['#adv-svc', '@svc-id-1']);
    });

    it('passes the chosen AllOf semantic through', () => {
        component.options = component.resolveOptions();
        component.selectedValues = ['#adv-svc'];
        component.attrSemantic = 'AllOf';

        component.emitMulti();

        expect(updateFilter.calls.mostRecent().args[0].semantic).toBe('AllOf');
    });
});

/** Minimal stand-in so the component can init without Router/Location/ActivatedRoute. */
class FilterServiceStub {
    filtersChanged = new BehaviorSubject<any[]>([]);
    updateFilter = jasmine.createSpy('updateFilter');
    removeFilter = jasmine.createSpy('removeFilter');
}

/**
 * The "Created At" (DATETIME) filter is turned into a query-builder expression like
 * `createdAt >= datetime(<value[0]>) and createdAt <= datetime(<value[1]>)` which the
 * controller data service then percent-encodes exactly once as a whole (getUrlFilter).
 * These tests pin that this component hands over raw ISO strings, not pre-encoded ones -
 * encoding here too left every ":" double-encoded (%253A) and unparsable server-side (#1000).
 */
describe('ListFilterCellComponent date range filter', () => {
    let fixture: ComponentFixture<ListFilterCellComponent>;
    let component: ListFilterCellComponent;
    let filterStub: FilterServiceStub;

    const createdAtColumn: ListColumn = {
        key: 'createdAt',
        label: 'Created At',
        filterType: 'DATETIME',
    };

    beforeEach(() => {
        filterStub = new FilterServiceStub();
        TestBed.configureTestingModule({
            imports: [ListFilterCellComponent],
            providers: [
                {provide: DataTableFilterService, useValue: filterStub},
                ListTableService,
            ],
            schemas: [NO_ERRORS_SCHEMA],
        });
        fixture = TestBed.createComponent(ListFilterCellComponent);
        component = fixture.componentInstance;
        component.column = createdAtColumn;
        component.ngOnInit();
    });

    function isRawIsoString(value: string): boolean {
        // A raw ISO-8601 string still has its literal ":" and "."; a pre-encoded one
        // would have them replaced with "%3A" / "%2E" etc.
        return !/%[0-9A-Fa-f]{2}/.test(value) && !isNaN(Date.parse(value));
    }

    it('emits raw (unencoded) ISO strings for a preset range', () => {
        component.selectDatePreset({label: 'Last Day', value: 'day'});

        expect(filterStub.updateFilter).toHaveBeenCalled();
        const filter = filterStub.updateFilter.calls.mostRecent().args[0];
        expect(filter.type).toBe('DATETIME');
        expect(filter.value.length).toBe(2);
        expect(isRawIsoString(filter.value[0])).toBeTrue();
        expect(isRawIsoString(filter.value[1])).toBeTrue();
    });

    it('emits raw (unencoded) ISO strings for a custom range', () => {
        component.onRangeStartChanged(new Date('2026-07-01T00:00:00.000Z'));
        component.onRangeEndChanged(new Date('2026-07-25T00:00:00.000Z'));

        expect(filterStub.updateFilter).toHaveBeenCalled();
        const filter = filterStub.updateFilter.calls.mostRecent().args[0];
        expect(filter.type).toBe('DATETIME');
        expect(isRawIsoString(filter.value[0])).toBeTrue();
        expect(isRawIsoString(filter.value[1])).toBeTrue();
    });

    it('produces a query-builder expression that survives exactly one percent-decode', () => {
        component.selectDatePreset({label: 'Last Day', value: 'day'});
        const filter = filterStub.updateFilter.calls.mostRecent().args[0];

        const filterExpression =
            `${filter.columnId} >= datetime(${filter.value[0]}) and ${filter.columnId} <= datetime(${filter.value[1]})`;
        const queryParamValue = encodeURIComponent(filterExpression);
        const decodedOnceByServer = decodeURIComponent(queryParamValue);

        expect(decodedOnceByServer).toBe(filterExpression);
        expect(decodedOnceByServer).not.toContain('%');
    });
});
