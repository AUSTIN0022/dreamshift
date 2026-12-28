// An MCP list in pages (spec "Pagination": an answer with `nextCursor` has more after it). Not every client asks for
// the next page, and a cursor does not outlive the server's run, so whoever lists or keeps a list reads all of it
// (#7171): server/mcpproxy.ts (every chat), server/vaultmcp.ts ("Asks you"), kit/lib/gateway.mjs (the kept list).

/** The item field of each paged MCP list. */
export const LIST_FIELD = { 'tools/list': 'tools', 'prompts/list': 'prompts', 'resources/list': 'resources', 'resources/templates/list': 'resourceTemplates' }
/** A server that names a new cursor for ever is asked this often at most. */
const MAX_PAGES = 100

/**
 * All pages of `method` as one answer without a cursor. `ask(cursor)` answers one page as `{ result }` or `{ error }`
 * (cursor undefined: the first page). `whole` is false when a later page failed or the pages did not end: `answer` then
 * has the items read so far, and nobody may keep it. A first page that failed is the answer as it is; a list that is
 * not paged by MCP (another method) is the first answer, whole.
 */
export async function allPages(method, ask) {
  const field = LIST_FIELD[method]
  const answer = await ask(undefined)
  if (!field) return { answer, whole: true }
  const first = answer?.result
  if (!Array.isArray(first?.[field])) return { answer, whole: false }
  const { nextCursor, ...rest } = first
  const items = [...first[field]]
  const done = whole => ({ answer: { ...answer, result: { ...rest, [field]: items } }, whole })
  for (let cursor = nextCursor, n = 1; cursor !== undefined && cursor !== null; n++) {
    let page = null
    try {
      if (n < MAX_PAGES) page = (await ask(cursor))?.result
    } catch {}
    if (!Array.isArray(page?.[field])) return done(false)
    items.push(...page[field])
    cursor = page.nextCursor
  }
  return done(true)
}
