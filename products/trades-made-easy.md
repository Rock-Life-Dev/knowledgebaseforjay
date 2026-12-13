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

Before pitching one trade, open that trade's live page and quote only its "What you get today"
list. Electrical today lists: electrical service list (19 services with starter prices), flat rate
quote, panel schedule and circuit directory PDF, circuit readings, job checklists, recurring visits,
branded invoices, ACH (US), tax by state, payment reminders, booking page, review requests, visit
reports, before and after photos, e-sign change orders, offline, voice ("Say it"), CSV import,
material price tracker, permit and inspection tracker (manual entry). [verified, live /electrical/]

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
