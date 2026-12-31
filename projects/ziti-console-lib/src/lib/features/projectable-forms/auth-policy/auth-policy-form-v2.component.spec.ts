import {AuthPolicyFormV2Component} from './auth-policy-form-v2.component';

describe('AuthPolicyFormV2Component summary rows', () => {
    const build = (formData: any, initData: any) => {
        // only the fields the summary reads are set, so the form is built without its injected services
        const form: any = Object.create(AuthPolicyFormV2Component.prototype);
        Object.defineProperty(form, 'formData', {value: formData});
        Object.assign(form, {initData, svc: {jwtSignerNamedAttributesMap: {'Signer A': 'j1'}, jwtSigners: [{id: 'j1', name: 'Signer A'}]}});
        return form;
    };
    const saved = {
        id: 'p1',
        name: 'default',
        primary: {cert: {allowed: true, allowExpiredCerts: false}, extJwt: {allowed: true, allowedSigners: ['j1']}, updb: {allowed: false, minPasswordLength: 5}},
        secondary: {requireTotp: false, requireExtJwtSigner: 'j1'},
        tags: {env: 'dev'},
    };
    const row = (form: any, label: string) => form.summaryRows.find((r) => r.label === label);

    it('carries the saved value next to the live one so the summary can flag changes', () => {
        const form = build({...saved, name: 'renamed', secondary: {requireTotp: true}}, saved);
        expect(row(form, 'Name')).toEqual(jasmine.objectContaining({value: 'renamed', saved: 'default'}));
        expect(row(form, 'Require TOTP')).toEqual(jasmine.objectContaining({value: 'Yes', saved: 'No'}));
        expect(row(form, 'JWT Signer')).toEqual(jasmine.objectContaining({value: '-', saved: 'Signer A'}));
    });

    it('lists signers by name and tags as chip lists against the saved ones', () => {
        const form = build({...saved, primary: {...saved.primary, extJwt: {allowed: true, allowedSigners: []}}, tags: {}}, saved);
        expect(row(form, 'Allowed JWT Signers').list).toEqual([]);
        expect(row(form, 'Allowed JWT Signers').savedList).toEqual(['Signer A']);
        expect(row(form, 'Custom Tags').savedList).toEqual(['env: dev']);
    });

    it('has nothing saved to compare with on a new policy', () => {
        const form = build({name: 'new', primary: {}, secondary: {}}, {});
        expect(row(form, 'Name').saved).toBeUndefined();
        expect(row(form, 'Cert').saved).toBeUndefined();
        expect(row(form, 'Custom Tags').savedList).toBeUndefined();
    });

    it('reuses the same rows array until something changes', () => {
        const form = build({...saved}, saved);
        expect(form.summaryRows).toBe(form.summaryRows);
    });
});
