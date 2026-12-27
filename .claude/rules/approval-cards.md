---
paths:
  - "server/approval.ts"
  - "web/approval.ts"
  - "electron/approval.cjs"
  - "ios/Dreamshift/Dock.swift"
---

Approval cards (passkey OKs on another site's page, e.g. a production guard): `approval` on ask_user, `server/approval.ts` (checks, the `check` poller run from `startTimers` in `runner.ts`), web `web/approval.ts` (popup) + the box in `Dock.tsx`, Mac app `electron/approval.cjs` (a small Chrome app window), iPhone `ApprovalButton` in `ios/Dreamshift/Dock.swift` (Safari sheet). Spec: docs/cards.md, "Approval cards".

See also (notes that name the same files; read them before you change shared rules): `cards-iphone`.

The page must be https and not this machine: `httpsUrl` (`server/approval.ts`) and `approvalUrl` (`electron/approval.cjs`) keep one `isLocalHost` each, because the desktop app and the service ship apart. One rule for both: every case in `shared/approval/pageurl.cases.json` passes in `approval.test.ts` and `approval.test.cjs`. A new local-address case goes into that file, never into one copy.
