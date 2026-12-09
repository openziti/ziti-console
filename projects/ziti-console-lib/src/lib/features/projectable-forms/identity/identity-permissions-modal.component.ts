import {Component, Inject} from '@angular/core';
import {MAT_DIALOG_DATA, MatDialogRef} from '@angular/material/dialog';
import {
  grantedResourceCount,
  grantLabel,
  parsePermissions,
  PERMISSION_ACTIONS,
  PERMISSION_GROUPS,
  PERMISSION_RESOURCES,
  PermissionAction,
  PermissionGrants,
  serializePermissions,
} from './identity-permissions';

// Custom access editor: pick actions per resource type; closes with the permissions list, or nothing on cancel.
@Component({
    selector: 'lib-identity-permissions-modal',
    templateUrl: './identity-permissions-modal.component.html',
    styleUrls: ['./identity-permissions-modal.component.scss'],
    standalone: false
})
export class IdentityPermissionsModalComponent {
  readonly actions = PERMISSION_ACTIONS;
  readonly total = PERMISSION_RESOURCES.length;

  grants: PermissionGrants;
  query = '';
  private extras: string[];

  constructor(
    private dialogRef: MatDialogRef<IdentityPermissionsModalComponent, string[]>,
    @Inject(MAT_DIALOG_DATA) data: {permissions: string[]},
  ) {
    const parsed = parsePermissions(data?.permissions);
    this.grants = parsed.grants;
    this.extras = parsed.extras;
  }

  get granted(): number { return grantedResourceCount(this.grants); }

  get visibleGroups() {
    const q = this.query.trim().toLowerCase();
    return PERMISSION_GROUPS
      .map((group) => ({label: group.label, resources: group.resources.filter((r) => !q || `${r.label} ${r.key}`.toLowerCase().includes(q))}))
      .filter((group) => group.resources.length > 0);
  }

  get matches(): number { return this.visibleGroups.reduce((n, g) => n + g.resources.length, 0); }

  // Escape clears the search first; only an empty search lets Escape close the dialog.
  clearQuery(event?: Event) {
    if (this.query) {
      event?.stopPropagation();
      this.query = '';
    }
  }

  get summary(): {label: string; grant: string}[] {
    return PERMISSION_RESOURCES
      .filter(({key}) => (this.grants[key] || []).length > 0)
      .map(({key, label}) => ({label, grant: grantLabel(this.grants[key])}));
  }

  isOn(key: string, action: PermissionAction): boolean {
    return (this.grants[key] || []).includes(action);
  }

  allState(key: string): 'all' | 'some' | 'none' {
    const count = (this.grants[key] || []).length;
    return count === 0 ? 'none' : count === this.actions.length ? 'all' : 'some';
  }

  toggle(key: string, action: PermissionAction) {
    const current = this.grants[key] || [];
    this.grants = {...this.grants, [key]: current.includes(action) ? current.filter((a) => a !== action) : [...current, action]};
  }

  // Quick actions for the whole list: read access everywhere, or nothing.
  setEverything(actions: PermissionAction[]) {
    this.grants = PERMISSION_RESOURCES.reduce((all, {key}) => ({...all, [key]: [...actions]}), {} as PermissionGrants);
  }

  toggleAll(key: string) {
    this.grants = {...this.grants, [key]: this.allState(key) === 'all' ? [] : [...this.actions]};
  }

  apply() {
    this.dialogRef.close(serializePermissions(this.grants, this.extras));
  }

  cancel() {
    this.dialogRef.close();
  }
}
