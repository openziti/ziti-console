import {JwtSignerFormV2Component} from './jwt-signer-form-v2.component';

describe('JwtSignerFormV2Component summary rows', () => {
  const build = (formData: any, initData: any, autoEnroll = false) => {
    // only the fields the summary reads are set, so the form is built without its injected services
    const form: any = Object.create(JwtSignerFormV2Component.prototype);
    Object.defineProperty(form, 'formData', {value: formData});
    Object.defineProperty(form, 'showAutoEnrollment', {value: autoEnroll});
    Object.assign(form, {initData, signatureMethod: 'JWKS_ENDPOINT'});
    return form;
  };
  const saved = {id: 'j1', name: 'okta', issuer: 'https://idp', enabled: true, jwksEndpoint: 'https://idp/keys', tags: {env: 'dev'}};
  const row = (form: any, label: string) => form.summaryRows.find((r) => r.label === label);

  it('carries the saved value next to the live one', () => {
    const form = build({...saved, name: 'okta2'}, saved);
    expect(row(form, 'Name')).toEqual(jasmine.objectContaining({value: 'okta2', saved: 'okta'}));
    expect(row(form, 'Verification')).toEqual(jasmine.objectContaining({value: 'JWKS Endpoint', saved: 'JWKS Endpoint'}));
    expect(row(form, 'Enabled').value).toBe('Yes');
  });

  it('only lists auto enrollment rows when the controller supports them', () => {
    expect(row(build({...saved}, saved), 'Auto-Enroll to Cert')).toBeUndefined();
    expect(row(build({...saved}, saved, true), 'Auto-Enroll to Cert')).toBeDefined();
  });

  it('has nothing saved to compare with on a new signer', () => {
    const form = build({name: 'new'}, {});
    expect(row(form, 'Name').saved).toBeUndefined();
    expect(row(form, 'Custom Tags').savedList).toBeUndefined();
  });

  it('reuses the same rows array until something changes', () => {
    const form = build({...saved}, saved);
    expect(form.summaryRows).toBe(form.summaryRows);
  });
});
