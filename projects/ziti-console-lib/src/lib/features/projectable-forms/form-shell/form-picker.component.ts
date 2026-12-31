import {Component, ElementRef, EventEmitter, Input, Output, ViewChild} from '@angular/core';

@Component({
    selector: 'lib-form-picker',
    templateUrl: './form-picker.component.html',
    styleUrls: ['./form-picker.component.scss'],
    standalone: false
})
export class FormPickerComponent {
  @Input() options: any[] = [];
  @Input() value: any = '';
  @Input() optionLabel = 'name';
  @Input() optionValue = 'id';
  @Input() placeholder = 'Select...';
  @Input() searchPlaceholder = 'Type to filter…';
  @Input() disabled = false;
  @Input() showClear = false;
  @Input() loading = false;
  @Input() filterLocally = true;
  @Input() ariaLabel = '';
  @Output() valueChange = new EventEmitter<any>();
  @Output() filterChange = new EventEmitter<string>();

  @ViewChild('search') search?: ElementRef<HTMLInputElement>;
  @ViewChild('trigger') trigger?: ElementRef<HTMLButtonElement>;

  open = false;
  filterText = '';
  active = -1;
  private static nextId = 0;
  readonly listId = `fp-list-${FormPickerComponent.nextId++}`;

  optionId(index: number): string {
    return `${this.listId}-opt-${index}`;
  }

  get activeOptionId(): string | null {
    return this.active >= 0 && this.active < this.shown.length ? this.optionId(this.active) : null;
  }

  get selected(): any {
    return (this.options || []).find((o) => o?.[this.optionValue] === this.value);
  }

  get shown(): any[] {
    const q = this.filterText.trim().toLowerCase();
    const all = this.options || [];
    return this.filterLocally && q ? all.filter((o) => String(o?.[this.optionLabel] ?? '').toLowerCase().includes(q)) : all;
  }

  toggle() {
    if (this.disabled) {
      return;
    }
    this.open ? this.close() : this.openMenu();
  }

  openMenu() {
    this.open = true;
    this.active = this.shown.findIndex((o) => o?.[this.optionValue] === this.value);
    setTimeout(() => this.search?.nativeElement.focus());
  }

  close() {
    if (!this.open) {
      return;
    }
    this.open = false;
    this.trigger?.nativeElement.focus();
    if (this.filterText) {
      this.filterText = '';
      this.filterChange.emit('');
    }
  }

  onFilter(text: string) {
    this.filterText = text;
    this.active = this.shown.length ? 0 : -1;
    this.filterChange.emit(text);
  }

  select(option: any) {
    this.valueChange.emit(option?.[this.optionValue]);
    this.close();
  }

  clear(event: Event) {
    event.stopPropagation();
    event.preventDefault();
    this.valueChange.emit('');
    this.filterChange.emit('');
  }

  onKeydown(event: KeyboardEvent) {
    const count = this.shown.length;
    if (event.key === 'ArrowDown' && count) {
      event.preventDefault();
      this.active = (this.active + 1) % count;
    } else if (event.key === 'ArrowUp' && count) {
      event.preventDefault();
      this.active = (this.active - 1 + count) % count;
    } else if (event.key === 'Enter' && this.active >= 0 && this.shown[this.active]) {
      event.preventDefault();
      event.stopPropagation();
      this.select(this.shown[this.active]);
    } else if (event.key === 'Escape') {
      event.stopPropagation();
      this.close();
    }
  }
}
