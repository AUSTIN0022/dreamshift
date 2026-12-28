/** The item field of each paged MCP list ("tools/list": "tools", …). */
export const LIST_FIELD: Record<string, string>;
type Page = { result?: unknown; error?: unknown } | null | undefined;
/** All pages of an MCP list as one answer without a cursor; `whole` false: a page failed, do not keep it. */
export function allPages<T extends Page>(method: string, ask: (cursor?: string) => Promise<T>): Promise<{ answer: T; whole: boolean }>;
