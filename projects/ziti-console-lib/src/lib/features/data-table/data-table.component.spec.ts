import { ComponentFixture, TestBed } from '@angular/core/testing';

import { DataTableComponent } from './data-table.component';

describe('DataTableComponent', () => {
  let component: DataTableComponent;
  let fixture: ComponentFixture<DataTableComponent>;

  beforeEach(() => {
    TestBed.configureTestingModule({
      declarations: [DataTableComponent]
    });
    fixture = TestBed.createComponent(DataTableComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});

// The attribute FilterObj value must be a raw "#role"/"@id"; pre-encoding as "%23"/"%40"
// double-encoded downstream and emptied the list. Prototype instance avoids ag-grid DI.
describe('DataTableComponent.tagSelectionChanged attribute value', () => {
  let comp: any;
  let captured: any[];

  beforeEach(() => {
    captured = [];
    comp = Object.create(DataTableComponent.prototype);
    comp.appendAttributeHash = true;
    comp.attributesColumn = 'identityRoles';
    comp.dateTimeFilterLabel = 'Identity Attributes';
    comp.selectedRoleAttributes = [];
    comp.selectedNamedAttributes = [];
    comp.currentHeaderComponentParams = {
      getNamedAttributesMap: () => ({'Test Identity': 'ident-id-1'}),
      setSelectedRoleAttributes: () => {},
      setSelectedNamedAttributes: () => {},
    };
    comp.tableFilterService = {updateFilter: (f: any) => captured.push(f)};
  });

  it('emits a raw "#role" value, not a pre-encoded "%23"', () => {
    comp.selectedRoleAttributes = ['sales'];

    comp.tagSelectionChanged(null, true);

    expect(captured[0].value).toBe('#sales');
    expect(captured[0].type).toBe('ATTRIBUTE');
    expect(captured[0].columnId).toBe('identityRoles');
  });

  it('emits a raw "@id" value for a named entity, not a pre-encoded "%40"', () => {
    comp.selectedNamedAttributes = ['Test Identity'];

    comp.tagSelectionChanged(null, false);

    expect(captured[0].value).toBe('@ident-id-1');
    expect(captured[0].label).toBe('@Test Identity');
  });
});
