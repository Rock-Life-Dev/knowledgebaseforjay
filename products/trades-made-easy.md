# Trades Made Easy: product context

Read this before any plan, copy, outreach, post or report about Trades Made Easy. If a claim is not
here or in a source named here, do not make it. If this page and the live site disagree, the live
site wins for what customers see today, and the conflict goes in "Open conflicts" below.

Last checked: 2026-12-13. Labels: **[verified]** read from the source named, **[Jay]** Jay's own
decision or words, **[inferred]** my reading, needs Jay's confirmation.

Sources: live site tradesmadeeasy.com (home, /pricing/, /electrical/, all 10 trade pages,
/partners/apply/), repo `rock-life-dev/tradesmadeeasy.com` main at 6de92b8 (`docs/MODULES.md`,
`.build/CONTRACT-pricing.md`, `packages/entitlements/index.js`, `docs/affiliates/README.md`,
`docs/content/voc-bank.md`, `docs/content/pain-point-map-2026-11-13.md`,
`docs/content/terminology.md`), project memory.

## One line

One field service app per trade that quotes, schedules, invoices, chases the payment and asks for
the review, in that trade's own words, so the owner gets their evenings back. [verified, live home]

## Who buys it (customer)

- **Primary: the owner operator of a small trade business**, solo or a small crew, US and Canada.
  "Built for the owner of one van", not a shop of twenty. [verified, live HVAC copy and voc-bank]
- They run the crew by day and do quotes and invoices at night. Today they use Google Calendar,
  Square, a spreadsheet or pen and paper. [verified, voc-bank owner phrases]
- Purchase triggers: the first helper starts (per seat charges appear), a forgotten materials bill,
  a payment dispute, a season change, more than 20 visits a day. [verified, voc-bank]
- Spanish pages exist (`/es/`). [verified, pain-point map]

### The ten trade apps (all show "Live" on the site, 2026-12-13) [verified]

| App | Page | App host | Live H1 (what the page leads with) |
| --- | --- | --- | --- |
| Cleaning Made Easy | /cleaning/ | cleaning.tradesmadeeasy.com | Scheduling software that quotes, schedules and gets you paid |
| Landscaping Made Easy | /landscaping/ | landscaping. | Landscaping business software with automations (rain day, season pause, snow billing) |
| Pools Made Easy | /pool/ | pool. | Pool service software (water test log on the report) |
| Painting Made Easy | /painting/ | painting. | From the first bid to the last drop |
| Plumbing Made Easy | /plumbing/ | plumbing. | Water heaters, drains and permits |
| HVAC Made Easy | /hvac/ | hvac. | Tune-ups, installs and refrigerant |
| Electrical Made Easy | /electrical/ | electrical. | Quotes, permits and panel schedules |
| Contractor Made Easy | /general-contractors/ | contractors. | First bid to final draw |
| Roofing Made Easy | /roofing/ | roofing. | First measurement to final payment |
| Handyman Made Easy | /handyman/ | handyman. | Quotes the small job in two minutes |

### What each trade app has today [verified, each live trade page's "What is built" list, 2026-12-13]

Pitch a trade only from its row. Shared by most rows: branded invoices with status, ACH (US) and
e-Transfer email (Canada) on the invoice, tax for your state, payment reminders, booking page, review
requests, visit reports, works offline then syncs, "Say it" voice fill, drafts save as you type,
calendar feed, export anytime, support chat, material price tracker.

