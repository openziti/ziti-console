import { Component, ElementRef } from '@angular/core';
import { ComponentFixture, TestBed, fakeAsync, tick } from '@angular/core/testing';
import { FormsModule } from '@angular/forms';

import { FormFieldInputDefaultsDirective } from './form-field-input-defaults.directive';

// Direct unit tests of the blur-trim logic, using a fake input so values (e.g. in a number field)
// are not sanitized by the browser before the directive sees them.
describe('FormFieldInputDefaultsDirective (trim on blur)', () => {
  function run(type: string, value: string) {
    const dispatched: string[] = [];
    const el = {
      type,
      value,
      dispatchEvent: (e: Event) => { dispatched.push(e.type); return true; },
    } as unknown as HTMLInputElement;
    new FormFieldInputDefaultsDirective(new ElementRef(el)).onBlur();
    return { value: el.value, dispatched };
  }

  it('trims surrounding whitespace and replays input + change so bindings update', () => {
    const r = run('text', '  myservice.ziti  ');
    expect(r.value).toBe('myservice.ziti');
    expect(r.dispatched).toEqual(['input', 'change']);
  });

  it('strips a pasted trailing newline', () => {
    expect(run('text', 'myservice.ziti\n').value).toBe('myservice.ziti');
  });

  it('keeps internal spaces and fires nothing when already trimmed', () => {
    const r = run('text', 'a b');
    expect(r.value).toBe('a b');
    expect(r.dispatched).toEqual([]);
  });

  it('leaves number inputs untouched', () => {
    const r = run('number', '  443  ');
    expect(r.value).toBe('  443  ');
    expect(r.dispatched).toEqual([]);
  });
});

@Component({
  template: `<input class="form-field-input" type="text" [(ngModel)]="value" />`,
  standalone: false,
})
class HostComponent {
  value = '';
}

describe('FormFieldInputDefaultsDirective (in a form)', () => {
  let fixture: ComponentFixture<HostComponent>;
  let input: HTMLInputElement;

  beforeEach(() => {
    TestBed.configureTestingModule({
      imports: [FormsModule],
      declarations: [HostComponent, FormFieldInputDefaultsDirective],
    });
    fixture = TestBed.createComponent(HostComponent);
    fixture.detectChanges();
    input = fixture.nativeElement.querySelector('input');
  });

  it('turns off browser autofill and spellcheck', () => {
    expect(input.getAttribute('autocomplete')).toBe('off');
    expect(input.getAttribute('spellcheck')).toBe('false');
  });

  it('trims on blur and pushes the clean value into the bound model', fakeAsync(() => {
    input.value = '  myservice.ziti  ';
    input.dispatchEvent(new Event('input'));
    tick();
    input.dispatchEvent(new Event('blur'));
    tick();
    fixture.detectChanges();

    expect(input.value).toBe('myservice.ziti');
    expect(fixture.componentInstance.value).toBe('myservice.ziti');
  }));
});
