import {Component, EventEmitter, Input, Output, ViewChild, ViewContainerRef} from '@angular/core';

@Component({
    selector: 'lib-object',
    template: `
    <div id="schema_{{parentage?parentage+'_':''}}{{_idName}}" class="wrapper" [ngStyle]="{'background-color': bcolor}" [ngClass]="{closed: !open}" (click)="toggleOpen($event, 'wrapper')">
      <div class="object-header-container">
        <div class="object-header-title" (click)="toggleOpen($event, 'header')">
          <label class="object-label" for="schema_{{parentage?parentage+'_':''}}{{_idName}}"  [ngStyle]="{'color': labelColor}">{{_fieldName}}</label>
          @if (showAdd && addedItems?.length) {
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
              <span class="preview-name" matTooltip="" matTooltipPosition="below">{{ itemLabel(item, i) }}</span>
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

  constructor() {
  }
  // shows the values entered for an added item instead of a generic name
  itemLabel(item: any, index: number): string {
    const values: string[] = [];
    const collect = (data: any) => {
      if (data === null || data === undefined || data === '') return;
      if (Array.isArray(data)) data.forEach(collect);
      else if (typeof data === 'object') Object.values(data).forEach(collect);
      else values.push(String(data));
    };
    collect(item);
    return values.length ? values.join(' · ') : this._fieldName + '_item_' + index;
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
