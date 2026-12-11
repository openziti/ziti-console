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

import {accessLevelOf, grantedResourceCount, grantLabel, parsePermissions, serializePermissions} from './identity-permissions';

describe('identity permissions', () => {
    it('works out the access level from isAdmin and the permissions list', () => {
        expect(accessLevelOf(true, [])).toBe('admin');
        expect(accessLevelOf(false, ['admin'])).toBe('admin');
        expect(accessLevelOf(false, ['admin_readonly'])).toBe('readonly');
        expect(accessLevelOf(false, ['identity.read'])).toBe('custom');
        expect(accessLevelOf(false, undefined)).toBeNull();
    });

    it('reads a bare entity as every action and "<entity>.<action>" as that action only', () => {
        const {grants} = parsePermissions(['service', 'identity.read', 'identity.update']);
        expect(grants['service']).toEqual(['read', 'create', 'update', 'delete']);
        expect(grants['identity']).toEqual(['read', 'update']);
    });

    it('keeps tokens it does not know and ignores the admin tokens', () => {
        const {grants, extras} = parsePermissions(['admin_readonly', 'future-entity.read', 'config.purge', 'config.read']);
        expect(extras).toEqual(['future-entity.read', 'config.purge']);
        expect(grants['config']).toEqual(['read']);
    });

    it('writes all four actions as the bare entity and anything less as one token per action', () => {
        const tokens = serializePermissions({
            service: ['delete', 'read', 'create', 'update'],
            identity: ['update', 'read'],
        }, ['future-entity.read']);
        expect(tokens).toEqual(['identity.read', 'identity.update', 'service', 'future-entity.read']);
    });

    it('round-trips a permissions list in catalog order', () => {
        const original = ['identity.read', 'service', 'config.read'];
        const {grants, extras} = parsePermissions(original);
        expect(serializePermissions(grants, extras)).toEqual(original);
    });

    it('counts resources with at least one action, and labels the grant', () => {
        expect(grantedResourceCount({identity: ['read'], service: [], config: ['read', 'update']})).toBe(2);
        expect(grantLabel(['read'])).toBe('View only');
        expect(grantLabel(['read', 'create', 'update', 'delete'])).toBe('Full access');
        expect(grantLabel(['update', 'read'])).toBe('Read, Update');
    });
});
