// Text cuts at a length limit, never through an emoji. Half a surrogate pair is invalid JSON for the phone apps'
// decoders; toWire (server/publictask.ts) repairs everything sent to the apps, so these keep cut text whole everywhere else.
// Every text cut uses them instead of slice; slice(0, N) stays for lists.

/** The first `max` characters of `text`, one fewer when `max` would split a surrogate pair. */
export function clip(text: string, max: number): string {
  if (text.length <= max) return text;
  const c = text.charCodeAt(max - 1);
  return text.slice(0, max > 0 && c >= 0xd800 && c <= 0xdbff ? max - 1 : max);
}

/** The last `max` characters of `text`: a low surrogate left at the start by the cut goes. Output, stderr and log tails. */
export const clipEnd = (text: string, max: number) => text.slice(-max).replace(/^[\uDC00-\uDFFF]/, '');

/** `text` cut to at most `max` characters with "…" as the last one when it was longer, never through an emoji. */
export function clipDots(text: string, max: number): string {
  return text.length <= max ? text : `${clip(text, max - 1)}…`;
}

/** `value` as JSON (indented by 2) of at most `max` characters that still parses: the strings inside are cut with
 *  clipDots, never the JSON text (a cut text is no JSON, and its reader then guesses from the first fields, #7736).
 *  Longer than `max` only when the keys and short values alone are. Tool inputs of every engine are stored with it. */
export function clipJson(value: unknown, max: number): string {
  let text = JSON.stringify(value, null, 2) ?? '';
  const cut = (v: unknown, n: number): unknown =>
    typeof v === 'string' ? clipDots(v, n) : Array.isArray(v) ? v.map((x) => cut(x, n)) : v && typeof v === 'object' ? Object.fromEntries(Object.entries(v).map(([k, x]) => [k, cut(x, n)])) : v;
  for (let n = max; text.length > max && n >= 8; n = Math.floor(n / 2)) text = JSON.stringify(cut(value, n), null, 2);
  return text;
}
