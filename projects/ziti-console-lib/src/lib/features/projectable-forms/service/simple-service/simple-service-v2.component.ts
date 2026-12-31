import {Component} from '@angular/core';
import {cloneDeep, isEqual} from 'lodash';
import {SimpleServiceComponent} from './simple-service.component';
import {CreationSummaryDialogV2Component} from '../../../creation-summary-dialog/creation-summary-dialog-v2.component';
import {FormSummaryRow} from '../../form-shell/form-summary.component';
import {YES_NO_SEGMENTS} from '../../form-shell/form-segmented.component';
import {RoleAttributeTokens} from '../../form-shell/role-attribute-tokens';
import {TokenMemo} from '../../form-shell/token-memo';

// Beta redesign of the simple service form; logic is inherited, only the view differs.
@Component({
    selector: 'lib-simple-service-v2',
    templateUrl: './simple-service-v2.component.html',
    styleUrls: ['./simple-service.component.scss', './simple-service-v2.component.scss'],
    standalone: false
})
export class SimpleServiceV2Component extends SimpleServiceComponent {
  // Beta form uses the reskinned creation-summary dialog.
  protected override summaryDialogComponent = CreationSummaryDialogV2Component;
  readonly yesNo = YES_NO_SEGMENTS;

  readonly serviceTokens = new RoleAttributeTokens(() => this.serviceApiData?.roleAttributes, () => this.serviceRoleAttributes, (roles) => (this.serviceApiData.roleAttributes = roles));

  readonly attributeTone = (token: string): 'green' | 'blue' => (token.startsWith('@') ? 'green' : 'blue');
  readonly normalizeAttribute = (raw: string): string => {
    const value = (raw ?? '').trim();
    return !value || value.startsWith('@') || value.startsWith('#') ? value : `#${value}`;
  };

  private readonly tokenMemo = new TokenMemo();

  private asTokens(id: string, roles: any[], named: any[]): string[] {
    const r = roles || [];
    const n = named || [];
    return this.tokenMemo.get(id, r.join('\u0000') + '\u0001' + n.join('\u0000'), () => [...r.map((x) => '#' + x), ...n.map((x) => '@' + x)]);
  }

  get dialTokens(): string[] { return this.asTokens('dial', this.dialPolicyRoleAttributes, this.dialPolicyNamedAttributes); }
  get bindTokens(): string[] { return this.asTokens('bind', this.bindPolicyRoleAttributes, this.bindPolicyNamedAttributes); }
  get identitySuggestions(): string[] { return this.asTokens('idnSug', this.identityRoleAttributes, this.identityNamedAttributes); }

  private static split(tokens: string[]): {roles: string[]; named: string[]} {
    const list = tokens || [];
    return {
      roles: list.filter((t) => !t.startsWith('@')).map((t) => t.replace(/^#/, '')),
      named: list.filter((t) => t.startsWith('@')).map((t) => t.slice(1)),
    };
  }

  onDialTokensChange(tokens: string[]) {
    const {roles, named} = SimpleServiceV2Component.split(tokens);
    this.dialPolicyRoleAttributes = roles as any;
    this.dialPolicyNamedAttributes = named as any;
    this.validateDialIdentities();
  }

  onBindTokensChange(tokens: string[]) {
    const {roles, named} = SimpleServiceV2Component.split(tokens);
    this.bindPolicyRoleAttributes = roles as any;
    this.bindPolicyNamedAttributes = named as any;
    this.validateBindIdentities();
  }

  // Identity attribute picks as saved, for the summary (the base keeps only the policy documents).
  private savedIdentities = {dial: [] as string[], bind: [] as string[]};

  override setInitData() {
    super.setInitData();
    this.savedIdentities = {dial: this.identityTokens('dial'), bind: this.identityTokens('bind')};
  }

  private identityTokens(policy: 'dial' | 'bind'): string[] {
    const roles = policy === 'dial' ? this.dialPolicyRoleAttributes : this.bindPolicyRoleAttributes;
    const named = policy === 'dial' ? this.dialPolicyNamedAttributes : this.bindPolicyNamedAttributes;
    return [...(roles || []).map((r) => '#' + r), ...(named || []).map((n) => '@' + n)];
  }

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
    const saved = this.isEdit;
    const hashed = (attrs: string[]) => (attrs || []).map((a) => '#' + a);
    const dash = (v: any) => (v === undefined || v === null || v === '' ? '-' : v);
    const sdk = (on: boolean, v: any) => (on ? 'SDK only' : dash(v));
    const intercept = this.interceptConfigApiData?.data;
    const host = this.hostConfigApiData?.data;
    const initIntercept = this.initInterceptConfigApiData?.data;
    const initHost = this.initHostConfigApiData?.data;
    const initPort = cloneDeep(initIntercept?.portRanges?.[0]?.high);
    return [
      {label: 'Name', value: dash(this.serviceApiData?.name), saved: saved ? dash(this.initServiceApiData?.name) : undefined},
      {label: 'Attributes', value: '', list: hashed(this.serviceApiData?.roleAttributes), savedList: saved ? hashed(this.initServiceApiData?.roleAttributes) : undefined},
      {label: 'Dial identities', value: '', list: this.identityTokens('dial'), savedList: saved ? this.savedIdentities.dial : undefined},
      {label: 'Access address', value: sdk(this.sdkOnlyDial, intercept?.addresses?.[0]), saved: saved ? dash(initIntercept?.addresses?.[0]) : undefined},
      {label: 'Access port', value: sdk(this.sdkOnlyDial, this.interceptPort), saved: saved ? dash(initPort) : undefined},
      {label: 'Bind identities', value: '', list: this.identityTokens('bind'), savedList: saved ? this.savedIdentities.bind : undefined},
      {label: 'Host address', value: sdk(this.sdkOnlyBind, host?.address), saved: saved ? dash(initHost?.address) : undefined},
      {label: 'Host port', value: sdk(this.sdkOnlyBind, host?.port), saved: saved ? dash(initHost?.port) : undefined},
    ];
  }
}
