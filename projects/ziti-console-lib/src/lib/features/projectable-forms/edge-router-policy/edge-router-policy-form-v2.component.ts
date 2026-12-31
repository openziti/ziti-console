import {Component} from '@angular/core';
import {MatDialogRef} from '@angular/material/dialog';
import {isEqual} from 'lodash';
import {EdgeRouterPolicyFormComponent} from './edge-router-policy-form.component';
import {FormSegment} from '../form-shell/form-segmented.component';
import {TokenMemo} from '../form-shell/token-memo';
import {AssociatedPager} from '../form-shell/associated-pager';
import {attributeFetcher} from '../form-shell/attribute-associated-fetcher';
import {presentIdentity} from '../form-shell/associated-present';
import {FormSummaryRow} from '../form-shell/form-summary.component';

// Beta redesign of the edge router policy form; logic is inherited, only the view differs.
@Component({
    selector: 'lib-edge-router-policy-form-v2',
    templateUrl: './edge-router-policy-form-v2.component.html',
    styleUrls: ['./edge-router-policy-form.component.scss', './edge-router-policy-form-v2.component.scss'],
    providers: [
        {
            provide: MatDialogRef,
            useValue: {}
        }
    ],
    standalone: false
})
export class EdgeRouterPolicyFormV2Component extends EdgeRouterPolicyFormComponent {
  readonly attributeTone = (token: string): 'green' | 'blue' => (token.startsWith('@') ? 'green' : 'blue');
  readonly normalizeAttribute = (raw: string): string => {
    const value = (raw ?? '').trim();
    return !value || value.startsWith('@') || value.startsWith('#') ? value : `#${value}`;
  };

  private readonly memo = new TokenMemo();

  // Role-matched entities load 5 at a time from the controller, after the picked names.
  readonly edgeRoutersPager = new AssociatedPager(attributeFetcher({
    zitiService: this.zitiService, type: 'edge-routers',
    roles: () => this.selectedEdgeRouterRoleAttributes, named: () => this.selectedEdgeRouterNamedAttributes, semantic: () => this.formData?.semantic,
  }));
  readonly identitiesPager = new AssociatedPager(attributeFetcher({
    zitiService: this.zitiService, type: 'identities',
    roles: () => this.selectedIdentityRoleAttributes, named: () => this.selectedIdentityNamedAttributes, semantic: () => this.formData?.semantic,
  }));

  override updateAssociations() {
    this.edgeRoutersPager.reset();
    this.identitiesPager.reset();
  }

  readonly presentIdentity = presentIdentity;

  openEdgeRouter = (r: any) => this.router?.navigate(['/routers/' + r?.id]);
  openIdentity = (i: any) => this.router?.navigate(['/identities/' + i?.id]);

  // The selected attribute lists are filled asynchronously after load; until then fall back to the saved roles.
  private attributesReady = false;

  override initSelectedAttributes() {
    super.initSelectedAttributes();
    this.attributesReady = true;
  }

  private tokens(id: string, roles: any[], named: any[]): string[] {
    const r = roles || [];
    const n = (named || []).filter(Boolean);
    return this.memo.get(id, r.join('\u0000') + '\u0001' + n.join('\u0000'), () => [...r.map(x => '#' + x), ...n.map(x => '@' + x)]);
  }

  private static split(tokens: string[]): {roles: string[]; named: string[]} {
    const list = tokens || [];
    return {
      roles: list.filter(t => !t.startsWith('@')).map(t => t.replace(/^#/, '')),
      named: list.filter(t => t.startsWith('@')).map(t => t.slice(1)),
    };
  }

  get edgeRouterTokens(): string[] { return this.tokens('er', this.selectedEdgeRouterRoleAttributes, this.selectedEdgeRouterNamedAttributes); }
  get edgeRouterSuggestions(): string[] { return this.tokens('erSug', this.svc.edgeRouterRoleAttributes, this.svc.edgeRouterNamedAttributes); }
  get identityTokens(): string[] { return this.tokens('identity', this.selectedIdentityRoleAttributes, this.selectedIdentityNamedAttributes); }
  get identitySuggestions(): string[] { return this.tokens('identitySug', this.svc.identityRoleAttributes, this.svc.identityNamedAttributes); }

  onEdgeRouterTokensChange(tokens: string[]) {
    const {roles, named} = EdgeRouterPolicyFormV2Component.split(tokens);
    this.selectedEdgeRouterRoleAttributes = roles;
    this.selectedEdgeRouterNamedAttributes = named;
    this.edgeRoutersPager.reset();
  }

  onIdentityTokensChange(tokens: string[]) {
    const {roles, named} = EdgeRouterPolicyFormV2Component.split(tokens);
    this.selectedIdentityRoleAttributes = roles;
    this.selectedIdentityNamedAttributes = named;
    this.identitiesPager.reset();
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
    const idToName = (nameToId: any) => Object.entries(nameToId || {}).reduce((acc: any, [name, id]) => (acc[id as string] = name, acc), {});
    // Saved roles hold '#role' and '@id'; map the ids back to names so they compare with the live selection.
    const savedTokens = (roles: string[], nameToId: any): string[] => {
      const byId = idToName(nameToId);
      return (roles || []).map((r) => r.startsWith('@') ? (byId[r.slice(1)] ? '@' + byId[r.slice(1)] : '') : r).filter(Boolean);
    };
    const liveTokens = (roles: string[], named: string[], saved: string[]): string[] =>
      this.attributesReady ? [...(roles || []).map((x) => '#' + x), ...(named || []).filter(Boolean).map((x) => '@' + x)] : saved;
    const tagList = (o: any) => Object.entries(o?.tags || {}).map(([k, v]) => (v === '' || v == null ? k : `${k}: ${v}`));
    const attrRow = (label: string, selRoles: string[], selNamed: string[], roles: string[], nameToId: any): FormSummaryRow => {
      const saved = savedTokens(roles, nameToId);
      return {label, value: '', list: liveTokens(selRoles, selNamed, saved), savedList: s ? saved : undefined};
    };
    return [
      {label: 'Name', value: d.name || '-', saved: s ? (s.name || '-') : undefined},
      {label: 'Semantic', value: d.semantic || '-', saved: s ? (s.semantic || '-') : undefined},
      attrRow('Edge router attributes', this.selectedEdgeRouterRoleAttributes, this.selectedEdgeRouterNamedAttributes, s ? s.edgeRouterRoles : d.edgeRouterRoles, this.svc.edgeRouterNamedAttributesMap),
      attrRow('Identity attributes', this.selectedIdentityRoleAttributes, this.selectedIdentityNamedAttributes, s ? s.identityRoles : d.identityRoles, this.svc.identityNamedAttributesMap),
      {label: 'Custom Tags', value: '', list: tagList(d), savedList: s ? tagList(s) : undefined},
    ];
  }
}
