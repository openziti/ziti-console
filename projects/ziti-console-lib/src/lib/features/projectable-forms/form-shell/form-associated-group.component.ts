import {Component, EventEmitter, Input, OnDestroy, Output} from '@angular/core';

// How one associated item is shown: a label, an optional second line, and an optional right-hand badge.
// Consumers that only pass names get the default (label = the name), so no badge appears.
export interface PresentedItem {
  label: string;
  meta?: string;
  mono?: boolean;
  badge?: { text: string; kind: 'dial' | 'bind' | 'type' | 'proto' };
}

// One sub-section (label and paged list) of an "Associated entities" card. The parent owns paging:
// it passes the current page of items plus the total, and reacts to pageChange / searchChange.
@Component({
    selector: 'lib-form-associated-group',
    templateUrl: './form-associated-group.component.html',
    styleUrls: ['./form-associated-group.component.scss'],
    standalone: false
})
export class FormAssociatedGroupComponent implements OnDestroy {
  @Input() label = '';
  @Input() items: any[] = [];
  @Input() total = 0;
  @Input() page = 1;
  @Input() pageSize = 5;
  @Input() loading = false;
  @Input() clickable = false;
  @Input() emptyText = 'No items';
  // Maps an item to its display label, optional second line and optional badge. Default: just the name.
  @Input() present: (item: any) => PresentedItem = (item) => ({label: item?.name ?? String(item)});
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

  labelOf(item: any): string {
    return this.present(item)?.label ?? (item?.name ?? String(item));
  }

  private get localItems(): any[] {
    const q = this.filterText.trim().toLowerCase();
    const list = this.items || [];
    return q ? list.filter((i) => this.labelOf(i).toLowerCase().includes(q)) : list;
  }
  get count(): number { return this.local ? this.localItems.length : this.total; }
  get pages(): number { return Math.max(1, Math.ceil(this.count / this.pageSize)); }
  get current(): number { return this.local ? Math.min(this.localPage, this.pages) : this.page; }
  get shown(): any[] {
    return this.local ? this.localItems.slice((this.current - 1) * this.pageSize, this.current * this.pageSize) : (this.items || []);
  }
  get rows(): { raw: any; p: PresentedItem }[] {
    return this.shown.map((raw) => ({raw, p: this.present(raw)}));
  }
  get from(): number { return this.count ? (this.current - 1) * this.pageSize + 1 : 0; }
  get to(): number { return this.count ? this.from + this.shown.length - 1 : 0; }
  // Only worth a search box once the list runs past a single page (or while a filter is still applied).
  get showFilter(): boolean { return this.pages > 1 || !!this.filterText; }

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
