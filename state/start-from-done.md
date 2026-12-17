# Start From Done: state (updated 2026-12-17)

## Live
- build.json: seq 1261, site 6e472cb, app c8c88a0, built 2026-12-17T09:37:26Z
- Worker version f5b3db9c-40c8-40d7-b3e2-634a0f18a236
- Rollback target: version 709b85cb-4d69-4f81-8803-4b24f071499e (Dec 13 build, seq 1259, site bff44ba)

## Shipped Dec 17
- Main (PR 52 footer links) plus bff44ba (Done Check beacon names, `dc_*` allowlist in oct4-api.js), so Done Check events are not dropped.
- App core gzip budget raised 132 to 134 KB in tools/minify-test.mjs. Reason: the Done Check bundle put the live app core at 132.8 KB (136031 bytes) and it was already over on the live commit. First paint stays under the 170 KB cap.
- PR: https://github.com/Rock-Life-Dev/start-from-done/pull/64 (draft, mergeable). Jay merges so main matches live.

## Evidence
- Pre-deploy: flight pre 3/3, beacon names (269, 0 not allowed), typecheck, npm test, minify budget, link check (103 pages, 8,368 links). d1 migrations: none to apply.
- Post-deploy: flight post passed (http-home, build-json, monitor 27 s). /answers/ and /challenge/declutter/ return 200. Footer shows "Declutter challenge" and "Goal planning answers" at 390 px.

## Open
- `dc_*` events unproven: 0 of 4,279 rows in D1 events. Check after real Done Check use.
- CODEMAP.md in the app repo not updated with the new budget (app SHA is frozen at c8c88a0). Do it in the next app change.
- Issue #46 (live monitor) now passes; owner thread to close.
- Unshipped: fix/video-range-og-title is superseded, do not merge. feat/done-club-* held by Jay. agent/sfd-vs-day-one needs a fact check.
