import {ServiceFormService} from './service-form.service';

describe('ServiceFormService created-config cleanup', () => {
    const build = (cleanup: boolean) => {
        const svc: any = Object.create(ServiceFormService.prototype);
        const zitiService = {delete: jasmine.createSpy('delete').and.returnValue(Promise.resolve())};
        Object.assign(svc, {
            zitiService,
            cleanupCreatedConfigs: cleanup,
            createdConfigIds: ['c-new'],
            formData: {configs: ['c-new', 'c-old']},
            addedConfigs: [{id: 'c-new', name: 'new'}, {id: 'c-old', name: 'old'}],
            getConfigs: jasmine.createSpy('getConfigs'),
        });
        return {svc, zitiService};
    };

    it('deletes a config created in the form when it is removed', () => {
        const {svc, zitiService} = build(true);
        svc.removeConfig({id: 'c-new', name: 'new'});
        expect(zitiService.delete).toHaveBeenCalledWith('configs', 'c-new');
        expect(svc.createdConfigIds).toEqual([]);
        expect(svc.formData.configs).toEqual(['c-old']);
    });

    it('never deletes a config that already existed', () => {
        const {svc, zitiService} = build(true);
        svc.removeConfig({id: 'c-old', name: 'old'});
        expect(zitiService.delete).not.toHaveBeenCalled();
        expect(svc.formData.configs).toEqual(['c-new']);
    });

    it('leaves created configs alone when cleanup is off (legacy form)', () => {
        const {svc, zitiService} = build(false);
        svc.removeConfig({id: 'c-new', name: 'new'});
        expect(zitiService.delete).not.toHaveBeenCalled();
    });

    it('discards configs created here but never saved with a service', async () => {
        const {svc, zitiService} = build(true);
        await svc.discardCreatedConfigs();
        expect(zitiService.delete).toHaveBeenCalledWith('configs', 'c-new');
        expect(svc.createdConfigIds).toEqual([]);
    });

    it('keeps nothing to discard once the service has been saved', async () => {
        const {svc, zitiService} = build(true);
        svc.createdConfigIds = [];
        await svc.discardCreatedConfigs();
        expect(zitiService.delete).not.toHaveBeenCalled();
    });
});
