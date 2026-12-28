// Latin letters that normalize('NFKD') does not split into a base letter and a mark, so the step that keeps a to z
// would drop them ("Akıncı" → "ak-nc", "Søren" → "s-ren"). Spelled in ASCII before that step. Every name → id or slug
// rule folds through asciiFold here (server/addperson.ts, server/folderpick.ts, slug in lib/util.mjs, web/botdir.ts,
// web/issues.ts, web/widget.ts, memstore.mjs, accountName, vaultSlug): one place to change. Pure, no dependencies.

const SPELL = {
  ı: 'i', // Turkish, Azerbaijani dotless i (İ already splits into I and a dot)
  ə: 'a', Ə: 'A', // Azerbaijani schwa, as its passports spell it (Əliyev is Aliyev)
  ø: 'o', Ø: 'O', // Danish, Norwegian, Faroese
  æ: 'ae', Æ: 'AE',
  œ: 'oe', Œ: 'OE',
  ł: 'l', Ł: 'L', // Polish
  đ: 'd', Đ: 'D', // Croatian, Serbian, Bosnian, Vietnamese
  ð: 'd', Ð: 'D', // Icelandic, Faroese
  þ: 'th', Þ: 'TH', // Icelandic
  ß: 'ss', ẞ: 'SS', // German
  ħ: 'h', Ħ: 'H', // Maltese
  ŧ: 't', Ŧ: 'T', // Sami
}
const LETTERS = new RegExp(`[${Object.keys(SPELL).join('')}]`, 'g')

/** The text with those letters spelled in ASCII; every other character as it was. */
export const spellLetters = s => s.replace(LETTERS, c => SPELL[c])

/** The text with accents dropped ("Büro" → "Buro") and those letters spelled in ASCII ("Søren" → "Soren"); case and
 *  every other character stay, so each caller lowercases and keeps what its id allows. */
// Decomposed first, so a letter like ǿ or ǽ (ø or æ with an accent) is spelled too.
export const asciiFold = s => spellLetters(s.normalize('NFKD').replace(/\p{M}/gu, ''))

/** A typed connector account name as the kit takes it ("Work Büro" → work-buro): folded, lower case, other characters
 *  as dashes, at most 40. Empty when nothing is left. The web's form and the server's connect route both use it. */
export const accountName = s =>
  asciiFold(s.trim())
    .toLowerCase()
    .replace(/[^a-z0-9-]+/g, '-')
    .replace(/^-+|-+$/g, '')
    .slice(0, 40)

/** A new vault's id (server/onepass.ts slugOf; file names, the sealed token's AAD): folded, lower case, other characters
 *  as one dash, at most 40 ("Groß" → gross, "Søren" → soren); "vault" when nothing is left. Made once, when a vault is
 *  set up, and kept: a vault is found by its stored slug, never by this rule again. Cases: web/vaultslug.cases.json (the
 *  desktop app's devicekey.cjs, the iPhone's LoginsKey and Android's Slug run them too). */
export const vaultSlug = s => idOf(asciiFold(s).toLowerCase())
/** The rule before 2026-12-28, which dropped letters NFKD does not split ("Groß" → gro, "Søren" → s-ren). Vaults set up
 *  then keep that id (their sealed tokens name it). Read by vaultSlugFits, and by the server for a device of before
 *  that names no slug (server/sitelogins.ts slugAsked, until 2027-06-30). */
export const oldVaultSlug = s => idOf(s.toLowerCase().normalize('NFKD').replace(/[\u0300-\u036f]/g, ''))
const idOf = s => s.replace(/[^a-z0-9]+/g, '-').replace(/^-|-$/g, '').slice(0, 40) || 'vault'
/** Whether a vault's name is its slug's own (either rule): a dialog shows a name that does not fit with the slug too,
 *  so a renamed vault cannot pose as another. */
export const vaultSlugFits = (name, slug) => vaultSlug(name) === slug || oldVaultSlug(name) === slug
