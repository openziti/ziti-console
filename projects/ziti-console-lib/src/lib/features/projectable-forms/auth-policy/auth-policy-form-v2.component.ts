import {YES_NO_SEGMENTS} from '../form-shell/form-segmented.component';
import {Component} from '@angular/core';
import {invert, isEqual} from 'lodash';
import {AuthPolicyFormComponent} from './auth-policy-form.component';
import {FormSegment} from '../form-shell/form-segmented.component';
import {FormSummaryRow} from '../form-shell/form-summary.component';
import {TokenMemo} from '../form-shell/token-memo';

// Beta redesign of the auth policy form; logic is inherited, only the view differs.
@Component({
    selector: 'lib-auth-policy-form-v2',
    templateUrl: './auth-policy-form-v2.component.html',
    styleUrls: ['./auth-policy-form.component.scss', './auth-policy-form-v2.component.scss'],
    standalone: false
})
export class AuthPolicyFormV2Component extends AuthPolicyFormComponent {
  readonly yesNo = YES_NO_SEGMENTS;

  private readonly memo = new TokenMemo();

  readonly signerTone = (): 'green' => 'green';

  get allowedSignerTokens(): string[] {
    const names: string[] = (this.allowedJwtSignerAttributes || []).filter(Boolean);
    return this.memo.get('signers', names.join('\u0000'), () => [...names]);
  }

  get signerSuggestions(): string[] {
    const names: string[] = this.svc.jwtSignerNamedAttributes || [];
    return this.memo.get('signerSug', names.join('\u0000'), () => [...names]);
  }

  onAllowedSignersChange(tokens: string[]) {
    this.allowedJwtSignerAttributes = [...(tokens || [])];
    this.allowedJwtSignersChanged(this.allowedJwtSignerAttributes);
  }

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
    const tone = (v: any): 'primary' | 'muted' => (v ? 'primary' : 'muted');
    const num = (v: any) => (v ?? 0);
    const namesById = invert(this.svc?.jwtSignerNamedAttributesMap || {});
    const signers = (o: any): string[] => (o?.primary?.extJwt?.allowedSigners || []).map((id) => namesById[id] || id);
    const secondarySigner = (o: any) => {
      const id = o?.secondary?.requireExtJwtSigner;
      return id ? ((this.svc?.jwtSigners || []).find((j) => j.id === id)?.name || id) : '-';
    };
    const tagList = (o: any) => Object.entries(o?.tags || {}).map(([k, v]) => (v === '' || v == null ? k : `${k}: ${v}`));
    const p = (o: any) => o?.primary || {};
    const u = (o: any) => p(o).updb || {};
    return [
      {label: 'Name', value: d.name || '-', saved: s ? (s.name || '-') : undefined},
      {label: 'Cert', value: yesNo(p(d).cert?.allowed), tone: tone(p(d).cert?.allowed), saved: s ? yesNo(p(s).cert?.allowed) : undefined},
      {label: 'Allow Expired Certificates', value: yesNo(p(d).cert?.allowExpiredCerts), saved: s ? yesNo(p(s).cert?.allowExpiredCerts) : undefined},
      {label: 'Ext JWT', value: yesNo(p(d).extJwt?.allowed), tone: tone(p(d).extJwt?.allowed), saved: s ? yesNo(p(s).extJwt?.allowed) : undefined},
      {label: 'Allowed JWT Signers', value: '', list: signers(d), savedList: s ? signers(s) : undefined},
      {label: 'UPDB', value: yesNo(u(d).allowed), tone: tone(u(d).allowed), saved: s ? yesNo(u(s).allowed) : undefined},
      {label: 'Minimum Length', value: num(u(d).minPasswordLength), saved: s ? num(u(s).minPasswordLength) : undefined},
      {label: 'Max Attempts', value: num(u(d).maxAttempts), saved: s ? num(u(s).maxAttempts) : undefined},
      {label: 'Lockout Duration (min)', value: num(u(d).lockoutDurationMinutes), saved: s ? num(u(s).lockoutDurationMinutes) : undefined},
      {label: 'Mixed Case', value: yesNo(u(d).requireMixedCase), saved: s ? yesNo(u(s).requireMixedCase) : undefined},
      {label: 'Numeric', value: yesNo(u(d).requireNumericChar), saved: s ? yesNo(u(s).requireNumericChar) : undefined},
      {label: 'Special', value: yesNo(u(d).requireSpecialChar), saved: s ? yesNo(u(s).requireSpecialChar) : undefined},
      {label: 'Require TOTP', value: yesNo(d.secondary?.requireTotp), tone: tone(d.secondary?.requireTotp), saved: s ? yesNo(s.secondary?.requireTotp) : undefined},
      {label: 'JWT Signer', value: secondarySigner(d), saved: s ? secondarySigner(s) : undefined},
      {label: 'Custom Tags', value: '', list: tagList(d), savedList: s ? tagList(s) : undefined},
    ];
  }
}
