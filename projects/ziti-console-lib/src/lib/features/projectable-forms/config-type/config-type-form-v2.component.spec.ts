import {ConfigTypeFormV2Component} from './config-type-form-v2.component';

describe('ConfigTypeFormV2Component summary rows', () => {
    const build = (formData: any, initData: any) => {
        // only the fields the summary reads are set, so the form is built without its injected services
        const form: any = Object.create(ConfigTypeFormV2Component.prototype);
        Object.defineProperty(form, 'formData', {value: formData});
        Object.assign(form, {initData});
        return form;
    };
    const saved = {id: 'c1', name: 'one', tags: {env: 'dev'}};
    const row = (form: any, label: string) => form.summaryRows.find((r) => r.label === label);

    it('carries the saved value next to the live one so the summary can flag changes', () => {
        const form = build({...saved, name: 'two'}, saved);
        expect(row(form, 'Name')).toEqual(jasmine.objectContaining({value: 'two', saved: 'one'}));
    });

    it('lists tags as chips against the saved ones', () => {
        const form = build({...saved, tags: {}}, saved);
        expect(row(form, 'Custom Tags').list).toEqual([]);
        expect(row(form, 'Custom Tags').savedList).toEqual(['env: dev']);
    });

    it('has nothing saved to compare with on a new entity', () => {
        const form = build({name: 'new'}, {});
        expect(row(form, 'Name').saved).toBeUndefined();
        expect(row(form, 'Custom Tags').savedList).toBeUndefined();
    });

    it('reuses the same rows array until something changes', () => {
        const form = build({...saved}, saved);
        expect(form.summaryRows).toBe(form.summaryRows);
    });
});
