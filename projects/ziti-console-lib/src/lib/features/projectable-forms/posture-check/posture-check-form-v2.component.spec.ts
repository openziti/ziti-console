import {PostureCheckFormV2Component} from './posture-check-form-v2.component';

describe('PostureCheckFormV2Component summary rows', () => {
    const build = (formData: any, initData: any, extra: any = {}) => {
        // only the fields the summary reads are set, so the form is built without its injected services
        const form: any = Object.create(PostureCheckFormV2Component.prototype);
        Object.defineProperty(form, 'formData', {value: formData});
        Object.assign(form, {initData, postureCheckTypes: [{id: 'MAC', name: 'MAC Address'}, {id: 'OS', name: 'Operating System'}], processMultiItems: [], ...extra});
        return form;
    };
    const saved = {id: 'pc1', name: 'mac check', typeId: 'MAC', roleAttributes: ['a'], macAddresses: ['AA:BB'], tags: {env: 'dev'}};
    const row = (form: any, label: string) => form.summaryRows.find((r) => r.label === label);

    it('carries the saved value next to the live one so the summary can flag changes', () => {
        const form = build({...saved, name: 'renamed'}, saved);
        expect(row(form, 'Name')).toEqual(jasmine.objectContaining({value: 'renamed', saved: 'mac check'}));
        expect(row(form, 'Type').value).toBe('MAC Address');
    });

    it('lists attributes, addresses and tags as chip lists against the saved ones', () => {
        const form = build({...saved, roleAttributes: ['a', 'b'], macAddresses: [], tags: {}}, saved);
        expect(row(form, 'Attributes').list).toEqual(['#a', '#b']);
        expect(row(form, 'MAC Addresses').savedList).toEqual(['AA:BB']);
        expect(row(form, 'Custom Tags').savedList).toEqual(['env: dev']);
    });

    it('summarises the operating systems from the live form against the saved versions', () => {
        const savedOs = {id: 'pc2', name: 'os', typeId: 'OS', operatingSystems: [{type: 'Linux', versions: ['>=1.0.0']}]};
        const form = build({...savedOs}, savedOs, {getOperatingSystemsData: () => [{type: 'Linux', versions: ['>=2.0.0']}, {type: 'Windows', versions: []}]});
        expect(row(form, 'Operating Systems').list).toEqual(['Linux: >=2.0.0', 'Windows: any']);
        expect(row(form, 'Operating Systems').savedList).toEqual(['Linux: >=1.0.0']);
    });

    it('has nothing saved to compare with on a new posture check', () => {
        const form = build({name: 'new', typeId: 'MAC'}, {});
        expect(row(form, 'Name').saved).toBeUndefined();
        expect(row(form, 'MAC Addresses').savedList).toBeUndefined();
    });

    it('reuses the same rows array until something changes', () => {
        const form = build({...saved}, saved);
        expect(form.summaryRows).toBe(form.summaryRows);
    });
});
