/** The text with Latin letters NFKD does not split (ı, ø, æ, ł, đ, þ, ß, …) spelled in ASCII; every other character as it was. */
export function spellLetters(s: string): string;
/** Accents dropped and spellLetters applied; case and other characters as they were. */
export function asciiFold(s: string): string;
/** A connector account name as the kit takes it: folded, lower case, dashes, at most 40; '' when nothing is left. */
export function accountName(s: string): string;
/** A new vault's id: folded, lower case, dashes, at most 40; "vault" when nothing is left. */
export function vaultSlug(s: string): string;
/** The vault id rule before 2026-12-28 (vaults set up then keep it). */
export function oldVaultSlug(s: string): string;
/** Whether the name is its slug's own under either rule. */
export function vaultSlugFits(name: string, slug: string): boolean;
