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

import {SimpleServiceComponent} from './simple-service.component';

// Regression cover for issue #1063. Built without the component's injected services:
// only the fields each method reads are set, and the downstream save calls are spied.
describe('SimpleServiceComponent', () => {
    let form: any;

    describe('deriving config/policy names on save', () => {
        const setup = () => {
            form = Object.create(SimpleServiceComponent.prototype);
            Object.assign(form, {
                // A mouse paste sets the name through ngModel but never fires keyup, so the
                // child names start empty - as they would after a paste.
                serviceApiData: {name: '  Pasted Svc  ', id: ''},
                interceptConfigApiData: {},
                hostConfigApiData: {},
                dialPolicyApiData: {},
                bindPolicyApiData: {},
            });
            form.canSaveByPermissions = jasmine.createSpy('canSaveByPermissions').and.returnValue(true);
            form.validate = jasmine.createSpy('validate').and.returnValue(true);
            form.checkNameConflicts = jasmine.createSpy('checkNameConflicts').and.returnValue(Promise.resolve(false));
            form.showSummary = jasmine.createSpy('showSummary').and.returnValue([]);
            form.saveInterceptConfig = jasmine.createSpy('saveInterceptConfig').and.returnValue(Promise.resolve());
            form.saveHostConfig = jasmine.createSpy('saveHostConfig').and.returnValue(Promise.resolve());
            form.saveService = jasmine.createSpy('saveService').and.returnValue(Promise.resolve());
            form.savePolicy = jasmine.createSpy('savePolicy').and.returnValue(Promise.resolve());
        };

        beforeEach(() => setup());

        it('derives the config and policy names from the trimmed service name even without a keyup', async () => {
            await form.save();
            expect(form.interceptConfigApiData.name).toBe('Pasted Svc-intercept-config');
            expect(form.hostConfigApiData.name).toBe('Pasted Svc-host-config');
            expect(form.dialPolicyApiData.name).toBe('Pasted Svc-dial-policy');
            expect(form.bindPolicyApiData.name).toBe('Pasted Svc-bind-policy');
        });
    });

    describe('creating vs updating a policy', () => {
        const setup = () => {
            form = Object.create(SimpleServiceComponent.prototype);
            Object.assign(form, {
                serviceId: 'svc-1',
                serviceApiData: {id: 'svc-1'},
                dialPolicyApiData: {name: 'svc-dial-policy'},
                bindPolicyApiData: {name: 'svc-bind-policy'},
                dialPolicyRoleAttributes: [],
                dialPolicyNamedAttributes: [],
                bindPolicyRoleAttributes: [],
                bindPolicyNamedAttributes: [],
                identitiesNameIdMap: {},
                dialIncrement: -1,
                bindIncrement: -1,
                sdkOnlyDial: false,
                sdkOnlyBind: false,
            });
            form.saveEntity = jasmine.createSpy('saveEntity').and.returnValue(Promise.resolve({}));
            form.updateEntity = jasmine.createSpy('updateEntity').and.returnValue(Promise.resolve({}));
        };

        const summary = () => [{entities: [{}]}, {entities: [{}]}, {entities: [{}, {}]}];

        beforeEach(() => setup());

        it('creates (POSTs) a policy the existing service is missing, rather than patching an undefined id', async () => {
            // Service exists but its dial policy was never created (no id).
            await form.savePolicy(summary(), 'Dial');
            expect(form.saveEntity).toHaveBeenCalledWith('service-policies', form.dialPolicyApiData);
            expect(form.updateEntity).not.toHaveBeenCalled();
        });

        it('updates (PATCHes) a policy that already exists', async () => {
            form.dialPolicyApiData.id = 'pol-1';
            await form.savePolicy(summary(), 'Dial');
            expect(form.updateEntity).toHaveBeenCalledWith('service-policies', form.dialPolicyApiData);
            expect(form.saveEntity).not.toHaveBeenCalled();
        });

        it('decides per policy, not per service: a missing bind policy is created even when the dial policy exists', async () => {
            form.dialPolicyApiData.id = 'pol-1';
            await form.savePolicy(summary(), 'Bind');
            expect(form.saveEntity).toHaveBeenCalledWith('service-policies', form.bindPolicyApiData);
            expect(form.updateEntity).not.toHaveBeenCalled();
        });
    });
});
