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

import {IdentitiesPageService} from './identities-page.service';

describe('IdentitiesPageService.getConnectionStatus', () => {
    // the rule does not use `this`, so it can be called without building the service
    const status = (identity: any) => IdentitiesPageService.prototype.getConnectionStatus.call(null, identity);

    it('uses edgeRouterConnectionStatus when present, and treats other values as unknown', () => {
        expect(status({edgeRouterConnectionStatus: 'online'})).toBe('online');
        expect(status({edgeRouterConnectionStatus: 'offline', hasApiSession: true, hasEdgeRouterConnection: true})).toBe('offline');
        expect(status({edgeRouterConnectionStatus: 'other'})).toBe('unknown');
    });

    it('without edgeRouterConnectionStatus needs both an API session and an edge router connection', () => {
        expect(status({hasApiSession: true, hasEdgeRouterConnection: true})).toBe('online');
        expect(status({hasApiSession: true, hasEdgeRouterConnection: false})).toBe('offline');
        expect(status(undefined)).toBe('offline');
    });
});
