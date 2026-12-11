import {BehaviorSubject} from 'rxjs';
import {ListFilterCellComponent} from './list-filter-cell.component';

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
