import {Component, ElementRef, EventEmitter, Input, Output, ViewChild, ViewContainerRef} from '@angular/core';

@Component({
    selector: 'lib-object',
    template: `
    <div id="schema_{{parentage?parentage+'_':''}}{{_idName}}" class="wrapper" [ngStyle]="{'background-color': bcolor}" [ngClass]="{closed: !open}" (click)="toggleOpen($event, 'wrapper')">
      <div class="object-header-container">
        <div class="object-header-title" (click)="toggleOpen($event, 'header')">
          <label class="object-label" for="schema_{{parentage?parentage+'_':''}}{{_idName}}"  [ngStyle]="{'color': labelColor}">{{_fieldName}}</label>
          @if (isV2 && showAdd && addedItems?.length) {
            <span class="added-count">{{ addedItems.length }} added</span>
          }
          <div class="expand-toggle" [ngClass]="{open: open}"></div>
        </div>
      <div class="added-items-list" [hidden]="!open || !showAdd">
        <div class="object-list-items-container">
          @if (!addedItems || addedItems.length <= 0) {
            <span class="none-added-label">NONE ADDED...</span>
          }
          @for (item of addedItems; track item; let i = $index) {
            <div (click)="itemClicked(item, i)" class="object-list-item clickable">
              <div class="icon-clear" (click)="removeItemClicked(item, i)"></div>
              <span class="preview-name" matTooltip="" matTooltipPosition="below">{{ isV2 ? itemLabel(item, i) : _fieldName + '_item_' + i }}</span>
            </div>
          }
        </div>
      </div>
      </div>
      <div class="object-main-content" [hidden]="!open">
        <ng-container #wrappercontents></ng-container>
        @if (showAdd) {
          <div class="save-button button" (click)="addClicked()">Add</div>
        }
      </div>
    </div>
    `,
    styleUrls: ['./object.component.scss'],
    standalone: false
})
export class ObjectComponent {
  @ViewChild("wrappercontents", {read: ViewContainerRef, static: true}) public wrapperContents!: ViewContainerRef;
  _fieldName = 'Field Label';
  _idName = 'fieldname';
  @Input() set fieldName(name: string) {
    this._fieldName = name;
    this._idName = name.replace(/\s/g, '').toLowerCase();
  }
  @Input() itemData: any;
  @Input() parentage: string[] = [];
  @Input() bcolor = '#33aaff'
  @Input() labelColor = '#000000';
  @Input() showAdd = false;
  @Input() addedItems = [];
  @Input() open = false;
  @Output() itemAdded: EventEmitter<boolean> = new EventEmitter<boolean>();
  @Output() itemSelected: EventEmitter<any> = new EventEmitter<any>();
  @Output() itemRemoved: EventEmitter<any> = new EventEmitter<any>();

  private _isV2?: boolean;
  private labelCache = new WeakMap<object, string>();

  constructor(private el: ElementRef<HTMLElement>) {
  }

  // V2 form shell only; legacy forms keep the generic item name and no count
  get isV2(): boolean {
    return this._isV2 ||= !!this.el.nativeElement.closest('.form-shell-wrapper');
  }

  // shows the values entered for an added item instead of a generic name (cached per item)
  itemLabel(item: any, index: number): string {
    const cached = item && typeof item === 'object' ? this.labelCache.get(item) : undefined;
    if (cached !== undefined) return cached;
    const values: string[] = [];
    const collect = (data: any) => {
      if (data === null || data === undefined || data === '') return;
      if (Array.isArray(data)) data.forEach(collect);
      else if (typeof data === 'object') Object.values(data).forEach(collect);
      else values.push(String(data));
    };
    collect(item);
    const label = values.length ? values.join(' · ') : this._fieldName + '_item_' + index;
    if (item && typeof item === 'object') this.labelCache.set(item, label);
    return label;
  }

  addClicked() {
    this.itemAdded.emit(true);
  }

  itemClicked(item, index) {
    this.itemSelected.emit(item);
  }

  toggleOpen(event, source) {
    if (this.open && source === 'wrapper') {
      return;
    } else if (!this.open && source === 'header') {
      return;
    }
    this.open = !this.open;
    event.stopPropagation();
  }

  removeItemClicked(item, index) {
    this.addedItems = this.addedItems.filter((addedItem, itemIndex) => {
      return index !== itemIndex;
    });
    this.itemRemoved.emit(item);
  }
}
