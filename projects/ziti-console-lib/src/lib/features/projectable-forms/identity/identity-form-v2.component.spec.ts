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

import {IdentityFormV2Component} from './identity-form-v2.component';

describe('IdentityFormV2Component summary rows', () => {
    const build = (over: any = {}) => {
        // only the fields the summary reads are set, so the form is built without its injected services
        const form: any = Object.create(IdentityFormV2Component.prototype);
        Object.assign(form, {
            extService: {showPermissions: true},
            formData: {id: 'i1', name: 'a', isAdmin: false},
            initData: {id: 'i1', name: 'a', isAdmin: false},
            enrollmentType: 'ott',
            enrollmentOptions: [{value: 'ott', label: 'One-time token'}],
            precedenceOptions: [{value: 'default', label: 'Default'}],
            authPolicies: [],
            cas: [],
            ...over,
        });
        return form;
    };
    const row = (form: any, label: string) => form.summaryRows.find((r) => r.label === label);

    it('shows Access level and Permissions instead of Admin where access levels are offered', () => {
        const rows = build().summaryRows.map((r) => r.label);
        expect(rows).toContain('Access level');
        expect(rows).toContain('Permissions');
        expect(rows).not.toContain('Admin');
    });

    it('keeps the Admin row where access levels are not offered', () => {
        const rows = build({extService: {}}).summaryRows.map((r) => r.label);
        expect(rows).toContain('Admin');
        expect(rows).not.toContain('Access level');
    });

    it('compares the access level with the saved one', () => {
        const form = build({formData: {id: 'i1', name: 'a', isAdmin: false, permissions: ['admin_readonly']}});
        expect(row(form, 'Access level')).toEqual(jasmine.objectContaining({value: 'Read-only admin', saved: '-'}));
    });

    it('lists the permission entries against the saved ones, leaving out the admin entries', () => {
        const form = build({
            formData: {id: 'i1', name: 'a', permissions: ['identity.read', 'service']},
            initData: {id: 'i1', name: 'a', permissions: ['admin_readonly', 'identity.read']},
        });
        expect(row(form, 'Permissions')).toEqual(jasmine.objectContaining({list: ['identity.read', 'service'], savedList: ['identity.read']}));
    });

    it('has nothing saved to compare against for a new identity', () => {
        const form = build({formData: {name: 'a', isAdmin: false, permissions: ['service']}, initData: {}});
        expect(row(form, 'Permissions').savedList).toBeUndefined();
        expect(row(form, 'Access level').saved).toBeUndefined();
    });

    it('returns the same rows array until something changes', () => {
        const form = build();
        expect(form.summaryRows).toBe(form.summaryRows);
    });
});
