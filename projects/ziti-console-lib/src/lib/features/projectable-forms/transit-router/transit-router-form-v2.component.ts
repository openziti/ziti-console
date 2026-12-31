import {YES_NO_SEGMENTS} from '../form-shell/form-segmented.component';
import {Component} from '@angular/core';
import {MatDialogRef} from '@angular/material/dialog';
import {isEqual} from 'lodash';
import {TransitRouterFormComponent} from './transit-router-form.component';
import {FormSegment} from '../form-shell/form-segmented.component';
import {FormSummaryRow} from '../form-shell/form-summary.component';

// Beta redesign of the transit router form; logic is inherited, only the view differs.
@Component({
    selector: 'lib-transit-router-form-v2',
    templateUrl: './transit-router-form-v2.component.html',
    styleUrls: ['./transit-router-form.component.scss', './transit-router-form-v2.component.scss'],
    providers: [
        {
            provide: MatDialogRef,
            useValue: {}
        }
    ],
    standalone: false
})
export class TransitRouterFormV2Component extends TransitRouterFormComponent {
  readonly yesNo = YES_NO_SEGMENTS;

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
    const s = d.id ? (this.initData || {}) : null;
    const yesNo = (v: any) => (v ? 'Yes' : 'No');
    const tagList = (o: any) => Object.entries(o?.tags || {}).map(([k, v]) => (v === '' || v == null ? k : `${k}: ${v}`));
    return [
      {label: 'Name', value: d.name || '-', saved: s ? (s.name || '-') : undefined},
      {label: 'Cost', value: d.cost || 0, saved: s ? (s.cost || 0) : undefined},
      {label: 'Enabled', value: yesNo(!d.disabled), tone: !d.disabled ? 'primary' : 'muted', saved: s ? yesNo(!s.disabled) : undefined},
      {label: 'Traversal', value: yesNo(!d.noTraversal), tone: !d.noTraversal ? 'primary' : 'muted', saved: s ? yesNo(!s.noTraversal) : undefined},
      {label: 'Custom Tags', value: '', list: tagList(d), savedList: s ? tagList(s) : undefined},
    ];
  }
}
