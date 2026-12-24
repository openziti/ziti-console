import {Component} from '@angular/core';
import {isEqual} from 'lodash';
import {TerminatorFormComponent} from './terminator-form.component';
import {FormSegment} from '../form-shell/form-segmented.component';
import {FormSummaryRow} from '../form-shell/form-summary.component';

// Beta redesign of the terminator form; logic is inherited, only the view differs.
@Component({
    selector: 'lib-terminator-form-v2',
    templateUrl: './terminator-form-v2.component.html',
    styleUrls: ['./terminator-form.component.scss', './terminator-form-v2.component.scss'],
    standalone: false
})
export class TerminatorFormV2Component extends TerminatorFormComponent {
  readonly viewOptions: FormSegment[] = [
    {value: 'simple', label: 'Form'},
    {value: 'raw', label: 'JSON'},
  ];

  private summaryCache: FormSummaryRow[] = [];

  // Same array instance until the content changes, so the summary only re-renders on real changes.
  get summaryRows(): FormSummaryRow[] {
    const next = this.buildSummaryRows();
    if (!isEqual(next, this.summaryCache)) {
      this.summaryCache = next;
    }
    return this.summaryCache;
  }

  private buildSummaryRows(): FormSummaryRow[] {
    const d = this.formData || {};
    return [
      {label: 'Service', value: this.selectedServiceNamedAttribute || '-'},
      {label: 'Router', value: this.selectedRouterNamedAttribute || '-'},
      {label: 'Identity', value: this.selectedIdentityNamedAttribute || '-'},
      {label: 'Address', value: d.address || '-'},
      {label: 'Binding', value: d.binding || '-'},
      {label: 'Hosting Cost', value: d.cost || 0},
      {label: 'Precedence', value: d.precedence || '-'},
    ];
  }
}
