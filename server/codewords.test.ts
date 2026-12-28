// The words of a code field in the login and card fill: the labels of web/sms.cases.json, which Android's autofill runs too.
import { test } from 'node:test';
import assert from 'node:assert/strict';
import cases from '../web/sms.cases.json' with { type: 'json' };
import { CODE_LABEL_JS } from './codewords.ts';

test('a field names a sign-in code by the shared words', () => {
  const codeLabel = new Function(`${CODE_LABEL_JS} return codeLabel;`)() as (s: string) => boolean;
  for (const c of cases.labels) assert.equal(codeLabel(c.text), c.want, c.text);
});
