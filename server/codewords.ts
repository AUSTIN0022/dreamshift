// The words that name a sign-in code (web/sms.words.json), for the page functions that look for a code field: the
// website login (loginfill.ts FILL_FN) and the card fill (cardfill.ts CARD_FN, a card code that is no sign-in code).
// The same list and rule as the phones' SMS code and Android's autofill (SmsCode in android vault/Sms.kt, SMSCode in
// ios SMSCodes.swift); the label cases in web/sms.cases.json run here (codewords.test.ts) and on Android.
import words from '../web/sms.words.json' with { type: 'json' };

/** A list of the word file as one pattern: whole words, `*` any letters, a space up to three other characters. */
const pattern = (list: string[]) =>
  `(?<!\\p{L})(?:${list.map((e) => [...e].map((c) => (c === '*' ? '\\p{L}*' : c === ' ' ? '[^\\p{L}\\p{N}]{0,3}' : c)).join('')).join('|')})(?!\\p{L})`;

/** `codeLabel(text)` as a statement for a page function (it runs in the page, without imports): the text's spaces and
 *  line breaks as one space, a word break between a small and a capital letter ("otpCode"), the words of a code that
 *  is no sign-in code ("promo code") left out, then any code word. */
export const CODE_LABEL_JS = `const codeLabel = (s) => new RegExp(${JSON.stringify(pattern(words.code))}, 'iu').test(String(s || '')
    .replace(/[\\t\\n\\v\\f\\r\\x85\\p{Z}]+/gu, ' ').replace(/(\\p{Ll})(\\p{Lu})/gu, '$1 $2')
    .replace(new RegExp(${JSON.stringify(pattern(words.notCode))}, 'giu'), ';'));`;
