# Trades Made Easy: Josh's asks (Dec 14 call and Dec 16 chat), due Fri Dec 18

> **Source of truth moved (2026-12-18):** Josh's status now lives only in Rock-Life-Dev/tradesmadeeasy.com issue #345 (https://github.com/Rock-Life-Dev/tradesmadeeasy.com/issues/345), which the product governor updates at every check-in. This file is a frozen snapshot of the Dec 17 table and deploy notes. Do not update it; update #345.

Updated 2026-12-17 (15:50 UTC). Status words: done = built and on main or in draft PR with tests; partly = some of it exists; not started. "On main" means the code is there, not that the live site was re-walked today unless the evidence says so. Repo: Rock-Life-Dev/tradesmadeeasy.com. PR #301 merged to main as 9f5f8574 and is live on all 10 trade hosts and the site (build seq 1976, build.json and /app/version.txt show 9f5f8574). Rollback: wrangler rollback per worker, or revert 9f5f8574 on main (hvac and plumbing needed a second build run, the first run rolled back on its own).

| # | Ask | Status | Evidence | Next |
|---|-----|--------|----------|------|
| 1 | Multiple sites and contacts per client | done | migration 0235_customer_contacts.sql, sites table, contacts UI | none |
| 2 | Price book CSV import (names, descriptions, costs) | done, needs Josh's file | features/price-book/PriceBookCsvImport.tsx, worker/price-book.js, PR #294 | Run Josh's real CSV through it |
| 3 | Geolocation autofill on signup address | partly (PR #301, live 9f5f8574) | Province already prefills from Cloudflare at signup. New: Settings > Business address has a button that adds city, region and postal code from the connection (worker/geo-hint.js, 2 tests, no third party). Approximate only | Street level needs a geocoder (Google Places or similar): needs Jay's approval for spend and a key |
| 4 | $90 book service call card gone from client profile | needs live check | no "$90" card in client page code on main | Walk the live client profile and screenshot |
| 5 | Client edit page fixes (jobs, prices, quote options at bottom of edit client) | partly | PR #295 reworked edit client sheet | Verify against Josh's wording once seen |
| 6 | Quotes page: combined list plus separate New quote button | partly | PR #295 quotes tab | Verify combined list of quick and saved quotes |
| 7 | Wholesaler login credentials for price tracking | not started | no supplier credential storage | Needs Josh: wholesaler name, whether it has an API or only a login. Needs Jay: approval to store encrypted credentials |
| 8 | Materials cost tracking feeding job profit | partly | migration 0171 material price tracker (manual and CSV), PO receive posts material_receipt, job cost rollup | Automatic daily pull needs item 7 |
| 9 | Email scan for supplier invoices tied to jobs | partly | inbound-bills.js (forward to inbox address), approved bills post to job costs, PO link in PR #301 | Direct Gmail scan needs Google OAuth scope approval; investigate |
| 10 | Quick actions menu top right, one tap send a quote | partly | components/QuickActionsMenu.tsx exists | Verify the send-quote action and position |
| 11 | Client folders: open jobs, quotes, billing, schedule | done (PR #301, live 9f5f8574) | worker/client-folder.js, features/clients/ClientFolder.tsx, tests green, walk at 390 passes | Merge |
| 12 | Card fee pass-through and fee by payment method | partly | worker/card-fees.js (card fee, capped at processing cost, off by default, banned states), worker/etransfer.js (Interac e-Transfer service fee), cash and cheque are recorded by hand with no fee | Verify the invoice shows the right fee per method on a live invoice; counsel check on surcharge rules |
| 13 | Watermark creatives, hold high-res until print is ordered | done on main | worker/marketing-proofs.js, migration 0241, MarketingProofGatePanel | Verify live |
| 14 | Affiliate for Josh: 20 percent first year, QR, link, dashboard | partly | affiliate-portal.js, affiliates.js, qrSvg and qrPng exist | Confirm rate setting for Josh and create his row |
| 15 | Daily morning deploys with fix notes to Josh | not started | none | Draft only: needs a schedule and Jay's go |
| 16 | Spanish parallel app | partly | packages/i18n/messages/es.json exists | Check coverage |
| 17 | Research open-source live video walkthrough | not started | | Research only |
| 18 | Research municipal permit API bridge | not started | | Research only. Never claim permits |
| 19 | Wipe Josh's account | waiting | | Only on Jay's go |
| J8 | Superhero cheers on encouragement | done (PR #301, live 9f5f8574) | strongMargin and materialsIn wins in features/celebrate, 73 celebrate tests | Verify live |
| J1 | Project (client, project, jobs) | done as client folder | jobs grouped under sites in the folder | A separate project table only if Josh asks for it |
| J2 | Profit per job on all tiers, with insights | partly | client folder shows profit per job and next-step insights; MarginDashboard exists | Show on every tier, check money visibility rules |
| J3 | Before and after photos | done, live e871f944 | before and after pair in Finish this job card, photo kinds already in the job screen | none |
| J4 | Post job marketing checklist | done, live e871f944 | features/jobs/PostJobChecklist.tsx, 13 tests, real-app walk | Rename duplicate Make a post label |
| J5 | Newsletter integration | partly | worker/newsletter.js subscriber flow | Wire into the post job checklist |
| J6 | Yard sign and truck magnet | done (PR #301, live 9f5f8574) | features/print/signModel.ts, 10 tests, screenshot | Merge |
| J7 | Job costing and POs | done (PR #301, live 9f5f8574) | worker/purchase-orders.js, migration 0251, 6 tests, walk at 390 | Merge. Josh asked Dec 16 for POs tied to a job: covered |

## Live evidence, PR 301 (2026-12-17)
- All 11 Workers Builds green on 9f5f8574. build.json seq 1976 on hvac, plumbing, cleaning, painting, roofing, pool, handyman, landscaping, electrical.
- Cleaning demo walked live at 375 and 1280: home, Clients, client More, "Jobs, quotes and billing" folder (1 job, profit line says "No costs logged yet, so no profit figure", unpaid $203.40), Money tab shows Purchase orders. No page errors, no 4xx or 5xx outside PostHog. Screenshots: /mnt/project-files/trades/live-2026-12-17/.
- Not yet walked live: yard sign and truck magnet picker, Settings address-fill button (both covered by local walks).

## PR 303 live (2026-12-17, 20:50 UTC)
- Merged e871f944 (squash). All 10 trade builds green, build.json seq 1985 on painting, pool, handyman, electrical, cleaning; version.txt shows e871f944.
- Adds the Finish this job card (before and after photos, photo consent, make a post, review asked; each step read from saved data), the before and after pair view, ?job= deep link, and authed job photo thumbnails (they showed 401 after a reload).
- Live walk on the cleaning demo at 375 and 1280: card renders, 0 of 3 done on a fresh demo job, no page errors. Screenshots in /mnt/project-files/trades/live-2026-12-17/post-job-live-*.png.
- Known polish: the post step shows the words "Make a post" as both label and button. Fix in the next PR.
- Items J3 (before and after photos) and J4 (post job checklist) now done. J5 newsletter: next, opt-in consent on the client plus a subscribed step.
- Rollback: wrangler rollback per trade worker, or revert e871f944 on main.

## PR 316 live (2026-12-17, 23:00 UTC)
- Merged bea56e1c. All 10 trade builds green, /app/version.txt shows bea56e1c on cleaning, painting, pool, handyman, electrical, hvac.
- Fix: postJobChecklist.ts and PostJobChecklist.tsx collided on case-insensitive disks (macOS vite build resolved the component import to the .ts file). Logic and test renamed to postJobChecklistModel. Button now says Write the post. No other .ts and .tsx source pairs collide (others are tests or css).
- Live walk on the cleaning demo at 375 and 1280: Finish this job card renders, no page errors.
- Rollback: revert bea56e1c on main, or wrangler rollback per trade worker.

## PR 304 live (2026-12-17, before PR 303)
- Invoice labels fix, commit 25091a65, deployed just before PR 303 (e871f944). Covered by the same live walk and build.json seq 1985.
- Obsidian Trades 00 Handoff Status and Decision Log updated for PR 301, 303 and 304 (hard rule, 2026-12-17).
