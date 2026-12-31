import {RoleAttributeTokens} from '../form-shell/role-attribute-tokens';
import {YES_NO_SEGMENTS} from '../form-shell/form-segmented.component';
import {Component, Input} from '@angular/core';
import {MatDialogRef} from '@angular/material/dialog';
import {isEqual} from 'lodash';
import {EdgeRouterFormComponent} from './edge-router-form.component';
import {FormSegment} from '../form-shell/form-segmented.component';
import {FormSummaryRow} from '../form-shell/form-summary.component';
import {AssociatedPager} from '../form-shell/associated-pager';
import {presentIdentity} from '../form-shell/associated-present';

// Beta redesign of the edge router form; logic is inherited, only the view differs.
@Component({
    selector: 'lib-edge-router-form-v2',
    templateUrl: './edge-router-form-v2.component.html',
    styleUrls: ['./edge-router-form.component.scss', './edge-router-form-v2.component.scss'],
    providers: [
        {
            provide: MatDialogRef,
            useValue: {}
        }
    ],
    standalone: false
})
export class EdgeRouterFormV2Component extends EdgeRouterFormComponent {
  // A host that shows other tabs (metrics, events...) hides the Form/JSON toggle and Save while one is open.
  @Input() hideHeaderActions = false;

  readonly roleTokens = new RoleAttributeTokens(() => this.formData?.roleAttributes, () => this.edgeRouterRoleAttributes, (roles) => (this.formData.roleAttributes = roles));

  readonly yesNo = YES_NO_SEGMENTS;

  get advertiseAddresses(): string {
    return [this.formData?.supportedProtocols?.tls, this.formData?.supportedProtocols?.wss].filter((a) => !!a).join('\n');
  }

  // Associated lists load 5 at a time from the controller.
  readonly servicesPager = new AssociatedPager((page, size, search) => this.fetchAssociated('services', page, size, search));
  readonly identitiesPager = new AssociatedPager((page, size, search) => this.fetchAssociated('identities', page, size, search));

  readonly presentIdentity = presentIdentity;
  openService = (s: any) => this.router?.navigate(['/services/advanced/' + s?.id]);
  openIdentity = (i: any) => this.router?.navigate(['/identities/' + i?.id]);

  override getAssociatedEntities() {
    if (this.formData?.id) {
      this.servicesPager.reset();
      this.identitiesPager.reset();
    }
  }

  private async fetchAssociated(type: string, page: number, size: number, search: string) {
    const filters: any[] = search
      ? [{columnId: 'name', value: search.replace(/["\\]/g, '\\$&'), label: search, filterName: 'Name', type: 'TEXTINPUT', verb: 'icontains'}]
      : [];
    const paging = {...this.zitiService.DEFAULT_PAGING, page, total: size, noSearch: filters.length === 0};
    const result: any = await this.zitiService.getSubdata('edge-routers', this.formData.id, type, paging, undefined, filters);
    const items = result?.data || [];
    return {items, total: result?.meta?.pagination?.totalCount ?? items.length};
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
    const hashed = (attrs: string[]) => (attrs || []).map((a) => '#' + a);
    const tagList = (o: any) => Object.entries(o?.tags || {}).map(([k, v]) => (v === '' || v == null ? k : `${k}: ${v}`));
    return [
      {label: 'Name', value: d.name || '-', saved: s ? (s.name || '-') : undefined},
      {label: 'Attributes', value: '', list: hashed(d.roleAttributes), savedList: s ? hashed(s.roleAttributes) : undefined},
      {label: 'Tunneler', value: yesNo(d.isTunnelerEnabled), tone: d.isTunnelerEnabled ? 'primary' : 'muted', saved: s ? yesNo(s.isTunnelerEnabled) : undefined},
      {label: 'Traversal', value: yesNo(!d.noTraversal), tone: !d.noTraversal ? 'primary' : 'muted', saved: s ? yesNo(!s.noTraversal) : undefined},
      {label: 'Custom Tags', value: '', list: tagList(d), savedList: s ? tagList(s) : undefined},
    ];
  }
}
