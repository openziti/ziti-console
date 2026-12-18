import {Component, EventEmitter, Input, OnDestroy, Output} from '@angular/core';

// One sub-section (label and paged list) of an "Associated entities" card. The parent owns paging:
// it passes the current page of names plus the total, and reacts to pageChange / searchChange.
@Component({
    selector: 'lib-form-associated-group',
    templateUrl: './form-associated-group.component.html',
    styleUrls: ['./form-associated-group.component.scss'],
    standalone: false
})
export class FormAssociatedGroupComponent implements OnDestroy {
  @Input() label = '';
  @Input() items: string[] = [];
  @Input() total = 0;
  @Input() page = 1;
  @Input() pageSize = 5;
  @Input() loading = false;
  @Input() clickable = false;
  @Input() helpText = '';
  @Input() emptyText = 'No items';
  @Output() itemSelected = new EventEmitter<any>();
  @Output() pageChange = new EventEmitter<number>();
  @Output() searchChange = new EventEmitter<string>();
  // Whole list handed in: filter and page it here instead of asking the parent for each page.
  @Input() local = false;
  @Input() removable = false;
  @Output() itemRemoved = new EventEmitter<any>();

  open = true;
  filterText = '';
  private localPage = 1;
  private searchTimer: any;

  private get localNames(): string[] {
    const q = this.filterText.trim().toLowerCase();
    const names = (this.items || []).map((i: any) => i?.name ?? String(i));
    return q ? names.filter((n) => n.toLowerCase().includes(q)) : names;
  }
  get count(): number { return this.local ? this.localNames.length : this.total; }
  get pages(): number { return Math.max(1, Math.ceil(this.count / this.pageSize)); }
  get current(): number { return this.local ? Math.min(this.localPage, this.pages) : this.page; }
  get shown(): string[] {
    return this.local ? this.localNames.slice((this.current - 1) * this.pageSize, this.current * this.pageSize) : this.items;
  }
  get from(): number { return this.count ? (this.current - 1) * this.pageSize + 1 : 0; }
  get to(): number { return this.count ? this.from + this.shown.length - 1 : 0; }
  get showFilter(): boolean { return this.count > 0 || !!this.filterText; }

  onFilter(value: string) {
    this.filterText = value;
    if (this.local) {
      this.localPage = 1;
      return;
    }
    clearTimeout(this.searchTimer);
    this.searchTimer = setTimeout(() => this.searchChange.emit(value.trim()), 300);
  }

  go(delta: number) {
    const next = Math.min(Math.max(this.current + delta, 1), this.pages);
    if (next === this.current) {
      return;
    }
    if (this.local) {
      this.localPage = next;
    } else {
      this.pageChange.emit(next);
    }
  }

  ngOnDestroy() {
    clearTimeout(this.searchTimer);
  }
}
