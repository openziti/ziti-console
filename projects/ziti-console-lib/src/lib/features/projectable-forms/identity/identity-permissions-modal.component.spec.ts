/*
    Copyright NetFoundry Inc.

    Licensed under the Apache License, Version 2.0 (the "License");
    you may not use this file except in compliance with the License.
    You may obtain a copy of the License at

    https://www.apache.org/licenses/LICENSE-2.0

    Unless required by applicable law or agreed to in writing, software
    distributed under the License is distributed on an "AS IS" BASIS,
    WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
    See the License for the specific language governing permissions and
    limitations under the License.
*/

import {IdentityPermissionsModalComponent} from './identity-permissions-modal.component';

describe('IdentityPermissionsModalComponent', () => {
    let dialogRef: { close: jasmine.Spy };
    const modal = (permissions: string[] = []) => new IdentityPermissionsModalComponent(dialogRef as any, {permissions});

    beforeEach(() => {
        dialogRef = {close: jasmine.createSpy('close')};
    });

    it('starts from the given permissions and counts the resource types that have a grant', () => {
        const m = modal(['identity.read', 'service']);
        expect(m.isOn('identity', 'read')).toBeTrue();
        expect(m.isOn('identity', 'update')).toBeFalse();
        expect(m.allState('service')).toBe('all');
        expect(m.allState('identity')).toBe('some');
        expect(m.allState('router')).toBe('none');
        expect(m.granted).toBe(2);
    });

    it('toggles one action, and all actions of a row on and off', () => {
        const m = modal();
        m.toggle('config', 'read');
        expect(m.allState('config')).toBe('some');
        m.toggleAll('config');
        expect(m.allState('config')).toBe('all');
        m.toggleAll('config');
        expect(m.allState('config')).toBe('none');
    });

    it('filters the groups by label or key and drops groups with no match', () => {
        const m = modal();
        m.query = 'enroll';
        expect(m.visibleGroups.map((g) => g.label)).toEqual(['Authentication']);
        expect(m.matches).toBe(1);
        m.query = 'POLICIES';
        expect(m.matches).toBeGreaterThan(1);
        m.query = 'nothing-matches-this';
        expect(m.visibleGroups).toEqual([]);
    });

    it('clears the search on Escape and only then lets the event reach the dialog', () => {
        const m = modal();
        const event = jasmine.createSpyObj<Event>('event', ['stopPropagation']);
        m.query = 'serv';
        m.clearQuery(event);
        expect(m.query).toBe('');
        expect(event.stopPropagation).toHaveBeenCalledTimes(1);
        m.clearQuery(event);
        expect(event.stopPropagation).toHaveBeenCalledTimes(1);
    });

    it('sets every resource type to read access, or clears them all', () => {
        const m = modal(['service']);
        m.setEverything(['read']);
        expect(m.granted).toBe(m.total);
        expect(m.isOn('service', 'delete')).toBeFalse();
        m.setEverything([]);
        expect(m.granted).toBe(0);
    });

    it('summarises what is granted with a label per resource type', () => {
        const m = modal(['identity.read', 'service']);
        expect(m.summary).toEqual([
            {label: 'Identities', grant: 'View only'},
            {label: 'Services', grant: 'Full access'},
        ]);
    });

    it('applies the permissions list, keeping entries it does not know', () => {
        const m = modal(['future-entity.read', 'identity.read']);
        m.toggleAll('service');
        m.apply();
        expect(dialogRef.close).toHaveBeenCalledOnceWith(['identity.read', 'service', 'future-entity.read']);
    });

    it('closes with nothing on cancel', () => {
        modal(['identity.read']).cancel();
        expect(dialogRef.close).toHaveBeenCalledOnceWith();
    });
});
