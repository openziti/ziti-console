import {ZitiControllerDataService} from './ziti-controller-data.service';

// getUrlFilter encodes the whole expression once, so it must receive a raw "#role"/"@id";
// a pre-encoded "%23"/"%40" double-encoded and made attribute filters return nothing.
describe('ZitiControllerDataService attribute filter encoding', () => {
    let svc: any;
    const paging = {sort: 'name', order: 'asc', total: 50, page: 1};

    const filterParamOf = (urlFilter: string): string => {
        const match = /\?filter=([^&]*)/.exec(urlFilter);
        return match ? match[1] : '';
    };

    beforeEach(() => {
        svc = Object.create(ZitiControllerDataService.prototype);
    });

    it('single-encodes a role attribute so the controller sees "#name"', () => {
        const filters = [{type: 'ATTRIBUTE', columnId: 'serviceRoles', value: ['#adv-svc'], semantic: 'AnyOf'}];

        const urlFilter = svc.getUrlFilter(paging, filters);
        const encoded = filterParamOf(urlFilter);

        // decoded exactly once (what the controller does) must be the raw ql expression
        expect(decodeURIComponent(encoded).trim()).toBe('anyOf(serviceRoles) = "#adv-svc"');
        // guard the specific regression: never double-encoded
        expect(encoded).toContain('%23adv-svc');
        expect(encoded).not.toContain('%2523');
    });

    it('single-encodes a named-entity reference so the controller sees "@id"', () => {
        const filters = [{type: 'ATTRIBUTE', columnId: 'serviceRoles', value: ['@svc-id-1'], semantic: 'AnyOf'}];

        const encoded = filterParamOf(svc.getUrlFilter(paging, filters));

        expect(decodeURIComponent(encoded).trim()).toBe('anyOf(serviceRoles) = "@svc-id-1"');
        expect(encoded).toContain('%40svc-id-1');
        expect(encoded).not.toContain('%2540');
    });

    it('joins multiple AllOf attributes with "and"', () => {
        const filters = [{type: 'ATTRIBUTE', columnId: 'identityRoles', value: ['#a', '#b'], semantic: 'AllOf'}];

        const decoded = decodeURIComponent(filterParamOf(svc.getUrlFilter(paging, filters))).trim();

        expect(decoded).toBe('anyOf(identityRoles) = "#a" and anyOf(identityRoles) = "#b"');
    });

    it('joins multiple AnyOf attributes with "or"', () => {
        const filters = [{type: 'ATTRIBUTE', columnId: 'identityRoles', value: ['#a', '#b'], semantic: 'AnyOf'}];

        const decoded = decodeURIComponent(filterParamOf(svc.getUrlFilter(paging, filters))).trim();

        expect(decoded).toBe('anyOf(identityRoles) = "#a" or anyOf(identityRoles) = "#b"');
    });
});
