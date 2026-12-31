import {TokenMemo} from './token-memo';

// Feeds lib-token-combo for a plain role-attribute list: stored values have no '#', the tokens do.
export class RoleAttributeTokens {
  private memo = new TokenMemo();

  constructor(
    private selected: () => string[] | undefined,
    private available: () => string[] | undefined,
    private apply: (roles: string[]) => void,
  ) {}

  readonly tone = (): 'blue' => 'blue';

  readonly normalize = (raw: string): string => {
    const value = (raw ?? '').trim();
    return !value || value.startsWith('#') ? value : `#${value}`;
  };

  get tokens(): string[] {
    const attrs = this.selected() || [];
    return this.memo.get('tokens', attrs.join('\u0000'), () => attrs.map((a) => '#' + a));
  }

  get suggestions(): string[] {
    const attrs = this.available() || [];
    return this.memo.get('suggestions', attrs.join('\u0000'), () => attrs.map((a) => '#' + a));
  }

  change(tokens: string[]) {
    this.apply((tokens || []).map((t) => t.replace(/^#/, '')));
  }
}
