import {RoleAttributeTokens} from '../form-shell/role-attribute-tokens';
import {YES_NO_SEGMENTS} from '../form-shell/form-segmented.component';
import {Component} from '@angular/core';
import {isEqual} from 'lodash';
import {PostureCheckFormComponent} from './posture-check-form.component';
import {FormSegment} from '../form-shell/form-segmented.component';
import {FormSummaryRow} from '../form-shell/form-summary.component';

// Beta redesign of the posture check form; logic is inherited, only the view differs.
@Component({
    selector: 'lib-posture-check-form-v2',
    templateUrl: './posture-check-form-v2.component.html',
    styleUrls: ['./posture-check-form.component.scss', './posture-check-form-v2.component.scss'],
    standalone: false
})
export class PostureCheckFormV2Component extends PostureCheckFormComponent {
  readonly roleTokens = new RoleAttributeTokens(() => this.formData?.roleAttributes, () => this.pcRoleAttributes, (roles) => (this.formData.roleAttributes = roles));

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
    const typeName = (id: string) => (this.postureCheckTypes || []).find((t) => t.id === id)?.name || id || '-';
    const yesNo = (v: any) => (v ? 'Yes' : 'No');
    const hashed = (attrs: string[]) => (attrs || []).map((a) => '#' + a);
    const tagList = (o: any) => Object.entries(o?.tags || {}).map(([k, v]) => (v === '' || v == null ? k : `${k}: ${v}`));
    const osList = (list: any[]) => (list || []).map((os) => `${os.type}: ${(os.versions || []).join(', ') || 'any'}`);
    const processList = (list: any[]) => (list || []).map((p) => `${p.osType || '-'}: ${p.path || '-'}`);
    const rows: FormSummaryRow[] = [
      {label: 'Name', value: d.name || '-', saved: s ? (s.name || '-') : undefined},
      {label: 'Attributes', value: '', list: hashed(d.roleAttributes), savedList: s ? hashed(s.roleAttributes) : undefined},
      {label: 'Type', value: typeName(d.typeId), saved: s ? typeName(s.typeId) : undefined},
    ];
    switch (d.typeId) {
      case 'MAC':
        rows.push({label: 'MAC Addresses', value: '', list: d.macAddresses || [], savedList: s ? (s.macAddresses || []) : undefined});
        break;
      case 'DOMAIN':
        rows.push({label: 'Windows Domains', value: '', list: d.domains || [], savedList: s ? (s.domains || []) : undefined});
        break;
      case 'PROCESS':
        rows.push(
          {label: 'Operating System', value: d.process?.osType || '-', saved: s ? (s.process?.osType || '-') : undefined},
          {label: 'Path', value: d.process?.path || '-', saved: s ? (s.process?.path || '-') : undefined},
          {label: 'Binary Hashes', value: '', list: d.process?.hashes || [], savedList: s ? (s.process?.hashes || []) : undefined},
          {label: 'Signer Fingerprint', value: d.process?.signerFingerprint || '-', saved: s ? (s.process?.signerFingerprint || '-') : undefined},
        );
        break;
      case 'PROCESS_MULTI':
        rows.push(
          {label: 'Semantic', value: d.semantic || '-', saved: s ? (s.semantic || '-') : undefined},
          {label: 'Processes', value: '', list: processList(this.processMultiItems), savedList: s ? processList(s.processes) : undefined},
        );
        break;
      case 'MFA':
        rows.push(
          {label: 'Timeout (seconds)', value: d.timeoutSeconds ?? '-', saved: s ? (s.timeoutSeconds ?? '-') : undefined},
          {label: 'Require On Wake', value: yesNo(d.promptOnWake), tone: d.promptOnWake ? 'primary' : 'muted', saved: s ? yesNo(s.promptOnWake) : undefined},
          {label: 'Require On Unlock', value: yesNo(d.promptOnUnlock), tone: d.promptOnUnlock ? 'primary' : 'muted', saved: s ? yesNo(s.promptOnUnlock) : undefined},
        );
        break;
      case 'OS':
        rows.push({label: 'Operating Systems', value: '', list: osList(this.getOperatingSystemsData()), savedList: s ? osList(s.operatingSystems) : undefined});
        break;
    }
    rows.push({label: 'Custom Tags', value: '', list: tagList(d), savedList: s ? tagList(s) : undefined});
    return rows;
  }
}
