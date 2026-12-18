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
import {DataTableFilterService, FilterObj} from '../../data-table/data-table-filter.service';
import {ListTableService} from '../list-table.service';

// The Created At filter must emit raw ISO strings; pre-encoding here double-encoded
// the date (the query-builder encodes the whole expression again) so it never matched (#1000).
describe('ListFilterCellComponent: Created At date filter', () => {
    let fixture: ComponentFixture<ListFilterCellComponent>;
    let component: ListFilterCellComponent;
    let updateFilter: jasmine.Spy;

    const column: ListColumn = {key: 'createdAt', label: 'Created At', filterType: 'DATETIME'};

    beforeEach(() => {
        updateFilter = jasmine.createSpy('updateFilter');
        TestBed.configureTestingModule({
            imports: [ListFilterCellComponent],
            providers: [
                {
                    provide: DataTableFilterService,
                    useValue: {
                        filtersChanged: new BehaviorSubject<FilterObj[]>([]),
                        updateFilter,
                        removeFilter: jasmine.createSpy('removeFilter'),
                    },
                },
                ListTableService,
            ],
            schemas: [NO_ERRORS_SCHEMA],
        });
        fixture = TestBed.createComponent(ListFilterCellComponent);
        component = fixture.componentInstance;
        component.column = column;
        component.ngOnInit();
    });

    function lastEmittedValue(): string[] {
        return updateFilter.calls.mostRecent().args[0].value;
    }

    // A percent-encoded ISO string would have "%3A" where a raw one has ":".
    function hasNoPercentEncoding(value: string): boolean {
        return !/%[0-9A-Fa-f]{2}/.test(value);
    }

    it('emits raw ISO strings for a preset range', () => {
        component.selectDatePreset({label: 'Last Day', value: 'day'});

        const [start, end] = lastEmittedValue();
        expect(hasNoPercentEncoding(start)).toBeTrue();
        expect(hasNoPercentEncoding(end)).toBeTrue();
        expect(isNaN(Date.parse(start))).toBeFalse();
        expect(isNaN(Date.parse(end))).toBeFalse();
    });

    it('emits raw ISO strings for a custom range', () => {
        component.onRangeStartChanged(new Date('2026-07-01T00:00:00.000Z'));
        component.onRangeEndChanged(new Date('2026-07-25T00:00:00.000Z'));

        const [start, end] = lastEmittedValue();
        expect(hasNoPercentEncoding(start)).toBeTrue();
        expect(hasNoPercentEncoding(end)).toBeTrue();
    });

    it('survives exactly one percent-decode as a valid datetime expression', () => {
        component.selectDatePreset({label: 'Last Day', value: 'day'});
        const [start, end] = lastEmittedValue();

        // The exact expression getUrlFilter builds for a DATETIME filter, encoded once.
        const expression = `createdAt >= datetime(${start}) and createdAt <= datetime(${end})`;
        const decodedOnce = decodeURIComponent(encodeURIComponent(expression));

        expect(decodedOnce).toBe(expression);
        expect(decodedOnce).toContain(':');
        expect(decodedOnce).not.toContain('%');
    });
});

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
