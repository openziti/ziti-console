import {CertificateAuthorityFormV2Component} from './certificate-authority-form-v2.component';

describe('CertificateAuthorityFormV2Component summary rows', () => {
  const build = (formData: any, initData: any) => {
    // only the fields the summary reads are set, so the form is built without its injected services
    const form: any = Object.create(CertificateAuthorityFormV2Component.prototype);
    Object.defineProperty(form, 'formData', {value: formData});
    Object.assign(form, {initData});
    return form;
  };
  const saved = {id: 'c1', name: 'root', identityRoles: ['a'], isAutoCaEnrollmentEnabled: true, isAuthEnabled: true, tags: {env: 'dev'}};
  const row = (form: any, label: string) => form.summaryRows.find((r) => r.label === label);

  it('carries the saved value next to the live one', () => {
    const form = build({...saved, name: 'root2', isAutoCaEnrollmentEnabled: false}, saved);
    expect(row(form, 'Name')).toEqual(jasmine.objectContaining({value: 'root2', saved: 'root'}));
    expect(row(form, 'Auto Enroll')).toEqual(jasmine.objectContaining({value: 'No', saved: 'Yes'}));
    expect(row(form, 'OTT Enroll').value).toBe('No');
  });

  it('lists roles and tags as chip lists against the saved ones', () => {
    const form = build({...saved, identityRoles: ['a', 'b'], tags: {}}, saved);
    expect(row(form, 'Identity Roles').list).toEqual(['#a', '#b']);
    expect(row(form, 'Identity Roles').savedList).toEqual(['#a']);
    expect(row(form, 'Custom Tags').savedList).toEqual(['env: dev']);
  });

  it('has nothing saved to compare with on a new authority', () => {
    const form = build({name: 'new'}, {});
    expect(row(form, 'Name').saved).toBeUndefined();
    expect(row(form, 'Identity Roles').savedList).toBeUndefined();
  });

  it('reuses the same rows array until something changes', () => {
    const form = build({...saved}, saved);
    expect(form.summaryRows).toBe(form.summaryRows);
  });
});
