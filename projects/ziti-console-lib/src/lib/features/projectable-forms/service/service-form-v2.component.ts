import {RoleAttributeTokens} from '../form-shell/role-attribute-tokens';
import {YES_NO_SEGMENTS} from '../form-shell/form-segmented.component';
import {Component, Input} from '@angular/core';
import {MatDialogRef} from '@angular/material/dialog';
import {isEqual} from 'lodash';
import {ServiceFormComponent} from './service-form.component';
import {FormSegment} from '../form-shell/form-segmented.component';
import {AssociatedPager} from '../form-shell/associated-pager';
import {PresentedItem} from '../form-shell/form-associated-group.component';
import {FormSummaryRow} from '../form-shell/form-summary.component';
import {URLS} from '../../../urls';

// Beta redesign of the service form; logic is inherited, only the view differs.
@Component({
    selector: 'lib-service-form-v2',
    templateUrl: './service-form-v2.component.html',
    styleUrls: ['./service-form.component.scss', './service-form-v2.component.scss'],
    providers: [
        {
            provide: MatDialogRef,
            useValue: {}
        }
    ],
    standalone: false
})
export class ServiceFormV2Component extends ServiceFormComponent {
  // A host that shows other tabs (metrics, events...) hides the Form/JSON toggle and Save while one is open.
  @Input() hideHeaderActions = false;

  readonly roleTokens = new RoleAttributeTokens(() => this.formData?.roleAttributes, () => this.serviceRoleAttributes, (roles) => (this.formData.roleAttributes = roles));

  readonly yesNo = YES_NO_SEGMENTS;

  // Associated lists load 5 at a time from the controller; fetched pages stay cached until the service reloads.
  readonly policiesPager = new AssociatedPager((page, size, search) => this.fetchSubdata('service-policies', 'name', page, size, search));
  readonly terminatorsPager = new AssociatedPager((page, size, search) => this.fetchSubdata('terminators', 'service.name', page, size, search,
    (t) => ({...t, name: `${t.binding}: ${t.address}`})));

  private async fetchSubdata(dataType: string, filterColumn: string, page: number, size: number, search: string, label = (i: any) => i) {
    const filters: any[] = search
      ? [{columnId: filterColumn, value: search.replace(/["\\]/g, '\\$&'), label: search, filterName: 'Name', type: 'TEXTINPUT', verb: 'icontains'}]
      : [];
    const paging = {...this.zitiService.DEFAULT_PAGING, page, total: size, noSearch: filters.length === 0};
    const result: any = await this.zitiService.getSubdata('services', this.formData.id, dataType, paging, undefined, filters);
    const items = (result?.data || []).map(label);
    return {items, total: result?.meta?.pagination?.totalCount ?? items.length};
  }

  override ngOnInit(): void {
    this.svc.cleanupCreatedConfigs = true;
    super.ngOnInit();
  }

  override ngOnDestroy(): void {
    this.svc.discardCreatedConfigs();
    this.svc.cleanupCreatedConfigs = false;
    super.ngOnDestroy();
  }

  // The config name does not depend on the type, so it survives a type change.
  override configTypeChanged($event) {
    const name = this.svc.newConfigName;
    super.configTypeChanged($event);
    this.svc.newConfigName = name;
  }

  override entityUpdated() {
    super.entityUpdated();
    this.policiesPager.reset();
    this.terminatorsPager.reset();
  }

  // Creating a service steps back to the service types; editing goes back to the list.
  override headerActionRequested(action) {
    if (action?.name === 'close' && !this.formData?.id) {
      this.resetForm();
      this.router.navigateByUrl(URLS.ZITI_SERVICE_SELECT);
      return;
    }
    super.headerActionRequested(action);
  }

  openPolicy(policy: any) {
    this.router.navigate(['/service-policies/' + policy?.id]);
  }

  openTerminator(terminator: any) {
    this.router.navigate(['/terminators/' + terminator?.id]);
  }

  // Each associated list shows what the row is: the config's type, the policy's Dial/Bind, the
  // terminator's address, router and protocol. The badge kind drives its colour in the group.
  readonly presentConfig = (c: any): PresentedItem => {
    const type = this.configTypeName(c);
    return {label: c?.name ?? String(c), badge: type ? {text: type, kind: 'type'} : undefined};
  };

  readonly presentPolicy = (p: any): PresentedItem => {
    const name = p?.name ?? String(p);
    const type = p?.type ? String(p.type) : '';
    return type ? {label: name, badge: {text: type, kind: type.toLowerCase() === 'bind' ? 'bind' : 'dial'}} : {label: name};
  };

  readonly presentTerminator = (t: any): PresentedItem => {
    const binding = t?.binding ? String(t.binding) : '';
    const router = t?.routerName || t?.router?.name || '';
    return {
      label: t?.address ?? t?.name ?? String(t),
      mono: true,
      meta: router || undefined,
      badge: binding ? {text: binding, kind: 'proto'} : undefined,
    };
  };

  private configTypeName(c: any): string {
    const type = (this.svc?.configTypes || []).find((x: any) => x?.id === c?.configTypeId);
    return type?.name || c?.configType?.name || '';
  }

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
    const strategy = (id: string) => this.strategies.find((x) => x.id === id)?.label || '-';
    const yesNo = (v: any) => (v ? 'Yes' : 'No');
    const hashed = (attrs: string[]) => (attrs || []).map((a) => '#' + a);
    const tagList = (o: any) => Object.entries(o?.tags || {}).map(([k, v]) => (v === '' || v == null ? k : `${k}: ${v}`));
    return [
      {label: 'Name', value: d.name || '-', saved: s ? (s.name || '-') : undefined},
      {label: 'Attributes', value: '', list: hashed(d.roleAttributes), savedList: s ? hashed(s.roleAttributes) : undefined},
      {label: 'Terminator Strategy', value: strategy(d.terminatorStrategy), saved: s ? strategy(s.terminatorStrategy) : undefined},
      {label: 'Encryption', value: yesNo(d.encryptionRequired), tone: d.encryptionRequired ? 'primary' : 'muted', saved: s ? yesNo(s.encryptionRequired) : undefined},
      {label: 'Max Idle Time', value: d.maxIdleTimeMillis || 0, saved: s ? (s.maxIdleTimeMillis || 0) : undefined},
      {label: 'Custom Tags', value: '', list: tagList(d), savedList: s ? tagList(s) : undefined},
    ];
  }
}
