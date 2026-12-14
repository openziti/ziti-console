import {Component, HostListener} from '@angular/core';
import {CardListComponent} from './card-list.component';

export interface ServiceTypeOption {
  id: 'simple' | 'advanced';
  title: string;
  summary: string;
}

// Beta redesign of the service-type chooser; hosts can project extra option tiles after the built-in ones.
@Component({
    selector: 'lib-card-list-v2',
    templateUrl: './card-list-v2.component.html',
    styleUrls: ['./card-list-v2.component.scss'],
    standalone: false
})
export class CardListV2Component extends CardListComponent {
  // Listens on the document so Esc works at once, without first clicking the page to give it focus.
  @HostListener('document:keydown.escape')
  onEscape() {
    this.returnToListPage();
  }

  readonly options: ServiceTypeOption[] = [
    {id: 'simple', title: 'Simple', summary: 'Simple services required fewer details, only asking for the most commonly used fields.'},
    {id: 'advanced', title: 'Advanced', summary: 'Advanced services allow you to configure any option supported by the controller but are subsequently a bit more complex.'},
  ];
}
