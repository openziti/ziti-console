import {PresentedItem} from './form-associated-group.component';

// Shared "present" mappers for associated-entity lists, so each form shows the same badges.

// An identity's kind (Device / User / Service / Router) reads as a neutral grey badge.
export function presentIdentity(i: any): PresentedItem {
  const type = i?.typeId || i?.type?.name || i?.type || '';
  return type ? {label: i?.name ?? String(i), badge: {text: String(type), kind: 'type'}} : {label: i?.name ?? String(i)};
}

// A posture check's kind (MAC / OS / Process / Domain / MFA) reads as a neutral grey badge.
export function presentPostureCheck(p: any): PresentedItem {
  const type = p?.typeId ? String(p.typeId) : '';
  return type ? {label: p?.name ?? String(p), badge: {text: type, kind: 'type'}} : {label: p?.name ?? String(p)};
}
