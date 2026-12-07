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

import {ServicePolicyFormService} from './service-policy-form.service';

describe('ServicePolicyFormService.getAssociatedPage', () => {
    let service: any;
    let zitiService: any;
    const lastCall = () => zitiService.get.calls.mostRecent().args;

    beforeEach(() => {
        zitiService = {
            DEFAULT_PAGING: {filter: '', noSearch: true, order: 'asc', page: 1, searchOn: 'name', sort: 'name', total: 100},
            get: jasmine.createSpy('get').and.returnValue(Promise.resolve({data: [{name: 'a'}], meta: {pagination: {totalCount: 42}}})),
        };
        // only zitiService is used, so the service is built without its other dependencies
        service = Object.create(ServicePolicyFormService.prototype);
        service.zitiService = zitiService;
    });

    it('requests one page of the given size and returns the server total', async () => {
        const result = await service.getAssociatedPage('services', ['web'], [], 'AnyOf', 3, 5, '');
        const [type, paging] = lastCall();
        expect(type).toBe('services');
        expect(paging).toEqual(jasmine.objectContaining({page: 3, total: 5, noSearch: false}));
        expect(result).toEqual({items: [{name: 'a'}], total: 42});
    });

    it('unions the role match with the picked ids, joining roles by semantic', async () => {
        await service.getAssociatedPage('services', ['a', 'b'], ['id1'], 'AllOf', 1, 5, '');
        expect(lastCall()[2][0].value).toBe('(anyOf(roleAttributes) = "a" and anyOf(roleAttributes) = "b") or (id in ["id1"])');
    });

    it('does not call the API when nothing is selected', async () => {
        const result = await service.getAssociatedPage('services', [], [], 'AnyOf', 1, 5, '');
        expect(zitiService.get).not.toHaveBeenCalled();
        expect(result).toEqual({items: [], total: 0});
    });

    it('adds a name search and escapes quotes and backslashes in every value', async () => {
        await service.getAssociatedPage('services', ['a"b'], ['i\\d'], 'AnyOf', 1, 5, 'q"x');
        const filters = lastCall()[2];
        expect(filters[0].value).toBe('(anyOf(roleAttributes) = "a\\"b") or (id in ["i\\\\d"])');
        expect(filters[1]).toEqual(jasmine.objectContaining({columnId: 'name', verb: 'icontains', value: 'q\\"x'}));
    });
});
