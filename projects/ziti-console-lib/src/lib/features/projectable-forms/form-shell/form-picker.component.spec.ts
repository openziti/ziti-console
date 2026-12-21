import {FormPickerComponent} from './form-picker.component';

describe('FormPickerComponent a11y ids', () => {
  const make = () => {
    const c = new FormPickerComponent();
    c.options = [{id: 'a', name: 'A'}, {id: 'b', name: 'B'}];
    return c;
  };

  it('points aria-activedescendant at the active option', () => {
    const c = make();
    c.active = 1;
    expect(c.activeOptionId).toBe(c.optionId(1));
  });

  it('has no active descendant when nothing is active or out of range', () => {
    const c = make();
    c.active = -1;
    expect(c.activeOptionId).toBeNull();
    c.active = 5;
    expect(c.activeOptionId).toBeNull();
  });

  it('gives each picker a unique listbox id', () => {
    expect(make().listId).not.toBe(make().listId);
  });
});