| App | Trade specific tools live today |
| --- | --- |
| Cleaning | Recurring visits with skips, room checklists and photos, one invoice per month, due dates and late fees, Monday owner email, win back list, where clients came from, CSV import, Smart writing |
| Landscaping | Landscaping and snow service catalog, quotes with several services, recurring services, rain day, season pause, snow day and snow billing, season mode |
| Pool | Weekly recurring pool visits, water test log on the report, pool service list and checklist, rain day, season pause |
| Painting | Paint service list, room by room bid, colour schedule with client sign off, lead safe record for pre 1978 homes, six paint checklists, bids with options and a deposit, change orders with signature, materials and receipts |
| Plumbing | Plumbing price book and quote, water heater and equipment record, service call checklists, permit and inspection tracker (manual entry) |
| HVAC | HVAC price book and quote, maintenance agreements, equipment history per address, refrigerant log, seasonal tune-up checklists, Dispatch SuperPower, permit and inspection tracker (manual entry) |
| Electrical | Electrical service list (19 services with starter prices), flat rate quote, panel schedule and circuit directory PDF, circuit readings, job checklists, before and after photos, e-sign change orders, CSV import, permit and inspection tracker (manual entry) |
| Contractors | Project service list, bids with options and deposit, phase checklists, schedule of values and progress draws, Ontario 10 percent holdback, subcontractor tracker and compliance vault, selection sheet, change orders, lien waiver log and lien waivers with e-signature, branded pay applications, permit and inspection tracker |
| Roofing | Roof measurement in squares, good better best shingle options, insurance claim record and supplement log, deposits and draws, warranty record, six roof checklists, photo proof, crew dispatch SuperPower, rain day, permit and inspection tracker |
| Handyman | Quick quote with hourly plus materials (minimum and trip fee), flat task price list, multi task job list, before and after photo per task, client sign off, materials and receipts, change orders, licence cap warning |

The permit and inspection tracker is a record the owner fills in by hand. It never pulls, files or
books a permit.

## More verified detail from the Trades Handoff on Jay's Mac (2026-12-13)

Source: ~/Documents/APP Dev /Trades/00 Handoff (Decision Log, Hard Rules, Status), Copy and Research folders.

- Audience: solo owners and trades up to 50 people (DL 2026-11-06). About 45 to 49% of owners in
  licensed trades are 55+ (Research/owner-demographics-by-trade-2026-11-06.md). Segments: residential,
  commercial, both (DL 2026-12-09). Regions: all of Canada and the US; BC first, then Ontario.
- Lead pains, in our copy: "Clients do not leave over the work. They leave when nobody tells them what
  is going on." and "Owners are tired of paying extra for every small thing."
  (Copy/TME features list insights page and site copy 2026-12-06.md)
- Live in all 10 apps: quotes, measured estimator, booking page, Dispatch, crew day link, job journal
  and PDF, photos and visit reports, invoices and receipts, progress billing and holdbacks, email
  reminders, bookkeeper copies, sub pay ledger, reschedule, win back, snow day sheet, Instant Quote.
  Off: card payments, paid estimates, QuickBooks, text reminders, Google review sync, Receptionist (mock).
- Founding offer (DL 2026-11-22, live Nov 23): owners 1 to 50 get Essentials free for life; 51 to
  150 free for 2 years; 151 to 250 half price for 12 months.
- Trial: reverse trial of All Powers, 14 days, no card (30 days for switchers).
- Module prices after the first 500 free seats (DL 2026-12-09): Marketing $29, Dispatch $19,
  Receptionist $19 (30 calls, then $0.50), Instant Quote $39 (300 quotes). Platform fee 1%, capped at $25.
- Billing: paid plans off; Stripe activation in review (DL 2026-12-10).
- Partners: Harold (Orange Vibe Coaching), Mike (LeanScaper). Real user: Josh (Casa Buena, BC electrical).
- Outreach rules: drafts only, at most 10 sends a day, 4 emails over 21 days, a reply stops the
  sequence, no commission figures in email (Outreach/outreach-templates-and-qa-gate-2026-12-08.md).
- Testimonials allowed: only Tyler (GC) and Stephan (Electrician), first name and trade, plus real
  public Reddit quotes. No review gating. No competitor named outside a sourced, dated comparison,
  never in ads. (04 Hard Rules.md)
