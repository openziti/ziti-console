import { Directive, ElementRef, HostListener } from '@angular/core';

// Reskin identifier inputs: drop browser autofill/spellcheck (they tint the field and underline
// valid values), and trim on blur so a value pasted with a stray newline/space still validates.
@Directive({
  selector: 'input.form-field-input',
  host: {
    autocomplete: 'off',
    autocorrect: 'off',
    autocapitalize: 'off',
    spellcheck: 'false',
  },
  standalone: false,
})
export class FormFieldInputDefaultsDirective {
  constructor(private host: ElementRef<HTMLInputElement>) {}

  @HostListener('blur')
  onBlur(): void {
    const el = this.host.nativeElement;
    if (el.type === 'number') return;
    const trimmed = el.value.trim();
    if (trimmed === el.value) return;
    el.value = trimmed;
    // Replay input + change so the bound ngModel updates and the field's own validators re-run.
    el.dispatchEvent(new Event('input', { bubbles: true }));
    el.dispatchEvent(new Event('change', { bubbles: true }));
  }
}
