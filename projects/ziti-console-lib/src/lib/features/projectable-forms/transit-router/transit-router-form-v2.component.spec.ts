import {TransitRouterFormV2Component} from './transit-router-form-v2.component';

describe('TransitRouterFormV2Component summary rows', () => {
    const build = (formData: any, initData: any) => {
        // only the fields the summary reads are set, so the form is built without its injected services
        const form: any = Object.create(TransitRouterFormV2Component.prototype);
        Object.defineProperty(form, 'formData', {value: formData});
        Object.assign(form, {initData});
        return form;
    };
    const saved = {id: 't1', name: 'tr', cost: 5, disabled: false, noTraversal: false, tags: {env: 'dev'}};
    const row = (form: any, label: string) => form.summaryRows.find((r) => r.label === label);

    it('carries the saved value next to the live one so the summary can flag changes', () => {
        const form = build({...saved, cost: 7, disabled: true}, saved);
        expect(row(form, 'Cost')).toEqual(jasmine.objectContaining({value: 7, saved: 5}));
        expect(row(form, 'Enabled')).toEqual(jasmine.objectContaining({value: 'No', saved: 'Yes'}));
        expect(row(form, 'Traversal').value).toBe('Yes');
    });

    it('lists tags as a chip list against the saved ones', () => {
        const form = build({...saved, tags: {a: 'b'}}, saved);
        expect(row(form, 'Custom Tags').list).toEqual(['a: b']);
        expect(row(form, 'Custom Tags').savedList).toEqual(['env: dev']);
    });

    it('has nothing saved to compare with on a new router', () => {
        const form = build({name: 'new'}, {});
        expect(row(form, 'Name').saved).toBeUndefined();
        expect(row(form, 'Cost').value).toBe(0);
    });

    it('reuses the same rows array until something changes', () => {
        const form = build({...saved}, saved);
        expect(form.summaryRows).toBe(form.summaryRows);
    });
});