- Search keywords: "jobber pricing" (US 4,400 a month), "jobber alternative" (KD 0, CPC $59),
  "housecall pro pricing", "[trade] software" (Research/seo-ai-search-research-2026-11-07.md).
- Competitors: ServiceTitan, Jobber, Housecall Pro, FieldPulse, Workiz, Joist.
- Google Play: 0 apps in production as of Nov 19; a personal account needs 12 testers for 14 days per app.
- Permits, in full: today the tracker is manual entry only, and Jay said on Dec 12 "we don't do
  permits", so never claim it. A regional permits upsell is planned, BC then Ontario (DL 2026-12-08);
  rollout beyond those is on hold (DL 2026-12-09); price and tier are open.
- The Mac Handoff Decision Log still lists the Nov 22 prices ($29/$99/$199/$399) and has no Dec 11
  entry. GitHub main is newer: commit b584080 changed apps/site/data/pricing-lock.json to
  99/149/199/299 (Jay's Dec 11 decision). Main wins; the Mac copy is behind.

## Problems we solve (owner's words, then our fix) [verified, voc-bank and pain-point map]

| Pain | Fix |
| --- | --- |
| "The price climbs after I sign up" | Price lock: the price you start at is the price you keep |
| "Built for big shops, half the features don't apply" | One app per trade, sized for one van or a small crew |
| "Per tech pricing" ("$259 per managed tech") | People are free: unlimited users on every paid plan |
| "The app needs a signal / loses my work" | Works offline once opened, syncs later |
| Chasing payment at night | Sent, viewed, paid status; automatic reminders; e-Transfer (Canada) and ACH (US) on the invoice |
| A rain day or skip breaks the recurring schedule | Rain day, skip and season pause keep the series |
| Materials never reach the invoice | Receipts and parts lines with markup on the job |
| Typing up quotes after a long day | Quote from your own service list, from the job site, by voice |

## Plans and prices

**Live on the site today (2026-12-13), USD a month:** Free $0 (1 user, 10 active clients),
Essentials $29, Power Up $99 (any 2 SuperPowers), All Powers $199 (all 6, "Best value"), Super T
$399 (multi-location, onboarding, priority support). "Nothing is charged today. Paid plans start
later; we will email you first." [verified, live /pricing/]

**Decided by Jay 2026-12-11 and merged to main, not yet deployed:** Free $0, Essentials $99,
Power Up $149, All Powers $199 (the target), Super T $299 (the decoy). Annual a month 79/119/159/239.
CAD 129/199/259/399. [Jay; verified in `packages/entitlements/index.js` on main]

- Owner billing is OFF. No owner has paid. Stripe live account has zero charges. [memory, verified 2026-12-12]
- Founding offer on the live site: first 50 owners get Essentials free for life, next 100 free for 2
  years, next 100 half price for a year. [verified, live /pricing/]
- 14 day trial in code (`TRIAL_DAYS`). Texting add on $15 USD a month, 500 texts. Done for you setup
  $199 USD one time (flagged off). [verified, entitlements]
- Rule: "People are free. Capability costs." No page prints a seat count for a paid plan. [verified, contract and test]
- Public plan names only: Free, Essentials, Power Up, All Powers, Super T. Never Base, Base plus two,
  Everything, solo, team, crew, company. [verified, affiliates README]

## Two offers. Never mix them.

1. **Customer offer (to a trade owner who runs their own business):** use the app for their own
   business. Free plan or Founding spot today, no card.
2. **Partner offer (affiliate):** a person or business that already reaches trade owners refers them.
   - Who: coaches, suppliers, associations, creators [verified, /partners/apply/ form], and
     **established shops that refer the independent tradespeople in their network who run their
     own businesses** (example: Oakwill Electrical). We do NOT ask a partner to sell to other shops
     or other trades. [Jay, 2026-12-12]
   - Terms: 30% of collected subscription revenue for the first 12 months, then 10% while the client
     stays, 30 day hold, $25 minimum, 60 day cookie, refunds reverse. [verified, live /partners/ and README]
   - What they get: tracking link, checkout code, QR, co-branded partner page at `/p/<slug>/`,
     private dashboard, weekly stand up. Backlink deal: their partner page on our site for a link
     from theirs. [verified live; backlink deal Jay 2026-12-12]
   - Partners can give a discount within caps: 20% off, 6 months, $20 fixed, 30 extra trial days. [verified, README]
   - Live partner: Harold, Orange Vibe Coaching, scoped to painting, roofing and general contractors. [verified, README]
   - Commission is only earned once billing is on. Today nobody pays, so partners earn nothing yet. [inferred from billing OFF; say this honestly if asked]
3. **Owner referral (separate):** an owner refers another owner; both get a discount after the first
   paid invoice (referrer 1 free month, new owner 20% off). [verified, entitlements]

## What we do NOT do (never claim)

- **We do not pull, file or book permits.** The permit and inspection tracker is manual entry
  only: the owner types the permit number, authority, date and result. No city booking. [Jay; verified MODULES.md]
- Not live, mock or flagged off (do not sell as working): ads engine (mock, so "ads placed for you"
  is not real yet), Receptionist SuperPower (mock), QuickBooks sync (awaiting Intuit approval),
  Google reviews sync (needs credentials), texting and SMS (needs Twilio), emergency SMS bot,
  e-Transfer auto match, wallets and PayPal, instant payouts, print fulfilment, Stripe automatic tax,
  done for you setup. [verified, MODULES.md status table]
- No Jobber or Housecall Pro import. CSV client import only. [memory, electrical audit 2026-12-13]
- No invented numbers, time saved, testimonials or user counts. The hours calculator says it is a
  planning figure. [verified, CLAUDE.md money rule]

## Keywords [verified, live page titles and H1s]

Field service management software; field service software pricing; cleaning business software;
cleaning business scheduling software; landscaping business software; pool service software;
painting business software; plumbing business software; HVAC business software; electrical
contractor software; electrical business software; general contractor software; roofing business
software; handyman software for small business; Jobber alternative; Housecall Pro alternative.

## Words and copy rules [verified, terminology.md and CLAUDE.md]

- Say client, visit, quote. Not customer, appointment, estimate (blog may say "estimate template").
- The word AI never appears in user copy; say Smart writing.
- No em or en dashes, no emoji, grade 8 reading level, sentence case.
- First mention of Trades Made Easy in outreach links to the page that fits the prospect: the trade
  page for one trade, the home page for several. [Jay, 2026-12-12]

## Competitors [verified, live /pricing/ table checked 2026-11-16, memory Dec 2026]

Jobber (Core $49, Connect $139, Grow $199 a month), Housecall Pro (Basic $79, Essentials $189),
ServiceTitan, JobTread, Joist, Invoice2go, YardBook. Our wedge: per trade words, flat price for the
whole crew, price lock, offline.

## Customer data today [verified, project memory 2026-12-12]

- 0 paying customers. 0 Stripe charges.
- Real signups: Josh, Casa Buena Developments (BC, electrical), founder access, first real signup
  test Dec 11. Harold (OVC, partner, cleaning account). Jay's own test businesses.
- Tests are deleted regularly; QA scripts keep creating new ones, so admin counts overstate signups.

## Open conflicts (fix or decide)

1. The live electrical page H1 leads with "permits", while Jay says we don't do permits. The page
   itself invites the drift. Suggest: change the H1 to lead with quotes and panel schedules.
2. Live prices ($29/$99/$199/$399) differ from the decided prices on main ($99/$149/$199/$299). Deploy pending.
3. Live home says "Ads are placed, tracked and tuned for you", but the ads engine is mock only.
4. `docs/MODULES.md` plan table still shows old prices.
5. Settings shows a "Permits early access, paid add on" card while the tracker is live.
