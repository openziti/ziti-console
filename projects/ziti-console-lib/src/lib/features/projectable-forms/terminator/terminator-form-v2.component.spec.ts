import {TerminatorFormV2Component} from './terminator-form-v2.component';

describe('TerminatorFormV2Component summary rows', () => {
    const build = (formData: any, extra: any = {}) => {
        // only the fields the summary reads are set, so the form is built without its injected services
        const form: any = Object.create(TerminatorFormV2Component.prototype);
        Object.defineProperty(form, 'formData', {value: formData});
        Object.assign(form, extra);
        return form;
    };
    const row = (form: any, label: string) => form.summaryRows.find((r) => r.label === label);

    it('shows the resolved service, router and identity names with the hosting details', () => {
        const form = build({address: 'tcp:host:80', binding: 'transport', cost: 3, precedence: 'required'}, {
            selectedServiceNamedAttribute: 'web', selectedRouterNamedAttribute: 'er1', selectedIdentityNamedAttribute: 'id1'
        });
        expect(row(form, 'Service').value).toBe('web');
        expect(row(form, 'Router').value).toBe('er1');
        expect(row(form, 'Identity').value).toBe('id1');
        expect(row(form, 'Address').value).toBe('tcp:host:80');
        expect(row(form, 'Hosting Cost').value).toBe(3);
        expect(row(form, 'Precedence').value).toBe('required');
    });

    it('falls back to a dash for unset values', () => {
        const form = build({});
        expect(row(form, 'Service').value).toBe('-');
        expect(row(form, 'Hosting Cost').value).toBe(0);
    });

    it('reuses the same rows array until something changes', () => {
        const form = build({address: 'a'});
        expect(form.summaryRows).toBe(form.summaryRows);
    });
});
