import { ComponentFixture, TestBed } from '@angular/core/testing';

import { ObjectComponent } from './object.component';

describe('ObjectComponent', () => {
  let component: ObjectComponent;
  let fixture: ComponentFixture<ObjectComponent>;

  beforeEach(() => {
    TestBed.configureTestingModule({
      declarations: [ObjectComponent]
    });
    fixture = TestBed.createComponent(ObjectComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });

  it('labels an item by its values and follows in-place edits', () => {
    const item = {host: 'a.com', ports: [{low: 1, high: 2}]};
    expect(component.itemLabel(item, 0)).toBe('a.com · 1 · 2');
    item.host = 'changed';
    expect(component.itemLabel(item, 0)).toBe('changed · 1 · 2');
  });

  it('falls back to the generic name for an empty item', () => {
    component.fieldName = 'Terminator';
    expect(component.itemLabel({}, 3)).toBe('Terminator_item_3');
  });

  it('is V2 only inside the form shell', () => {
    expect(component.isV2).toBe(false);
    const host = document.createElement('div');
    host.className = 'form-shell-wrapper';
    host.appendChild(fixture.nativeElement);
    fixture = TestBed.createComponent(ObjectComponent);
    host.appendChild(fixture.nativeElement);
    expect(fixture.componentInstance.isV2).toBe(true);
  });

  it('reads "None added" in V2 and keeps the legacy label elsewhere', () => {
    const label = () => fixture.nativeElement.querySelector('.none-added-label')?.textContent?.trim();
    const host = document.createElement('div');
    host.className = 'form-shell-wrapper';
    fixture = TestBed.createComponent(ObjectComponent);
    host.appendChild(fixture.nativeElement);
    fixture.componentInstance.addedItems = [];
    fixture.detectChanges();
    expect(label()).toBe('None added');

    fixture = TestBed.createComponent(ObjectComponent);
    fixture.componentInstance.addedItems = [];
    fixture.detectChanges();
    expect(label()).toBe('NONE ADDED...');
  });
});
