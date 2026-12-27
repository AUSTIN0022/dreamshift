---
paths:
  - "server/smscode.ts"
  - "server/smsflow.ts"
  - "server/loginfill.ts"
  - "ios/Dreamshift/SMSCodes.swift"
  - "android/app/src/main/java/dev/taskdesk/mobile/vault/Sms.kt"
  - "web/sms.cases.json"
  - "server/smscode.test.ts"
  - "ios/DreamshiftTests/SMSCodeTests.swift"
---

SMS codes (docs/logins.md "SMS codes"): `server/smscode.ts` (requests per task + site, kept in `sms-requests.json` until decided, the code in memory only, 5 min, one fill; a fill that typed nothing hands it back (`returnCode`), never once its task ended, `endTaskSms`), `server/smsflow.ts` (the agent tool `sms_code` in `tools.ts`: https tab, the fill through `loginfill.ts`), approve/deny only on the phone listener (`/api/vault/sms/<id>/…`, `mobile.ts`), `ios/Dreamshift/SMSCodes.swift` (the `KeepSMSCodeIntent` a Shortcuts automation runs on an incoming SMS, the codes kept 10 min in this device's Keychain, the request rows on the Protected page with a one-time-code field and Face ID). The code inside a message: one rule on both phones (`SMSCode` in SMSCodes.swift, `SmsCode` in Android's `vault/Sms.kt`), without words of any language (no code-word list per language: digits, dates, amounts and masks only), and one case file both tests read, `web/sms.cases.json`: a new case goes there, never into one app's test. Tests `server/smscode.test.ts`, `ios/DreamshiftTests/SMSCodeTests.swift`, Android `SmsCodeTest`.

See also (notes that name the same files; read them before you change shared rules): `website-logins`.
