import {RoleAttributeTokens} from '../form-shell/role-attribute-tokens';
import {YES_NO_SEGMENTS} from '../form-shell/form-segmented.component';
import {Component} from '@angular/core';
import {isEqual} from 'lodash';
import {CertificateAuthorityFormComponent} from './certificate-authority-form.component';
import {FormSegment} from '../form-shell/form-segmented.component';
import {FormSummaryRow} from '../form-shell/form-summary.component';

// Beta redesign of the certificate authority form; logic is inherited, only the view differs.
@Component({
  selector: 'lib-certificate-authority-form-v2',
  templateUrl: './certificate-authority-form-v2.component.html',
  styleUrls: ['./certificate-authority-form.component.scss', './certificate-authority-form-v2.component.scss'],
  standalone: false
})
export class CertificateAuthorityFormV2Component extends CertificateAuthorityFormComponent {
  readonly roleTokens = new RoleAttributeTokens(() => this.formData?.identityRoles, () => this.identityRoleAttributes, (roles) => (this.formData.identityRoles = roles));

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
    const hashed = (roles: string[]) => (roles || []).map((a) => '#' + a);
    const tagList = (o: any) => Object.entries(o?.tags || {}).map(([k, v]) => (v === '' || v == null ? k : `${k}: ${v}`));
    const tone = (v: any) => (v ? 'primary' : 'muted') as 'primary' | 'muted';
    return [
      {label: 'Name', value: d.name || '-', saved: s ? (s.name || '-') : undefined},
      {label: 'Identity Name Format', value: d.identityNameFormat || '-', saved: s ? (s.identityNameFormat || '-') : undefined},
      {label: 'Identity Roles', value: '', list: hashed(d.identityRoles), savedList: s ? hashed(s.identityRoles) : undefined},
      {label: 'Auto Enroll', value: yesNo(d.isAutoCaEnrollmentEnabled), tone: tone(d.isAutoCaEnrollmentEnabled), saved: s ? yesNo(s.isAutoCaEnrollmentEnabled) : undefined},
      {label: 'OTT Enroll', value: yesNo(d.isOttCaEnrollmentEnabled), tone: tone(d.isOttCaEnrollmentEnabled), saved: s ? yesNo(s.isOttCaEnrollmentEnabled) : undefined},
      {label: 'Auth Enabled', value: yesNo(d.isAuthEnabled), tone: tone(d.isAuthEnabled), saved: s ? yesNo(s.isAuthEnabled) : undefined},
      {label: 'External ID Claim', value: yesNo(d.externalIdClaim), saved: s ? yesNo(s.externalIdClaim) : undefined},
      {label: 'Custom Tags', value: '', list: tagList(d), savedList: s ? tagList(s) : undefined},
    ];
  }
}
