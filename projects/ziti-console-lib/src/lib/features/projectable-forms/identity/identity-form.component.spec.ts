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

import {of} from 'rxjs';
import {IdentityFormComponent} from './identity-form.component';

describe('IdentityFormComponent access level', () => {
    let form: any;
    let dialogForm: { open: jasmine.Spy };

    const setup = (over: any = {}) => {
        dialogForm = {open: jasmine.createSpy('open').and.returnValue({afterClosed: () => of(undefined)})};
        // only the fields the access-level logic reads are set, so the form is built without its injected services
        form = Object.create(IdentityFormComponent.prototype);
        Object.assign(form, {
            extService: {showPermissions: true},
            formData: {name: 'a', isAdmin: false},
            initData: {name: 'a', isAdmin: false},
            dialogForm,
            entityType: 'identities',
            managementPermissions: {useStrictReadonlyFormUi: () => false},
            ...over,
        });
    };

    beforeEach(() => setup());

    it('only offers access levels where the extension service allows it', () => {
        expect(form.showPermissions).toBeTrue();
        form.extService = {};
        expect(form.showPermissions).toBeFalse();
        form.extService = undefined;
        expect(form.showPermissions).toBeFalse();
    });

    it('works out the access level from isAdmin and permissions', () => {
        expect(form.accessLevel).toBeNull();
        form.formData = {isAdmin: true};
        expect(form.accessLevel).toBe('admin');
        form.formData = {isAdmin: false, permissions: ['admin_readonly']};
        expect(form.accessLevel).toBe('readonly');
        form.formData = {isAdmin: false, permissions: ['service']};
        expect(form.accessLevel).toBe('custom');
    });

    it('full admin sets isAdmin and leaves no permissions field when none existed', () => {
        form.formData.permissions = ['service'];
        form.chooseAccess('admin');
        expect(form.formData.isAdmin).toBeTrue();
        expect('permissions' in form.formData).toBeFalse();
    });

    it('full admin clears a saved permissions list with an empty list, so the change is sent', () => {
        form.initData.permissions = ['service'];
        form.formData.permissions = ['service'];
        form.chooseAccess('admin');
        expect(form.formData.permissions).toEqual([]);
    });

    it('read-only admin turns isAdmin off and writes admin_readonly', () => {
        form.formData.isAdmin = true;
        form.chooseAccess('readonly');
        expect(form.formData.isAdmin).toBeFalse();
        expect(form.formData.permissions).toEqual(['admin_readonly']);
    });

    it('changes nothing when the form is read only', () => {
        form.managementPermissions = {useStrictReadonlyFormUi: () => true};
        form.chooseAccess('readonly');
        form.chooseAccess('custom');
        expect(form.formData.permissions).toBeUndefined();
        expect(dialogForm.open).not.toHaveBeenCalled();
    });

    it('custom access opens the modal and applies the chosen permissions', () => {
        dialogForm.open.and.returnValue({afterClosed: () => of(['identity.read', 'service'])});
        form.formData.isAdmin = true;
        form.chooseAccess('custom');
        expect(dialogForm.open.calls.mostRecent().args[1].data).toEqual({permissions: []});
        expect(form.formData.isAdmin).toBeFalse();
        expect(form.formData.permissions).toEqual(['identity.read', 'service']);
    });

    it('custom access starts the modal from the current grants, and a cancel changes nothing', () => {
        form.formData.permissions = ['config.read'];
        form.chooseAccess('custom');
        expect(dialogForm.open.calls.mostRecent().args[1].data).toEqual({permissions: ['config.read']});
        expect(form.formData.permissions).toEqual(['config.read']);
    });

    it('shows isAdmin as a boolean and includes permissions in the API call preview', () => {
        form.formData = {name: 'a', isAdmin: false, permissions: ['service']};
        const data = form.apiData;
        expect(data.isAdmin).toBeFalse();
        expect(data.permissions).toEqual(['service']);
    });

    it('leaves the API call preview as it was where access levels are not offered', () => {
        form.extService = {};
        form.formData = {name: 'a', isAdmin: false, permissions: ['service']};
        const data = form.apiData;
        expect(data.isAdmin).toBe('');
        expect('permissions' in data).toBeFalse();
    });
});
