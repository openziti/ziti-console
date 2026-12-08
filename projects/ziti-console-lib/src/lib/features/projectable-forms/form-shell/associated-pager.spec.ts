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

import {AssociatedPager, AssociatedPage} from './associated-pager';

describe('AssociatedPager', () => {
    const page = (names: string[], total: number): AssociatedPage => ({items: names.map((name) => ({name})), total});
    let fetcher: jasmine.Spy;
    let pager: AssociatedPager;

    beforeEach(() => {
        fetcher = jasmine.createSpy('fetcher').and.callFake((p: number) => Promise.resolve(page([`a${p}`, `b${p}`], 12)));
        pager = new AssociatedPager(fetcher, () => {}, 5);
    });

    it('loads the first page on reset and exposes the names and the server total', async () => {
        await pager.reset();
        expect(fetcher).toHaveBeenCalledOnceWith(1, 5, '');
        expect(pager.names).toEqual(['a1', 'b1']);
        expect(pager.total).toBe(12);
    });

    it('fetches each page once and serves repeat visits from the cache until reset', async () => {
        await pager.reset();
        await pager.goTo(2);
        await pager.goTo(1);
        await pager.goTo(2);
        expect(fetcher).toHaveBeenCalledTimes(2);
        await pager.reset();
        expect(fetcher).toHaveBeenCalledTimes(3);
    });

    it('searches from page 1 and keeps the search term across resets', async () => {
        await pager.goTo(3);
        await pager.find('plant');
        expect(fetcher).toHaveBeenCalledWith(1, 5, 'plant');
        await pager.reset();
        expect(pager.search).toBe('plant');
    });

    it('ignores a response that a newer request has superseded', async () => {
        const resolvers: Array<(p: AssociatedPage) => void> = [];
        fetcher.and.callFake(() => new Promise<AssociatedPage>((resolve) => resolvers.push(resolve)));
        const first = pager.reset();
        const second = pager.goTo(2);
        resolvers[1](page(['new'], 1));
        await second;
        resolvers[0](page(['stale'], 1));
        await first;
        expect(pager.names).toEqual(['new']);
    });
});
