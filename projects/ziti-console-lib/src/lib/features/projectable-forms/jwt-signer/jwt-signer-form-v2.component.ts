import {YES_NO_SEGMENTS} from '../form-shell/form-segmented.component';
import {Component} from '@angular/core';
import {isEqual} from 'lodash';
import {JwtSignerFormComponent} from './jwt-signer-form.component';
import {FormSegment} from '../form-shell/form-segmented.component';
import {FormSummaryRow} from '../form-shell/form-summary.component';

// Beta redesign of the JWT signer form; logic is inherited, only the view differs.
@Component({
  selector: 'lib-jwt-signer-form-v2',
  templateUrl: './jwt-signer-form-v2.component.html',
  styleUrls: ['./jwt-signer-form.component.scss', './jwt-signer-form-v2.component.scss'],
  standalone: false
})
export class JwtSignerFormV2Component extends JwtSignerFormComponent {
  readonly yesNo = YES_NO_SEGMENTS;

  readonly viewOptions: FormSegment[] = [
    {value: 'simple', label: 'Form'},
    {value: 'raw', label: 'JSON'},
  ];

  readonly signatureOptions: FormSegment[] = [
    {value: 'JWKS_ENDPOINT', label: 'JWKS Endpoint'},
    {value: 'CERT_PEM', label: 'Cert PEM'},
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
    const method = (o: any) => (o?.certPem && !o?.jwksEndpoint ? 'Cert PEM' : 'JWKS Endpoint');
    const tagList = (o: any) => Object.entries(o?.tags || {}).map(([k, v]) => (v === '' || v == null ? k : `${k}: ${v}`));
    const rows: FormSummaryRow[] = [
      {label: 'Name', value: d.name || '-', saved: s ? (s.name || '-') : undefined},
      {label: 'Issuer', value: d.issuer || '-', saved: s ? (s.issuer || '-') : undefined},
      {label: 'Audience', value: d.audience || '-', saved: s ? (s.audience || '-') : undefined},
      {label: 'Verification', value: this.signatureMethod === 'CERT_PEM' ? 'Cert PEM' : 'JWKS Endpoint', saved: s ? method(s) : undefined},
      {label: 'Enabled', value: yesNo(d.enabled), tone: d.enabled ? 'primary' : 'muted', saved: s ? yesNo(s.enabled) : undefined},
    ];
    if (this.showAutoEnrollment) {
      rows.push(
        {label: 'Auto-Enroll to Cert', value: yesNo(d.enrollToCertEnabled), saved: s ? yesNo(s.enrollToCertEnabled) : undefined},
        {label: 'Auto-Enroll to Token', value: yesNo(d.enrollToTokenEnabled), saved: s ? yesNo(s.enrollToTokenEnabled) : undefined},
      );
    }
    rows.push({label: 'Custom Tags', value: '', list: tagList(d), savedList: s ? tagList(s) : undefined});
    return rows;
  }
}
