// Identity permissions: strings are "admin", "admin_readonly", "<entity>" (every action) or "<entity>.<action>".
export type PermissionAction = 'read' | 'create' | 'update' | 'delete';
export type AccessLevel = 'admin' | 'readonly' | 'custom' | null;
export type PermissionGrants = Record<string, PermissionAction[]>;

export const PERMISSION_ACTIONS: PermissionAction[] = ['read', 'create', 'update', 'delete'];

export interface PermissionResource {
  key: string;
  label: string;
}

export interface PermissionGroup {
  label: string;
  resources: PermissionResource[];
}

// Entity keys match the controller permission keys used by ManagementPermissionsService.
export const PERMISSION_GROUPS: PermissionGroup[] = [
  {label: 'Core components', resources: [
    {key: 'identity', label: 'Identities'},
    {key: 'service', label: 'Services'},
    {key: 'router', label: 'Routers'},
    {key: 'terminator', label: 'Terminators'},
  ]},
  {label: 'Access rules', resources: [
    {key: 'service-policy', label: 'Service policies'},
    {key: 'edge-router-policy', label: 'Edge router policies'},
    {key: 'service-edge-router-policy', label: 'Service / edge router policies'},
    {key: 'posture-check', label: 'Posture checks'},
  ]},
  {label: 'Authentication', resources: [
    {key: 'auth-policy', label: 'Authentication policies'},
    {key: 'external-jwt-signer', label: 'JWT signers'},
    {key: 'ca', label: 'Certificate authorities'},
    {key: 'enrollment', label: 'Enrollments'},
  ]},
  {label: 'Management', resources: [
    {key: 'config', label: 'Configurations'},
    {key: 'config-type', label: 'Config types'},
    {key: 'ops', label: 'Sessions'},
  ]},
];

export const PERMISSION_RESOURCES: PermissionResource[] = PERMISSION_GROUPS.reduce((all, group) => all.concat(group.resources), [] as PermissionResource[]);

const ADMIN_TOKENS = ['admin', 'admin_readonly'];

export function accessLevelOf(isAdmin: boolean, permissions: string[] | undefined): AccessLevel {
  const tokens = permissions || [];
  if (isAdmin || tokens.includes('admin')) {
    return 'admin';
  }
  if (tokens.includes('admin_readonly')) {
    return 'readonly';
  }
  return tokens.length ? 'custom' : null;
}

// Grants per known entity, plus any tokens that are not a known entity (kept as they are when saving).
export function parsePermissions(permissions: string[] | undefined): {grants: PermissionGrants; extras: string[]} {
  const grants: PermissionGrants = {};
  const extras: string[] = [];
  (permissions || []).forEach((token) => {
    if (ADMIN_TOKENS.includes(token)) {
      return;
    }
    const [entity, action] = token.split('.');
    const known = PERMISSION_RESOURCES.some((r) => r.key === entity);
    if (known && !action) {
      grants[entity] = [...PERMISSION_ACTIONS];
    } else if (known && PERMISSION_ACTIONS.includes(action as PermissionAction)) {
      const current = grants[entity] || [];
      grants[entity] = current.includes(action as PermissionAction) ? current : [...current, action as PermissionAction];
    } else {
      extras.push(token);
    }
  });
  return {grants, extras};
}

// All four actions collapse to the bare entity; otherwise one "<entity>.<action>" per action.
export function serializePermissions(grants: PermissionGrants, extras: string[] = []): string[] {
  const tokens: string[] = [];
  PERMISSION_RESOURCES.forEach(({key}) => {
    const actions = PERMISSION_ACTIONS.filter((a) => (grants[key] || []).includes(a));
    if (actions.length === PERMISSION_ACTIONS.length) {
      tokens.push(key);
    } else {
      actions.forEach((a) => tokens.push(`${key}.${a}`));
    }
  });
  return [...tokens, ...extras];
}

export function grantedResourceCount(grants: PermissionGrants): number {
  return PERMISSION_RESOURCES.filter(({key}) => (grants[key] || []).length > 0).length;
}

export function grantLabel(actions: PermissionAction[]): string {
  if (actions.length === PERMISSION_ACTIONS.length) {
    return 'Full access';
  }
  if (actions.length === 1 && actions[0] === 'read') {
    return 'View only';
  }
  return PERMISSION_ACTIONS.filter((a) => actions.includes(a)).map((a) => a.charAt(0).toUpperCase() + a.slice(1)).join(', ');
}
