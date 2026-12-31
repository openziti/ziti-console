import {ServiceEdgeRouterPolicyFormV2Component} from './service-edge-router-policy-form-v2.component';

describe('ServiceEdgeRouterPolicyFormV2Component summary rows', () => {
    const build = (formData: any, initData: any, ready = true) => {
        // only the fields the summary reads are set, so the form is built without its injected services
        const form: any = Object.create(ServiceEdgeRouterPolicyFormV2Component.prototype);
        Object.defineProperty(form, 'formData', {value: formData});
        Object.assign(form, {
            initData,
            attributesReady: ready,
            selectedEdgeRouterRoleAttributes: ['a', 'b'],
            selectedEdgeRouterNamedAttributes: ['r1'],
            selectedServiceRoleAttributes: [],
            selectedServiceNamedAttributes: [],
            svc: {edgeRouterNamedAttributesMap: {r1: 'id1'}, serviceNamedAttributesMap: {}},
        });
        return form;
    };
    const saved = {id: 'p1', name: 'pol', semantic: 'AnyOf', edgeRouterRoles: ['#a', '@id1'], serviceRoles: [], tags: {env: 'dev'}};
    const row = (form: any, label: string) => form.summaryRows.find((r) => r.label === label);

    it('carries the saved value next to the live one so the summary can flag changes', () => {
        const form = build({...saved, name: 'pol2'}, saved);
        expect(row(form, 'Name')).toEqual(jasmine.objectContaining({value: 'pol2', saved: 'pol'}));
        expect(row(form, 'Semantic').value).toBe('AnyOf');
    });

    it('lists live attribute tokens against the saved ones with ids mapped back to names', () => {
        const form = build(saved, saved);
        expect(row(form, 'Edge router attributes').list).toEqual(['#a', '#b', '@r1']);
        expect(row(form, 'Edge router attributes').savedList).toEqual(['#a', '@r1']);
        expect(row(form, 'Custom Tags').savedList).toEqual(['env: dev']);
    });

    it('falls back to the saved tokens until the selection has loaded', () => {
        const form = build(saved, saved, false);
        expect(row(form, 'Edge router attributes').list).toEqual(['#a', '@r1']);
    });

    it('has nothing saved to compare with on a new policy', () => {
        const form = build({name: 'new'}, {});
        expect(row(form, 'Name').saved).toBeUndefined();
        expect(row(form, 'Edge router attributes').savedList).toBeUndefined();
    });

    it('reuses the same rows array until something changes', () => {
        const form = build({...saved}, saved);
        expect(form.summaryRows).toBe(form.summaryRows);
    });
});
