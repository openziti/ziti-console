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

describe('FormPickerComponent keyboard focus', () => {
  it('returns focus to the trigger when the menu closes', () => {
    const c = new FormPickerComponent();
    const focus = jasmine.createSpy('focus');
    c.trigger = {nativeElement: {focus}} as any;
    c.open = true;
    c.close();
    expect(focus).toHaveBeenCalled();
  });

  it('does not steal focus when the menu was already closed', () => {
    const c = new FormPickerComponent();
    const focus = jasmine.createSpy('focus');
    c.trigger = {nativeElement: {focus}} as any;
    c.close();
    expect(focus).not.toHaveBeenCalled();
  });

  it('clears the selection from the keyboard without toggling the menu', () => {
    const c = new FormPickerComponent();
    const emitted: any[] = [];
    c.valueChange.subscribe((v: any) => emitted.push(v));
    const event = {stopPropagation: jasmine.createSpy('stop'), preventDefault: jasmine.createSpy('prevent')} as any;
    c.clear(event);
    expect(emitted).toEqual(['']);
    expect(event.stopPropagation).toHaveBeenCalled();
    expect(event.preventDefault).toHaveBeenCalled();
  });
});
