import {RoleAttributeTokens} from './role-attribute-tokens';

describe('RoleAttributeTokens', () => {
    let roles: string[];
    let helper: RoleAttributeTokens;
    beforeEach(() => {
        roles = ['a'];
        helper = new RoleAttributeTokens(() => roles, () => ['a', 'b'], (next) => (roles = next));
    });

    it('shows stored attributes and suggestions as #tokens, stable until they change', () => {
        expect(helper.tokens).toEqual(['#a']);
        expect(helper.tokens).toBe(helper.tokens);
        expect(helper.suggestions).toEqual(['#a', '#b']);
    });

    it('stores picked tokens without the #', () => {
        helper.change(['#a', '#b']);
        expect(roles).toEqual(['a', 'b']);
    });

    it('prefixes typed values with # and leaves blanks empty', () => {
        expect(helper.normalize(' web ')).toBe('#web');
        expect(helper.normalize('#web')).toBe('#web');
        expect(helper.normalize('  ')).toBe('');
    });
});
