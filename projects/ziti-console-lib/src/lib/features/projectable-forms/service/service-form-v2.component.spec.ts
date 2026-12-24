import {ServiceFormComponent} from './service-form.component';
import {ServiceFormV2Component} from './service-form-v2.component';

describe('ServiceFormV2Component summary rows', () => {
    const build = (formData: any, initData: any) => {
        // only the fields the summary reads are set, so the form is built without its injected services
        const form: any = Object.create(ServiceFormV2Component.prototype);
        Object.defineProperty(form, 'formData', {value: formData});
        Object.assign(form, {initData, strategies: [{id: 'smartrouting', label: 'Smart Routing'}]});
        return form;
    };
    const saved = {id: 's1', name: 'web', roleAttributes: ['a'], terminatorStrategy: 'smartrouting', encryptionRequired: true, maxIdleTimeMillis: 0, tags: {env: 'dev'}};
    const row = (form: any, label: string) => form.summaryRows.find((r) => r.label === label);

    it('carries the saved value next to the live one so the summary can flag changes', () => {
        const form = build({...saved, name: 'web2'}, saved);
        expect(row(form, 'Name')).toEqual(jasmine.objectContaining({value: 'web2', saved: 'web'}));
        expect(row(form, 'Terminator Strategy').value).toBe('Smart Routing');
        expect(row(form, 'Encryption').value).toBe('Yes');
    });

    it('lists attributes and tags as chip lists against the saved ones', () => {
        const form = build({...saved, roleAttributes: ['a', 'b'], tags: {}}, saved);
        expect(row(form, 'Attributes').list).toEqual(['#a', '#b']);
        expect(row(form, 'Attributes').savedList).toEqual(['#a']);
        expect(row(form, 'Custom Tags').savedList).toEqual(['env: dev']);
    });

    it('has nothing saved to compare with on a new service', () => {
        const form = build({name: 'new'}, {});
        expect(row(form, 'Name').saved).toBeUndefined();
        expect(row(form, 'Attributes').savedList).toBeUndefined();
    });

    it('reuses the same rows array until something changes', () => {
        const form = build({...saved}, saved);
        expect(form.summaryRows).toBe(form.summaryRows);
    });
});

describe('ServiceFormV2Component config type change', () => {
    it('keeps the typed config name when the type changes', () => {
        spyOn(ServiceFormComponent.prototype, 'configTypeChanged').and.callFake(function (this: any) {
            this.svc.newConfigName = '';
        });
        const form: any = Object.create(ServiceFormV2Component.prototype);
        form.svc = {newConfigName: 'my-config'};
        form.configTypeChanged({});
        expect(form.svc.newConfigName).toBe('my-config');
    });
});
