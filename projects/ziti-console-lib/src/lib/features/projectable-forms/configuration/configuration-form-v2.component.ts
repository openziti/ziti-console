import {Component} from '@angular/core';
import {isEqual} from 'lodash';
import {ConfigurationFormComponent} from './configuration-form.component';
import {FormSegment} from '../form-shell/form-segmented.component';
import {FormSummaryRow} from '../form-shell/form-summary.component';

// Beta redesign of the config form; logic is inherited, only the view differs.
@Component({
    selector: 'lib-configuration-form-v2',
    templateUrl: './configuration-form-v2.component.html',
    styleUrls: ['./configuration-form.component.scss', './configuration-form-v2.component.scss'],
    standalone: false
})
export class ConfigurationFormV2Component extends ConfigurationFormComponent {
  readonly configViewOptions: FormSegment[] = [
    {value: 'form', label: 'Form'},
    {value: 'json', label: 'JSON'},
  ];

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
    const tagList = (o: any) => Object.entries(o?.tags || {}).map(([k, v]) => (v === '' || v == null ? k : `${k}: ${v}`));
    const typeName = (id: string) => (this.options || []).find((o) => o.id === id)?.name || id || '-';
    return [
      {label: 'Name', value: d.name || '-', saved: s ? (s.name || '-') : undefined},
      {label: 'Config Type', value: typeName(d.configTypeId), tone: 'primary', saved: s ? typeName(s.configTypeId) : undefined},
      {label: 'Custom Tags', value: '', list: tagList(d), savedList: s ? tagList(s) : undefined},
    ];
  }
}
