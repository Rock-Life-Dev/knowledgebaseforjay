# Defusely: product context

Read this before any plan, copy, outreach, post or report about Defusely. If a claim is not here
or in a source named here, do not make it. Live site wins for what customers see today.

Last checked: 2026-12-13. Labels: **[verified]**, **[Jay]**, **[inferred]** (needs Jay's confirmation).

Sources: live defusely.com (home, /pricing, /affiliates, /partners), repo
`rock-life-dev/defusely` main at 14e7e4d (`CLAUDE.md`, `README.md`, `category-design/`), project
memory. The product app (defusely.app) repo is not attached to this project, so app features are
taken from the marketing site only and are **not verified against the app**.

## One line

Reddit crisis response software. It turns a high risk Reddit thread into a structured War Room with
severity scoring, response governance and a client ready post-mortem. "Monitoring detects.
Defusely governs." [verified, live home]

## Category

Reddit Crisis Response (also "Reddit Crisis OS"). Jay's category design play: own the category, do
not look like a feature of a monitoring tool. [verified, category-design/01-pov-document.md]

## Who buys it (customer) [verified, live home]

- **PR agencies** managing Reddit crises across several client brands; they need stakeholder ready
  reports that justify retainers.
- **In-house communications teams** who need legal, execs and support aligned in one place.
- **Boutique crisis operators** who need defensible timelines and post-mortems.
- They already pay for monitoring (Cision, Meltwater, Sprinklr, Brand24, Talkwalker). We sit on top:
  "Keep your monitoring subscription. They spot the fire. Defusely is the fire department."

## Problems we solve [verified, live home]

- After the alert, nobody knows: who owns this thread, how serious it is, respond or monitor, who
  approves the draft, what to do first, how to explain it later.
- Reddit threads rank on Google for months and are cited by ChatGPT, Perplexity and Google AI
  Overviews, so a bad thread keeps hurting.
- Silence looks like guilt, corporate replies trigger pile ons, legal rewrites stall the response.

## What the product does (as the site claims it; see the code check above)

- AI severity score 0 to 5, thread summary, suggested actions; "under 3 min from Reddit URL to
  severity assessment".
- War Room per incident; 7 step Defuse Path: Detect, Assess, Contain, Decide, Craft, Coordinate,
  Post-mortem (the in-app view shows an extra Set up step, 8 in all).
- Reddit native response drafts; parallel approvals with an audit trail; role based access (Edit,
  Approve, View) from Growth up.
- Exportable post-mortem and impact reports (PDF and slides); incident tagging; time tracking.
- Competitive Intelligence add on (share of voice, competitor mentions).
- Alerts arrive three ways: direct API, email forwarding, or paste a thread URL.
- Built in "physiological sigh" breathing step before a response goes for approval.

## Checked in the app code (2026-12-13)

Source: app repo on Jay's Mac, ~/defusely-confilict-os-reddit-platform (last commit 2026-11-25).
The ~/Desktop/Defusely/app path in CLAUDE.md is a stale iCloud copy from March 2026.

- Built: severity 0 to 5 with six labels; War Room per thread per brand; the 7 step workflow;
  approvals with an audit trail; real API integrations for Brand24, Mention and Talkwalker.
- Partial: role based access (viewer and client limits are enforced in the browser only, not in the
  database); post-mortem export is PDF only, and "slides" is a landscape PDF, not PowerPoint;
  Meltwater works by email forwarding only.
- Not built: Cision; Competitive Intelligence add-on gating (open to everyone, no migrations for its
  tables, yet marketing sells it at $29/$49/$89); self serve Stripe billing (staging only, price IDs empty).
- Customers: zero paid. The "paying" orgs in the database are internal or complimentary. Oct 17: 24
  sign-in users, none new since Jul 2.
- ICP: US PR agencies with 10 to 200 staff and a crisis or digital practice; in-house comms at
  Reddit-exposed mid-market brands (DTC, gaming, supplements, fintech, consumer electronics).
  Personas: VP Brand, agency director, crisis director, legal, Reddit operator
  (docs/DEEP-RESEARCH-PERSONAS-2026-06-06.md).
- Pains: the first two hours of a Reddit crisis are chaos; hostile threads rank on Google for months;
  agency crisis work is invisible to the client.
- Founding partner terms: annual rate billed monthly, locked for life, manual Stripe invoices
  (GTM-outreach-pack-2026-07-10.md).

## Plans and prices [verified, live /pricing]

| Plan | Annual billing | Monthly billing | Brands | War Rooms a month |
| --- | --- | --- | --- | --- |
| Starter | $249/mo | $299/mo | Up to 2 | Up to 10 |
| Growth (most popular) | $649/mo | $799/mo | Up to 8 | Up to 40 |
| Scale | From $1,499/mo | From $1,499/mo | Unlimited | High volume |

Competitive Intelligence add on: Watch $29, Insight $49, Dominate $89 a month. [verified, CLAUDE.md table]
Trial: **7 day free trial, no card** on the live site. [verified live]

## Offers

1. **Customer:** 7 day free trial, or a white glove demo. Trial CTAs point to defusely.app/trial. [verified, CLAUDE.md]
2. **Founding partner program:** first 10 design partners get 12 months free, full access, direct
   founder access, co-branded case studies. Site says "6 seats remain". [verified live; seat count not verified]
3. **Affiliate and partner program** (/affiliates): 20% recurring (starter affiliate, consultants
   and boutique PR shops), 25% (agency partner, 3 or more paying accounts), up to 30% (strategic:
   global PR networks, crisis boutiques, resellers). [verified live]
4. **Monitoring platform partners** (/partners): monitoring vendors send alerts into Defusely by API
   or email so their alert ends in a resolution. [verified live]

## What we do NOT do (never claim)

- We are not a monitoring or social listening tool. We do not replace Cision, Meltwater or Brand24.
- Humans approve every response. Defusely does not post to Reddit on its own. [verified, "Humans stay in control"; auto-posting not claimed anywhere]
- No live paying customers, logos, case study results or testimonials exist. [memory: no live Stripe account]
- Do not repeat unverified site claims in outreach without proof: "trained on thousands of real
  Reddit crisis cases", "SOC 2 aligned", per module "saves X min/incident", integrations "already
  connected". [inferred risk; check the app first]
- PowerPoint export, an enforced paid CI add-on, live self serve billing, "80% faster response" or any
  other unsourced stat. [app code check 2026-12-13]
- No Cision integration exists. Meltwater works by email forwarding only, not an API connection.
  [app code check 2026-12-13. Jay decided 2026-12-13: keep the site copy as is. Outreach, ads and new copy still never claim either one.]

## Keywords [verified, live titles and copy]

Reddit crisis management; Reddit crisis response software; Reddit crisis management platform;
Reddit brand reputation; Reddit crisis playbook; Reddit crisis risk assessment; monitoring vs
response; crisis management for PR agencies.

## Rules for the .com site [verified, repo CLAUDE.md]

Live marketing site with strong SEO. Surgeon not architect: no restructuring, no route, heading,
meta or schema changes without Jay. Branch first, show diffs, Jay approves before main. Homepage
sections listed in CLAUDE.md must be preserved.

## Customer data today [memory 2026-12-12]

- Revenue: $0. Only a TEST Stripe account exists, no live account.
- No verified customers or founding partners on record in this project.

## Open conflicts (fix or decide)

1. Trial length, settled: 7 days is canonical (signup, trial emails, about 20 marketing pages). The
   14 days in repo CLAUDE.md, the app's AuthContext fallback, DevStatus and the CI add-on block are
   leftovers to fix. Read-only grace on days 7 to 14.
2. Integrations named differently: /pricing says Cision, Meltwater, Brand24, Talkwalker; /affiliates
   and /partners say Mention, Brand24 and Talkwalker are connected by API. Audit 2026-12-13:
   Cision is not built, Meltwater is email forwarding only. Brand24, Mention and Talkwalker are
   real API integrations (app code check).
4. Two pages share the title for "Reddit crisis response". One page should own it (Jay to pick).
5. Blog silent since 2026-06-07: the content engine saves drafts to a local folder that never
   reaches the repo. [Mac SEO audit 2026-12-13]
3. No live Stripe account, so a trial cannot convert to paid today. [inferred from memory]
