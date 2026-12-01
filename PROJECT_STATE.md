# Quell — project state

Written as a handoff so work can resume cold, without the prior conversation.
Update it when something here stops being true.

---

## Start here — next session

> **Latest state: §62 (2026-12-01), §61 (2026-11-30), §60 (2026-11-25), §59 (2026-11-11, the 100-a-day job), §58 (2026-11-07), §57 (2026-11-06), §56 (2026-11-03), then §55 and §54.** The numbered list
> below predates them and some items in it are closed; where the two disagree,
> §56 is current. The repo now lives at **`C:\dev\quell`**.
>
> **The daily job publishes 20 guides a day from 2026-11-29** (was 100; Phillip
> lowered it). Its prompt is the scheduled task "Quell — 20 SEO pages a day".
>
> **§62 (2026-12-01): sign-ups reopened (`ALLOW_REGISTRATION=1`) with new
> guards, plus sign-in by emailed code at `/login/code`.** Item 6 below
> ("leave registration closed") is superseded. If the bot returns, Phillip
> gets an alert email; close again with `ALLOW_REGISTRATION=0` + redeploy.
>
> **§61 (2026-11-30): ISR Reads hit 75%.** Cause was mostly one of our own
> agents loading every page. Audit from the repo, never by crawling the live
> site. Resets on the 1st of each month.
>
> **Newest before that: §60 (2026-11-16 to 11-25)**: second sale, card declines recorded,
> two cart reminders, admin login moved to phillip.moore@meibum.com, Search
> Console export 2.
>
> **Next dated item: about 2026-12-09.** Pull Search Console again (in
> Phillip's Chrome) and add "Export 3" to `docs/SEARCH-CONSOLE-QUERIES.md`;
> compare positions of the guides the daily job strengthened. The 2026-11-17
> check is done: city pages are indexed (1,620), so `LOCATION_PAGES=off` is
> not needed.

**The store is live and takes real card payments.** `main` deploys to a shop
with a working checkout, and Google indexes it, so mistakes are public. Apply
migrations to Neon **before** pushing (§20) — the tracker in the root layout
means a missing table would hit every page, not one route.

### Open, in the order they matter

1. **DONE 2026-10-02 — Q-QRABWBQ9 shipped.** FedEx `878092741764`. The
   tracking email was confirmed sent in Resend by hand, and the order now
   records it itself (§44). Nothing further is needed on this order unless
   Chase gets in touch.

   **His order has no phone number** — it predates the field, which became
   required on 2026-10-02 (§43). Every order from here on carries one.
2. **DECIDED 2026-10-02 — Quell stays on Vercel Hobby. Do not raise the Pro
   upgrade again.** Phillip ruled it out and asked not to hear about it
   further. The reason is trust rather than price: **Vercel charged him for
   password protection set up on the DECB site and never refunded it.** He
   does not want the refund chased either, for now.

   **The underlying risk is real and accepted, not solved** (§ Hobby below).
   Hobby forbids commercial use and the shop takes card payments; the
   enforcement is a paused deployment. That is now a known accepted risk, not
   an open action. **If the deployment is ever actually paused, tell him
   immediately** — the site being down is new information, and is not the
   same thing as re-opening this decision.

   Consequences worth remembering: Hobby cannot have team members, so Ryan
   and Dr. Rynerson cannot be added to Vercel; and crons stay daily, so the
   abandoned-cart email can be up to a day late (§33).
3. ~~**Confirm the descriptor reads `QUELL DROP`**~~ and
   ~~**4. Ask Zen Payments about funding**~~ — **both closed 2026-10-05.**
   Phillip: *"we already figured out the Zen payments. No need to ask about
   that."*

   > **The answers themselves were not captured here**, because they were
   > settled outside this session. If the funding delay or a new-account
   > reserve ever matters — reconciling a deposit, or explaining a gap between
   > a charge and the bank — it has to be asked again rather than read off
   > this file. Noting that deliberately: an item marked closed with no answer
   > recorded is the kind of thing that later gets mistaken for an answer.

   **Stop raising either one.**

5. **Watch for a reply from Chris Whitmire** (§33). The other real person to
   reach checkout, on 2026-09-20; never charged. The recovery email was sent by
   hand on 2026-09-30 from `/admin/abandoned`, since his cart was past the
   seven-day bound. Replies go to `Phillip.moore@meibum.com`.

   **If nothing comes back in a few days, a short personal note is still worth
   sending** — not another nudge to buy, but a plain question about what
   stopped him. He reached the payment page and left, and that answer is worth
   more than the order.
6. **Leave registration closed** (§32), and decide deliberately rather than by
   drift. The bot returned on 2026-09-27 and got past Turnstile by buying
   solved tokens. Across fourteen accounts ever created, two were real. Reopen
   when subscriptions make accounts necessary — not before.
7. **Bing Webmaster Tools** (§24) — the last SEO item, and it needs Phillip
   rather than code. bing.com/webmasters → My Sites → **Import** → sign in with
   the Google account that owns Search Console → tick quelldrop.com. It carries
   the verification and sitemaps across, so nothing on the site changes.
   **Sign in with the personal Google account, not `Phillip.moore@meibum.com`**
   — the property is verified under the personal one (§18), and the work
   address will simply show no sites, which looks like the import failed.
8. **Vercel is on the free Hobby plan, which forbids commercial use.**
   **Superseded by the decision in item 2 — the shop stays on Hobby and the
   upgrade is not to be raised again.** The 2026-09-03 reasoning below is
   kept because the facts about the plan are still accurate and useful; the
   recommendation in it is not.

   Original decision on 2026-09-03: **leave it, and upgrade on the first real order.**
   Vercel's own wording is "Hobby teams are for non-commercial personal use
   only", and their examples of commercial use open with "processing payments
   from site visitors" — which is exactly what this site does. Enforcement is a
   **pause**: an email arrives, the site serves `503 DEPLOYMENT_PAUSED` until
   someone upgrades and resumes it from the dashboard.

   The reasoning for waiting, so it is not mistaken for an oversight: with no
   orders, a few hours of downtime costs nothing, and $20/month for a shop with
   no sales is money for nothing. Once orders arrive the same outage is lost
   sales on an indexed store. **The trigger is the first real order.** Pro is
   $20 per developer seat, viewer seats free — and it is the company's cost,
   not Phillip's.

   Hobby also cannot have team members at all, so Ryan and Dr. Rynerson cannot
   be added to Vercel until this is upgraded (§7).

   **What $20 buys, confirmed against vercel.com/pricing on 2026-09-03:** $20
   per **developer** seat, and **viewer seats are unlimited and free** — so Ryan
   and Dr. Rynerson cost nothing to add, and the bill stays $20 for as long as
   Phillip is the only person deploying. Pro also includes **$20/month of usage
   credit**; metered usage past it is pay-as-you-go (data transfer $0.15/GB,
   edge requests from $2/million), which this shop is nowhere near.

   > **Check Spend Management on the day you upgrade. It is on by default on
   > Pro, and its default action is to pause production deployments.**
   >
   > That is the same `503 DEPLOYMENT_PAUSED` this upgrade exists to avoid,
   > only triggered by a spend cap rather than a terms violation — and it fires
   > across **every project on the team**, not just the one that spent the
   > money. Two things make it worse than it sounds: the check runs every few
   > minutes rather than continuously, so the site keeps serving and accruing
   > past the cap before it trips; and **paused projects do not resume when the
   > cap is raised** — each one is resumed by hand from the dashboard.
   >
   > For a shop taking orders, a $40 invoice beats a dead checkout. Set the cap
   > with real headroom, keep the 50/75/100% alerts (SMS is available at 100%),
   > and decide the auto-pause switch deliberately rather than inheriting it.
   > Settings → Billing → Spend Management, and it needs the Owner or Billing
   > role.

   **Reimbursement.** Ryan asked on 2026-09-03 whether Phillip needed
   reimbursing for hosting. Nothing is owed yet — the site is on the free plan.
   When it upgrades, it should go on Aurora billing from the start rather than
   Phillip's card and a claim afterwards: it is the company's cost, and it
   keeps the account cleanly theirs when the personal-account question (§7)
   comes back around.
9. ~~**Confirm `QUELL DROP` on a real statement.**~~ **Closed 2026-10-05**
   with items 3 and 4 — same subject, same instruction to stop raising it. The
   descriptor is set (§9); whether it has been seen on a statement is not
   recorded here and would have to be asked again.

10. **Fulfilment: Ryan does it.** Settled by Phillip on 2026-09-15, closing the
    longest-standing open question here.

   The software side is already built and needs nothing: the admin alert fires
   when payment clears (`sendNewOrderNotificationEmail`, to `FULFILMENT_EMAILS`
   falling back to `ADMIN_EMAILS`), and marking an order shipped with a carrier
   and tracking number sends the customer a shipping notice. **Two things are
   worth confirming with Ryan rather than assuming**, because the code cannot
   settle either:

   - **Is `ryan.peterson@meibum.com` in `FULFILMENT_EMAILS`?** If not, the
     packing alert for the first order goes to Phillip alone.
   - **What address receives returns?** `/terms` promises 30-day returns on
     unopened bottles and names no address. Ryan packing outbound does not
     automatically mean he receives inbound.

   *(Ryan does know the shop is live: his "I didn't realize that you were so
   close to go-live" on 2026-09-03 was his reply to Phillip telling him. An
   earlier version of this file read that as him being unaware.)*

   > **The line about Ryan having an account is correct, and a "correction" to
   > it on 2026-10-06 was wrong — see §52.** That day I read the user table and
   > found one row, and said so here. I had read `quell_dev`, not production.
   > Production has had two rows since 2026-09-03: Phillip's and Ryan's.
   >
   > Being in `ADMIN_EMAILS` and having an account are different things, and
   > this file asserted the second from the first. **That is the exact drift
   > `/admin/staff` was built to show** (§50): nothing in the app put the
   > allowlist and the user table side by side, so a wrong line here could sit
   > unchallenged for a month.

11. ~~**Give Ryan a way in**~~ — **WITHDRAWN 2026-10-14, see §52.** It rested on
    "production has one user row", which came from the **dev** database. Ryan has
    had an account since 2026-09-03 and is an admin. If he cannot sign in, the
    answer is *Forgot password* on `/login`. The steps below are kept only
    because they are still how a genuinely new admin would be added.

    **Check `/admin/staff` first.** It lists `ADMIN_EMAILS` as the running
    deployment sees it. If Ryan is already there as *No account yet*, step 1 is
    done and only step 2 is left.

    1. If he is not listed: Vercel → the Quell project → Settings →
       Environment Variables → `ADMIN_EMAILS` → append `,ryan@...` to the
       existing value → Save. **Then redeploy**, because environment variables
       are bound at build time and the running deployment will not see the
       change: `npx vercel redeploy --target production`.
    2. On `/admin/staff`, click **Send setup link** on his row. Ryan chooses
       his own password from the emailed link; nobody else sees or sets it.

12. **Backlinks from the sites already in the family** (§51). **Deferred by
    Phillip on 2026-10-13 — "save that task for later" — and he asked to be
    reminded the next time this comes up.** Nothing has been done yet.

    > **Why they are missing, learned 2026-10-26: Phillip is rebuilding all
    > four sites, and the rebuilds will carry a link to Quell.** The absence
    > is sequencing, not an oversight, and it should not be raised again as
    > though it were one. Re-measured that day across the four homepages and
    > 36 inner pages from their sitemaps — still zero mentions, as expected.
    > **What to check instead is whether a rebuilt site has shipped**, and
    > whether the link actually made it in; that is the moment this becomes
    > actionable. The DECB rebuild lives in its own repo at
    > `C:/dev/dryeyecenterofbrentwood`.

    He asked whether eyecare directories could supply backlinks. **Mostly they
    cannot**, and that is the finding worth keeping: what exists is
    *practitioner* directories (VA optometry, Unum's provider locator, BBB's
    optometrist category) which list clinicians seeing patients, not a product
    company. The one real trade list found was Ophthalmology Management's
    manufacturers directory, from **2009**, with no submission route. The
    industry bodies — The Vision Council, AOA — are paid membership, which is
    Phillip's call and never to be triggered on his behalf.

    **The actual opportunity was measured on 2026-10-13. All four sites are
    live and not one of them links to quelldrop.com:**

    ```
    blephex.com                     200    0 mentions
    meibum.com                      200    0 mentions
    centersfordryeye.com            200    0 mentions
    dryeyecenterofbrentwood.com     200    0 mentions
    ```

    Quell's own footer links **out** to meibum.com and gets nothing back.

    > These are established dry-eye sites linking to a dry-eye product from the
    > same company: relevant, editorially justified, free, and under Phillip's
    > control or Ryan's. **One link from blephex.com is worth more than fifty
    > directory listings**, because links from unrelated directories are largely
    > discounted and these are not.

    Also worth having: a link from **Dr. Rynerson's practice** (he developed the
    formula and wrote *Dry Eyes — The Cause, The Cure*, so it is about as natural
    a link as exists), and a check on whether the **AAO 2026 exhibitor listing**
    for booth 1054 persists online and which domain it points at. A free
    **Google Business Profile** is worth doing for local visibility rather than
    link value.

    **What was offered and not yet built**, any of which can be picked up:

    1. A listing pack — name, address, phone, categories, description — built
       only from the verified `COMPANY` constants and approved claims, **with no
       redness claim** (§51), so a submission is copy-paste.
    2. Link copy and HTML for blephex.com, meibum.com and centersfordryeye.com,
       for Ryan or Tradebuilder to drop in.
    3. The link added directly to the DECB site, whose code is in-house at
       `C:/dev/dryeyecenterofbrentwood`. **Needs a decision first:** DECB is a
       clinic, so a clinic page recommending a product the same people sell
       should disclose the relationship rather than read as a neutral
       recommendation.
    4. An email to Dr. Rynerson asking for the link.

    > **What must not be done, and it matters more here than usual.** No bulk
    > directory submissions and no paid link packages. Those are link schemes
    > under Google's policies, and §49 already carries doorway-page and
    > scaled-content exposure across 1,400 pages. **A link-scheme signal on top
    > of that is the combination most likely to draw site-wide action** — which
    > would take the whole store out of search, not just the city pages.

    I cannot create the accounts or submit the forms: that is sign-ups and form
    submissions carrying his business details. The work is to prepare them so
    each one is a paste.

### Agreed next build, in order (2026-09-15)

Phillip's call after a review of what the site is missing. Deliberately ordered:
the first must exist before ad money is spent, and the second tells you whether
the third is worth building.

1. ~~**Campaign attribution (UTM).**~~ **Done 2026-09-16 (03c416d, 70cc1e1).** `lib/analytics.ts` classifies traffic as
   `search` / `link` / `direct` only, which is fine for organic and useless the
   day a Meta ad runs — every click lands in `link`. Capture `utm_source`,
   `utm_medium` and `utm_campaign` on first visit, store them on the visit row
   beside `source`, and the revenue-per-day chart already in `/admin` becomes
   revenue per campaign. **Attribution cannot be reconstructed afterwards**, so
   this has to ship before the spend. Half a day.
2. ~~**Reorder nudge.**~~ **Done 2026-09-30 — see §34.** Timed to quantity
   rather than a flat 35 days, which was the one thing the original note got
   wrong: a two-bottle customer is only half way through at 35 days.

   *(Original note kept below.)* A 10 mL bottle at one drop three times daily
   in each eye
   runs out in roughly five to seven weeks, and nothing prompts a second
   purchase. An email at ~35 days needs only the order date, which is already
   stored, and Resend, which is already wired. About a day. **Do this before
   any subscribe-and-save**: recurring billing through Authorize.net is a much
   larger job, and the reorder rate this produces is the evidence for whether
   it is worth it.
3. ~~**Email capture for non-buyers.**~~ **Done 2026-09-16 — see §30.** It
   landed as the dry eye self-check rather than a signup box: a questionnaire
   that answers a question about *you* is a far stronger reason to give an
   address than a newsletter, and it costs no margin. Live at `/self-check`,
   linked from the homepage hero, in the sitemap, with an admin tab and CSV
   export.

   > **Whatever gets sent is marketing for an FDA-regulated OTC drug** and
   > needs the same claim discipline as the site: nothing the Drug Facts *Uses*
   > panel does not support, and no redness (§9). A reorder reminder is safe
   > ground because it says nothing about what the product does.

**All three are now built.** The next thing on the table is **subscriptions**
(`lib/subscription.ts`), and the reorder reminder is what produces the evidence
for whether they are worth the Authorize.net ARB work: if people reorder when
asked, recurring billing is worth building; if they do not, it is not — which
is a far cheaper way to find out than building ARB first.

### Where else the self-check mechanism could go

It is more general than a quiz: a gated, scored, emailed assessment that writes
a qualified lead with campaign attribution. Noted 2026-09-16 while it was fresh.

- **Back-in-stock notify.** Stock is modelled and `OutOfStock` already ships in
  the structured data, but a sold-out page just loses the visitor today. Same
  form, same table, a different `source` — which is the field that exists so
  two sources never blur together.
- **A practitioner list.** The one worth thinking hardest about. Aurora sells
  through eye-care professionals, and the same mechanism with different
  questions — *how many dry eye patients do you see a week?* — collects a lead
  worth far more than a consumer email. It is also the natural bridge to the
  BlephEx certification material now filed in the DECB project.
- **Not** a generic "join our newsletter" box. This works because it gives
  something back before it asks; a box that only takes converts a fraction as
  well and teaches people to ignore the site's asks.

### The Meta Pixel — blocked on a privacy-policy decision

Raised 2026-09-15 and **not** built, for a reason that is not stylistic.

`/privacy` currently states: *"We do not use advertising trackers or third-party
cookies on this site."* A Meta Pixel is exactly that, so installing one makes a
live privacy policy false. Phillip has previously asked for that policy to be
left as it is, so this is his decision to make knowingly rather than a detail to
slip past.

Two things to weigh when it comes up:

- **Health sites are the worst neighbourhood for browser pixels.** Meta's own
  business terms prohibit sending health information, and pixels on
  health-related sites have produced some of the largest privacy settlements of
  recent years. A browser pixel auto-collects the page URL, so a visitor
  reading `/drug-facts` would send Meta that they viewed a page about an eye
  medication. Aurora already has an FDA finding on the sister properties.
- **Prefer the Conversions API to the browser pixel.** Server-side survives ad
  blockers and iOS tracking prevention, which eat a large share of browser
  events — and it sends exactly the payload we choose ("a purchase happened,
  value $59.98") rather than auto-collecting URLs. For a regulated product it
  is both the safer and the more accurate option.

The pixel buys nothing until there is ad spend, so the sequence is: UTM first
(no privacy implications, works for every channel), Meta's side later, alongside
the policy edit.

### Meta Conversions API — agreed 2026-09-15, waiting on credentials

Phillip's position, and it is the right one: the point of Meta advertising is
reaching people who buy products like this, and that needs Aurora's conversion
signal fed back to Meta. **The Conversions API supplies exactly that** — the
same custom audiences, lookalikes and Advantage+ optimisation a browser pixel
would, because it sends the same events. Choosing server-side gives up no
targeting.

It is also the better integration on its own merits. Ad blockers and iOS
tracking prevention drop a large share of browser pixel events, while
server-sent events arrive; and the strongest identifier Meta matches on is a
hashed email, which this shop already holds at checkout.

**Blocked on Phillip:** a Meta Business account, the dataset (pixel) ID, and a
CAPI access token. The token is a credential — it goes into Vercel as a
**Secret**, like `TURNSTILE_SECRET_KEY`, and must never be pasted into a chat.

> **Expectation worth setting before the first campaign.** Lookalike audiences
> need a seed of roughly 100 buyers (Meta's own minimum) and work better with
> considerably more. At zero customers there is nothing to model, so early
> campaigns necessarily run on interest targeting whatever is installed. The
> reason to wire CAPI *before* launching is that the signal starts accumulating
> from order one — not because lookalikes will work on day one. They will not.

When it is built, `/privacy` needs Meta added to the list of who data is shared
with, beside Authorize.net and Resend. That is an addition, not a retraction:
re-reading the existing sentence — *"We do not use advertising trackers or
third-party cookies **on this site**"* — server-side CAPI does not contradict
it, because nothing runs in the visitor's browser and no third-party cookie is
set. A browser pixel would contradict it outright.

### Account ownership — worth settling, not urgent

Checked 2026-09-03. **The domain is already on the company's GoDaddy account**,
which is the one asset that would be painful to recover, and it was bought there
deliberately so there would never be a transfer to do (§18).

**Vercel is already a Team** (`quell1`, "Quell") rather than a personal account,
so giving the company access is an invitation rather than a migration.

> **Corrected 2026-09-15:** Phillip confirms Vercel and GitHub are both on his
> **company** account, not a personal one, and the same goes for Cloudflare
> (§28). The paragraph below predates that and is kept only for the one point
> that still stands on its own: the repo sits in a **user namespace**
> (`Phillipcode12`) rather than an Aurora **organisation**, which is a
> different question from whose email logs in. Worth confirming which it is
> before the continuity clause in Ryan's agreement is drafted.

**The GitHub repository is under a user namespace** — `Phillipcode12/Quell`. Git being
distributed makes this far less severe than it sounds: every clone is a full
copy with history, so the company is not locked out of the code the way it would
be locked out of a domain. It is still worth moving to an organisation in
Aurora's name, for two reasons that are contractual rather than technical: the
agreement Ryan wants has continuity clauses and this is the concrete instance of
them, and Phillip's own review of the BlephEx sites flags Tradebuilder holding
DECB's asset bucket as a continuity risk — holding Quell's repo personally is
that same pattern with him in the vendor seat.

**The one risk in moving it** is Vercel's GitHub connection: it must be
re-authorised to the new organisation afterwards, and if that is left half done,
pushes stop deploying silently. Verify with a real push rather than assuming.
No credential needs re-entering — neither change touches the environment
variables.

**Waiting on other people:** the **written terms** from Zen (§21), and Ryan on
**fulfilment** — who packs, who takes returns (§13).

---

### Where 2026-09-02 ended — 24 commits, all pushed

Working tree clean, `main` in sync, nothing left running.

**Shipped:**

- **First-party visit counting** (§23). `/admin/analytics`, the Traffic tab:
  live count; visits, orders and revenue for today / 7 / 30 days; **two 14-day
  charts**, visits and bottles sold; how people arrived — search, link or
  direct — with the referring host; and a **month-by-month table, all time**
  with bottles, conversion and average order value. **It is a counter and
  stores no page paths**, and **nothing is ever deleted**, both by decision.
  Migration applied to Neon before the push, in that order.
- **Product, Organization and WebSite structured data** (§24). The site had
  none. No `aggregateRating` and no `review`, guarded by tests — see item 1
  above for why that matters when the testimonials land.
- **The vercel.app fallback is out of the index.** `robots.ts` checked the
  configured URL rather than the serving host, so `quell-six.vercel.app` was
  serving `Allow: /` for the identical shop. Three guards now.
- **The emu's nudge** is smaller and takes itself away after 8 seconds (§22).
- **Two admins added** — `docjmrmd@gmail.com` and `ryan.peterson@meibum.com`
  (§7). Neither has registered yet; they become admins the moment they do.
  `ADMIN_EMAILS` moved from Secret to Config so it can be read back.

**Settled:**

- **The fraud filters are on.** Confirmed by Phillip against the Merchant
  Interface — AFDS, daily velocity among them, configured earlier. The stale
  line was the one saying to turn them on. This makes Upstash less urgent,
  though still worth doing (§14 item 7).
- **The live test charge is reconciled.** `121807006102` refunded at the
  gateway, order `Q-7DAGMJPS` cancelled on the site, stock back to 250 and
  verified against the production database. All nine production orders are
  cancelled; **there has still been no real customer order.**
- **The statement descriptor is `QUELL DROP`** — Account Change Form completed
  with Dr. Rynerson (§9).
- **The Authorize.net gateway business name needs no change.** The descriptor
  comes from the merchant account, not the gateway. Phillip checked the hosted
  payment page and it shows **"Quell"**, so Aurora Pharmaceuticals appears
  nowhere in the buying flow. Closed; do not re-open it from Zen's email.
4. **Ask buyers for a rating, and collect it in the admin.** Phillip's call on
   2026-10-02, noted for a later session — **not started.**

   A separate email to someone who has bought, asking them to rate the product.
   The rating comes back to the site and lands in `/admin` for review.

   **Why it is worth building:** `lib/structured-data.ts` deliberately emits no
   `aggregateRating` and no `review` until genuine ones exist (its own note
   says so). Star ratings in search results move click-through more than almost
   anything else available to this shop, and **this feature is the switch that
   turns them on.** It is also the SEO work with the least regulatory exposure
   — a customer's own words are not a claim by Aurora.

   **Build notes worth having before starting:**

   - **Follow the established email pattern.** A `reviewEmailSentAt` column on
     `Order`, a daily cron, marked before sending so a crash costs a missed
     email rather than a duplicate — exactly as §33, §34 and §44 do. The
     migration goes on by hand before the code deploys.
   - **Timing: after it has been used, before the reorder nudge.** A bottle is
     reckoned at 35 days (`DAYS_PER_BOTTLE`) and the reorder email fires on
     that schedule. Around **14 days from shipping** gives someone time to form
     an opinion without two emails arriving together. Key off `shippedAt`, not
     the order date — the clock starts when the parcel does.
   - **Only real purchasers.** A tokenised link tied to the order, the same
     shape as guest order lookup (order number plus the email on the order).
     An open form is a spam magnet and poisons the thing it exists to collect.
   - **Moderation, with a line that matters.** Reviews should not publish
     themselves; the admin approves. **Filtering spam and abuse is fine;
     publishing only the positive ones is not** — under FTC rules, presenting a
     curated subset as representative is deceptive. If a one-star review is
     genuine it stays, and the honest answer to it is a reply, not a delete.
   - **Never incentivised.** No discount for leaving one. A material connection
     has to be disclosed, it taints the review, and fabricated or paid review
     markup gets a site penalised rather than ranked. Just ask.
   - **Do not emit an aggregate off one review.** A 5.0 from a single customer
     is technically true and reads as a lie. Hold `aggregateRating` until there
     are enough to mean something.
   - `/reviews` already exists as a page and is currently linked only from the
     footer (§47) — it is the obvious home for these.

   **Start with Chase.** `Q-QRABWBQ9` shipped 2026-10-02, so he is the only
   person who could answer one today, and a hand-written email asking him
   is worth more right now than the machinery.

- **The privacy policy** keeps its own wording. The word "analytics" came out
  of the no-tracking sentence and nothing on the page is false. One optional
  sentence about the collected-automatically list is still unwritten (§23).

> **The one process rule to carry forward.** Cancelling an order in
> `/admin/orders` **moves no money** — the app has no refund path at all, and
> the admin's own confirm dialog says refunding is done in the Authorize.net
> merchant interface. This was misread once today. **For any paid order, do
> both, gateway first:** refund at Authorize.net, then cancel in the admin, so a
> failure at the gateway never leaves the site claiming a refund that did not
> happen. If a customer asks to cancel and only the admin button is clicked,
> they wait for a refund that never arrives and their next move is a chargeback
> — and on a high-risk account the chargeback ratio is what gets processing
> withdrawn (§21).

---

## 35. The first real sale — 2026-09-30

```
Q-QRABWBQ9      paid
Chase Becker    Bettendorf, IA
1 bottle $29.99 + $10.00 shipping = $39.99
Authorize.net transaction 121847268368
placed 20:38 Central, paid by 20:40
```

**The whole chain ran correctly on a real customer for the first time**: hosted
payment page, webhook, transaction id written, status flipped to `paid`, stock
250 → 249. None of that had been exercised outside a test.

### It did not show in Authorize.net's dashboard, and that was fine

Worth recording because it will happen again. The dashboard reports **settled**
money; a transaction sits *unsettled* until the day's batch. It was visible
under **Manage Transactions** immediately, reading **"captured charge"**, which
is what matters — `authCaptureTransaction` means authorised *and* captured, so
the money is committed and only the clock is outstanding.

> **Funding is not Authorize.net's.** Authorize.net is the gateway and never
> holds the money; the deposit comes from the merchant account, which **Zen
> Payments** arranged. Aurora has **no Zen portal** — only Authorize.net
> access — so funding questions (delay from settlement, any new-account
> reserve, which bank account is on file) go to Zen support directly. Their
> details are in the onboarding thread with the DBA Account Change Form.

### The thing that nearly went wrong

The order was placed with **`chasebecker27@gmal.com`** — `gmal`, not `gmail`.
Syntactically perfect, so every validator accepted it, and the confirmation
bounced. **A customer had paid $39.99 and held no record of it**, with no way
to work out why.

That address is not only the receipt. `Order.email` is what guest order lookup
matches on, where the shipping notice goes, and where the reorder reminder
would land in five weeks. One typo broke four things quietly.

Corrected on 2026-09-30 from `/admin/orders` and the confirmation resent.

---

## 36. Catching a mistyped email — shipped 2026-09-30

Three parts, because one was not enough.

### 1. A mail-server check at checkout, which refuses

A domain with no MX record cannot receive email. That is a fact about the
internet rather than a guess about the typist, which is what makes it safe to
refuse an order over.

**It fails OPEN, unlike every other guard here.** The others protect the shop
from an attacker; this protects a customer from a typo, and refusing a paying
customer because a resolver was slow is worse than an undeliverable receipt.
Only a definitive "this domain publishes no MX" refuses.

> **This shipped broken three times, each for a different reason, and each only
> visible against the real thing.** Worth reading before touching it:
>
> 1. **An A-record fallback** honoured RFC 5321's implicit MX. Parked typo
>    domains publish A records pointing at advertising pages — `gmial.com` and
>    `yaho.com` both do — so the fallback allowed exactly what this exists to
>    catch.
> 2. **`ENODATA` was unhandled.** `resolveMx` throws it when a domain exists
>    with no MX, which is precisely a squatted typo domain. The catch only knew
>    ENOTFOUND, so everything fell through to "allow".
> 3. **`node:dns` does nothing on Vercel.** It worked perfectly on a developer
>    machine. Serverless sandboxes frequently cannot make direct UDP queries to
>    a resolver; the lookup fails as a transport error and fail-open allows
>    everything. **Two deploys passed their tests and blocked nothing.**
>
> It now uses **DNS-over-HTTPS**, an ordinary HTTPS request that works anywhere
> the app can already reach Authorize.net and Resend.

**Two resolvers, because they disagree.** For `gmial.com`, Cloudflare returns
SERVFAIL — ambiguous, so allowed — while Google returns NOERROR with zero MX
records, which is definitive. Asking only one let a whole class of typo through
as "unknown".

**No real customer is blocked**, and that property is tested rather than
asserted: 45 genuinely odd but real domains — corporate addresses from actual
signups here, older ISPs, international providers, privacy mailers, eye-care
practices — none blocked. Fifteen are kept as a regression guard.

### 2. A "did you mean?" suggestion, which asks

`hotnail.com` and `outlok.com` are registered and **do** publish MX, so the
check above cannot refuse them — that is a fact, not a judgement. The client
offers a correction instead and lets the customer decide, which never blocks a
real address.

It uses **Damerau** distance, not plain Levenshtein: a transposition like
`gmial` for `gmail` is the most common typo there is and scores as *two*
substitutions under plain edit distance, so the main case would have sailed
through a threshold of one.

> `NEVER_CORRECT` exists because **`mail.com` is one inserted character from
> `gmail.com` and is a real provider with millions of mailboxes.** Suggesting a
> fix to someone who typed their own address correctly is worse than saying
> nothing.

### 3. A correction in the admin, for when it happens anyway

`/admin/orders` → **"Fix email & resend confirmation"**. It **changes the
address on the order** rather than sending a one-off copy, because everything
downstream reads `Order.email`. Runs the same mail-server check, shows the same
suggestion, and updates the record *before* sending — a failed send then leaves
a correct order that can be retried, rather than an address already proven
dead.

### And a phone number — optional at first, required from 2026-10-02

> **Superseded.** This shipped optional on 2026-09-30 and was made **required**
> two days later. The original reasoning is kept below because it was sound and
> may apply again; what overrode it is recorded in §43.

A second route to someone who has already paid. **Optional, deliberately**: a
required phone field is among the most abandoned inputs in checkout, and
trading real orders for a rarely-used fallback is a bad exchange. Seven
required fields before, seven after.

Labelled **"Phone (optional)"** and nothing more. A draft read *"only if
there's a problem with your order"*; Phillip cut it, rightly — it plants the
idea of a problem at the moment someone is deciding to pay.

Validated as loosely as possible and stored verbatim, extensions included.
**Never marketed to** — texting it needs separate consent under US TCPA rules
and nobody has given that. **That last part did not change when the field
became required.**

---

## 37. The traffic report was measuring us, not them — fixed 2026-09-30

Found while trying to answer a plain question: where did the first real
customer come from?

```
466 of 468 visits ever recorded:  "direct"
search arrivals, in a month indexed:  0
the only two referrers ever seen:  quell-six.vercel.app  (our own preview domain)
```

**`/api/track` was reading the wrong referrer.** It took
`request.headers.get('referer')`, which is the browser's referrer for *the
tracking fetch itself* — the page the fetch was made from, which is always our
own site. `referrerHost` then did exactly its job and stripped it as internal,
`classifySource(null)` returned `direct`, and every visitor on record became a
direct arrival.

> **The two exceptions are what gave it away.** Both name
> `quell-six.vercel.app` — the Vercel preview domain. A non-null referrer only
> ever appeared when the page's own host happened to differ from
> `NEXT_PUBLIC_APP_URL`. The column was recording *us*, never them.

**The arriving referrer only exists in `document.referrer`, and only the client
can read it**, so it now travels in the request body. The server caps it at
2048 characters and classifies from that; the header is no longer consulted.

### Why the old rows are left alone

They are not relabelled and not deleted. "Direct" was never measured for any of
them, and back-filling from anything else available would be inventing data
rather than recovering it. **Traffic sources before 2026-09-30 mean nothing, and
the honest handling is to know that rather than to paper over it.**

### What it cost, concretely

The question about the first order is unanswerable. Order `Q-QRABWBQ9` carries
no campaign tags, which is trustworthy — the UTM path works, and a
`facebook`-tagged visit in the table proves it end to end — **so no tagged
advert brought him**. Beyond that there is nothing, because the one column that
would have said so was recording our own domain. A visit ran 20:36:44 →
20:40:11 Central spanning the order at 20:38:25, so roughly three and a half
minutes from arrival to paid, but its `direct` label is meaningless.

Google Search Console is the only independent record of a search arrival that
day, and it is Phillip's to read (§18: **personal Google account**).

### The test

`src/app/api/track/route.test.ts`, 11 cases. Every request in it sends a
`Referer` header pointing at our own site, because that is what a browser
really sends — so each assertion about the body referrer is also an assertion
that the header is ignored. **Verified by mutation**: restoring the old header
read fails three of them. A UA is required in each request or `isBot` rejects
it, which is correct behaviour and worth knowing before editing the file.

---

## 38. The Emails tab, and one shape for every admin tab — shipped 2026-09-30

### The Emails tab

`/admin/emails`. **One row per person, every address the shop holds.** The
addresses live in three tables for three good reasons — `Order` (anyone who
reached checkout, guests included), `User` (accounts), `Subscriber` (the
self-check) — and the same person can be in all three with a different subset
of their details in each. This merges them and fills in the name and phone
where they exist.

Merging happens in `lib/contacts.ts`, not in SQL, and reads **every** row rather
than a page of each. That is not laziness: the account row that supplies
someone's name may be on page four while their order is on page one, so a
paginated merge is not merely slower, it is wrong. Only the display is capped,
at 500. The cost is a slower admin page at some size far beyond this shop, and
the failure mode is slowness rather than a wrong list.

> **The `Use` column is the reason it is safe to have this tab at all.**
>
> ```
> Opted in       asked to hear from us, via the self-check
> Customer only  gave an address to get a receipt
> Do not email   an account or an abandoned cart, and nothing more
> ```
>
> A single undifferentiated list of addresses is how somebody sends a marketing
> email to a person who never asked for one. `opted-in` beats `customer` when
> someone is both, because asking is the stronger permission. The column is in
> the CSV as well as on screen, for the same reason the self-check safety flag
> is: dropping it would make the export a worse record than the database, and
> getting it back would take a second decision nobody can see being made.
>
> **There is deliberately no "email everyone" button.**

**Phone numbers are never a marketing channel** and the page says so. Texting
needs separate express consent under US TCPA rules and nobody has given it
(§36).

Two merge rules worth knowing before editing `lib/contacts.ts`:

- **Addresses are grouped by lowercase and nothing else.** No stripping of dots
  or `+tags`, even though some providers treat those as one mailbox. Listing one
  person twice is untidy; merging two people silently attributes one person's
  orders and phone number to another. A test holds this open.
- **An account name outranks a shipping name**, however much newer the order is.
  The account name is what someone called themselves; a shipping name may be
  whoever the parcel is addressed to.

**Verified against production data**, not only against its own tests: 13 orders
+ 2 accounts + 2 subscribers → **7 people, 0 duplicates**, and the one genuine
cross-table merge resolved to `account+self-check`.

### Every tab now has the same shape, and a CSV

The tabs had drifted — two page widths, two different headers, one tab
rendering cards where the rest rendered tables, and a Download CSV on only
three of six. Fine to read one at a time, annoying to use as the set it
actually is.

`components/admin/AdminLayout.tsx` now holds the shared furniture:
`AdminPage`, `AdminHeader`, `AdminStats`, `AdminToolbar`, `DataTable`,
`TruncationNote`, `Chip`, `formatAdminDate`. **`AdminToolbar` requires
`exportHref`** — not optional by accident; that is what stops the next tab
shipping without a CSV.

```
Orders      cards (deliberate)  + CSV   NEW
Customers   DataTable           + CSV   NEW
Abandoned   table               + CSV
Self-check  table               + CSV
Emails      DataTable           + CSV   NEW
Traffic     tables              + 2 CSVs NEW  (monthly series, campaigns)
```

**Orders stays cards on purpose.** It is the view a box gets packed from, so the
address and line items have to be readable at a glance rather than squeezed into
cells. Its CSV is the spreadsheet-shaped version, one row per order with the
address flattened and the items in a single cell.

Two things a spreadsheet needs, done everywhere:

- **Money and percentages export as plain decimals**, never `$39.99` or `2.1%`
  — a spreadsheet can sum `39.99` and cannot sum the other.
- **`formatAdminDate` replaced `toLocaleString()`** on the Orders tab. That
  formatted on the server in whatever timezone the serverless region happened to
  be, so the same row could read differently between requests. A fixed
  `YYYY-MM-DD HH:MM` is also what a spreadsheet parses as a date.

`lib/customers.ts` was extracted from the Customers page so the page and its CSV
build the list from one copy of "what counts as a customer" rather than two that
can drift.

> The traffic CSV carries a note that **source columns before 2026-09-30 are not
> meaningful** (§37). Its `search` and `link` columns are zero for that period
> because nothing was measured, not because nobody arrived that way.

### Deleting an address — added 2026-10-01

The tab shipped read-only and immediately turned up junk: `rgwrgt@gmail.com`
with the name `fgbbgf dfbbf`, and `moorerevenue@oitlook.com` — a typo'd test of
Phillip's own. So rows can now be deleted, with one hard rule.

> **An address that has ever paid cannot be deleted here.** Paid and shipped
> `Order` rows are financial records: they reconcile against Authorize.net, a
> tax return is built from them, and they are the evidence if a charge is
> disputed. Nothing on a screen whose job is removing junk should be able to
> take one, however many clicks it asks for first.

It is **all-or-nothing**, not partial. Removing someone's account and subscriber
rows while keeping their paid orders would leave a customer who still exists but
can no longer be found by the thing that identifies them.

That is not an erasure policy. A genuine request to erase a customer's details
has to decide what happens to the order history, and it should not share a
button with deleting `rgwrgt@...`.

**What deletion does remove:** the account, the self-check signup, and `pending`
or `cancelled` orders. No money moved on those, so there is nothing to
reconcile. Two schema facts it leans on, both worth re-checking before changing
it:

- **`Order.userId` is `onDelete: SetNull`** — deleting an account never touches
  its orders. A paid order survives and simply stops being linked to a login.
- **`OrderItem.orderId` is `onDelete: Cascade`** — deleting a pending order
  takes its line items rather than orphaning them.

The rule lives in `lib/contact-delete.ts` as a pure function so it is testable
without a database, and **the refusal is decided server-side from a fresh
read**. The table hiding the button for paying customers is a courtesy to
whoever is clicking, not the guard — a stale page or a hand-made request hits
the same check.

**Verified against production as a dry run**, which is the only way to know the
guard works on the real rows:

```
chasebecker27@gmail.com    ui=Paid     REFUSED    (the one real customer)
rgwrgt@gmail.com           ui=button   DELETABLE  1 unpaid order
moorerevenue@oitlook.com   ui=button   DELETABLE  1 unpaid order
c.whitmire43@gmail.com     ui=button   DELETABLE  1 unpaid order
```

> **That last row is the thing to be careful about.** Chris Whitmire is the real
> abandoned cart from 2026-09-20 (§33), and he is deletable because nothing was
> ever charged — which is correct, and also means **the button cannot tell a
> junk row from a live lead.** Read the row before confirming.


---

## 39. Accounts off, and the browser remembers a guest — 2026-10-01

### Accounts are no longer offered to customers

Registration was already closed by `ALLOW_REGISTRATION` (§32), but the doors
were still painted on the walls. Three are now gone:

- **The header "Sign in"** — both the desktop link and the phone second-row
  one. A guest now sees **"Order status"** pointing at `/orders`, which answers
  the question they actually have, with an order number and their email.
- **"Have an account? Sign in" in the cart.** Inviting someone to sign in at
  the moment they are about to pay adds a step that can only lose the sale.
- **The post-purchase signup** on `/checkout/success`, now shown only when
  registration is open.

**`/login` still works by URL.** That is how Phillip gets in, and the
signed-in controls are untouched for him and for the two real account holders.
Offering a sign-in to people who cannot create an account is a door to a locked
room.

> **A flag that did not mean what it said.** `/api/auth/claim-order` creates
> accounts and **never consulted `registrationOpen()`**, so registration was
> "closed" while accounts could still be made after checkout. Never a way in
> for the signup bot — it needs a real order number and the matching email —
> but "accounts are off" has to be true everywhere to be worth relying on. Now
> gated, failing closed, with three tests.

Reversing all of this is still one environment variable plus a redeploy, which
is what subscriptions will need when they land.

### A returning guest finds the form already filled in

`lib/checkout-memory.ts`. Name, address, email and phone are saved in
**`localStorage`** at checkout and restored next visit.

**It had to be their browser, not our database.** Without a login there is
nothing to key server-side storage to but the device, which would mean keeping
someone's name, address and phone against a browser id — a profile of a person
who never asked for an account and cannot sign in to delete it. The whole point
of guest checkout is that we hold no standing record of anybody. In
`localStorage` the data never leaves the machine that typed it and reaches us
only when they submit the form again, exactly as if they had retyped it.

**No card details, ever** — those are typed on the payment provider's page and
this code never sees them.

Three decisions worth keeping:

- **Saved at submit, not after payment succeeds.** There is no coming back to
  the cart to run that, and someone whose card was declined is precisely who
  should not have to retype an address.
- **"Not you? Clear details"**, shown only when the form was actually
  prefilled. A shared or family computer will otherwise offer one person's
  details to the next, and the only acceptable answer is a visible way out.
- **A stored value is untrusted input.** It is a string a person can edit, so
  reads validate field by field, cap lengths, and return null on anything odd.
  `localStorage` also *throws* rather than returning null in some locked-down
  modes, so every access is wrapped — the worst outcome is an empty form.

The privacy policy now says all of this, including how to clear it.

### The Emails table fits without scrolling

Ten columns needed sideways scrolling to reach Delete. Now eight: orders and
spend share a cell and `firstSeen` is gone from the screen. **Both are still
separate columns in the CSV**, where width is free and a spreadsheet needs them
apart to sum.

**Measured rather than assumed**, by rendering the real page against a seeded
local database: `scrollWidth === clientWidth` at both 1024px (959/959) and
1440px (1102/1102), with Delete visible on the last row without scrolling. The
48rem minimum stays, so a phone scrolls the wrapper rather than squashing eight
columns to unreadable.

---

## 40. Short links for social bios — shipped 2026-10-01

**`quelldrop.com/tiktok`** → the homepage, tagged for the Campaigns report
(§29). Built on 2026-10-01; **Phillip is holding off on putting it in the bio**,
so nothing is live on TikTok's side yet.

The long form works identically and needs no code:

```
https://quelldrop.com/?utm_source=tiktok&utm_medium=social&utm_campaign=bio
```

The short path exists because a TikTok bio **shows the link text**, and a wall
of query string there reads as spam to the one stranger deciding whether the
shop looks legitimate.

### Why the tag is doing real work here

**TikTok opens links in its own in-app browser, which usually sends no
referrer.** Measured 2026-10-01 against production: a visit from a tagged link
recorded `referrerHost: null` and `source: direct`. So even with the referrer
bug fixed (§37), **every TikTok visitor would otherwise be indistinguishable
from someone typing the address in.** The tags are the only thing that survives
that trip.

### Decisions worth not undoing

- **307, never 308.** A permanent redirect is cached by browsers more or less
  forever, and the tags on the far side are marketing copy that will be edited.
  Anyone who had visited once would keep being sent to the old destination with
  no way to clear it but their own browser settings. `no-store` for the same
  reason one layer up.
- **Incoming `utm_*` parameters override the defaults.** So
  `/tiktok?utm_content=january-video` keeps the source and campaign and labels
  the placement — one bio link, told apart per video, with no code change.
- **Everything that is not `utm_*` is dropped.** A `next=` or `ref=` parameter
  is discarded rather than forwarded, so the link cannot bounce arbitrary query
  data through our domain.
- **A redirect on our own domain, not a shortener.** One less account to keep,
  nothing to expire or start charging, and no stranger's hostname in front of
  the shop.

### Adding another channel

Add it to `CHANNELS` in `lib/channel-links.ts` and copy `src/app/tiktok/route.ts`
to `src/app/<channel>/route.ts`. **Not** a catch-all `src/app/[channel]/route.ts`
— at the root that would shadow every real page on the site.

> **If route handlers 404 in local dev while pages still load**, the `.next`
> directory is stale from a production `next build`. `rm -rf .next` and restart.
> Cost twenty minutes on 2026-10-01 looking for a routing bug that was not there.

---

## 41. A NUL byte that had been sitting in the source — found 2026-10-01

Two fixes landed inside commit `dbea467`, whose message is about the TikTok
link and does not mention them. They came from a background task and were
swept in by a `git add -A`. **Both were reviewed and verified after the fact,
not before** — recorded here because the commit message will not tell anyone.

### `src/lib/campaign.ts` — the regex contained real control characters

```
old bytes:  2f 5b 00 2d 1f 7f 5d 2f 67     /[<NUL>-<0x1f><0x7f>]/g
now:        the \x00-\x1f\x7f escape sequences, as the source always appeared to say
```

The file held a **literal NUL byte and literal control characters** rather than
escape sequences. Three symptoms that had all been explained away separately:

- **Git treated a TypeScript file as binary.** `git diff` on it printed "Binary
  files differ" — so any change to this file had been unreviewable.
- The `eslint-disable no-control-regex` directive existed because a literal
  control character in a character class genuinely trips that rule.
- Once the escapes were restored, that directive became an "unused directive"
  warning, which is what led back to the cause.

Behaviour is identical — a literal NUL in a character class matches what
`\x00` matches — so nothing was broken and nothing needed re-testing. The file
is simply text again.

> **This is the shell-mangling hazard, with teeth.** Writing source through
> `bash -c` with escape sequences in it has corrupted files in this project
> repeatedly. Usually it breaks something loudly. **Here it produced a file
> that compiled, passed its tests, and behaved correctly for weeks while
> quietly being unreviewable.** Use Write/Edit for file contents, or a quoted
> heredoc; never `node -e` with escapes in the payload.

### `src/components/Turnstile.tsx` — ref written during render

`onTokenRef.current = onToken` ran during render and now runs in an effect. A
render React discards — a concurrent transition, or a prerendered subtree never
committed — would otherwise leave that render's callback in the ref.

Harmless today, because every caller passes a `useState` setter whose identity
never changes. **The first caller to pass an inline arrow is the one it would
bite**, which is precisely the case the ref exists to serve.

Turnstile cannot be exercised from an automated browser (§28), so this was
verified by review plus the full suite rather than by driving the widget.

**`npx eslint src` is now completely clean**, for the first time in a while.
Worth keeping that way: it was two long-lived warnings that made a third easy
to ignore.

---

## 42. The mobile header, after TikTok — changed 2026-10-01

The TikTok link went live and Phillip looked at the phone layout with fresh
eyes. The mobile bar now reads:

```
row 1   [Quell logo]              [cart]  [Buy]
row 2   Why Quell   How to use
```

Previously row 2 was **Reviews · Drug Facts · Order status**.

**The reasoning, which is about the audience and not the pixels.** Those three
assumed a visitor already part-way to buying — someone checking the label, or
chasing a parcel. Traffic arriving cold from a video has neither question. It
has "what is this" and "how do I use it", and those are now the two links on
the screen.

### Where the three that left went

- **Drug Facts** — the footer, and more importantly right beside the buy button
  in `BuySection`. That is the placement that matters for an over-the-counter
  drug, and it did not change.
- **Order status** — "Track your order" in the footer.
- **Reviews** — **nothing, which was the one real problem.** It was linked from
  the header and nowhere else on the site, so taking it off the mobile bar
  would have made the page unreachable on a phone outright. It was added to the
  footer in the same change. **Check this before moving it again.**

The signed-in "Orders" link stays in row 2 but only for a signed-in user, which
on this site means Phillip and the two real account holders. A guest sees two
links, not three.

### Measured

`headerScrollWidth === clientWidth` at **375px and at 360px**, the Android width
the original layout was built around, with no page-level horizontal overflow at
either. The wide-screen nav is untouched: Why Quell, How to use, Reviews, Drug
Facts, FAQ.

---

## 43. The phone number became required — 2026-10-02

Optional for two days (§36), required now. **The carriers ask for a phone
number**, so an order without one costs real work every time a parcel is
booked — which Phillip hit on the first shipment, `Q-QRABWBQ9`, whose `phone`
is `null` because it was placed before the field existed.

The original objection still stands and was simply outweighed: a required phone
field is among the most abandoned inputs in checkout. **Eight required fields
now, seven before.** If conversion ever looks wrong, this is a change to
consider undoing — but the cost it removes is paid on every single order, where
the cost it adds is paid by the fraction of visitors who object to typing a
number.

### The rule is the loosest one that is still useful

`lib/phone.ts`, and it is only: **after discarding everything that is not a
digit, are there between 10 and 15 left?**

- **10** — a US number without the country code, the floor for a shop that
  ships only within the United States.
- **15** — E.164's maximum, so no real number anywhere is above it.

This now stands between a paying customer and a completed order, so **the
expensive failure is rejecting a real number, not accepting a bad one.** It
accepts `(615) 555-0142`, `615.555.0142`, `+1 615 555 0142` and
`6155550142 x204` alike, and catches what it is actually for: blank, `n/a`, and
a number three digits short. It does **not** check that the number is real or
reachable, and should not start to — that needs a lookup service, and getting
it wrong silently costs an order.

### Wording

Labelled **"Phone"** with the hint *"For delivery updates — the carrier asks
for a number."* The reason is given, and it is about the delivery rather than a
problem. The earlier draft of this field read *"only if there's a problem with
your order"*, which Phillip cut for planting the idea of a problem at the
moment someone is deciding to pay (§36); the same trap is still open here and
the wording avoids it deliberately.

The refusal message says what is wanted — *"Enter a phone number with at least
10 digits"* — rather than that something is invalid, because at the last step
of checkout a vague error leaves someone guessing at a field they did not want
to fill in.

**Still never marketed to.** Required at checkout is not consent to be texted;
that needs separate express consent under US TCPA rules and nobody has given
it.

### Verified against the running app, not only its tests

`POST /api/checkout` on a live server: empty, `n/a` and `555-0142` each refused
with the right message and no order created; a valid number passed validation
and reached the gateway. The cart form reports `required: true` on the phone
input with the hint rendered, and eight required fields where there were seven.

---

## 44. The tracking email now records itself — shipped 2026-10-02

Phillip asked "did the tracking email go out?" after shipping `Q-QRABWBQ9`, and
nothing in the app could answer. `/admin/orders` now says, on every shipped
order:

```
Tracking emailed 2026-10-02 20:46          (green)
Tracking email was not sent. … Send it now (red, with a button)
```

### The gap it closes

`sendShippingNotice` catches its own errors and wrote only to the console. So a
refused email left an order reading **shipped**, an admin page showing no
error, and **nothing anywhere recording that the customer was never told**.
Answering the question meant opening the Resend dashboard — which is exactly
what happened, and it only happened because somebody thought to ask.

`Order.shippingEmailSentAt` is stamped **after** a successful send, never
before: the other order would show a green "emailed" on an order whose customer
is still waiting. A failure of that write alone marks a sent email unsent,
costing at most a duplicate notice — the right direction to be wrong in.

Failures now also reach **Sentry**, where previously they reached a console
nobody reads.

> **The errors are still swallowed, deliberately.** A failed email must not
> undo marking an order shipped: the parcel has physically gone, and the order
> status is the thing that has to stay true. What changed is that failing is no
> longer invisible.

> **"Sent" means the provider accepted the message.** A bounce happens after
> that and only the provider sees it, so this does not replace Resend when an
> address looks wrong — it answers "did we try, and did it leave".

### Resending

`resendShippingNotice`, behind the **Send it now** button, and **allowed even
when the notice did send**. The obvious guard — refuse if already sent — would
block the case most likely to need it: an address corrected after a bounce
(§36). A duplicate tracking email is a small annoyance; being unable to resend
one is a customer who never gets their number.

### A third state that was deleted rather than fixed

A draft showed "shipped before send tracking existed" for orders predating the
column, gated on a hardcoded cutoff date. **The constant was wrong the first
time** — set a couple of hours into the future, so a freshly shipped test order
read as "too old to know", which is precisely the silent-wrong-answer this
feature exists to remove.

A date constant that must be guessed correctly is the wrong shape. `Q-QRABWBQ9`
was the only order in that state, its notice was confirmed by hand in Resend,
so **it was backfilled in production** (`shippingEmailSentAt = shippedAt`) and
the branch deleted. The ambiguous case now has no members and needs no code.

### Migration

`20261002000000_shipping_email_sent`, additive and nullable. **Applied by hand
to `quell_dev` and to production via `DATABASE_URL_UNPOOLED` before the code
referencing it deployed**, per the standing rule — this project does not run
migrations on deploy. Column presence was confirmed through the pooled
connection afterwards.

### Verified end to end, against a running server

Marking a dev order shipped stamped the column and rendered the green line;
nulling the column reproduced the red warning and the button; clicking **Send
it now** sent, stamped, and cleared the warning — confirmed in the database,
not only on screen.

---

## 45. The receipt records itself too — shipped 2026-10-02

The same fix as §44, applied to the email that actually failed in production.
`/admin/orders` now shows both, on every order they apply to:

```
Receipt emailed 2026-10-02 20:46      Tracking emailed 2026-10-02 20:46
Receipt was not sent. … Send it now   Tracking email was not sent. … Send it now
```

**This is the one that bit.** `Q-QRABWBQ9` was placed with `gmal.com`, the
receipt bounced, and a customer who had paid $39.99 held no record of it for
days — discovered by chance rather than by the shop noticing (§36). The send is
fire-and-forget from the payment webhook and catches its own errors, so nothing
anywhere recorded that it had failed.

`Order.confirmationEmailSentAt` is stamped after a successful send. **Both
paths that send this email stamp it** — the webhook, and the admin correcting a
bounced address (`correctEmailAndResend`) — via `markConfirmationSent`, which
exists as its own function precisely so the second path cannot be forgotten and
leave the tab accusing a customer who did get their receipt.

Failures reach **Sentry** now rather than a console nobody reads. The errors are
still swallowed, deliberately: **a mail failure must never make the payment
webhook fail**, because Authorize.net would retry the payment.

### One component, not two

`ShippingNoticeStatus` became `OrderEmailStatus`, taking a `kind`. Two
near-identical components would drift, and the fulfilment notification has the
same shape again if it is ever wanted.

`resendOrderConfirmation` is the sibling of `correctEmailAndResend`: for when
the address is right and the send simply failed. Correcting an address keeps
its own button. Both resends are **allowed even when the email did send** — a
duplicate receipt is a small annoyance, and refusing to resend leaves a customer
with no record of a payment they made.

### Migration and backfill

`20261002220000_confirmation_email_sent`, additive and nullable, **applied by
hand to `quell_dev` and to production via `DATABASE_URL_UNPOOLED` before the
code deployed**, per the standing rule. `Q-QRABWBQ9` was backfilled: its receipt
was resent by hand on 2026-09-30 after the typo was corrected and its arrival
confirmed, so recording the known truth avoids flagging a customer who has their
receipt.

### Verified against a running server

Both states rendered from real rows; clicking **Send it now** on the unsent one
sent, stamped, and cleared the warning — confirmed in the database, not only on
screen.

---

## 46. The pricing ladder — shipped 2026-10-02

Agreed with Dr. Rynerson. Free shipping moved from **$59 to $89**, and the buy
panel now starts at **two bottles**.

```
1 bottle    $29.99 + $10   =  $39.99     $39.99 a bottle
2 bottles   $59.98 + $10   =  $69.98     $34.99 a bottle
3 bottles   $89.97 + free  =  $89.97     $29.99 a bottle
```

### What was wrong with $59

Two bottles is $59.98, which cleared the old threshold — so **the third bottle
cost full price and earned the customer nothing.** The ladder flattened exactly
where it should have kept climbing, and Aurora absorbed the postage on what is
likely the most common order size.

### A minimum of two was considered and rejected

Dr. Rynerson's original suggestion was a two-bottle minimum. It would have taken
the entry price from **$39.99 to $69.98 — up 75%** — for someone who has never
heard of the brand, at the exact moment cold TikTok traffic started arriving.

The only evidence the shop had pointed the same way, though it is far too small
to lean on: of two real checkouts ever, **the one that completed was a single
bottle at $39.99 and the one that was abandoned was two bottles at $59.98.**

A default does the same job without the wall. Most people do not change a
pre-set choice; the difference is that anyone can.

> **The margin arithmetic was deliberately kept out of the email to
> Dr. Rynerson.** It rests on a contribution figure recorded as approximate and
> on an assumption about what Ryan actually pays for postage. The price ladder
> is arithmetic on numbers live on the site, and it carried the argument on its
> own.

### The saving line, and the trap in it

It reads **"$69.98 delivered — saving $10.00"**, with the amount picked out in
brand colour. Changed from "$34.99 a bottle instead of $39.99" on 2026-10-02 at
Phillip's request. Both are true; the amount is the more legible one, and it
climbs where the per-bottle figure flattens:

```
1 bottle    $39.99 delivered                              (no saving shown)
2 bottles   $69.98 delivered — saving $10.00
3 bottles   $89.97 delivered — saving $30.00 · shipping free
4 bottles   $119.96 delivered — saving $40.00 · shipping free
```

**$30 pulls much harder toward three than "$29.99 a bottle" ever did.**

> **The reference is one bottle delivered — $39.99 — never the $29.99 sticker.**
> At two bottles the delivered price is $34.99 each, *higher* than the shelf
> price, so anything compared against $29.99 reads as a markup. The saving is
> against buying the same number of bottles one at a time, and **both prices are
> on screen**: pick 1 in the dropdown and $39.99 is right there. That is what
> makes it a substantiated claim rather than a vague "save big", which matters
> on a site selling a regulated OTC drug.

The earlier note in this panel argued against stating a saving at all —
"saves $6.95" was rejected because free shipping is not a saving unless two
bottles were already wanted. That reasoning held for an offer attached to a
quantity the buyer had not chosen; here the figure recomputes from whatever
quantity *is* selected, and vanishes at one.

### What moved on its own

`FREE_SHIPPING_THRESHOLD_CENTS` is the single source. Changing it updated the
cart maths, the structured data, the FAQ, the footer, the hero and the buy
panel's own nudge — which now reads **"Make it 3 and shipping is free"** without
a copy change, because it derives the quantity from the threshold.

**The copy says it in bottles, not dollars** — "Free shipping on 3 bottles or
more" across the hero, footer, buy section and FAQ. "Over $89.00" was accurate
but made the customer divide before they knew what to do about it, and pulling
people to three is the whole point.

> **`FREE_SHIPPING_BOTTLES` is written down, not computed**, because the bottle
> price lives in the database and this is a build-time string. `shipping.test.ts`
> asserts it against the seeded price: **if the price ever changes so that three
> bottles no longer clear $89, the test fails** rather than the site promising
> something checkout will not honour. Fix the constant, do not relax the test.

The FAQ keeps both — "3 bottles or more ship free (orders of $89.00 and up)" —
since it is where someone goes for the precise rule, and the cart applies a
subtotal rather than a bottle count.

> **A JSX whitespace bug nearly shipped here.** The footer read **"3bottles or
> more"**: JSX trims the whitespace at a line break following an expression, so
> `{FREE_SHIPPING_BOTTLES}` at the end of a line swallowed the space. Caught by
> reading the rendered text off a running page, not by types, lint or tests —
> none of which can see it. It needs an explicit `{' '}`.


### Two "Add to cart" buttons disagreed — fixed same day

Phillip found it within minutes: the hero's **Add to cart** still added one
bottle while the buy panel defaulted to two. **Two identically labelled buttons
on the same page, giving different quantities depending on which one you
reached** — and the hero's is the one above the fold, so it was the one most
people would press.

`DEFAULT_BOTTLES` in `lib/shipping.ts` is now the single source and both read
it. **Any new add-to-cart path uses it.**

The cart's nudge said *"Add $29.02 more to qualify for free shipping"* while the
rest of the site had switched to bottles. It now reads **"Add 1 more bottle for
free shipping"**, pluralising correctly, and disappears at three.

> `remaining` — the dollar shortfall — still decides *whether* the nudge shows,
> because that is the subtotal checkout actually charges on. The bottle count is
> only the phrasing, and it falls back to dollars if the two ever disagree,
> which they would the day a second product at a different price exists.

Verified by walking the path Phillip walked: hero button → cart holds 2; cart
at 1 says "Add 2 more bottles", at 2 says "Add 1 more bottle", at 3 the nudge is
gone and shipping reads Free at $89.97.

> **Neither of these was caught by types, lint or 491 tests.** Both were
> wrong-but-valid code. The buy panel was verified in isolation and the two
> other surfaces that touch the same decision were not — the lesson is to walk
> the whole path a customer walks, not the component that changed.


### The button says the quantity — 2026-10-02

Both "Add to cart" buttons now read **"Add 2 bottles"**, from
`addToCartLabel()` in `lib/cart-copy.ts`. The buy panel's follows its dropdown,
so it reads "Add 1 bottle" or "Add 3 bottles" as the selection changes; the
hero's is tied to `DEFAULT_BOTTLES`, which a test asserts.

A button reading plain "Add to cart" beside a quantity box is easy to press
without registering what is in the box, and **somebody finding at checkout that
they bought two bottles is a refund and a lost customer.**

> **"to cart" was in the label and came out after measuring.** At 360px the buy
> panel's button shares a row with the quantity dropdown and had about **100px**
> to work with — "Add 2 bottles to cart" wrapped to **four lines**. The fix was
> both halves: the shorter label, and `basis-full sm:flex-1` so the button takes
> its own line on a phone rather than competing with the dropdown. It is one
> line at 360px and still inline beside the dropdown on desktop.
>
> The header's cart icon already says where things go.

### Verified on a running page at every quantity

```
1 → $39.99 delivered                                     + "Make it 3"
2 → $69.98 delivered — $34.99 a bottle instead of $39.99  + "Make it 3"
3 → $89.97 delivered — $29.99 a bottle · shipping free
4 → $119.96 delivered — $29.99 a bottle · shipping free
```

The dropdown defaults to 2, clamped so stock of one cannot seed a quantity that
is not in the list. `shipping.test.ts` pins the ladder: two bottles are charged,
three ship free, and the delivered price per bottle falls at every step.

---

## 47. Sweeping up after the price change — 2026-10-02

Phillip asked whether anything else needed changing. Three things did, and two
of them were telling customers something untrue.

### The hero showed $29.99 beside a button that spent $69.98

The headline price is **per bottle**; the button adds two. Nothing said so.

It now carries the same line as the buy panel —
**`2 bottles · $69.98 delivered — saving $10.00`** — under the buttons. The big
number stays the per-bottle price: it is the honest anchor and the one worth
comparing against a shelf.

### The help widget was quoting the old shipping rule

`SiteHelper`'s shipping answer was a **hardcoded string**: *"Free on orders over
$59.00, otherwise a flat $10.00."* The threshold change could not reach it, so
the emu spent several hours telling people a rule the cart would not honour.

It is now built from the shipping constants, like the FAQ. **Nothing that
quotes a price to a customer should be a literal.**

### `lib/pricing.ts` — one copy of the arithmetic

`priceFor(unitPriceCents, quantity)` returns the subtotal, shipping, delivered
total, the single-bottle reference and the saving. The hero and the buy panel
both use it.

> Written because this reasoning **drifted twice in one day**: the hero's button
> still added one bottle while the panel defaulted to two, and the cart's nudge
> still spoke in dollars after the rest of the site had moved to bottles. Both
> were valid code that types, lint and the whole suite passed. Anything quoting
> a price derives it from here.

---

## 48. The emu now offers the self-check — 2026-10-02

The one line on the site that speaks without being asked used to quote
`EMU_OIL.after`, the carton sentence. **It now reads:**

```
Take the dry eye self-check — eight questions, about ninety seconds.
```

Phillip's call, and the better use of it: someone ten seconds into reading is
exactly who the self-check is for, and the self-check is the only thing on the
site that asks for an email. Repeating a claim already printed on the page the
reader is looking at was safe but wasted.

**The bubble is a link now, not a button that opened the FAQ panel.** A line
offering the self-check whose obvious press opens a list of shipping questions
is a small bait and switch.

> **The guardrail did not change: naming the condition is fine, telling someone
> they have it is not.** "Dry eye self-check" says what is on offer without
> suggesting the reader needs it, and the existing test asserting the absence of
> "your" **passed untouched** — which is the point of having written it.
>
> The two tests that pinned the line to the carton claim were replaced with
> their inverse: it must contain "self-check" and must **not** contain
> `EMU_OIL.after`, so it cannot drift back into carrying a therapeutic claim in
> a bubble that appears unbidden over whatever someone was reading.

The copy lives in `lib/self-check` with the rest of that feature's wording, not
in the widget. `/self-check` was already in `HIDDEN_ON`, so it does not
advertise itself to someone already answering it.


### It vanished before it could be clicked — fixed 2026-10-02

Phillip tried it and the bubble went while he was moving the pointer towards it.
Two separate causes, both real.

**`NUDGE_VISIBLE_MS` 8s → 20s.** Eight seconds was tuned for an *aside* that
cost nothing to miss. A call to action that disappears mid-reach is worse than
one never shown: it advertises something and then takes it away. The pause on
hover cannot rescue that, because **it only engages once the pointer has
arrived** — which is precisely the part eight seconds did not allow for.

> The test asserting `NUDGE_VISIBLE_MS < NUDGE_DELAY_MS` was replaced. Its
> reasoning — "a nudge that lingers longer than it waited has stopped being a
> nudge" — was sound for an aside and is the wrong rule for a button. It now
> asserts the real requirement: **at least 15s to notice, read and reach**, and
> **at most 30s** so it still goes on its own.

**The self-check was not in the panel.** Opening the emu offered shipping,
returns, tracking — and nothing about the thing it had just advertised. Someone
who saw the bubble and missed it had no way back. There is now a
`What is the dry eye self-check?` topic.

> Its answer ends **"It is not a diagnosis, and it is no substitute for an eye
> exam."** That is not hedging. A symptom questionnaire on a page selling a drug
> has to say what it is not, and the helper is the one place on the site that
> answers in its own words rather than the label's.
>
> The rule that topics must not link to pages the helper hides on now has a
> second named exception beside `/cart`. Both are the same shape: the answer
> sends someone to a page whose whole job is a task, and the helper getting out
> of the way is the point. It was not weakened — `/self-check` was named.

**The time claim came out of the line**, at Phillip's request:
`Take the dry eye self-check — eight questions.` The question count carries the
same reassurance and is checkable, without two numbers competing in one short
line.

> **The hover-pause itself is still unverified in a browser.** The listener is
> correct by reading, and nothing covers it in tests — the comment claiming it
> "can be triggered in a test" refers to a test that does not exist. Holding a
> hover past a 20-second timer exceeds what the page-scripting tool allows in
> one call. The 20 seconds is what fixes the reported problem; the pause is a
> nicety on top, and **it should not be assumed to work.**

---

## 49. City pages — built 2026-10-04, over my objection

`/eye-drops/nashville-tn` and 99 others. **Phillip's decision, taken after I
advised against it.** Recorded plainly so whoever reads this next knows it was
a choice rather than an oversight — and so the reasoning on both sides survives
if the numbers go either way.

### The objection, for the record

Google's spam policies name two things these resemble:

- **Doorway pages.** Google's own documentation gives "multiple pages targeting
  specific regions or cities that funnel users to one page" as the example.
- **Scaled content abuse**, added March 2024: many pages generated primarily to
  rank, **"no matter how it's created"** — templating is explicitly not an
  exemption.

**Enforcement is usually site-wide**, so what is at risk is quelldrop.com
appearing in search at all, not just these URLs.

Also worth knowing, because it was part of the original brief: **Ahrefs URL
Rating comes from backlinks.** Publishing a page cannot raise its UR; only links
to it can. A thousand new pages are a thousand pages at UR 0.

### Phillip's reasoning, which is not unreasonable

Two impressions and zero clicks in three days. Nothing else is bringing
traffic, and a risk taken deliberately beats waiting for organic authority that
may never arrive.

### What was built to make it survivable

1. **`LOCATION_PAGES=off` withdraws every page** — routes, sitemap and
   internal links, in one environment variable plus a redeploy. If Search
   Console shows a manual action or impressions collapse, that is the entire
   recovery. **Tested**, including that an unrecognised value leaves them on
   rather than silently vetoing the decision.
2. **Ramped, not dumped.** `PUBLISHED_LOCATION_COUNT = 100` of 1,923.
   Adding 1,923 pages to a site with 7 indexed ones on a single day is the
   pattern the spam systems look for, and it leaves no before to compare
   against. **Raise it deliberately, with a look at Search Console between
   steps.**
3. **Their own sitemap**, `/sitemap-locations.xml`. Search Console reports
   coverage per submitted sitemap, so these can be read apart from the seven
   real pages. Mixed into the main sitemap the only available reading would be
   "the numbers moved" with no way to say which half moved them. **Submit it as
   a second sitemap** — robots.txt lists it, but submission is what turns on
   the per-sitemap report.

### The data

`scripts/build-locations.mjs`, from **US Census Bureau public domain** files —
place names and states from `national_place2020.txt`, population from
`sub-est2024.csv` purely to decide which places are worth a page. Population is
**not** published: it is a selection key, not content.

> **The name cleaning is the part that would have embarrassed us.** Census
> names are legal entity names:
>
> ```
> Nashville-Davidson metropolitan government (balance) -> Nashville
> Butte-Silver Bow (balance)                           -> Butte
> Lexington-Fayette urban county                       -> Lexington
> Agawam Town city                                     -> Agawam
> El Paso de Robles (Paso Robles) city                 -> Paso Robles
> Urban Honolulu CDP                                   -> Honolulu
> Winston-Salem city                                   -> Winston-Salem
> ```
>
> **The hyphen rule only fires for consolidated city-county governments.**
> Applied generally it would have published a thousand pages about "Winston,
> North Carolina". Sixteen cases are pinned in `locations.test.ts`; the suffix
> check there is case-SENSITIVE, because "Atlantic City", "Boise City" and
> "Elk Grove Village" are real names and an `/i` rejects all of them.

1,923 places at population 20,000+, no slug collisions, every state code valid.


### An index, added the same day

`/eye-drops` lists every published city grouped by state, and the footer links
to it. **The city pages shipped without one**, reachable from the sitemap and
from each other and nowhere else. Phillip asked where he could browse them and
the honest answer was that he could not.

That was an omission rather than a missing nicety:

- **Orphan pages crawl badly.** Internal links are how a crawler finds pages and
  how importance moves between them. A hundred pages linked only from a sitemap
  get visited rarely.
- **It is the difference between a section and a shadow set.** Part of what
  makes doorway pages identifiable is having no place in the site's structure.
  Pages a visitor can reach from the footer are at least structurally honest.
- **It makes the set reviewable.** A hundred generated pages nobody can see all
  of is a hundred chances for a bad one to sit there unnoticed.

The index says plainly that there is **no separate stock or pricing by city and
nothing to walk into** — which is both true and the thing a reader would
otherwise wonder. It 404s when `LOCATION_PAGES=off` rather than rendering an
empty list, and it lives in the main sitemap rather than the locations one,
because it is a page of the site in its own right.


### Raised to 1,000 — 2026-10-04, and what it forced

Phillip's call, hours after the first hundred went live and before Google had
crawled any of them. **The trade was stated and accepted: there is no baseline
to compare against, so the ramp has stopped being a safety net and
`LOCATION_PAGES=off` is the only one left.**

**Scaling it broke the index, which is how the structure got better.** At a
hundred cities one flat page was fine. At a thousand it was **463 KB carrying a
thousand internal links** — the weight was survivable, the link count was not. A
page that links to everything splits its authority a thousand ways and
recommends nothing.

So the set is now three levels:

```
/eye-drops                      51 state links        77 KB  (15.6 KB gzipped)
/eye-drops/state/texas          90 city links
/eye-drops/nashville-tn         6 siblings + up to Tennessee
```

Each city page links **up** to its state as well as sideways to siblings, so a
crawler arriving anywhere has a path in both directions. State pages carry
priority 0.5 in the sitemap against the cities' 0.4: they are the level that
should be reached first and the level with something of its own to say.

Build: 1,084 pages in 7 seconds, 12 second compile. Sitemap: 1,051 URLs.

> **If this is raised again, check the index first.** The flat-list problem
> reappeared the moment the count changed, and it was only visible by measuring
> the rendered page rather than by anything types or tests could catch.

### The regulatory posture

**Every sentence on the page is already approved and already on the site.** The
description is `FRONT_PANEL_CLAIMS`, the uses are `DRUG_FACTS.uses` verbatim,
the shipping rule comes from the constants the cart charges from. The only
thing that varies per page is the name of a real place.

> **It is a thin page on purpose.** The moment someone fills it out with "the
> best eye drops in Tulsa" or an invented local stockist, it stops being a
> shipping-destination page and becomes a claim nobody at Aurora approved. On a
> site selling an FDA-regulated drug, **thin and true beats full and
> invented.**

If these ever need to be genuinely better rather than merely more numerous, the
honest version is a stockist directory of practices that actually carry it —
which needs a fact nobody has yet: whether any do.

### Two things found while building

**No price on these pages.** The first draft read it from the database, which
meant a Prisma query per render across every page. It also meant a price
repeated in 1,923 places, each one able to go stale. The buy panel is the
single source and the CTA sends people there.

**They render per request, like every other page here.** `next build`
prerenders none of them — but it prerenders none of `/about`, `/drug-facts`,
`/privacy` or `/reviews` either, because the root layout reads the session
cookie for the header. **Pre-existing, not introduced by this**, and worth
knowing before anyone tries to make these static in isolation.

### Raised to 1,100 — 2026-10-04

Another hundred, same day, same reasoning. The dataset holds 1,923 places at
the 20,000 population floor, so the data is not the ceiling.

1,184 pages in 7 seconds. Sitemap **1,151 URLs** — 1,100 cities and 51 states.
The index stayed at 51 state links, checked per the rule above.

### Submitted to Search Console — 2026-10-04, and how to read it

Phillip submitted `sitemap-locations.xml` on **2026-10-04**. The per-sitemap
report is the entire reason the sitemap is split, so it has to be read
filtered:

> Search Console → Indexing → **Pages** → the dropdown that defaults to
> **"All known pages"** → **sitemap-locations.xml**

Unfiltered, the 1,100 city pages and the seven real pages are a single number
and neither can be read.

Then **"Why pages aren't indexed"**:

| Row | Reading |
| --- | --- |
| **Discovered – currently not indexed** | Known, not yet crawled. A queue, not a verdict. Most of the 1,151 will sit here at first. |
| **Crawled – currently not indexed** | Looked at and passed over. Some of this is ordinary for new pages with no authority. |
| **Duplicate without user-selected canonical** | **The sharper signal.** Google treating the pages as versions of each other *is* the "a template with the city swapped in" judgement, in its own words. |

**The thresholds, written down so the decision is not re-argued from memory:**

- **Crawled – currently not indexed holding the large majority of 1,151 by
  2026-11-01** (four weeks after submission), **or**
- **anything at all appearing in the duplicate row**

Either one means Google has formed a view, and the answer is
**`LOCATION_PAGES=off` plus a redeploy** — not an attempt to improve 1,100
pages. There is nothing true left to add to them that would not be a claim
nobody at Aurora has approved.

**Nothing should be read into the numbers before 2026-10-25.** The
sitemap-filtered report takes days to populate at all, and crawling 1,151 new
URLs on a site with no authority takes weeks.

> **Do not use Request indexing on these.** The quota is roughly ten URLs a
> day, so it cannot move a set this size — and hand-pushing a thousand
> templated pages is itself a pattern that reads as manipulation.

### Raised to 1,400 — 2026-10-05, one day after submission

Phillip's call, the morning after the sitemap went in and **before Search
Console has reported anything at all.** Same trade as the two previous raises,
stated and accepted again. The thresholds in the subsection above do not move:
they are still read against whatever is published when the dates arrive.

**Nothing was loosened to find the extra 300.** The population floor stays at
20,000 and the dataset still holds 1,923, so these are places that were already
generated and already name-checked — this is publishing further down a vetted
list, not scraping a longer one.

The new range was scanned for Census name defects before publishing. Clean, and
the only two that *look* like defects are the real names:

```
Elk Grove Village, IL     <- a real city name, not "Elk Grove" + "Village"
North Attleborough, MA    <- likewise
```

| | 1,100 | 1,400 |
| --- | --- | --- |
| Pages built | 1,184 | **1,484** |
| Sitemap URLs | 1,151 | **1,451** |
| States | 51 | 51 (no new ones) |
| Largest state page | California ~195 links | **California 250 links** |

> **California is the number to watch if this is raised again.** One state page
> at 250 outbound links is the same failure the flat index hit at 1,000 — it
> was survivable there only after the split, and a state page has no further
> level to split into without inventing counties or metro areas. At 1,923 it
> would be roughly 340. **Measure the rendered page, not the link count**: that
> is how the 463 KB index was caught, and types and tests saw nothing wrong
> with it.

### Raised to 1,500 — 2026-10-13, with the measurement in hand

The first raise made against real data rather than ahead of it, and **the data
was not encouraging**:

| Nine days after submission | |
| --- | --- |
| Pages Google had indexed | **1** of 1,451 |
| Pages Bing / DuckDuckGo held | **1** — the home page |
| Visits from search, ever | **0** |

> **Both of those rows are wrong — see §52.** The visit figure came from the
> **dev** database; production had **15** search visits from all three engines.
> The `site:` counts were scraped queries, which DuckDuckGo was rate-limiting,
> and it sent six visitors in the same week it appeared to hold one page.

That was put to Phillip before anything was built, in one line rather than as a
re-argument: another hundred is being added to a set the index has so far
declined. **His call stands, and it is a reasonable one** — the thresholds and
the kill switch are unchanged, and nothing about 1,500 is worse than 1,400
except the size of what `LOCATION_PAGES=off` withdraws if 2026-11-01 goes the
other way.

Checked before raising, per the rule above: the 100 new places were already in
the vetted dataset, the population floor stays at 20,000, the dataset still
holds 1,923, **no new states and no slug collisions**. 1,584 pages built, 1,551
sitemap URLs.

California's state page: **250 → 258 outbound links.** Still far from the
flat-index problem, still the number to watch.

> **A note on method, because it will happen again.** The name scanner flagged
> **"Burbank"** as a suspicious Census name. It is not — the pattern looks for
> `urban` and matched the substring inside B-*urban*-k. Burbank, Illinois is a
> real city. **That is the second time the check has been wrong rather than the
> data**, after the case-insensitive suffix test that rejected "Atlantic City".
> When this scanner fires, confirm the place is actually malformed before
> touching the generator.

---

## 50. The cart's saving, and a way in for Ryan — 2026-10-06

Two asks in one message, and the second turned out to be a different problem
from the one described.

### The cart never showed the saving

Phillip: *"I realize the quell cart does not say how much money is being saved.
It's still using the old method... that's the time of purchase."* He was right,
and about the right screen.

**The cause was arithmetic, not copy.** `CartView` added up its own subtotal and
called `shippingCentsFor`, so the saving was never a value in scope to display.
The hero and the buy panel both quote it from `priceFor`; the cart was the one
step in the funnel where it disappeared, and that step is the one where someone
decides whether to pay.

So the cart now derives everything from a new `priceForLines`:

```
Subtotal                                  $59.98
Shipping (Standard shipping)              $10.00
Total                                     $69.98
Saving $10.00 versus $79.98 buying 2 bottles one at a time
```

> **A cart cannot be priced by calling `priceFor` per row and adding up.**
> Shipping is charged on the basket subtotal, so two rows of one bottle each
> would be charged postage twice and the cart would disagree with what checkout
> takes. `priceFor` is now `priceForLines` with a single line, so there is one
> implementation rather than two that happen to agree today.

**The line sits below the total and outside the `<dl>`, deliberately.** As a row
inside Subtotal / Shipping / Total it would read as money coming off the bill --
the eye follows that column as arithmetic, and the sum would not work. Nothing
is deducted: the customer pays the total, and this is a comparison with a
different way of buying the same bottles.

**It names its reference, where the buy panel does not have to.** The panel can
say a bare "saving $10.00" because its quantity dropdown is right there -- pick 1
and the $39.99 it is measured against appears on screen. The cart has no such
control, so an unexplained figure would be the vague "save big" that this whole
pricing approach exists to avoid.

Verified rendering at each rung: one bottle shows nothing at all, two shows
$10.00 against $79.98, three shows $30.00 against $119.97 with shipping free.

### The admin login -- the ask was a door, the problem was a missing key

Phillip: *"please add a admin login part to the website so that Ryan and I can
still log in, even though we removed the login for customers."*

**Signing in had never stopped working.** `/login` is public and always has been;
`registration.ts` says so in as many words, because closing it would have locked
the admin area out along with the bot. What came out in section 39 was the
header's *link*, deliberately -- a sign-in offered to people who cannot create an
account is a door to a locked room.

**But a read of the production user table found exactly one row: Phillip's,
created 2026-10-02.** Ryan had no account, public registration is closed, so he
could not have made one, and nothing anywhere said so. A nicer login page would
have changed nothing for him.

#### `/admin` -- one address worth remembering

| Visitor | Response | Why |
| --- | --- | --- |
| An admin | the admin home | Links every section, including Staff. |
| Signed in, not an admin | **404** | Matches every other admin route. A 403 confirms the area exists to someone who has already proven they are not in it. |
| Signed out | **307 to `/login?next=/admin`** | `AuthForm` already honours `next` and already refuses anything that is not a same-site relative path. |

> **The redirect is a deliberate, small disclosure.** A stranger can learn
> `/admin` exists. That is worth it because `/login` is already public and
> already the only credential endpoint -- this adds a signpost, not a surface --
> and the sub-pages still 404, so knowing the path gets nobody in. The header's
> Admin link now points here too, since it is also the only way in on a phone,
> where that link is hidden.

#### `/admin/staff` -- the two halves, side by side

Admin access needs the address in `ADMIN_EMAILS` **and** a `User` row with a
password. Each looked fine alone, which is precisely how the gap survived -- and
how this very file came to assert that Ryan "is an admin" and had an account
(open item 10). The page shows both, per address, with what is outstanding.

**It is not a user manager, and that is the design.** No creating accounts for
arbitrary addresses, no editing, no granting admin. Its one action emails someone
*already on the allowlist* a link to choose their own password.

> **An admin button that created an account for anything typed into a box would
> hand back the free-mailer capability that closing registration removed** --
> just behind a login. `lib/staff-access.ts` refuses any address not already in
> `ADMIN_EMAILS`, so the allowlist is the authorization and the invite only sets
> up a credential. Since adding someone to `ADMIN_EMAILS` is the step that
> actually grants access, nothing is added to the job; it is only ordered.

#### Four decisions inside it worth not re-litigating

1. **It does not call `/api/auth/forgot-password`.** That endpoint refuses to
   mail an account created minutes ago, because register-then-reset is exactly
   the chain the bot used (`lib/reset-guard.ts`). A fresh invite is that shape,
   and the check is right -- which is why this is a separate path. **The trust
   here is an authenticated admin plus the config allowlist, not the request**,
   so the age check has nothing to decide and is not consulted.

2. **No migration.** `User.passwordHash` is not nullable, so an invited row
   holds a bcrypt hash of 32 random bytes that are then discarded: a real hash,
   so `verifyPasswordOrDecoy` behaves and times exactly as it does for any other
   account, and it can never match anything. **No password is chosen for anyone
   and none is ever transmitted.** A nullable column would have been tidier and
   would have meant hand-applying DDL to production before the code deployed --
   not worth it for a flag.

3. **"Can sign in" is derived, and says so.** Nothing records that a password was
   ever chosen, so the status comes from whether a setup link is still live and
   unused. It reads optimistically in one case -- an invite that expired unused
   -- and the page says a fresh link can be sent at any time.

4. **Whether the mail sent is reported, not swallowed.** Sections 44 and 45 were
   the same mistake, and here it would leave someone waiting forever for a link
   that never left.

#### What is not verified

**The invite has never been executed.** Local dev points at the production
database, so signing in would need Phillip's real password and clicking the
button would create a real row and mail a real person. Routing, build, types,
lint and 544 tests pass; the first real run will be Ryan's.

A setup link lasts **72 hours** rather than the hour a reset gets: a reset is
asked for by someone sitting at the form, an invite arrives unannounced at
someone who may be packing orders, and a link that expired before it was read
turns a one-step job into a conversation.

---

## 51. Measuring the SEO, and making the site cacheable — 2026-10-12

Phillip asked how to tell whether any of the SEO is working. The measurement
came first, and it found two things worth fixing.

### What was measured, eight days after the sitemap went in

| | |
| --- | --- |
| Visits ever recorded | **18** |
| Visits since 2026-10-04 | **2**, both direct |
| Visits from search, ever | **0** |
| Pages in Bing / DuckDuckGo | **1** — the home page |
| Pages in Google | **not checkable** — it served a bot check, and working around a CAPTCHA is not something to do |

**Crawling, by contrast, is heavy.** 55 state-page fetches in one 2.3-minute
window of production logs, walked in sitemap order, by something that executes
JavaScript — it fired `/api/track` as it went.

> **Crawled is not indexed.** That distinction is the whole story of this
> section: Google is spending real effort on the site and has chosen to keep
> almost none of it.

Ruled out as causes, by direct check rather than assumption: the city pages
return 200, carry the right `<title>` and canonical, and have **no** `noindex`
or `X-Robots-Tag`. They are indexable. And the tracker is not broken — 18 rows
exist and are correctly classified. Today's `/api/track` calls wrote nothing
because `isBot` drops bot traffic *before* the write, which is correct and is
itself the evidence that the crawler renders JavaScript.

### Finding 1: every page on the site was uncacheable

`Cache-Control: private, no-cache, no-store` on all 1,451 city pages, with
`X-Vercel-Cache: MISS`.

**The cause was one line in the root layout.** It awaited `getCurrentUser()` to
pass `user` and `isAdmin` into `Header`. A cookie read in the root layout opts
*every route in the application* into dynamic rendering, and Next.js serves
dynamic responses with `no-store` — so each of 1,451 pages was a cold server
render on every crawl, and none could be cached at the edge. The price of an
"Admin" link that one person sees.

`Header` was already a client component taking those as props, so the fix was
contained: it fetches `/api/auth/session` itself, and the layout reads nothing.

```
before   ƒ  everything
after    ●  1,400 city pages + 51 state pages prerendered (SSG)
         ○  /about /drug-facts /privacy /terms /reviews /eye-drops
         ƒ  /cart /account /orders /login /self-check /admin/* /api/*
```

> **`app/layout.tsx` is now load-bearing in a way that is easy to undo by
> accident.** Anything added there that reads cookies, headers or the request
> silently makes the entire site uncacheable again. The file says so.

**The home page is pinned `force-dynamic`, deliberately.** It reads the bottle
price and the stock status, and prerendering it would freeze both — a page
advertising one price while `/api/checkout` charges another, and a sold-out
bottle still on sale. ISR was considered and rejected: bounding the staleness is
not removing it, and this is the page where the money is taken. One uncacheable
page out of 1,452 is a trivial crawl cost for that guarantee.

The extra `/api/auth/session` call every visitor now makes is strictly cheaper
than what it replaces, because the *page* used to be the uncacheable thing.

### Finding 2: nothing recorded which page a visit arrived on

The admin could say a visit came from Google but not which of 1,451 generated
pages earned it — the single number that would answer Phillip's question.

`Visit.landingPath`, added by migration **applied to production before this code
deployed**, per the DDL ordering this project requires.

- **Query string and fragment are dropped**, for exactly the reason the full
  referrer URL is: a path is our own sitemap, a query string is open-ended and
  can carry whatever a visitor typed.
- Protocol-relative (`//evil.example`) and absolute URLs are refused.
- **Create-only**, like `source`, so a visit is filed under where it *arrived*
  rather than wherever it wandered to next.
- No shape of the field can cost a visit. Nine tests, including a 600-character
  path and a number.

The Traffic tab gets **Pages visits arrived on**, with a separate *From search*
column — a city page someone reached by clicking around the site proves nothing;
one a search engine sent them to is the entire thesis. **While that column is
empty the table says so in words**, so an honest zero is not read as a broken
report.

### The Relieves list on the city pages

Phillip asked to be found for *"relief for dryness, irritation, redness, or
itching"*. Three of those are approved and now appear on all 1,400 city pages.

> **Redness does not, and must not.** `RELIEVES_WITHHELD` holds it because
> `DRUG_FACTS.uses` does not cover redness, the label mentions it only under
> *stop use and ask a doctor if*, and relieving redness is a **vasoconstrictor
> claim with no vasoconstrictor in the formula** — glycerol and polysorbate 80
> are lubricants, light mineral oil is an emollient. Nothing in the bottle acts
> on redness.

Rendered from the `RELIEVES` array rather than typed out, so the day redness is
cleared it appears on all 1,400 pages by moving one entry — and anything
withdrawn later disappears from here too, which a hand-written list would not do.

"Patented MD Formula" was already an approved front-panel claim and was already
on these pages, so "MD-developed formula" needed nothing new; the carton's exact
wording is used rather than a paraphrase.

### What was deliberately not done

**Nothing was added to the structured data.** It already carries Organization,
WebSite, Product with an Offer, shipping details, a return policy, and FAQPage.
It is in better shape than the rest of the SEO and did not need touching.

**No new pages.** The thin-content exposure is already the open risk of §49;
answering "we are not being found" with more generated pages would compound the
exact thing being watched for.

### The honest limit of all of this

On-page work is now in good shape, and **none of it is the binding constraint.**
Google is crawling the site hard and indexing one page of it. What moves that is
**authority — real links from real sites** — which no amount of code can
manufacture, and which §49 recorded at the outset: publishing a page cannot
raise its Ahrefs UR, only links to it can.

The thresholds in §49 are unchanged: nothing to read before **2026-10-25**, the
decision on **2026-11-01**. Eight days is genuinely too early for Google, and
today's zero should not be mistaken for the answer. Bing holding only the home
page after eight days is a mild early negative rather than a verdict, and it is
mild only because **Bing Webmaster Tools is still not set up** (open item 7) —
which remains the highest-value five minutes available, because it is the only
one of these instruments that reports indexing directly instead of leaving it to
be inferred.

### A second pass, 2026-10-13 — what needed nothing, and two gaps

Phillip asked what else could be done. Three things were checked and are
**fine**, recorded so nobody spends time "fixing" them:

| Checked | Finding |
| --- | --- |
| Page weight | The home page transfers **238 KB total**, one 63 KB optimised image. The 20 MB of source PNGs in `public/images` never reach a browser — `next/image` resizes and re-encodes them. |
| Duplicate content | `www` → apex and trailing slash → canonical both **308**. |
| Meta descriptions | Present on every page. A few run slightly long and get truncated in a result, which is display only. |

**Two real gaps, both fixed.**

**1. No breadcrumb markup.** The city and state pages had a breadcrumb on screen
and nothing in the markup saying what it meant. `breadcrumbSchema()` now emits
`BreadcrumbList`, so a result can show `quelldrop.com › Where we ship ›
Tennessee › Nashville` rather than a bare URL — and it tells a crawler these are
a structured section of the site rather than a flat heap of 1,451 URLs, which is
exactly the distinction §49 is watching for.

> **The city page's visible trail was extended from two levels to four** as part
> of this, and the order matters: the markup has to mirror what is on screen.
> Google treats a trail that does not match the visible navigation as misleading
> markup, and inventing structure is not something this project does. It also
> fixed a real dead end — someone arriving from a search had no way up except
> home, with the state linked only at the very foot of the page.

**2. `/self-check` was pinned `force-dynamic` on a false premise.** The comment
said it was dynamic "because the Turnstile site key is read at request time".
**`NEXT_PUBLIC_` variables are not read at request time** — Next.js inlines them
at build, which is the whole reason they are safe to ship to a browser. The pin
bought nothing and cost the page any chance of being cached; it is now static and
verified serving `X-Vercel-Cache: HIT`.

That is worth more than it looks. Someone typing *"dry eye test"* or *"dry eye
quiz"* has symptoms and no brand in mind, which is **better search intent than
most of what the city pages chase**. Changing the site key still needs a
redeploy, which was already true. `/login` and `/register` stay dynamic for a
real reason: they read the session.

**Still nothing added to the structured data beyond breadcrumbs, and no new
pages.** The on-page work is now genuinely in good shape, and §51's closing point
stands unchanged: it is not the binding constraint. Google is crawling hard and
keeping one page, and what moves that is authority — real links from real sites.

---

## 52. I was reading the wrong database — corrected 2026-10-14

**Everything this file recorded as a "production" measurement between 2026-10-06
and 2026-10-13 came from `quell_dev`, not from production.** This section is the
correction of record. Where an earlier section conflicts with it, this one is
right.

### How it surfaced

The Traffic tab started failing with *"Something went wrong."* After the failure
panel was added (§51) it reported the actual error:

```
Invalid `prisma.visit.groupBy()` invocation:
The column `Visit.landingPath` does not exist in the current database.
```

Which was impossible, because the migration had been applied **and verified** by
reading `information_schema.columns`. Both facts were true — of different
databases.

```
local .env   DATABASE_URL  -> ep-old-glitter-awfgqo42.c-12…neon.tech  db=quell_dev
Vercel prod  DATABASE_URL  -> ep-old-glitter-awfgqo42-pooler…         db=neondb
             DATABASE_URL_UNPOOLED -> ep-old-glitter-awfgqo42…        db=neondb
```

Same Neon endpoint, **different database**. `.env` points at a dev database, as
it should. The mistake was mine: I read it and called it production, repeatedly,
without checking the database name.

> **The rule this earns.** `.env` is a *development* file. Before stating any
> fact about production, confirm the database name — and prefer
> `DATABASE_URL_UNPOOLED` pulled from Vercel for DDL, per §0. A query that
> succeeds is not evidence it ran where you think.

### What was wrong, and what is actually true

| Claimed from `quell_dev` | Actually, in production |
| --- | --- |
| "Production holds exactly **one** user row" | **Two.** `moorerevenue@outlook.com` (Phillip Moore, 2026-08-31) and `ryan.peterson@meibum.com` (Ryan Peterson, **2026-09-03**) |
| "Phillip's account is *Dev Admin*, created 2026-10-02" | *Phillip Moore*, created 2026-08-31 |
| "21 visits ever" | **591** — 468 in September, 123 in October |
| "**Zero** search visits, ever" | **15**: duckduckgo.com 6, google.com 5, bing.com 4 |
| "5 orders" | **11** — 9 cancelled, 1 shipped, 1 pending |
| "Stock 250" | 249 |

### The two conclusions that have to be withdrawn

**1. Ryan's account was never missing.** §50 and open item 10 were *correct* as
originally written — he registered on 2026-09-03 and is an admin by virtue of
`ADMIN_EMAILS`. The 2026-10-06 "correction" that said otherwise was itself the
error, drawn from the dev database. **Open item 11 (`Give Ryan a way in`) is
therefore not a real task:** if he cannot sign in, the answer is *Forgot
password* on `/login`, not an invite.

> What survives from that work, and is still worth having: `/admin`, the Staff
> tab showing the allowlist beside the user table, and **the guard stopping the
> Emails tab deleting an admin's own account** — that hole was real regardless
> of whether anything had fallen through it. The invite flow is now a
> convenience rather than a fix.

**2. "No search traffic ever" was wrong.** All three engines have sent visitors
— the first on **2026-10-01**, before the city pages existed. So the site is
indexed and is being found, at a small scale.

Two caveats, so this is not over-read in the other direction:

- **September's 468 "direct" visits are not trustworthy.** The referrer bug
  (§37) recorded every arrival as direct until it was fixed around 2026-10-01.
  Only October data is sound.
- **None of the 15 can be attributed to a city page.** They span 2026-10-01 to
  2026-10-08 and `landingPath` recorded nothing in production until today. From
  now on the Traffic tab can answer it; for the past it cannot.

### Also corrected by this

The `site:` checks in §51 that reported "one page indexed" were measuring
nothing reliable — DuckDuckGo alone sent six visitors in the same week it
appeared to have one page. **Scraped `site:` queries are not a measurement**,
which is the third time an external check has misled here and the strongest
argument yet for Bing Webmaster Tools and Search Console over anything scraped.

The backlink findings in open item 12 are unaffected: those were read from the
live websites, not from a database.

---

## 53. The outage, and the move to a new database — 2026-10-19

The shop could not take an order for most of a day. **Cause: Neon's free-tier
compute quota was exhausted on the old project**, so every database read failed
and `/` and `/cart` returned 500 while all 1,600 static pages served normally.

### Why the quota went

`VisitTracker` re-reported **every 60 seconds** so the admin could show a
"visitors here now" count. Neon suspends compute after about five minutes idle —
that is how a month's allowance lasts a month. A write every sixty seconds means
it never suspends: **one browser tab left open on the site bills compute around
the clock.** For a live-visitor counter, on a shop taking thirteen visits a week.

Two theories were tested and dropped, so nobody re-runs them:

- **Not a shared account allowance.** The Magic Shop's database was *working*
  while Quell's was blocked, so the limit was scoped to Quell's project.
  Separating them would have changed nothing, and Phillip was talked out of a
  migration that would not have helped.
- **Not the diagnostics.** They were real but were hundreds of queries, not a
  month of uptime.

### What was done

| | |
| --- | --- |
| Heartbeat | **Removed.** Do not add one back — the note in `VisitTracker` says why |
| Home page | `force-dynamic` → **`revalidate = 60`**, so crawlers stop waking the database on every hit |
| Both DB pages | Render `OrderingUnavailable` (**200**) instead of a 500 |
| Database | **Moved to a new Neon account** (work email), project `quell`, `ep-jolly-snow-b8z280ig`, `us-east-1` |

**The 500s mattered more than they looked.** Googlebot treats repeated 500s on a
home page as a reason to drop it, and search engines had only just started
sending real visitors (§52).

### The state this leaves

> **The new database is EMPTY of history.** Schema and the product row (`$29.99`,
> stock **249**) only. The old database holds 11 orders, 2 users, 2 subscribers
> and 591 visits, and is **blocked until 2026-11-01**, when its quota resets.
>
> **On 2026-11-01: copy that data across.** Get a fresh connection string from
> the old Neon project (old account, GitHub login) — Vercel no longer holds it.
> **Do not delete the old project before that is done.** Until then
> `/admin/orders` is empty, which is a display gap, not data loss.

Also outstanding:

- **The old Neon integration is still attached to the Vercel project.** It owns
  the Preview copies of `DATABASE_URL*` and could re-sync and overwrite
  Production with the old database's details, silently breaking the shop again.
  **Disconnect it** (Vercel → quell → Settings → Integrations → remove Neon). It
  touches neither database.
- `DATABASE_URL` was stored as **Secret**, so it cannot be pulled.
  `DATABASE_URL_UNPOOLED` is **Config** and is what tooling reads. Keep it that
  way: migrations and the data copy depend on it.
- Preview still points at the old database. Harmless, worth tidying.

> **One practical trap, for whoever is next.** `npx` fails in Phillip's
> PowerShell — *"npx.ps1 cannot be loaded because running scripts is disabled"*.
> **Use `npx.cmd`.** Several commands given to him failed for this reason alone.

---

## 54. Where Quell stands — 2026-10-22

Written as a handover after the outage week. **If you read one section before
touching this project, read this one and §53.**

### Right now

| | |
| --- | --- |
| Shop | **Live and selling.** All pages 200, `$29.99`, stock 249 |
| Database | New Neon account (Phillip's **work email**), project `quell`, `ep-jolly-snow-b8z280ig`, `us-east-1`, db `neondb` |
| Orders since the move | **None** |
| Published city pages | 1,600 when this was written; **1,700 since 2026-10-26** (§55), plus 51 state pages |
| Tests | 561 |

### The crawler, and why the visit numbers lie

Two days after the move the new database had recorded **924 visits** on a shop
that had been getting about thirteen a week — 310 one day, **610** the next,
with **exactly one from a search engine**. The rest had no referrer and were
spread four-at-a-time across hundreds of generated city pages.

**That is a crawler walking the sitemap, not demand.** Anyone looking at the
admin and seeing a 600-visit day should read it that way until the *From search*
column says otherwise.

It was not only a cosmetic problem. Those writes landed roughly every two
minutes and **Neon suspends only after five minutes idle** — the same mechanism
that exhausted the previous database (§53). The heartbeat was the acute form of
this; a crawler sweep is the chronic one.

**Fix: a visit is recorded only once the page has been open five seconds**
(`REPORT_DELAY_MS`). A crawler fetches and leaves; a person is still reading.
The server-side `isBot` filter is unchanged and still drops anything that
identifies itself — this catches the ones that do not.

> **The landing path is pinned on arrival, and that detail is load-bearing.**
> Without it the delay would corrupt the one number it exists to protect:
> someone arriving from Google and clicking through inside five seconds would
> have had the *second* page recorded as their landing page. `document.referrer`
> needs no such care — it survives client-side navigation.

Verified in a browser against the running app: nothing three seconds after a
fresh load, one `POST /api/track` → 204 after nine.

### The November 1st job — in this order

> **Done 2026-11-03, steps 1–4 — see §56.** Step 5 was deliberately not
> taken: the old database is kept as a free backup.

The old database unblocks when its quota period resets. **Do these in sequence;
the last two are irreversible.**

1. **Get a fresh connection string** from the *old* Neon project — old account,
   **GitHub login**. Vercel no longer holds it.
2. **Copy the data across**: 11 orders (9 cancelled, 1 shipped, 1 pending), 2
   users, 2 subscribers, 591 visits. Watch for id collisions with anything
   created since 2026-10-19.
3. **Verify** — order numbers, totals, tracking, `shippingEmailSentAt` and
   `confirmationEmailSentAt` all intact.
4. **Only then** remove the Neon integration from the Vercel project.
5. **Only then** delete the old Neon project.

> **Do not reverse 3 and 4.** A Vercel Marketplace integration can *deprovision*
> the resource it manages, and that resource is the old database holding the
> order history. This was checked and deliberately deferred on 2026-10-19.

Until it is done: `/admin/orders` is empty — a display gap, not data loss.

> **Corrected 2026-10-26:** this section used to say that signing in needed
> *Forgot password*. It did not work and could not have — there was no account
> in the new database for that endpoint to mail. See §55, which also adds a
> step to the copy above.

### Traps worth knowing

- **`npx` fails in Phillip's PowerShell** — *"npx.ps1 cannot be loaded because
  running scripts is disabled"*. **Use `npx.cmd`.** Several commands given to him
  failed for this reason alone and it was invisible until his terminal was
  readable.
- **`.env` is `quell_dev`, not production** (§52). Print the database name before
  calling any reading "production".
- **`DATABASE_URL` is stored as a Vercel *Secret*** and cannot be pulled.
  **`DATABASE_URL_UNPOOLED` is *Config*** and is what tooling reads — migrations
  and the data copy both depend on it staying that way.
- **Preview still points at the old database.** Harmless; tidy it after the 1st.
- The Vercel env list has ~18 `DATABASE_*` variables from the old integration.
  The app reads only the two above.

### Open, and not mine to do

- **Bing Webmaster Tools** (§51) — still the only instrument that reports
  indexing from the inside rather than being inferred from scraped `site:`
  queries, which have misled three times.
- **Backlinks from the sites already in the family** (open item 12) — deferred
  2026-10-13, and Phillip asked to be reminded.
- **2026-11-01** also remains the decision date for the city pages (§49).

---

## 55. 1,700 city pages, and the login that was not there — 2026-10-26

Two things asked for in one message: another hundred city pages, and *"do we
still have a login or no?"*

### The login: no — and *Forgot password* could not have fixed it

§54 told the next reader that signing in needed *Forgot password*. **That was
wrong**, and the correction matters because following it would have looked like
a broken site rather than a missing account:

- The new database had **zero users**. The account itself went with the move,
  not just its password.
- `/api/auth/forgot-password` only mails an address that **already has an
  account**, and it answers identically either way (§32) — by design, so it
  cannot be used to discover who has one. The link would simply never have
  arrived, with nothing on screen explaining why.
- `/register` is closed (`ALLOW_REGISTRATION=0`, §32), so there was no way to
  create one either.

**Fixed by creating the account shell exactly as `sendStaffSetupLink` does**:
the row plus a 72-hour setup token, where `passwordHash` is a real bcrypt hash
of random bytes that are then discarded. No password was chosen for anyone and
none was transmitted — he sets his own at `/reset-password`.
`moorerevenue@outlook.com` is one of the three addresses in `ADMIN_EMAILS`, so
admin access follows from config the moment he is signed in.

> **This adds a step to the November 1st copy.** The shell's user id is
> `cmvphfzb10000lguioztoa30h`; the old database holds a **different id for the
> same address**, and the old orders point at that one. **Delete the shell
> before copying users**, then copy the old rows with their original ids.
> Inserting over it hits the unique-email constraint, and leaving it in place
> orphans the orders it cannot be matched to.

### The pages: 1,600 → 1,700

Checks before raising, the same list as every previous raise: no new states —
all 51 were already represented — no slug collisions, no malformed slugs, the
name scanner clean across all 100, and 34 counties new to the set. California's
state page goes 275 → 282 links, and **Illinois is the biggest jump, 88 → 102**.

1,923 places exist at the 20,000-population floor, so **223 remain**. This is
the last raise of this size the dataset supports; going further means lowering
the floor, which is a different decision (§49).

### What the measurement actually said

Stated before building, as every time. In the eight days since the move the
site's own tracking recorded **one visit from search** — DuckDuckGo — and
**four direct visits** across the three days after the crawler stopped being
counted. No orders. Search Console was deliberately not re-read, so "one page
of 1,551" in `lib/locations.ts` remains the last indexing figure anyone
measured and should be read as stale, not current.

The ramp has not been the lever since §49, and still is not. **The four sites
already in the family link to quelldrop.com nowhere** (open item 12).

### The push broke, and it was not this repo's fault

`git push` to `Phillipcode12/Quell` came back **403, "denied to
phillipBlephex"** — on a repo that had been pushed to four days earlier with
nothing changed in it.

`gh auth setup-git` had written **`credential.https://github.com.helper` into
his global `.gitconfig`**, pointing at the GitHub CLI. The CLI is signed in as
`phillipBlephex` for the BlephEx and DECB work, and that account has no push
access here — so gh's token was being handed over in place of the
`Phillipcode12` one that Windows Credential Manager still holds and that Quell
needs.

**Fixed inside this repo only**, so nothing about his gh login or the DECB work
changes:

```
git config --local --add "credential.https://github.com.helper" ""
git config --local --add "credential.https://github.com.helper" "manager"
```

The empty value resets the inherited helper list, then `manager` is the only
one left. If a push ever fails this way again, read the whole list rather than
one value — `git config --list --show-origin | grep credential` — because the
global file contributes two entries and `--get` shows only the first.

### Also confirmed this session

- **The five-second visit delay is holding.** 310 writes on 10-21, 610 on
  10-22, then 1 (my own verification), 0, 4, 0. The crawler is no longer
  waking the database every two minutes.
- **City pages served from the edge at an age of 2.7 days**, so rendering one
  does not touch the database at all. That is the behaviour that keeps this
  inside the free tier, and `X-Vercel-Cache: HIT` is the signal to check —
  not `s-maxage`, which Vercel strips when it serves from cache.
- **Two dataset rows carry an empty county** (`methuen-ma`, `watertown-ma`) and
  have since the first build. Their pages render like any other; that was
  checked against production rather than assumed. Worth recording because a
  check script written for this raise required a non-empty county, silently
  skipped both, and shifted the hundred it was examining by two. **The
  measuring tool was wrong before the data was** — the third time that has
  happened here, after the case-insensitive slug test and "Burbank".

---

## 56. History restored, 1,800 city pages, and 110 guides — 2026-11-03

Phillip asked for three things in one message: a health check, *"if we have
anything on the to-do list, go ahead and start working on that"*, and *"perhaps
100 more SEO articles, stuff related to ordering eye drops online"*. Offered
three readings of the last one, he answered **"do all 3"**.

### The November 1st job, done

**Step 1 needed nothing from Phillip.** §54 said Vercel no longer held the old
connection string. It did: the old Neon integration still owned the *Preview*
copies of `DATABASE_URL*`, pointing at `ep-old-glitter-awfgqo42`. Its quota had
reset, and it answered.

**Step 2, in one transaction**, dry-run first and rolled back, then for real:

| | Old | Copied |
| --- | --- | --- |
| Users | 2 | 2 (Phillip since 2026-09-01, Ryan since 2026-09-04) |
| Orders / items | 11 / 11 | 11 / 11 |
| Subscribers | 2 | 2 |
| Visits | 628 | 628, no id collisions with the 937 already there |

- The §55 account shell (`cmvphfzb10000lguioztoa30h`) was **deleted first**,
  after checking it owned no orders. Its setup token went with it (cascade).
  Phillip's **original** account and password are back.
- **Order items needed their product remapped.** Same product, same slug, but
  a different id in each database (`cmsxt3jyy…` old, `cmvfj4t5n…` new). Items
  were inserted against the live product by slug. Any future copy has the same
  trap.
- Columns were taken from the *new* database's schema, so nothing could be
  written that it lacked. Both had 13 migrations.

**Step 3, verified field by field, not by count**: 447 fields across users,
orders, items and subscribers compared against the old database, **all
identical**; all 11 items point at the live product; all 628 visit ids
present. Q-QRABWBQ9, the real sale, has its tracking, receipt and shipping
email flags intact.

**Step 4, disconnected rather than removed.** `vercel integration resource
disconnect neon-carmine-anchor quell` unlinks the resource from the project
**without deleting it**. Checked first: the app reads exactly one variable,
`DATABASE_URL` (`prisma.config.ts`, `lib/db.ts`), and the Production copy of
it is the one created by hand on 2026-10-19, not one of the integration's. The
integration's 18 leftover variables and both Preview copies are gone; the shop
was confirmed reading the database afterwards **by page content, not status
code**, since `OrderingUnavailable` also returns 200.

**Step 5 was not taken, deliberately.** The old database is on the free tier,
costs nothing, and is now a complete backup of the history. There is no reason
to destroy it. It still exists as resource `neon-carmine-anchor`, connected to
no project.

> **One consequence worth knowing:** Q-QRABWBQ9 (shipped 2026-10-01, one
> bottle) is due its reorder reminder on **2026-11-05**. That is the system
> working as designed — it would have gone out on schedule had the outage never
> happened — but it is a real email to a real customer, triggered by data that
> was restored today.

### 1,700 → 1,800 city pages

Made **before the 2026-11-01 verdict was read**: the §49 thresholds depend on
Search Console, which needs Phillip's Google sign-in. He was told the right
move might be fewer pages, and chose to go ahead. Checks and the reasoning are
in `lib/locations.ts`; the name scanner flagged **Prairie Village**, which is a
real city in Kansas — the fourth time the check was wrong rather than the data.
123 places remain at the 20,000 floor.

§55's "last raise of this size the dataset supports" was wrong (223 left was
room for two more) and is corrected in the same comment.

### The November 1st verdict — read the same day, after the raise

Phillip signed in to Search Console once the work above had shipped. **Use the
URL-prefix property** (`resource_id=https://quelldrop.com/`); a `sc-domain:`
link says the account has no access, which looks like being signed in to the
wrong account.

| Page indexing, whole site | |
| --- | --- |
| Indexed | **1** — the home page, last crawled 2026-10-23 |
| Crawled – currently not indexed | **428**, every example a city page, crawled ~2026-10-24 |
| Alternate page with proper canonical tag | 1 |
| Duplicate without user-selected canonical | **none** |
| Report last updated | **2026-10-22** — before the 1,700 and 1,800 raises |

The sitemap-filtered view still said *"Processing data"*.

**Against the thresholds as written, neither has tripped**: 428 is not a large
majority of the set, and the duplicate row is empty. **Against what those
thresholds were standing in for, the answer is plain: Google has evaluated 428
city pages and indexed none of them.** Not one city page is in the index, and
apart from the home page neither are the product pages.

Recommended to Phillip, not decided: **no further raises**, and a re-read
around **2026-11-17**, when the report will cover the raises and the guides.
If the city pages are still at zero indexed and the crawled-not-indexed count
has kept climbing, that is the point for `LOCATION_PAGES=off`.

`sitemap-guides.xml` was submitted the same day: read immediately, Success,
110 discovered.

### The real reason only the home page was indexed — fixed the same day

Found while requesting indexing in URL Inspection: **the root layout set
`alternates: { canonical: '/' }`**, and Next.js metadata is inherited by every
page that does not override it. Drug Facts, About, Reviews, the self-check,
Terms and Privacy all declared the home page as their canonical — in effect
*"I am a duplicate of `/`, index that instead."* URL Inspection listed the
self-check as **"Alternate page with proper canonical tag"**; Drug Facts and
About had **never been crawled**. Only pages built later with their own
canonical (city pages, `/eye-drops`, guides) escaped it. `og:url: '/'` in the
layout had the same flaw for link previews.

Fixed in `d6fa00a`: the canonical moved onto the home page, each of the six
pages names itself, `og:url` is gone from the layout, and **`layout.test.ts`
fails if a canonical is ever set in the layout again**. Verified live on every
page.

> **This changes how the November 1st verdict reads.** The city pages had their
> own canonicals all along, so their 428 "crawled, not indexed" stands on its
> own. But a site whose core pages all pointed at its home page was giving
> Google very little to go on, and that is now fixed. The 2026-11-17 re-read is
> the first one that will reflect it.

**Indexing requested (URL Inspection), 2026-11-03**, after the fix was live
unless noted: `/drug-facts` and `/about` (both *before* the fix — if Google
crawled them within minutes it will correct on the next visit), `/self-check`,
`/` (re-crawl, for the new guide links), `/guides`, and four cornerstone
guides: buying online safely, preservative-free, lubricating drops, and
prescriptions. `/reviews` turned out to be indexed already, so the
2026-10-22 report was behind. About ten requests a day is the limit; the rest
of the cornerstone guides can go in on a later day.

**Also on the home page now:** a Guides section after the FAQ linking the ten
cornerstone guides (`components/home/Guides.tsx`), since the home page is the
one page Google trusts and the guides were linked only from the footer.

**A technical audit of the live site followed** (`79d2b18`). Clean: one H1 per
page, no duplicate titles, http/www redirect to the apex, real 404s, trailing
slashes 308 to the bare path. Fixed:

- **Favicon 64 → 96px.** Google only shows a favicon in results at a multiple
  of 48px square; at 64 the results showed a generic globe.
- **Guide and city pages had no `og:image`.** A page that sets `openGraph`
  replaces the layout's whole object, image included; both name
  `/opengraph-image` again.
- **Sign in, Create an account, both password pages and Track your order are
  now `noindex, follow`.** They were indexable, mostly with the home page's
  description.

**The returns policy changed the same day — Phillip's decision** (`7996d7f`).
Search Console's Merchant listings report had flagged `returnMethod`,
`returnFees` and `deliveryTime` as missing, all absent on purpose because the
terms did not commit to them. Asked how returns should work, the
recommendation was to stop taking bottles back, and he agreed:

| | Policy |
| --- | --- |
| Opened bottle | Not refundable (unchanged) |
| Damaged, incorrect, broken seal | Free replacement within 30 days (unchanged) |
| Unopened, changed their mind | **Product price refunded within 30 days of delivery — not sent back** |

The reason: a returned bottle can never be resold, sealed or not, because its
storage range (59–86°F) cannot be confirmed once it has left the shop — the
same logic as FDA's returned-drug rule, 21 CFR 211.204. Collecting it cost the
customer effort and the shop postage, to throw it away.

Changed together: `/terms` §7 (dated November 3), `RETURNS_SUMMARY` beside the
buy button ("30-day refunds on unopened bottles, no need to send them back"),
the site helper, every guide that mentioned returns, and the markup —
**`returnFees: FreeReturn`**, which is now true. **`returnMethod` stays out**:
its only values are mail, in store and kiosk, each a return the shop does not
ask for, so Google's warning on it is the accurate outcome.

**Still open: `deliveryTime`.** It needs a realistic handling-and-transit
figure from whoever packs orders — something the office can meet every week,
holidays included. It goes in `/terms` first, the markup second.

**Worth watching:** refunds are on the honor system (nothing comes back to
prove a bottle was unopened). At one product price per claim the exposure is
small, but if abuse ever appears, a one-refund-per-order or per-customer limit
is the first lever.

Search Console's Overview also offers **"Display your 1 products on the
Shopping tab"** — Merchant Center free listings, the next free channel
recommended to Phillip. Not started.

### 110 guide articles at `/guides`

Ten longer cornerstone guides plus a hundred shorter ones, in seven categories:
ordering, shipping, returns, the label, using and storing, the formula, and
choosing drops. The concern was stated before building and is recorded at the
top of `lib/guides.ts`: **there are not a hundred distinct true things to say
about one narrow topic without new health claims.** He chose all three anyway.

What makes it survivable, in the same pattern as the city pages:

- **`GUIDE_PAGES=off` withdraws all of them** — routes, index, sitemap and the
  footer link. One variable and a redeploy.
- **Their own sitemap**, `/sitemap-guides.xml`, listed in robots.txt. **It
  still needs submitting in Search Console** to get its own indexing report
  (Phillip's sign-in).
- **`guides.test.ts` (46 tests) polices the writing mechanically**, and it
  caught real problems while they were being written:
  - no paragraph may appear in two guides, and no pair may share 15% or more of
    their five-word sequences — the scaled-content guard;
  - banned phrasing, matched against the text *before* tokens are filled:
    cure/heal/treat, superiority, duration of action, "FDA approved", named
    carriers, delivery windows, "free returns", and conditions the label does
    not cover;
  - **no dollar amount or ingredient percentage may be typed in**; both come
    from tokens;
  - US spellings; every link must resolve; minimum lengths.

**The claims line.** Every product statement traces to the Drug Facts panel or
copy already on the home and About pages. Legally load-bearing wording (Uses,
directions, warnings, the stop-use list, storage) is never retyped: it arrives
through `{tokens}` that read the same constants as `/drug-facts`. That is the
only route by which "redness" reaches a guide — **checked in the build output:
20 occurrences across 110 pages, every one inside the verbatim stop-use
warning.** Where the label is silent (contact lenses, other drops, children,
an opened-bottle use-by period) the guide says so and sends the reader to a
doctor or pharmacist.

**Three of the ten proposed titles were changed** from the list Phillip saw,
because each would have needed a claim nobody has approved: "single-use vials
vs. multi-dose bottles" (sterility), "lubricating vs. redness-relief drops"
(the withheld claim), and "how to put in eye drops properly" (technique beyond
the label). They became *what are lubricating eye drops*, *the tear film's oil
layer* and *how to use eye drops as directed*.

Also not stated anywhere, by design: a delivery window, a carrier name, who
pays return postage, refund timing, or anything about changing or canceling an
order. None of those is written down anywhere Aurora has committed to.

> **Worth a regulatory read.** The testimonials do not ship without Michael
> (`product-content.ts`), and these are roughly 37,000 words of promotional copy
> for an OTC drug. They are built only from approved wording, but that is the
> author's judgement, not a review. Recommended before anything extends them.

### Nine more guides, 110 → 119 (`7896e60`)

Phillip asked for ten more the same day. Each answers a question the first 110
did not: how the self-check scores answers, reading reviews, questions for an
eye doctor, optometrist or ophthalmologist, keeping a drop log, shaking
drops, disposal, why unopened bottles are not taken back, and what each order
status means.

**A tenth, on what happens if Quell is out of stock, was written and pulled
at Phillip's call** — a page about running out plants the idea for no
benefit. Do not add it back.

The order-status guide quotes the tracking page, which said "Cancelled"; the
page now reads "Canceled" (US English). The database value `cancelled` is
unchanged.

### The copy pass, and end of day (`66bc593`)

Phillip asked for the guides to be checked for AI register. Counted first,
then read in full, per his standing note:

- **British usage a Tennessee customer reads as foreign**: "parcel" (52) →
  package; "post" in the mail sense (18) → ship/mail, **including the
  city-page template**, so all 1,800 city pages changed; plus "to hand",
  "sorted out", "tick", "got ready", "cupboard", "advert", "reached on" a
  number.
- **Repeated phrasing**: "rather than" 26 → 0, "carries" 25 → 8, "worth" 18
  → 1, "that is" 50 → 28, "whatever" 11 → 4, "plain(ly)" 9 → 1.
- **214 negations contracted** (don't, isn't). The uniformly formal form
  read as generated. Left exact: the label's "Do not use", "not a
  diagnosis", quotations of the terms. The pass hit one page address
  (`…-cannot-be-returned`); the slug test caught it.

**Housekeeping, checked rather than assumed:**

| | |
| --- | --- |
| Vercel | 40 deployments (free, kept as rollback points); **no storage attached** — the old Neon resource is no longer linked to the project; 20 production variables, **every one referenced by the code** |
| Database | **8.8 MB of 512 MB** free allowance; Visit is the largest table at 1,572 rows |
| Local | `.next` build cache (774 MB) cleared — it regenerates on build. A stray `C:\dev\null` (a saved copy of the home page from an Oct 23 command that meant to discard it) deleted |
| Live site | 25 checks pass: pages, canonicals, noindex, refund wording and markup, both sitemaps, all 119 guides rendering in US English, the icon |

> **Correction, same evening: the Vercel row above was wrong.** Vercel then
> warned that team `quell1` had used **75% of the free 10 GB Deployment
> Storage**. Deployments are free in money but each one stores the whole
> prerendered site (~12,000 files), and **83** had accumulated — about 17 from
> this one day's pushes. **80 were deleted** (`npx vercel remove <urls> --safe
> --yes`), keeping the live deployment and two rollbacks; the site was checked
> serving afterwards. From now on: **batch commits and push once per piece of
> work**, and prune before closing a session that pushed often. A Deployment
> Retention Policy (project Settings → Security in the dashboard) would automate
> it; offered to Phillip, not set.

**Not touched, and flagged to Phillip:** the old copy of the repo in
`OneDrive\Documents\quell` is out of date and off limits under his `C:\dev`
rule — his to delete once he is happy `C:\dev\quell` is the real one (it is,
and GitHub has every commit).

**Open, in order:**

1. **2026-11-05** — Chase gets the reorder reminder for Q-QRABWBQ9. Expected.
2. **2026-11-17** — Search Console re-read (see the top of this file).
3. **Delivery time** for the Merchant-listing markup — needs a realistic
   figure from whoever packs orders; `/terms` first, markup second.
4. **Michael** to review the guides (roughly 37,000 words of OTC promotional
   copy, built from approved wording but not reviewed).
5. **Bing Webmaster Tools** import — Phillip, two minutes.
6. **Google Merchant Center** free listings — Phillip creates the account;
   the product feed is a build job here.
7. The rebuilt family sites linking to Quell — watch for them shipping.

### Traps hit this session

- **The repo is now `C:\dev\quell`.** Phillip's global rule puts all work in
  `C:\dev` and blocks OneDrive. **The deny hook resolves relative paths against
  the session folder, not a `cd` target** — so `cd /c/dev/quell && grep x
  .gitignore` is checked against `Documents\.gitignore` and refused. Use
  absolute paths in every shell command.
- **Unquoted globs** like `--include=*.ts` trip the same hook; use the Grep tool.
- **Node needs Windows paths** (`C:/dev/...`), not Git Bash's `/c/dev/...`.
- **`npx tsx` scripts need a function wrapper**: top-level await fails under
  the CJS output it defaults to.

---

## 57. ISR writes at 75%, and the home page that rebuilt every minute — 2026-11-06

Vercel warned that team `quell1` had used **75% of the Hobby plan's 200,000
monthly ISR writes**, and that **past 100% it pauses the projects** — the shop
would go offline. Three days after the Deployment Storage warning (§56), and a
different limit.

### The cause, measured

The home page was the only page on a timer (`revalidate = 60`). Requesting it
showed `Age: 62` / `X-Vercel-Cache: STALE`, then `Age: 0` / `HIT` — it was
being **rebuilt about once a minute, around the clock**, because something
(crawlers, Sentry's uptime check) asks for it constantly. Each rebuild writes
the page to Vercel's ISR cache: **~134 KB of HTML plus ~67 KB of RSC payload,
~25 write units** at Vercel's 8 KB unit. A few hundred to a thousand rebuilds a
day reaches 150,000 in six days, which is what happened. For contrast, a guide
page showed `Age: 197852` — built once, never rewritten.

Vercel's per-path usage breakdown (`vercel metrics`) needs Observability Plus,
a paid add-on; it was not used (Phillip’s rule: no paid add-ons).

### The fix (`app/page.tsx`, the webhook, admin actions)

**Rebuild when what the page shows changes, not on a clock.**

| Moment | What rebuilds the home page |
| --- | --- |
| A sale draws stock down | the Authorize.net webhook calls `revalidatePath('/')` — last, and in a try/catch, so it can never stand between a paid order and its emails |
| A paid order is canceled (stock restored) | the admin cancel action |
| Stock set by hand | the admin update-stock action (already did) |
| A price edited directly in the database | nothing announces it, so `revalidate` is now **86400** (one day) as the fallback; a deploy also refreshes it |

Writes go from ~1,440 rebuilds a day to about one a day plus one per sale.
The cart and `/api/checkout` still read the database at payment, so the price
actually charged is never cached. Webhook tests cover the rebuild on a sale,
no rebuild on a replay, and a 200 even if the rebuild throws.

### Still unknown, and why batching matters anyway

Whether Vercel also counts each **deploy's** ~2,000 prerendered pages as ISR
writes is not documented and could not be measured on Hobby. If it does, the
seventeen pushes of 2026-11-03 contributed. Either way the rule from §56
stands: **batch commits, push once per piece of work.**

**Watch:** if a warning comes again, `/api/cron/*` and the sitemaps are
`force-dynamic` (no ISR), so look first at deploy frequency.

---

## 58. Twenty gift and holiday guides — 2026-11-07

Phillip: "20 more articles… things similar to Christmas or gifts for people
with dry eye", then "SEO". They are search pages, so the titles follow the way
people phrase the question ("Gift ideas for someone with dry eyes", "Does
Quell have Black Friday deals?"). **139 guides now**, in a new eighth category
`seasonal` ("Gifts and the holidays") in `lib/guide-articles/seasonal.ts`. The
index and the guide sitemap pick it up from `GUIDE_CATEGORIES`.

Lines held, beyond the usual claims rules (header of `seasonal.ts`):

- **No "arrives by Christmas".** The site promises no delivery date, so the
  holiday guides say "order early" (November) and suggest giving a card that
  says the bottle is on its way.
- **No gift-wrap or gift-message option is described**, because checkout has
  none. Gift orders use the recipient's address and the buyer's email.
- **Every gift guide points to the egg/bird caution**, and to the label's
  silence on contact lenses, other drops and children (the teenager guide sends
  the decision to their doctor; buyers must be 18).
- **No Black Friday code.** That guide says there isn't one and explains the
  shipping savings. If a holiday sale is ever run, that guide must change.
- **FSA year-end**: deadlines, grace periods and carryover are described as
  plan-dependent, with no dollar figures.

Tests: counts 119 → 139; all claims, distinctness and length checks passed on
the first run. Full suite 618 passing, build clean.

---

## 59. The daily job: 100 pages a day — set up 2026-11-11

Phillip asked for a scheduled agent like Sleight's two (sleightmagic.com runs
25 articles + 25 researched city pages a day) but for Quell at **100 a day**,
"as many words as you can", facts, current searches, and reach in AI search.
He was shown the risks first: Quell pages go live by deploy (not a database,
as on Sleight); only 123 template cities were left; health facts are limited
to the label; Google's verdict on the existing pages lands 2026-11-17. He
answered **"100 no matter what."** Recorded so nobody later mistakes the
volume for an oversight. **If Search Console shows a manual action or the
indexed count collapsing, `GUIDE_PAGES=off` and `LOCATION_PAGES=off` are
still the recovery**, and the job should be paused in the app's Scheduled
list.

**The task:** `quell-daily-seo-guides`, 11 a.m. daily, local (runs while the
Claude app is open; a missed run fires on next launch). Its full prompt is
`C:\Users\phill\.claude\scheduled-tasks\quell-daily-seo-guides\SKILL.md`. It
researches with Google autocomplete and WebSearch, splits the day across five
writer subagents, checks, pushes **once**, verifies live, prunes deployments
to three, and logs to `docs/GUIDE-AGENT-LOG.md`.

**The mix:** 25 template city pages a day until all 1,923 are live (five
days), the rest guides. After that, 100 guides a day, about a fifth of them in
the new `local` category ("Dry eyes where you live") built on NOAA/USGS facts
with the source named, linking the city or state page. That replaces
templated pages below 20,000 population, which would read as doorways.

**Built for it (2026-11-11):**
- `src/lib/guide-articles/daily/`: one file per writer per day, registered
  by `scripts/guides-register.ts` between marker comments in `index.ts`.
- `Guide.addedOn` (Article `datePublished`, sitemap `lastmod`, newest-first)
  and `Guide.faq` (visible "Frequently asked questions" + FAQPage markup from
  the same strings).
- `/guides/topic/<category>` pages; `/guides` now shows each category's
  newest 12 and links the rest, so the index never becomes thousands of links.
- `/llms.txt` for AI assistants, every line from the label or lib/shipping.
- `scripts/keyword-suggest.mjs` (from Sleight), `scripts/guides-inventory.ts`,
  `scripts/guides-verify-live.ts`.
- `guides.test.ts`: the daily standard (≥800 words, 25–90-word direct
  answer first, ≥5 sections, ≥3 links, 3–6 FAQs, FAQ questions unique
  site-wide, FAQ text under the same claims scan); the five-word similarity
  check rebuilt on an inverted index so it stays fast at thousands of guides;
  links to city/state pages allowed only if live. The 139 hand-written guides
  are counted separately so a deletion fails.

**Same day, from Search Console (`docs/SEARCH-CONSOLE-QUERIES.md`):** the
city pages had ~390 impressions for "dry eye relief / treatment <city>" and 1
click. City and state titles changed from "Eye Drops in Camarillo, CA" to
**"Dry Eye Relief in Camarillo, CA — Eye Drops"** (H1 to match), and the
descriptions now name what it relieves (from `RELIEVES`) and the free-shipping
rule, all under ~155 characters (longest 153). "Relief" is the label's own word;
"treatment" stays off. City pages also link to any `local` guide that links to
them or to their state (`localGuidesLinkingTo` in lib/guides.ts). Re-read
click-through on the next export; if it hasn't moved in a few weeks, revisit
the wording.

**Google Merchant Center, set up 2026-11-11 (free listings).** Account
**5903110366**, named "Aurora Pharmaceuticals", owned by phillipquell123@gmail.com
(the same Google account as Search Console). Phillip created the account and
accepted Google's terms himself; the rest was done from here.
- **Products:** one data source, "File (URL)" →
  `https://quelldrop.com/google-merchant-feed.xml` (`lib/merchant-feed.ts`),
  fetched every 24 hours. It reads the live product row, so price and stock
  can't drift from checkout. The carton's UPC, **860008931115**, is
  `PRODUCT_GTIN` in product-content.ts and goes out as `gtin` (feed) and
  `gtin12` (Product markup). By evening the product was "Under review".
- **Shipping:** "Flat, 1–6 days, US, all products": $10, free over $89,
  Mon–Fri. The days are Phillip's handling time (same or next day) plus FedEx
  Ground's published 1–5 business days in the contiguous US. The site itself
  still promises no date.
- **Returns: deliberately NOT set.** Google's form requires a return method
  (store / drop-off / mail) and, for mail, a label that is in the box,
  downloadable or "customer's responsibility". None is true of a refund with
  nothing sent back, and each would be shown to shoppers. Merchant Center
  nags "add a returns policy"; it did not block the product (the only issue
  listed was shipping, since fixed). The site's MerchantReturnPolicy markup
  still states the real policy. Decide with Phillip before filling it in.
- **Not turned on, on purpose:** Google Ads, the Promotions add-on, payment
  method display. Google Customer Reviews is free and worth doing once there
  are sales to survey.

**Watch:** build time and prerendered page count grow by ~100 a day. Vercel
Hobby has a build-time limit; if builds approach it, move guides from
build-time prerendering to on-demand rendering with a long cache (mind ISR
writes, §57) or to the database, as Sleight does.

---

## 60. Second sale, card declines, two cart reminders, Search Console export 2 (2026-11-16 to 11-25)

**Sales: 2 real ones, ever** (count paid/shipped orders, never Order rows or
Authorize.net emails; settlement reports for account **965630 are BlephEx's**).

### Sale 2: Q-RX4K7PP7, 1 bottle, $39.99, San Antonio TX
- Likely found through **DuckDuckGo** on a daily guide ("Can you share eye
  drops?"), Nov 19. Two checkouts that night (Q-SQCJ9YKY, Q-5R997H9N) failed:
  Authorize.net shows Q-5R997H9N **declined by the issuer** (Merchant Advice
  Code 2, "issuer cannot approve at this time"; CVV matched). Not our site.
- The **abandoned-cart email** (Nov 20) brought them back; paid Nov 21 via
  `/cart/resume`. Shipped Nov 25 by FedEx; shipping email sent.
- How it was traced: visits are deliberately unlinked to buyers, so by time
  window (Visit.landingPath/referrerHost vs. Order.createdAt). Note `pg`
  parses Prisma's `timestamp without time zone` as local time; set a UTC type
  parser (1114) or times are off by 6 hours.

### Built
- **Reminder links tagged** `utm_source=quell&utm_medium=email&utm_campaign=abandoned-cart&utm_content=reminder-1|2`,
  captured on /cart/resume before it forwards, saved on the order.
- **Card declines recorded** (migration `20261122000000_payment_decline`):
  `paymentDeclinedAt / paymentDeclineReason / paymentDeclineCount`. The
  webhook used to drop non-approved authcapture events; `recordDecline` now
  looks the transaction up and stores plain words from `lib/payment-decline.ts`
  on the **pending** order only. Never touches status, stock or emails.
  Admin Abandoned page "Why it stopped" + CSV. Q-5R997H9N backfilled.
  **Not yet proven by a live decline**; if one shows only a dash, check the
  Authorize.net webhook subscription covers declined authcapture events.
- **Second cart reminder** (migration `20261122010000_abandoned_follow_up`,
  `abandonedFollowUpSentAt`): 3 to 5 days after the first, skipped if the same
  email started any later order. Two per order, ever. First email's footer now
  "We'll send one more reminder in a few days, and that's all."; second ends
  "This is our last reminder about it." Phillip chose this and **declined** an
  unsubscribe link/postal address, per-person dedupe, a decline-aware email and
  a "payment didn't go through" cart note. Don't re-propose.
  `scripts/preview-emails.ts` renders both (`email-preview/5-…`, `6-…`).
- **Admin traffic chart** shows each day's count on the bar
  (`app/admin/analytics/DayBars.tsx`).
- **Affiliated clinic links** to centersfordryeye.com (footer, About, three
  see-a-doctor guides, 12 Nashville-area city pages) via `AFFILIATED_CLINIC` /
  `AFFILIATED_CLINIC_LINE` in product-content.ts: always "affiliated", no
  claims, tested against the guide banned list.

### Accounts and config
- **Admin login is now `phillip.moore@meibum.com`** (User row email changed,
  password kept). `ADMIN_EMAILS` = phillip.moore@meibum.com, docjmrmd@gmail.com,
  ryan.peterson@meibum.com. FULFILMENT_EMAILS and EMAIL_REPLY_TO were already
  his work address.
- Payment keys (`AUTHORIZENET_*`) are Sensitive in Vercel: `vercel env pull`
  can't read them, so gateway lookups from a laptop fail by design.
- Old deployments: Phillip gave **standing approval** (2026-11-16) to remove
  anything but the live one and the two newest, with
  `vercel remove <url> --safe --confirm-name <url>` (`--yes` alone no longer
  deletes). The daily job does it.
- The daily job was **recreated** 2026-11-16 so it runs from `C:\dev\quell`
  (the app keeps a task's folder on its side; recreating reset its permission
  mode, which Phillip set back).

### Search Console, export 2 (2026-11-25, last 28 days)
**2,330 pages indexed** (cities 1,620 + 229 queued; guides 444 + 4 queued,
~900 newer not yet processed). 1,910 impressions, 10 clicks, average position
42. Narrow questions rank on page 1 (woodworkers 1, truck drivers 2, ID to buy
4, sauna 7, FSA 8, eyelash extensions 9); broad and local "treatment" searches
sit at 50 to 90; city pages got 0 clicks. Full data and the daily job's new
guidance are in `docs/SEARCH-CONSOLE-QUERIES.md`; the job now favors narrow
questions and strengthens up to 5 already-shown guides a day. Search Console
is readable in **Phillip's Chrome** (phillipquell123@gmail.com); the app's own
browser is signed in as sleightmagicllc@gmail.com and can't see Quell.

---

## 61. ISR Reads at 75%, and the sweep that was one of ours (2026-11-30)

Vercel warned ISR Reads at **75% of the free 1,000,000/month**. Past 100% the
site is paused (same rule as ISR Writes, §57). The billing month is the
**calendar month** (`vercel billing usage` reports Nov 1 to Dec 1; it can't
show Hobby numbers, only the window), so it reset on Dec 1.

**What reads cost:** any page load that misses the CDN cache (`cacheResult`
other than HIT, mostly PRERENDER) reads the stored page, billed in 8 KB units:
guide ~73 KB (~10 units), city page ~57 KB (~8), home ~135 KB (~17).

**What was reading** (from `npx vercel logs requests --since 1h --limit 1000
--json -e production`, which includes user agent and cacheResult; Hobby keeps
only a few hours):
- One visitor labeled "Mozilla/5.0 (Windows NT 10.0; rv:128.0)
  Gecko/20100101 Firefox/128.0" made ~800 loads an hour across the city
  pages, almost all misses, then stopped. **Phillip: it was probably one of
  our own agents checking every page.** Not blocked.
- Normal background, before that: Meta's `meta-webindexer` (~250/hr, the
  largest), Sentry uptime (~60/hr, mostly hits on /), Bing, Amazon, Semrush,
  Applebot, OpenAI. Roughly 150 misses an hour, which is about 75 to 100% of
  the free allowance per month on its own. Googlebot barely appeared.

**Rules from this:** audit content from the repo (`git grep HEAD`, or the
tests in a `git worktree` of HEAD), never by fetching every live page. The
daily job's live check fetches only that day's pages, which is fine. **Only
Quell** is on this Vercel account (team "quell1", Hobby, one project); Sleight
and the Centers for Dry Eye site are on Cloudflare with their own limits.

**If December gets tight:** the open option is blocking Meta's crawler (about
half the background reads), at the cost of Meta AI visibility. Phillip hasn't
decided. Pro is off the table.

---

## 62. Sign-ups reopened, with guards, and sign-in by emailed code (2026-12-01)

Phillip asked to reopen accounts "without letting the September bot back in",
and for sign-in by emailed code. Commit `fd27348`; migration
`20261201000000_auth_email_guard` applied by hand to quell_dev and production
before the push. Then `ALLOW_REGISTRATION=1` and a redeploy.

### Why Turnstile and the old limits were not enough

Turnstile was already on register and forgot-password, and the bot bought
solved tokens (§32). The 3-per-hour reset limit from §32 lived in the
in-memory rate limiter, and **Upstash is not configured in production**, so it
counted per Vercel instance and was not a real limit. (The IP limits on login,
register and the rest have the same weakness: a nuisance to a bot, not a
wall.)

### What is in place now (`lib/auth-mail-guard.ts`, `lib/auth-mail-log.ts`)

- **Reset links and sign-in codes only go to accounts with a paid or shipped
  order** (by userId or email), or to an address in `ADMIN_EMAILS`. This is
  the wall: the bot can register a stranger's address but cannot pay for an
  order under it. An account with no orders has nothing in it to recover; its
  owner can still sign in with their password or buy as a guest. The forgot
  page and the code page say so.
- Still: the account must be at least 1 hour old.
- **Limits counted in the database** (`AuthEmail` table, one row per send):
  3/hour and 5/day per inbox, 10/hour and 20/day site-wide. Resets and codes
  share them. The inbox key folds Gmail dot variants and +tags together
  (`canonicalEmail`), which is how the bot registered one mailbox several
  times.
- **Sign-ups capped site-wide: 5/hour, 15/day** (counted from
  `User.createdAt`). Over that, register returns 429 with a "check out as a
  guest" message.
- **Alert:** hitting either site-wide limit emails the reply-to address
  (Phillip.moore@meibum.com), at most once per 6 hours. Not every admin, so
  Ryan and the doctors are not woken by it.
- Every refusal still returns the same response, so none of it reveals which
  addresses have accounts.

The limits are constants at the top of `auth-mail-guard.ts`; raise them there
if real customers ever hit them (the alert will say so).

### Sign-in by emailed code (`/login/code`)

"Email me a code instead" sits under the password box on `/login`. Six
digits, 10 minutes, one use, stored as an HMAC with `AUTH_SECRET` (a plain
hash of six digits is reversible), burned after 5 wrong guesses, and only the
newest code works. Requesting one is behind Turnstile and the same guard as
resets, so it is not a new way to mail strangers. Routes:
`/api/auth/signin-code/request` and `/verify`; table `SignInCode`.

### Verified locally

Against quell_dev with the local server (email printed, not sent): sign-up
with and without a token (201/403); a no-order account gets no reset or code;
with an order the code arrives and signs in through the real page; wrong code
401, reuse 401, 5 wrong burns it; the 4th code in an hour is suppressed; the
6th sign-up in an hour gets 429 plus one alert, and none on the next trip. A
bug found this way and fixed before shipping: the code box showed the email,
because React reused the input between the two steps (fixed with `key`s).

### Live and verified on production (2026-11-30, about 9:40 p.m. CT)

Deployed as `b5e2c09` with `ALLOW_REGISTRATION=1` (the env change landed
before that push, so its build is the redeploy). Checked with single
requests, not a crawl: `/register` shows the form, `/login` shows "Email me a
code instead", and tokenless POSTs to register and the code request get 403.
**Phillip created a test account in his own browser** (Claude can't: Turnstile
blocks automation, and Claude doesn't type passwords on the live site). It
was in the production DB (`testtest@gmail.com`, no orders, `AuthEmail`
empty) and was then deleted. Accounts left: Phillip and Ryan.

### Security pass (same night, before reopening)

Phillip asked for the code to be checked for security. Found and fixed:

- **Parallel guesses beat the 5-try limit.** The verify route read
  `attempts` and wrote it back, so 30 simultaneous guesses all saw "0 so
  far". Each guess now claims an attempt in one conditional UPDATE
  (`attempts < 5`). Tested: 30 parallel guesses, exactly 5 counted, code
  burned.
- **Parallel requests beat the email limits.** Count-then-insert let a burst
  all see "0 sent". Now counted and recorded under
  `pg_try_advisory_xact_lock`. A *try* lock on purpose: a blocking lock held
  a pool connection per waiting request (20 parallel timed out at 5 s), and a
  flood could starve checkout. Overlapping requests are refused as `busy`
  (no email, same response). Tested: 20 parallel, at most 2 sent.
- **Timing showed which addresses have accounts.** Reset and code requests
  now do the lookup and send in `after()`, so the response time is the same
  either way (measured ~100 ms both). Verify queries the same either way.
- **Open redirect in `?next=`** (also in the old password sign-in):
  `/\evil.com` passed the `//` check. Both forms now use
  `lib/safe-next.ts`.

Known and accepted: the sign-up cap counts then creates, so a burst can
overshoot 5 by a few (accounts alone no longer mail anyone). A flood against
one real account can make that account's own reset return `busy` while it
lasts; each request still costs the bot a solved Turnstile.

**Still weak, not touched (pre-existing):** with no Upstash in production,
the login rate limits (20/IP, 10/account per 15 min) count per Vercel
instance. Password guessing is slowed by bcrypt and those limits but not
hard-capped. A DB-backed counter like `AuthEmail` would fix it.

### Not done

- The header still has no "Sign in" link (removed in §39). `/register` is
  reachable from `/login` ("Create one") and after checkout.
- Pre-existing and unrelated: `/icon` 500s on the local dev server
  ("unsupported image format").

---

## 34. The reorder reminder — shipped 2026-09-30

Daily cron at **16:00 UTC**, an hour after the abandoned-cart job so the two
never contend. `/api/cron/reorder`, same `CRON_SECRET`, same fail-closed guard.

Quell is a consumable and nothing prompted a second purchase, so the first
order was the entire relationship. A customer who reorders four times is worth
roughly **$120 rather than $30** — and this is also the evidence that decides
whether subscriptions (`lib/subscription.ts`) are worth building at all.

### The timing scales with quantity, and that is the whole design

`DRUG_FACTS.directions` is one drop three times a day **in each eye** — six
drops daily. A 10 mL bottle is roughly 200 drops, so about **35 days per
bottle**, matching the "five to seven weeks" already recorded here.

**Someone who bought two bottles is only half way through at 35 days.** Telling
them they are running low then is the same class of error as telling someone
their cart is waiting when it is not: confidently wrong about their life, and
the fastest way to teach a customer to ignore the next email. So the estimate
multiplies by quantity — 1 bottle → 35 days, 2 → 70, 3 → 105.

| | |
| --- | --- |
| **Skips anyone who already reordered** | Matched on **email, not account** — most buyers are guests with no user row, so matching by account would miss nearly everyone who came back. Reminding someone to reorder what they just reordered is the complaint this kind of email earns. |
| **45-day grace window** | Past that the moment has gone. It also **bounds the first run**: without it, shipping this would have mailed every customer who ever ordered. |
| **Only `paid` or `shipped`** | A pending order may never have completed; a cancelled one is not a customer. Neither has a bottle to run out. |
| **Once, ever** | `reorderEmailSentAt`, marked before sending, same idempotency shape as the abandoned-cart job. |

### The copy asks, it does not announce

The timing is an estimate — people dose below the label, share a bottle, or
stop. So it reads *"If you're getting near the end of those bottles…"* rather
than asserting that they are.

It **pluralises on quantity**, so a two-bottle customer is never told about
"that bottle". Small, and exactly the kind of wrongness that makes a reader
trust the rest of the message less.

Three deliberate omissions, matching the abandoned-cart email:

- **No product claim.** Marketing for an FDA-regulated OTC drug. It talks about
  the bottle running out, never about what the drops do.
- **Nothing about the reader's eyes.** Asserting someone has dry eye attaches a
  condition to them and edges toward a treatment claim (§15).
- **No discount.** There is no discount system, and one here would teach
  customers to wait for the reminder rather than reorder when they need to.

It invites a reply, which is the genuinely valuable part: *"I stopped because
it stung"* is worth more than the reorder.

### Verified against a real database

Seven seeded cases, all as designed: one bottle due · **two bottles too soon at
40 days** · **two bottles due at 75** · stale skipped · already-reordered
skipped · too-new skipped · never-fulfilled skipped. A second run sent nothing.

> **The first production run reaches nobody**, checked on the day: there are
> **zero fulfilled orders**. Everything in that table is cancelled or pending.
> The grace window would have mattered later regardless.

---

## 32. The bot came back, and Turnstile did not stop it — 2026-09-30

Twelve accounts between 27 and 30 September, **eleven days after Turnstile went
live**. Same signature as §26: random single-token names, Gmail dot-variants,
harvested corporate addresses — including `house-of-communication.com` again.
Same actor.

**Four ran the chain**, so quelldrop.com mailed four strangers. The gap between
registering and requesting the reset was **under a minute**.

### Turnstile is working. It is being paid around.

Verified on production while investigating: a tokenless POST to
`/api/auth/register` still returns 403. The guard is intact. The bot is
obtaining *valid* tokens, which in practice means a commercial solving service
— they exist and cost fractions of a cent per solve.

It is not worthless. **12 accounts in 3 days against 120 in 11** is roughly a
three-quarters reduction. Treat it as a cost imposed on the attacker, never as
a wall.

### What was done

- **`ALLOW_REGISTRATION=0` again**, and the twelve deleted (backed up first).
  This is the actual containment and it costs nothing: across **fourteen
  accounts ever created, two were real** — Phillip and Ryan. No customer has
  ever used one. Guest checkout is the purchase path.
- **`lib/reset-guard.ts`** refuses to email a reset for an account younger than
  an hour, and a **per-address limit of 3/hour** sits on top of the existing
  per-IP one. The IP limit protects the server; a rotating botnet is many hosts
  and *one victim*, so the inbox needs its own limit.
- Suppressed attempts now `console.warn`.

> **Neither refusal changes the response.** The endpoint answers identically in
> every case, so none of this can be used to discover which addresses have
> accounts or which are being throttled.

### What this does not claim

**It is not a wall.** A bot that waits an hour defeats the age check; one that
rotates victims defeats the per-address limit. Any feature that lets a stranger
type your address and cause you to receive mail is abusable — that is the shape
of the feature, not a defect in the implementation.

The guard exists so that **reopening registration later is safe by default**
rather than safe because somebody remembered to think about it.

### The real lesson is detection, not prevention

This ran for three days and was found **by accident**, while looking up which
email Phillip's admin account used. Nobody was watching. That is the same
failure as §30's silent catch: the information existed and nothing surfaced it.

**Recommendation on the table: leave registration closed.** It has never once
been used by a real customer. Reopen when subscriptions make accounts genuinely
necessary — not before.

---

## 33. The first real customer, and the abandoned-cart recovery — 2026-09-30

### What happened

On **2026-09-20 at 20:52 Central**, someone who was not Phillip reached
checkout:

```
Chris Whitmire · c.whitmire43@gmail.com
536 Waco Ln, Carpentersville, IL 60110
2 × $29.99 = $59.98, free shipping
guest checkout, no campaign tags, 2 visits in the surrounding two hours
status pending · no transaction id · updatedAt identical to createdAt
```

**No payment was taken** — confirmed by Phillip against Authorize.net, which
shows only the $1 test and its refund. He abandoned at the hosted payment page
or the card declined before a transaction existed. Nothing is owed.

Three things worth keeping from it:

- **Organic demand exists.** No campaign, barely any traffic around it, and
  someone still typed a full shipping address. That is a person far past
  browsing.
- **The free-shipping nudge works on strangers.** He took two bottles, which is
  exactly the `$59.00` threshold. First evidence that mechanic does its job.
- **It sat unseen for nine days.** It was in `/admin/orders` the whole time with
  an amber *pending* badge. Nobody looked.

> **A likely structural cause, unproven.** Checkout does a form POST that
> navigates **off quelldrop.com** to Authorize.net's hosted page. Losing the
> domain at the moment a card is requested is one of the best-documented places
> to lose a sale. Authorize.net supports the same Accept Hosted form in an
> **iframe or lightbox**, keeping the customer on the site, with card data
> still never touching the server so the PCI position is unchanged. Worth doing
> before any ad spend.

### What was built

**`/admin/abandoned`** — a tab beside Customers listing every pending unpaid
order with email, name, value, campaign, age and whether the recovery email
went. Four stat tiles including **value left behind**. CSV export, same
escaping as the subscriber export (formula injection matters: these rows carry
a shipping name someone typed into a public form).

**A recovery email**, once per order, via Vercel cron.

### The rules, and why they are as conservative as they are

`lib/abandoned-cart.ts` is the single definition, used by both the admin list
and the cron — otherwise the page shows one thing and the mail does another.

| | |
| --- | --- |
| **Wait 2 hours** | Someone can be mid-payment, hunting for a card. Mailing "you left something behind" to a person still on the payment page is wrong and irritating. |
| **Give up after 7 days** | Past that it reads as surveillance and recovers nothing. **This bound is load-bearing**: without it the first run would have mailed every pending order ever created, including Chris's ten-day-old one. |
| **Once per order, ever** | `abandonedEmailSentAt`. These people did not sign up for anything. |
| **Never if paid** | Checked on both `status` and `paymentTransactionId`. "Your order didn't finish" to someone who has been charged is the worst message this system could send. |

**The email offers no discount** (there is no discount system, and inventing one
trains people to abandon carts), **no urgency** (the cart does not expire, so
saying it does would be untrue), and **no claim about the product** — it talks
about the order and invites a reply if something broke.

### Cron mechanics

`vercel.json` → `/api/cron/abandoned-cart`, **daily at 15:00 UTC**.

Hobby allows one cron per day and fires it anywhere inside the hour, so a cart
abandoned at 14:00 waits nearly a day. **Hourly is where recovery actually
lives** — a two-hour-old cart converts far better than a twenty-hour-old one —
which is one more thing the Pro decision buys.

Written as **reconciliation, not a queue**, because Vercel's own documentation
says a scheduled run can be missed *or invoked twice* and is never retried. It
asks what still needs doing on every run.

> **Each order is marked before the send, not after.** If the mark came second,
> a crash between the two would leave the order eligible again and the customer
> would get the same mail tomorrow. Marking first makes the failure mode a
> missed email rather than a duplicate — and for mail nobody asked for, silence
> is the better way to be wrong.

`CRON_SECRET` is a Vercel **Secret**. The endpoint **fails closed** when it is
absent, rather than leaving a public route that sends mail to customers.

### "Your cart is waiting for you" — and the link that makes it true

The subject line is Phillip's wording and it is better than the original
("your order didn't finish"), **except that it was not true**. The cart lives
in `localStorage`, so it survives only on the device it was built on: someone
reading the email on a phone after checking out on a laptop would arrive at an
empty shop and a promise nobody kept.

So rather than soften the sentence, **`/cart/resume?o=<orderNumber>`** restores
the order into the cart, and the email's button points there. It resolves only
**pending, unpaid** orders, so a completed order cannot be replayed into a
cart, and a guessed order number reveals the quantity of the one product this
shop sells — no email, name or address is read or rendered.

> **The navigation in `ResumeCart` deliberately waits, and this is the part to
> leave alone.** The obvious version — apply the lines and call
> `router.replace` in the same effect — fails in a way that *looks like
> success*: the visitor lands on `/cart` and it is **empty**. `clear()` and
> `add()` only queue state updates, and a child's effect runs before the
> provider's own, so the navigation happens before the cart exists. It is now
> two effects, and the second waits until the cart genuinely holds what the
> order held. **No unit test would have caught this** — clicking the link in an
> emptied browser did.

### Verified end to end, including a real send

Locally: eligible cart emailed · cart over seven days skipped · already-emailed
not resent · repeat runs report `candidates: 0` · paid, unknown and malformed
order numbers all 404 on the resume route · unauthenticated and
wrongly-authenticated cron requests both 401 on production.

**And in production on 2026-09-30**, with a seeded cart addressed to Phillip: he
triggered the cron by hand from Vercel's Cron Jobs page, the email arrived
through Resend, and the link restored the cart. The test order was deleted
afterwards; production went back to 12 orders with Chris's as the only
abandoned one.

> **Triggering it by hand needs Phillip, not Claude.** `CRON_SECRET` is a Vercel
> **Secret** and cannot be read back — which is the point of storing it that
> way. The manual run is a button on
> **Settings → Cron Jobs** in the Vercel dashboard.

### Sending one by hand — `/admin/abandoned`, "Send now"

The cron gives up after seven days, which is right for a machine: past that an
automatic "your cart is waiting" reads as surveillance. **A person deciding to
write to one customer is a different act**, and that bound should not prevent
it. So each row carries a manual send.

It refuses a paid or cancelled order — checked server-side, not trusted to the
caller, because "your cart is waiting" to someone already charged is the worst
message this system could produce. It does *not* refuse an already-emailed
cart: a second is a deliberate human choice, so the button confirms and reads
"Send again" rather than hiding. It still marks before sending, so the
automatic run can never add a third.

**Claude cannot send these.** `RESEND_API_KEY` is a Vercel Secret, so nothing
outside the deployed app can send mail — which is also the right way round: the
person whose shop it is decides who gets written to.

**Used on 2026-09-30 for Chris Whitmire** (§33), ten days after his cart and
therefore invisible to the automatic run. His resume link was confirmed still
resolving first, so the email did not send a real customer to an empty shop.
Replies land at `Phillip.moore@meibum.com` — quelldrop.com has no MX record —
and **if he answers saying why he stopped, that is worth more than the $59.98.**

**Chris will not be emailed automatically** — his cart is past the seven-day
bound. That is correct, and it leaves the personal note to Phillip.

---

## 30. The dry eye self-check — shipped 2026-09-16

**quelldrop.com/self-check**, linked from the homepage hero and in the sitemap.
Email capture (item 3 of the agreed build) landed as a symptom questionnaire
rather than a signup box.

Eight questions about symptoms, a score out of 21, a severity band, and a read
on whether the answers fit an evaporation pattern. Approved by Dr. Rynerson on
2026-09-16, which is what gated the launch.

### Why a quiz and not a discount wheel

Phillip's first idea was spin-to-win with a coupon. Three things ruled it out,
and they are worth keeping because the same reasoning applies to the next
tactic someone suggests:

- **There is no discount system in this app at all** — no codes, no
  `discountCents` on Order. The wheel is an afternoon; the coupon engine behind
  it is days of work through the payment path, which is the riskiest code here.
- **265 visits a month.** A wheel at 8% against a form at 3% is the difference
  between ~21 emails and ~8. Thirteen emails does not pay for a discount engine.
- **It fights the positioning.** Everything on the site argues *patented,
  MD-developed, serious about the tear film*, and a casino wheel would sit on
  the same page as a Drug Facts panel. Meta also reviews the landing page, and
  aggressive interstitials on a health product are a known cause of ad
  rejection.

A quiz answers a question about *you*, which is a far stronger reason to give
an address than a chance at 15% off — and it costs no margin.

### The regulatory shape, which is the whole design

**It never diagnoses and never prescribes.** Nine results exist: four bands ×
two pattern states, plus the safety screen. Every one restates what the person
reported and stops.

> **The word "evaporative" never appears. It says "an evaporation pattern".**
> *Evaporative dry eye* is a disease classification, and asserting it is a
> diagnosis. "Your answers fit an evaporation pattern" describes the answers.
> Both pattern sentences are about *the answers*, never the person — that is
> the line between a questionnaire and a finding, and it is why neither
> contains "you have".

**Where it is genuinely thin, recorded honestly:** FTC judges net impression,
not sentences. The sequence is *here is what your answers describe* → *the
outer layer of the tear film is oil* → *see how Quell works*, and Quell's pitch
is that it reinforces the oil layer. No sentence claims Quell reduces
evaporation; the reader assembles it. That is better than stating it and is not
a free pass. The single line to revisit if anyone ever challenges this is **"The
outermost layer of that film is oil."** Dr. Rynerson saw it and approved it.

Everything else is already on the site and transcribed from the carton and
brand cards: *"reinforces the tear film's oil layer to help reduce moisture
loss"*, *"minimizing evaporation of the aqueous layer"*. The quiz opened no new
claim category.

**The questions are original and must stay that way.** OSDI and SPEED are the
real instruments here and both are copyrighted. These cover similar symptom
ground because that is what dry eye consists of. **Never cite either, and never
present this as validated.**

### The safety check is the load-bearing part

Question 9 asks about eye pain, changes in vision, symptoms past 72 hours, and
redness that will not settle — lifted from Quell's own *stop use and ask a
doctor if* panel. Any of them and the person gets **no score at all**, a
different screen, a different email, and **no product anywhere**.

It is enforced in `score()` and in the mail template, not only in the UI. A
client can be edited, and a mail template is exactly where a helpful product
footer gets added later by someone who has not thought about it. A test asserts
that a maxed-out symptom profile plus a flag still yields nothing.

**Red appears on that screen and nowhere else in the flow.** That is what makes
the colour information rather than decoration — it says *this one is not about
scoring* before a word is read. Kept to a label, a rule and a footnote: a
red-washed panel would read as an alarm, and most people answering it have
ordinary mild dryness.

### Phillip's calls, so they are not re-litigated

- **The email is asked for before the first question**, not after the score.
  Everyone who takes it is captured; fewer people start. Asked and answered on
  2026-09-16 after the trade was put in front of him.
- **Nobody is subscribing.** It is a single transactional reply, so there is no
  unsubscribe and the gate promises only the result. *If anything else is ever
  sent to these addresses, both the promise at signup and a working opt-out
  have to come back first.*
- **Safety-flagged people may be emailed**, and are included in the CSV export.
  The flag ships as a column rather than being dropped, so the fact travels
  with the data and can be filtered later.
- **The result button points at `#science`, not `#buy`.** It costs no sales —
  `WhyItWorks` sits directly above `BuySection`, so this lands on the
  explanation with the buy panel as the next scroll. It also reads better
  regulatorily: result → explanation → product is information; result → cart
  reads as *here is your treatment*.

### Where the emails go

`Subscriber` table, separate from `User` — a subscriber has no password and
cannot sign in. **`/admin/subscribers`** lists them with score, band, pattern
and campaign, and exports CSV.

**The score is the useful column, not the email.** Someone at 18 with an
evaporation pattern has said their daily symptoms are not being fixed by what
they already use; someone at 2 was curious. One list of both throws away the
only thing this collects that a signup box would not.

The CSV writer guards two different problems: RFC 4180 quoting, and **formula
injection** — a spreadsheet executes a cell starting with `=`, `+`, `-` or `@`,
and campaign tags arrive in a URL anyone can craft, so that is reachable rather
than theoretical. Also a UTF-8 BOM, without which Excel mangles accented
characters.

### Two things that cost time and should not again

**Turnstile guards this endpoint from day one.** A public form that takes an
arbitrary email and writes it to a table is the same shape of surface the
signup bot used (§26). Waiting for an incident would have been choosing to
repeat it.

**The save failure is reported, not swallowed.** The first version caught
silently, and the first time it fired — a stale Prisma client in dev — the page
rendered a perfect result while every signup was thrown away. **A capture
endpoint that fails invisibly is worse than one that is plainly down**, because
nobody goes looking. It now reports to console and Sentry.

---

## 31. Local development finally has a database

Until 2026-09-16 there was **no local database at all**: no Postgres installed,
no Docker, nothing on `localhost:5433`. Every page needing a product or an
order returned 500 locally, which is why so much of this project has been
verified against production instead.

Fixed without installing anything: a **separate `quell_dev` database on the
same Neon server**. `CREATE DATABASE quell_dev` over `DATABASE_URL_UNPOOLED`,
local `.env` pointed at it, `prisma migrate deploy`, `npm run db:seed`.

Production is the `quell` database on the same host and is untouched by local
work. Nothing was installed, and no test rows land in production.

> **If local pages start returning 500 again**, check `DATABASE_URL` in `.env`
> ends in `/quell_dev`. Pointing it at production works and is the wrong answer.

### Migrations are still not run on deploy

`build` is `prisma generate && next build` (§3), so a migration must be applied
**by hand and before the code that needs it is deployed**:

```
npx vercel env pull <scratch>/.env.prod --environment=production --yes
DATABASE_URL="<DATABASE_URL_UNPOOLED from that file>" npx prisma migrate deploy
```

Unpooled, because Neon's pooled connection goes through pgbouncer and pgbouncer
breaks DDL. Delete the pulled env file immediately afterwards.

Getting the order backwards takes the site down: the code references a table or
column that does not exist yet.

---

## 29. Campaign attribution — shipped 2026-09-16

`/admin` → Traffic now carries a **Campaigns** table: visits, orders, revenue,
conversion and revenue-per-visit for the last 30 days, grouped by the
`utm_source` and `utm_campaign` on the link someone arrived through. Untagged
traffic is listed as "No campaign" rather than hidden, because organic is the
baseline an advert has to beat.

To attribute an advert, tag its destination:

```
quelldrop.com/?utm_source=facebook&utm_medium=cpc&utm_campaign=dry-eye-launch
```

### Three decisions worth not undoing

**Revenue-per-visit leads, not conversion.** It is the column directly
comparable to what a click costs: 2% conversion on $60 orders beats 4% on $30,
and only this column says so.

**`utm_term` is never collected.** The other four tags are Aurora's own labels,
written by whoever built the advert. On paid search `utm_term` carries the words
the *visitor* typed — the same thing `referrerHost` already exists to avoid
keeping. A test asserts it never survives parsing.

**Visits and orders are still unlinked.** Both tables carry the campaign label
independently and `campaignBreakdown` matches them on that label in TypeScript.
No visit id is written on an order and no customer on a visit. The consequence
to know when reading the table: a visit and an order in the same row are the
same *campaign*, not necessarily the same person, so conversion there is an
aggregate rate and never a per-person fact.

Tags live in `sessionStorage`, per-tab and dying with the tab, so `/privacy`
stays true about third-party cookies. First tagged arrival in a tab wins, which
matches how a visit's `source` already behaves.

### The bug this shipped with, and what it should teach

`z.string().optional()` accepts `string | undefined` and **rejects `null`**.
`captureCampaign` returns all four keys always, with `null` for any tag the URL
did not carry — so every campaign-tagged request failed its schema outright.

On `/api/track` the route's always-204 design then swallowed it: **the entire
visit was dropped**, and traffic from an advert would have been invisible in the
exact report the tags exist to fill. On `/api/checkout` the same mistake was
waiting and was worse — a customer arriving from an advert would have been told
"Invalid input" while the cart worked normally for everyone else. An ad campaign
that could take money from nobody.

**313 unit tests passed throughout.** What caught it was loading the real site
with a tagged URL and then querying the production database for the row, which
was not there. The tests exercised tidy partial objects; the browser sends
nulls, and nothing asserted that shape until afterwards.

Two habits earned their keep here:

- **A silent failure path needs louder verification, not less.** "Always returns
  204" is right for a tracker and it means the only proof of success is the row.
- **Send on every report, write on create only.** The first tagged visit was
  written retrospectively by a later heartbeat once the fix deployed, because
  the client keeps sending tags it has already sent. That design turned a lost
  visit into a delayed one.

Both routes now accept `unknown` for these fields and delegate to
`campaignFromInput`, which rejects non-strings, strips control characters and
caps length — so no shape of campaign data can cost a visit or a sale.

### Migration

`20260916010000_campaign_attribution` — four nullable columns on `Visit` and on
`Order`, plus an index on each `utmCampaign`. **Migrations are not run on
deploy** (§3: `build` is `prisma generate && next build`), so it was applied by
hand with `prisma migrate deploy` against `DATABASE_URL_UNPOOLED` — Neon's
pooled connection goes through pgbouncer, which breaks DDL sessions.

It was applied **before** the code that references the columns was deployed.
That order is not optional: the reverse takes the site down.

---

## 28. Turnstile — shipped 2026-09-15, registration reopened

Cloudflare Turnstile now guards `/api/auth/register` and
`/api/auth/forgot-password`, and **`ALLOW_REGISTRATION` is back to `1`**. The
incident in §26 is closed.

Verified on production: a POST to either endpoint with no token returns **403**,
and a real visitor in a real browser passes without being asked to do anything.

### Where the keys live

| | |
| --- | --- |
| `NEXT_PUBLIC_TURNSTILE_SITE_KEY` | Vercel **Config** (readable). Public — it ships in the page source. |
| `TURNSTILE_SECRET_KEY` | Vercel **Secret** (hidden, cannot be read back). |

Cloudflare account: **Phillip's company account**, widget named
`quelldrop.com (Spin)` — confirmed by him on 2026-09-15, correcting an earlier
note here that assumed it was personal. Same for Vercel and GitHub.

> Adding or editing hostnames on the widget does **not** touch the keys. They
> are a widget setting; the site key and secret key are fixed at creation, and
> rotating the secret is a separate deliberate action. So a hostname change
> needs no Vercel edit and no redeploy — it applies on the next page load.

> **Only `quelldrop.com` needs to be in the widget's hostname list**, and that
> is the whole list it needs.
>
> Aurora owns four domains — `quelldrop.com`, `quelleye.com`, `quelleyes.com`,
> `quelltears.com` — and all four are attached to the Vercel project, which is
> why a deploy prints `Aliased https://quelleye.com`. **Attached is not
> served.** Measured 2026-09-15: only `quelldrop.com` returns 200; the other
> three and both `www` variants return **308** to `quelldrop.com`. A browser
> follows the redirect before any page renders, so the widget only ever loads
> on the canonical host.
>
> The general rule, which is the reason not to add them speculatively: the
> hostname list is the only thing stopping the site key working on somebody
> else's site, so it should contain hostnames that actually serve pages and
> nothing else.

### The trap that cost an hour, so nobody repeats it

**Turnstile cannot be tested from an automated browser, and it fails silently
rather than telling you so.**

The symptom: `turnstile.render()` returns a normal widget id, creates its
wrapper `div` and the hidden `cf-turnstile-response` input, and then leaves the
container empty. No iframe. No `error-callback`. Nothing in the console. It
looks exactly like a broken integration.

It is not broken — declining to serve automation is the entire product. What
misled the diagnosis was that Cloudflare's **test** sitekey renders fine in the
same automated browser, because a dummy widget never runs a real challenge. So
"the widget works with test keys and dies with real ones" is not evidence about
the keys at all.

**The only test that means anything is a human loading the page in an ordinary
browser.** Phillip did, and it passed without him clicking anything.

Two hours of production behaviour were changed chasing this, including a
rollback of the sitekey and two redeploys. Reaching for a real browser first
would have skipped all of it.

### Failure behaviour, deliberately chosen

`turnstileEnabled()` keys on the **site key**, not the secret. Gating on the
secret would mean that setting the site key and forgetting the secret gives a
form that shows a widget, has visitors solve it, and verifies nothing —
protection that looks present and is not, discoverable only by incident. Keying
on the site key makes that same mistake refuse every request instead.

Everything else fails closed too, **including a Cloudflare outage**: these two
forms stop working rather than letting everyone through. That is the right way
round for endpoints nobody needs in an emergency, but it is a trade, and it is
why `verifyTurnstile` returns a distinguishable reason rather than a bare
`false`.

With neither key set the check is skipped entirely and the forms render without
a widget, so local development needs no Cloudflare account. `.env` carries
Cloudflare's published test keys for that.

### What is still only rate-limited

**Sign-in has no Turnstile**, on purpose. A bot guessing passwords is already
met by the per-account rate limit, and putting a challenge in front of the form
real customers use on every visit costs more than it buys. Revisit only if
credential-stuffing shows up in the logs.

---

## 26. The signup bot — found and contained 2026-09-15

**What it looked like from the outside:** a lot of password-reset emails, which
read as customers struggling to sign in. It was not that.

**What it was:** between 2026-09-05 and 2026-09-15 a bot created **120
accounts** on a store that had never taken a real order, and used them to make
the site send **75 password-reset emails to strangers**.

### How it was identified

Three signals, any one suggestive, together conclusive:

1. **Every registration name was a random token** — `BcmEuMKPmMbEoaHJUYeRMqC`,
   `CjqghTVqIpPfljdaO`, 120 of them, no duplicates. Of 122 accounts, exactly
   **two** had a name containing a space: Phillip's and Ryan's. Not one was
   even a single capitalised word.
2. **Gmail dot-variants of each other** — `r.a.mc.h.o.t.ran.spo.r.tati.o.n@`
   and `r.am.c.h.otransp.o.rt.at.io.n@`. Gmail ignores dots, so those are one
   mailbox wearing different masks, which is how one actor manufactures many
   "unique" addresses.
3. **Harvested corporate addresses** — five people at one agency, plus a
   university, a bank, a TV network, and a software company's *published legal
   contact* address. Nobody at those addresses asked for anything.

**Zero of the 122 accounts ever placed an order.**

### Why it matters, which is not the obvious reason

The accounts were never the target. `/api/auth/forgot-password` only emails an
address that already has an account, so planting one is how the bot got
**quelldrop.com** to send mail to a stranger. The site was being used as a free
mailer.

The cost lands on the sending domain. Every recipient who marks one of those as
spam teaches the filters that quelldrop.com sends junk, and the bill arrives
later as real order receipts in the spam folder — slow to accrue, slow to undo.
Resend's AUP also covers unsolicited sending, and a suspension there stops
receipts entirely.

> **Two of those strangers completed a reset** — one at a school district, one
> at a TV network. Real people received the mail, were confused enough to click
> through, and set a password on an account they never created. Their accounts
> were among those deleted, which is the right outcome for them as well.

### What was done

- **`ALLOW_REGISTRATION` added** (`src/lib/registration.ts`). Missing or
  anything other than `1`/`true` means closed, for the same reason `robots.ts`
  fails closed. Checked **before the rate limit and before any query**, so while
  closed the endpoint cannot even be used to probe which addresses have
  accounts. Set to `0` in Vercel production.
- **120 accounts deleted.** Kept: Phillip and Ryan. `Order.userId` is
  `onDelete: SetNull`, so all 10 orders survived and were merely detached —
  verified after the delete. A JSON backup of every deleted row was written
  before the statement ran.
- **Sessions made sliding** — see §27.

### Sign-in was deliberately left open

`/login` also carries admin access: `getAdminUser` checks the signed-in user's
email against `ADMIN_EMAILS`. Closing sign-in would have locked the admin area
out along with the bot, and Ryan and Dr. Rynerson out of their accounts.

Nothing customer-facing depends on registration: checkout has always accepted
guests (`Order.userId` is nullable), `/orders` looks an order up without an
account, and `/api/auth/claim-order` attaches a guest order to an account
afterwards. **A customer who buys while this is closed loses nothing.**

> **Guest checkout is permanent, by decision on 2026-09-15.** Phillip's call:
> people get the choice of an account or a guest purchase, for good — this is
> not a temporary state that ends when registration reopens. So when Turnstile
> lands and accounts come back, the account is an *option beside* guest
> checkout and never a step in front of it. Forcing account creation is one of
> the most reliable ways to lose a first-time buyer, and this shop already has
> `claim-order` so the account can be offered *after* the money is taken, which
> is the right end of the transaction to ask.

The cart and checkout carry **no reference to registration at all** — verified
by grep, not assumed — so closing it created no dead end there. The one link
that did point at `/register` was "Create one" under the sign-in form; while
the flag is off that now reads *"New accounts are paused. You can order as a
guest."* (`AuthForm` takes `canRegister`, passed from the page because the flag
is an environment variable and the form is a client component).

### Reopening — the actual next step

Registration should not reopen until a bot defence sits in front of the form.
Rate limiting alone will not do it: registration was already capped at 5/hour
per IP throughout the attack and the bot simply rotated addresses.

1. **Cloudflare Turnstile** on `/register` and `/forgot-password`. Free,
   invisible to real users. Needs a Cloudflare account for the site key and
   secret — **that account should be Aurora's, not Phillip's** (§7).
2. Then set `ALLOW_REGISTRATION=1` in Vercel. It is read per request, so
   reopening needs `ALLOW_REGISTRATION=1` **and a redeploy**: Vercel binds
   environment variables to a deployment, so changing one in the dashboard
   leaves the running build untouched. `vercel redeploy <url> --target
   production` rebuilds from the same commit and is enough.

### The damage, checked 2026-09-15: none worth worrying about

Phillip read the Resend dashboard — `RESEND_API_KEY` is a Vercel Secret and
cannot be read back, which is correct storage and should stay that way, so this
is a check by hand.

**4–5 bounces, and zero complaints, out of roughly 75 sends.**

**Zero complaints is the number that matters.** A complaint is a recipient
pressing "this is spam", and it is what actually teaches the filters that
quelldrop.com sends junk. None were pressed, so the sending domain is intact
and real order receipts are not starting from a hole.

The bounces are a handful of dead addresses among the harvested list, which is
exactly what harvested lists contain. At ~6% it sits above the 5% line that
Amazon SES — which Resend is built on — treats as the point to review an
account, but on a base of 75 emails that is four or five messages, and the
sending has stopped, so it decays rather than accrues. **Nothing to do, but
worth a second look after the first real burst of order receipts**, when the
denominator is genuine traffic rather than this.

The right conclusion is that this was caught early. Left another month it would
have been a different answer.

---

## 27. Sessions are sliding, since 2026-09-15

Was **7 days, fixed**. Nothing renewed the token, so a customer who signed in
and came back on day eight was signed out even if they had used the site every
day in between. For a shop people visit occasionally that is the difference
between "it remembers me" and "it asks for my password every time" — and a
password someone is asked for rarely is a password they reset rather than
recall.

Now **60 days, renewed on use**, so the clock only runs for someone who has
actually stopped visiting.

**The renewal happens in `src/proxy.ts`.** Cookies cannot be set during a
server render, so it has to be there. Two things about that file:

- **Next.js 16 renamed `middleware.ts` to `proxy.ts`** and the export to
  `proxy`. The old name is deprecated, not broken, but new code should use the
  new one — `node_modules/next/dist/docs/01-app/03-api-reference/03-file-conventions/proxy.md`.
- It runs on the **Edge runtime**, which is why the token layer was split out
  into `src/lib/session-token.ts`. That module is deliberately **not**
  `server-only` and touches neither `next/headers` nor the database: the token
  is verified cryptographically and re-signed, so this adds no query to any
  request. `session.ts` keeps the cookie helpers and imports from it, so the
  cookie name, the secret and the lifetimes have exactly one definition rather
  than a copy per runtime that can drift apart silently.

Renewal waits until the token is **more than a day old**. Re-signing on every
request would put a `Set-Cookie` on every page view for nothing; waiting until
near expiry would miss anyone whose visits are further apart than the gap left.

**The login form already had the right markup** — `autocomplete="current-password"`
on sign-in and `new-password` on register and reset — so password managers
have always offered to save and refill. This is the half the browser cannot do.

---

## 0. Deployed

**https://quelldrop.com** — the canonical address since 2026-08-20 (§18).
Vercel project `quell1/quell`, Neon Postgres, Authorize.net **PRODUCTION —
live and taking real card payments since 2026-09-01** (gateway `2866990`,
merchant account via Zen Payments / START Merchant Services).
`quelleye.com`, `quelleyes.com` and `quelltears.com` all 308 to it, and
**https://quell-six.vercel.app still works as a fallback** — deliberately not
redirected, so the site stays reachable if DNS is ever misconfigured.

**Not indexed, deliberately.** Indexing requires `ALLOW_INDEXING="true"` *and* a
non-staging origin; the flag is off. `NEXT_PUBLIC_APP_URL` is already
`https://quelldrop.com`, so canonical tags, OpenGraph URLs and the sitemap are
correct while the site stays out of search. Set the flag when the store can
actually sell — see the end of §18.

The **production** webhook is registered through the Merchant Interface (Account
→ Settings → Business Settings → Webhooks) against
`https://quelldrop.com/api/webhooks/authorizenet`, event
`net.authorize.payment.authcapture.created`, status Active. Only that event: the
route deliberately ignores refunds, voids and subscriptions, so subscribing to
them would add noise to the logs and nothing else.

The older sandbox webhook (id `9a679451-e09e-44b5-add9-5f2edb28d4fb`)
for `net.authorize.payment.authcapture.created`. Registered through the REST API
rather than the Merchant Interface:

```
POST https://apitest.authorize.net/rest/v1/webhooks
Authorization: Basic base64(apiLoginId:transactionKey)
```

Before going live: swap to production credentials, register the webhook against
the production host, and set `AUTHORIZENET_ENVIRONMENT=production`.

> **The production account is not settled.** The application was submitted
> 2026-08-20, and Authorize.net **referred it to Zen Payments** — a high-risk
> ISO — rather than underwriting it directly. Nothing has been signed. **Read
> §21 before acting on anything from them**, including the question that decides
> whether going live is ten minutes or a rebuild: does the account keep the
> Authorize.net gateway?

> **PUSHING TO `main` NOW DEPLOYS.** GitHub was connected to the `quell` project
> on 2026-08-20 and it deploys on push, with no token and no manual step. Treat
> a push as a publishing action, not a save — anything committed to `main` is
> live within a couple of minutes.
>
> **The site is current as of 2026-08-20** and was verified against the live URL,
> not assumed: the template banners, `[State]`, `[X] days` and the retention
> placeholder are all gone; Aurora Pharmaceuticals, LLC, the 30-day returns
> policy, limitation of liability, State of Tennessee, US-only shipping and the
> privacy policy's no-analytics statement are all present; every public route
> returns 200 and `/admin/customers` correctly 404s when signed out.
>
> **The CLI is signed in** (`npx vercel login --github`, 2026-08-20), so
> `npx vercel deploy --prod --yes` works with no token. That is the fallback if
> a push ever fails to trigger a build. Any tokens created during setup can be
> revoked at <https://vercel.com/account/tokens>.
>
> Getting here took a detour worth recording. Vercel's Settings → Git offered
> only "Connect an Origin team", and that consent screen was `cursor.com` asking
> for `contents:write`, `pull_requests:write` and `checks:write` on the
> repository. It was declined — broad write access to a third party, to connect
> something other than the GitHub repo the code lives in. **If that screen
> appears again, it is not the GitHub connection.** The working route was the
> ordinary GitHub option.
>
> One trap if a *new* Vercel project is ever created instead of reusing `quell`:
> it would have none of the environment variables, and the Neon `DATABASE_URL`
> exists only in the existing project — it is not in local `.env`, which points
> at the portable Postgres. A new URL would also orphan the registered webhook.

> **Git remote: <https://github.com/Phillipcode12/Quell> (private).** Added
> 2026-08-19. Everything is pushed and `main` is the trunk — the payments branch
> was merged in, so work continues on `main` rather than on a feature branch.
> Credentials are cached in Windows Credential Manager, so `git push` works
> without a prompt.

### Local and deployed are separate. Editing one does not change the other.

Running the site locally touches nothing on Vercel, and the two use different
databases — local uses the portable Postgres on this machine, the deployed site
uses Neon. Test data written locally never reaches the live site.

**But the deployed site is no longer manual.** Since the GitHub connection on
2026-08-20, pushing to `main` deploys. Committing is still local; *pushing* is
what publishes.

**To deploy:** `git push origin main`. That is it.

If a push ever fails to trigger a build, deploy by hand — the CLI is signed in,
so no token is needed:

```
npx vercel deploy --prod --yes
```

**Environment variables live in two places and must be kept in step:** `.env`
for local, the Vercel dashboard for the deployed site. Changing one does not
change the other. When setting them from the CLI use
`vercel env add NAME production --value 'x'` — piping the value appends a
newline and corrupts the credential (§12).

---

## 1. Start it up

```powershell
powershell -ExecutionPolicy Bypass -File scripts\start-local.ps1
```

Then open http://localhost:3000

Stop before shutting the machine down:

```powershell
powershell -ExecutionPolicy Bypass -File scripts\stop-local.ps1
```

> **Fixed 2026-08-20 — `stop-local.ps1` no longer kills every `node` process.**
> It used to be `Get-Process node | Stop-Process -Force`, which took down any
> other project's dev server, editor language servers, and — verified on this
> machine — Adobe Creative Cloud's helper. It now finds the dev server by the
> port it listens on and walks the process tree from there: up while the parent
> is still Node (so `npm` goes too, and the walk stops at the shell, which is
> not Node), and down to catch Turbopack workers.
>
> Verified rather than assumed: with a decoy Node process and Adobe's Node
> running alongside, a real dev server was started and stopped by the script.
> It killed 3 processes — the listener, its `next` parent and one worker —
> freed port 3000, and left both unrelated Node processes alive.
>
> Takes `-Port` if the server is ever moved off 3000.
>
> Stopping the dev server cleanly still matters for a second reason — see the
> `.next` note in §12.

**Neither Postgres nor the dev server survives a reboot.** Postgres is a
portable install (the normal Windows installer needs admin elevation, which was
not available), so it is *not* a Windows service and will not auto-start.

If `npm` is "not recognised", the shell predates the Node install — open a new
terminal. The scripts already pull the machine PATH in themselves.

---

## 2. What this is

A single-product storefront for **Quell**, a preservative-free over-the-counter
lubricating eye drop. `.33 fl oz (10 mL)`, $29.99.

**Quell is OTC, not prescription.** There is no prescription gating anywhere in
the app by design. The project began as a prescription pharmacy template
(`ClearSight Rx`) and was rebuilt when the packaging showed a standard OTC Drug
Facts panel with no "Rx only" legend.

- **Brand owner / seller of record:** Aurora Pharmaceuticals, LLC — 330 Franklin
  Road, Suite 135A, #117, Brentwood, TN 37027. Phone 615.465.6041 (the number
  printed on the carton, shared with BlephEx).
  *Changed 2026-08-19 — it was BlephEx®, LLC until Ryan confirmed Quell sits
  under Aurora. See §9 and §13.*
- **Manufacturer:** Aurora Pharmaceuticals, **Inc** — as printed on the carton,
  and deliberately left that way even though the confirmed entity is an LLC.
- Both live in `src/lib/product-content.ts` as `COMPANY` and `MANUFACTURER`.

---

## 3. Stack

| Layer    | Choice                                                     |
| -------- | ---------------------------------------------------------- |
| Framework| Next.js 16 (App Router) + React 19 + Tailwind v4           |
| Database | PostgreSQL 17 via Prisma 7 (`@prisma/adapter-pg`)          |
| Auth     | Email + password, bcrypt, JWT session cookie (jose)        |
| Payments | Authorize.net Accept Hosted — one-time only (see §6)      |
| Email    | Resend, or console output when no API key is set           |

**Next.js 16 differences that bite:** `cookies()`/`headers()` are async-only,
`middleware` is renamed `proxy`, Turbopack is the default. Version-matched docs
are bundled at `node_modules/next/dist/docs/` — read those, not memory.

---

## 4. Where things live

```
src/lib/product-content.ts   ALL label copy: Drug Facts, warnings, directions,
                             ingredients, emu oil panel, company details, FAQ.
                             Single source of truth — change packaging, change
                             this one file. DRUG_FACTS must match the carton.
src/lib/shipping.ts          Free over $59, else flat $10.00, US only
src/lib/authorizenet.ts      Gateway client: hosted page token, transaction
                             lookup, webhook signature verification
src/lib/order-number.ts      Short public reference, e.g. "Q-7F3K9M2A"
src/app/orders/             Guest order tracking — number + email, no login
src/lib/subscription.ts      DORMANT. Monthly refill pricing, kept for the
                             deferred ARB phase. Nothing imports it today.
src/lib/inventory.ts         Conditional stock decrement (cannot oversell)
src/lib/rate-limit.ts        In-process limiter (see caveat below)
src/lib/email.ts             Resend or console fallback
src/lib/admin.ts             ADMIN_EMAILS allowlist
src/components/Logo.tsx      Real logo vector — see below
src/app/admin/orders/        Admin order view + fulfilment actions
src/app/api/auth/claim-order/  Post-purchase signup: creates an account and
                             attaches exactly one order (§17)
src/components/PostPurchaseSignup.tsx  The card that drives it, on the receipt
src/**/*.test.ts             Vitest unit tests, alongside what they cover (§16)
vitest.config.mts            Test config. The .mts extension is deliberate.
```

---

## 5. The logo — do not redraw it

`src/components/Logo.tsx` contains the **actual production vector**, extracted
from page 5 of `Quell Packaging - Print Ready.pdf` (Illustrator source) using
`pdftocairo`, cropped to the mark. Three earlier hand-traced attempts were all
wrong. To update, re-extract from the PDF; do not hand-edit the path data.

Two things about it are load-bearing and easy to break:

1. **The droplet and Q are `evenodd` knockouts**, not white shapes. Their
   interiors show whatever is behind the mark, which is why it blends onto the
   black theme with no masking.
2. **Paint order:** the white keyline path sits *underneath* the teal lens so it
   reads as a rim. Drawn on top it floods the mark white.

Lockups: `QuellLogoInline` (horizontal, `md` for header / `lg` for the closing
CTA), `QuellLogo` (stacked), `QuellMark` (bare). The bare mark is used **only**
in the buy card, where the heading beside it already says "Quell
Preservative-Free" — everywhere else names the brand.

`icon.tsx` and `opengraph-image.tsx` carry their own copy of the path because
Satori has no `<mask>` support; the favicon drops the keyline as it is
sub-pixel at 64px.

Brand teal is `#00A7B5` (site token). The print file converts to `#4AC1A8` —
greener. Unresolved: see open questions.

---

## 6. Order flow

Payments run through **Authorize.net**, the gateway. Not Stripe — the project
was moved off Stripe to settle into the company's existing StaxPay merchant
account. That premise has since changed (§13: Quell gets its own merchant
account), but the integration does not: **Authorize.net is the gateway, the
merchant account is whoever holds the money, and the code only ever talks to the
gateway.** Whichever processor ends up behind it, only credentials change.

**No account is required to buy.** Guest checkout is the default path; forcing
signup is a well-known source of cart abandonment, and with subscriptions
deferred an account buys the customer nothing at purchase time. `Order.userId`
is nullable and `Order.email` is always populated — the account's address when
signed in, the one typed at checkout when not.

1. Cart lives in `localStorage`; the client posts only product IDs and quantities.
2. The cart collects the **email and shipping address** — see the gotcha below.
3. `POST /api/checkout` re-reads prices **and shipping** from the server, checks
   stock, creates a `pending` order with a short `orderNumber`, and requests a
   hosted-payment-page token.
4. The browser **POSTs that token** to the gateway's hosted form. There is no
   URL to redirect to, so the client submits a generated form.
5. The customer is returned by POST to `/api/checkout/return`, which only
   bounces to the success page. It reads nothing from that POST body.
6. `POST /api/webhooks/authorizenet` verifies the signature, looks the
   transaction up, marks the order `paid`, draws down stock, emails confirmation.
7. Admin marks it shipped, which emails the customer.

Statuses: `pending` → `paid` → `shipped` | `cancelled`.

**Payment is recorded from the webhook, never the return page** — the browser
may never load it. Stock is decremented on payment, not at token creation, so
abandoned checkouts do not hold inventory. `Order.paymentTransactionId` is
unique and the update is scoped to `status: 'pending'`, so a replayed webhook
cannot pay or decrement twice.

**Subscriptions are deferred.** One-time purchases only. Recurring billing needs
Authorize.net ARB, which has no hosted billing portal and no renewal webhook —
see §10. `lib/subscription.ts` and the reserved `payment*` columns are kept for
that phase.

**Checkout cannot be completed on localhost.** Authorize.net rejects a
`localhost` return URL when creating the hosted payment page — the error is
`E00013 ... must begin with http:// or https://`, which is misleading, since the
URL does. Point `NEXT_PUBLIC_APP_URL` at the deployed origin to get past it.
This blocks the whole payment path locally, not just the webhook.

Authorize.net gotchas, all already handled in `lib/authorizenet.ts`:
- **The webhook Signature Key is used as TEXT, not decoded hex.** It is
  displayed as 128 hex characters, so decoding it to 64 bytes is the intuitive
  reading — and it is wrong. Measured against real sandbox webhooks. No unit
  test can catch this: a test that computes the HMAC the same way the code does
  agrees with itself whichever reading is wrong. Both are accepted now, and the
  handler logs which one matched.
- **Key order in the request is load-bearing.** The JSON API is a shim over the
  XML service and the XSD validates element *sequence*, so object key order
  becomes element order. The correct run is `transactionType, amount, order,
  lineItems, tax, duty, shipping, taxExempt, poNumber, customer, billTo,
  shipTo`. Getting it wrong returns `E00003 invalid child element`, naming the
  element that appeared too late rather than the one that came too early. Do
  not alphabetise or reorder those keys.
- Responses carry a **UTF-8 BOM** that makes `JSON.parse` throw.
- Failures return **HTTP 200** with `resultCode: "Error"`, so the status code
  never tells you whether the call worked.
- The Signature Key is displayed as 128 hex characters but must be used as the
  **decoded bytes**; hashing the string silently never matches.
- `invoiceNumber` is capped at **20 characters**, which is why orders carry a
  short `orderNumber` — a 25-character cuid does not fit.
- The hosted page **only pre-populates** an address, it does not collect one.
  That is why the cart now has its own shipping-address form.
- Line item `name` is capped at 31 characters and is truncated before sending.

---

## 7. Admin

Three tabs, linked by `components/admin/AdminTabs.tsx`:

**`/admin/orders`** — orders with customer, items, totals, shipping address;
counters; inline stock editor; mark shipped / cancel.

**`/admin/customers`** — added 2026-08-19. Everyone who has actually bought,
with name, email, order count, lifetime spend and last order date. Keyed on
**email, not the User table**: guest checkout is the default path, so a list of
registered users would show a fraction of real customers. Each row is labelled
Account or Guest. "Bought" means paid or shipped — a pending order is a checkout
that may never complete, and a cancelled one is not a customer. Emails are
grouped case-insensitively.

> Using that list to service orders is covered by the privacy policy as written.
> **Exporting it to send marketing email is not** — the marketing-email
> disclosures were removed because no such system exists, and the policy now
> states the site uses no advertising trackers. A mailing list means updating
> the policy and adding consent first.

**`/admin/analytics`** ("Traffic") — added 2026-09-02. Live count; visits,
orders and revenue for today / 7 / 30 days; **two 14-day charts**, visits and
bottles sold; how people arrived (search / link / direct) and which sites sent
them; and a **month-by-month table, all time** carrying visits, orders,
bottles, revenue, average order value, conversion and the source split. **It is
a counter: it does not record which pages anyone read.** Built first-party
rather than installed; see §23 for why and for what it deliberately does not
store.

Access is the `ADMIN_EMAILS` allowlist (comma separated) — in `.env` locally,
in the Vercel dashboard for the deployed site. **Unset means nobody** — it fails
closed, so if it is missing in Vercel the admin tabs 404 even for Phillip. Not a
database flag, so nothing in the app can escalate an account. Non-admins get
404, not 403.

**To add an admin:** the person registers a normal account, their email is added
to `ADMIN_EMAILS`, and the app is restarted (locally) or redeployed (Vercel —
env changes are baked into a deployment and do not reach running functions).
**The order does not matter**: the allowlist can name someone who has not
registered yet, and they become an admin the moment they sign up with that
address. There is no invitation and nothing to accept.

**Admins, as of 2026-09-02:**

| Email | Who | Account? |
|---|---|---|
| `moorerevenue@outlook.com` | Phillip Moore | yes |
| `docjmrmd@gmail.com` | added 2026-09-02 | **not yet — must register** |
| `ryan.peterson@meibum.com` | Ryan Peterson | **not yet — must register** |

The two new ones must register at **https://quelldrop.com/register** using
**exactly** those addresses. The match is case-insensitive but otherwise exact:
a Gmail dot-variant or a different domain is a different person to this check.
Until they register they simply have no account, and `/admin` 404s for them as
it does for anyone.

> **`ADMIN_EMAILS` is now stored as Config, not Secret** (changed 2026-09-02).
> It was Sensitive, which made it unreadable — `vercel env pull` returned
> `[SENSITIVE]`, so there was no way to confirm who held admin before
> overwriting it, and overwriting blind risked removing Phillip's own access.
> An allowlist of work email addresses is not a credential. This is exactly the
> case §12 argues for, applied.

Other accounts in the production database are throwaway test signups from the
local database only; production had exactly one account before this change.

---

## 8. Verified vs unverified

**Verified working:** registration, login, duplicate rejection, rate limiting
(429 + Retry-After), password reset end to end (single-use, expiry, old password
dead), inventory gating and the conditional decrement never going negative,
cart totals and the free-shipping threshold, admin access control, mark-shipped
flipping status and sending mail, all routes 200, zero console errors, no
horizontal overflow at 360/375px, production build of all 22 routes.

**Verified on the Authorize.net move (2026-08-17):** webhook signature
verification against the real route — valid signatures accepted in all three
header spellings (`sha512=`, `SHA512=`, bare), and tampered bodies, wrong keys
and missing headers all rejected with 400. Those valid calls then reached the
**live sandbox endpoint** and returned a real gateway error, which confirms the
BOM handling, the `resultCode` error detection, and the webhook's
log-and-200 containment all work against the actual API. Checkout returns 401
signed out and a clean 503 with no keys; the old Stripe endpoints 404.

**Verified on guest checkout (2026-08-17):** a signed-out order runs end to end
into the database — `userId` null, email lower-cased, $29.99 + $6.95 = $36.94,
full address stored, and rolled back to `cancelled` when the gateway rejected.
Nine validation cases return the right 400s. Guest lookup finds the order by
number + email, normalises case and whitespace, and returns an identical 404 for
a wrong email, a fake number, and malformed input — no oracle. Rate limiting
trips on the 11th lookup with `Retry-After`. All 11 pages render at 375px with
no overflow.

**A deliberate security choice:** signing in does **not** adopt guest orders that
share your email address. There is no email verification on signup (§10), so
anyone could register with someone else's address and inherit their order
history. Guest orders stay reachable only via order number + email.

**Verified against the live sandbox gateway (2026-08-17):** with real sandbox
credentials, `createHostedPaymentPageToken` returns a valid ~3,250-character
token. That proves the credentials, the request shape, the element ordering, the
line items, the shipping amount and the hosted-page settings are all accepted by
Authorize.net. Two real defects were found and fixed this way — the element
ordering, and the localhost return URL — neither of which any amount of local
testing would have surfaced.

**THE PAYMENT CHAIN NOW WORKS END TO END (2026-08-17).** Two sandbox card
payments ran the whole way through on the deployed site:

| Step | Evidence |
|---|---|
| Guest checkout, no account | both orders have `userId` null |
| Server-side pricing | $29.99 + $6.95 = $36.94 on both |
| Hosted page took the card | real transaction ids `120088547461`, `120088547612` |
| Signed webhook accepted | verified using the **"text"** key derivation |
| Order `pending` → `paid` | both |
| Stock drawn down | 250 → 248, exactly one per paid order |
| Confirmation email rendered | correct order number and tracking link |
| Guest lookup finds it | 200 for the right pair, 404 for a wrong email |

**Replay safety was proven by accident, which is the best way.** The first
webhook was rejected (signature bug), Authorize.net retried it after the fix,
and it settled correctly — the order moved `pending` → `paid` once and stock
decremented once, despite two deliveries of the same event.

**The failure was also safe.** While the signature check was wrong, the order
sat at `pending` rather than being wrongly marked paid. Payment recorded only
from a verified webhook is what made that the outcome.

**THE WHOLE ORDER CHAIN, INCLUDING EMAIL, WAS RE-PROVEN 2026-08-31** on the
live site with Resend configured — the first time the receipt and the pack
notice have ever actually been delivered. Detail in §20.

**LIVE ON THE PRODUCTION GATEWAY, 2026-09-01.** A real card was charged through
quelldrop.com and every link held:

| Step | Evidence |
|---|---|
| Live token | `accept.authorize.net`, 3,253 characters — not `test.` |
| Real charge | `Q-7DAGMJPS`, **$1.00**, transaction `121807006102` |
| Webhook signature | verified, **"text"** derivation, against the production key |
| `pending` → `paid` | with the real transaction id |
| Stock | 244 → 243, exactly once |
| Receipt | delivered to the address given at checkout |
| Pack notice | delivered to `Phillip.moore@meibum.com` |

The two emails went to *different* inboxes deliberately, so each path proved
itself rather than one standing in for the other.

**The test cost a dollar on purpose.** The price was temporarily set to $1.00 in
the production database and the free-shipping threshold to $0, both restored
immediately afterwards and verified back at $29.99 / $10.00. The threshold
change was deployed from a working copy with `vercel deploy --prod` rather than
committed, so `main` never carried it. **Settlement works the same at $1 as at
$40** — there is no reason to prove it with a large charge.

**Still not fully exercised:** the refund leg. The charge settles overnight and
is refunded after; Authorize.net will not refund an unsettled transaction, only
void it, and voiding would have skipped the very thing being tested.

The old note, for context: the sandbox simulates the processor
entirely, so money has never actually moved. The first production transaction
should be a small real purchase you make and then refund.

---

## 9. Open questions and placeholders

| Item | Status |
|---|---|
| `$10.00` shipping rate | **Settled 2026-09-01 — Phillip set it.** It was $6.95, which was my assumption rather than a quoted rate. The two sandbox orders of 2026-08-17 were charged $36.94 under the old figure, so the records of them below keep that number; a single-bottle order is now $39.99. |
| `15%` subscription discount | **My placeholder**, and now dormant — subscriptions are deferred. Still a margin decision before they return. |
| Authorize.net credentials | **Settled 2026-09-01 — production credentials are in Vercel and the store takes real cards** (gateway `2866990`, §0). The account came through Zen Payments / START Merchant Services with the Authorize.net gateway retained, so the integration was untouched. Rate, reserve and contract terms are still not in writing (§21). Originally: applied 2026-08-20 (§19), referred to a high-risk ISO, nothing signed, and production waiting on a merchant account of Quell's own rather than BlephEx's. |
| Merchant account | **Decided 2026-08-19: Quell gets its own.** Ryan ruled out sharing BlephEx's Stax account because the two companies are taxed and reported separately. Open: Stax's low-volume tier (Nick is quoting) vs Authorize.net's own All-in-One at ~$25/mo + 2.9% + 30¢. Either way the code is unchanged — Authorize.net stays the gateway. |
| Domain | **Done 2026-08-20 — https://quelldrop.com is live and canonical** (§18). The other three redirect to it. `NEXT_PUBLIC_APP_URL` is set to `https://quelldrop.com` in Vercel production, so canonical tags, OpenGraph URLs and the sitemap are all correct; indexing is held off separately by `ALLOW_INDEXING`, which is what `robots.txt` reflects. *(Corrected 2026-08-28 — this row previously said the variable still pointed at the vercel.app host, which was no longer true. Verified against `vercel env ls production` and the live canonical tag.)* |
| Customer email address | **Settled and working, 2026-08-31 (§20).** Quell has no mailbox of its own yet, so Phillip's is used for everything inbound: `FULFILMENT_EMAILS` and `EMAIL_REPLY_TO` are both `Phillip.moore@meibum.com`, in `.env` and in Vercel production. **The sender is unchanged and must stay `orders@quelldrop.com`** — see the From/Reply-To split below, which is what keeps meibum.com out of it. `EMAIL_FROM` was still `orders@example.com` in Vercel until 2026-08-31 and has been corrected. **The sender should now be `orders@quelldrop.com`, not `Quell@meibum.com`** — Quell owns its own domain, whose DNS zone has no MX and no TXT records at all, so Resend's DKIM and SPF records go onto a clean zone. **This removes the meibum.com SPF hazard entirely**: no edit to BlephEx's single existing SPF record, so no way to break their mail. A Quell-branded mailbox is still wanted eventually — receipts arriving from `orders@quelldrop.com` but answered by a person at meibum.com is a seam customers can see — but nothing is blocked on it. |
| Fulfilment | **Decided 2026-08-20: packed and posted by hand from the office**, not pushed to XPSShipper. The app now supports that — a paid order emails a fulfilment list, and marking it shipped captures a carrier and tracking number that reach the customer (§20). What is still open is the human side: **who** packs and posts, and who receives returns, since the terms accept unopened returns for 30 days. |
| Card statement descriptor | **Set to `QUELL DROP`, 2026-09-02 — submitted, not yet seen on a real statement.** It was **`AURORA PHARMACE`** on the first live charge — the legal entity, truncated, which customers who bought "Quell" would not recognise. "I don't recognise this charge" is the commonest cause of chargebacks, and on a high-risk account the chargeback ratio is what gets processing withdrawn. Phillip and Dr. Rynerson completed Zen's Account Change Form and chose **`QUELL DROP`**, which carries the brand and maps onto quelldrop.com, so a cardholder can connect it both to what they bought and to where. **Still open: the Authorize.net gateway business name is a separate change in a separate system.** Zen did not set the gateway up and will not touch it — Phillip must call Authorize.net on **877-447-3938**. **Unverified:** a descriptor is only proven by a real charge on a real statement, and the $1.00 test that would have shown it has been refunded. The next real order is the first chance to see it, unless another small test charge is made deliberately. |
| `$29.99` price | Matches the Dry Eye Rescue retail listing as of 2026-08-13. |
| Brand teal | Site uses `#00A7B5`; print file converts to `#4AC1A8`. One token change if you want to match print. |
| Legal pages | **Rewritten 2026-08-18/19 and reviewed.** No placeholders, no template banners, every claim checked against the code. Three false statements were fixed: the cart is `localStorage` and never reaches the server, there is no marketing email, and the site ran no analytics at all. **The last of those three stops being true when the visitor counting deploys (§23), and Phillip decided on 2026-09-02 not to change the policy wording.** Governing law is **Tennessee**; shipping is **US-only**, matching `SHIPPABLE_COUNTRIES`. The no-third-party-cookie and no-advertising-tracker clauses remain true and are worth protecting — **installing a Meta Pixel or any hosted analytics breaks them too.** |
| Returns policy | **Decided 2026-08-19.** Unopened, original packaging, 30 days, refund of product price; original shipping not refunded. Opened drops never returnable (sterility). Damaged, incorrect or broken-seal orders replaced free within 30 days. Refunds are achievable today through the Authorize.net merchant interface; store credit was considered and dropped because no credit or coupon mechanism exists anywhere in the codebase. |
| Seller of record | **Changed 2026-08-19 to Aurora Pharmaceuticals, LLC**, confirmed by Ryan against the IRS letter and articles of organization. `COMPANY` now carries Aurora's name and its 330 Franklin Road address; the phone is shared with BlephEx and stays. **Settled 2026-09-01: Phillip confirmed the LLC is in fact the entity, and the carton will be corrected at the next print run.** /about now names the LLC throughout. `MANUFACTURER` is still **Aurora Pharmaceuticals, Inc** and /drug-facts still prints it, deliberately — that page reproduces the panel as it appears on the box, so matching the physical label is the point of it. **When the carton is reprinted, change the constant and the two agree again.** |
| **Front-panel claims** | The carton advertises **redness relief**, but the Drug Facts *Uses* section does not cover it and the formula has no vasoconstrictor. FDA expects front-panel claims to match Uses. Affects packaging, not just the site. Needs regulatory review. |

---

### From and Reply-To are different questions — 2026-08-31

**The From address must be a domain verified with the mail provider**, because
that is what SPF and DKIM authenticate. That is `orders@quelldrop.com` and it
should not change: sending as `meibum.com` would mean editing BlephEx's live
SPF record, and a domain may hold only one. Theirs is
`v=spf1 include:spf.protection.outlook.com -all` — a hard fail, on mail that
runs the company. A typo there breaks BlephEx's email, company-wide, with
nothing pointing at DNS as the cause.

**Reply-To carries no such requirement.** It is a header saying where answers
go. Any address, any domain, no authentication, no DNS. So receipts send as
Quell and replies land in a mailbox that exists, with meibum.com's zone
untouched — which is the whole reason the two are configured separately.

This matters because **quelldrop.com has no MX record and cannot receive mail**
(verified 2026-08-31: no MX, no TXT, nameservers at GoDaddy). Without a
Reply-To, a customer answering their receipt writes into a void and nobody ever
learns they tried.

`EMAIL_REPLY_TO` is omitted from the payload entirely when unset rather than
sent empty, and `lib/email.test.ts` covers both. Checked by mutation: deleting
the header from the request failed 2 tests.

---

### Passwords — show/hide and confirm, 2026-08-31

`components/PasswordField.tsx` is a password input with a reveal toggle, used
by `AuthForm` (login and registration) and `ResetPasswordForm`. Registration
now asks for the password twice, matching what the reset form already did.

Three things in it are load-bearing:

- **`type="button"` on the toggle.** A bare `<button>` inside a form defaults
  to submit, so revealing the password would submit the form.
- **`autoComplete` is passed through, never overridden** — password managers
  key off `new-password` versus `current-password` to decide between offering
  to generate and offering to fill.
- **The confirmation is checked in the client and stripped before the request.**
  It is a typing aid, not a credential; the API only ever receives one
  password, so there is nothing for it to compare.

Verified in a browser rather than assumed: revealing flips the input to text
and the label to "Hide password" without submitting the form, and a mismatch
shows the error with no API call made at all.

---

### Security audit — 2026-09-01, after going live

Run once the site was taking real money and open to search engines. **Nothing
was found exposed.** What was checked, so it can be repeated rather than
re-reasoned:

**No credential reaches the browser.** All ten client JS chunks the homepage
loads were downloaded and scanned along with the served HTML — 845KB — for
every secret name and shape: `AUTHORIZENET_*`, `AUTH_SECRET`,
`DATABASE_URL`, `RESEND_API_KEY`, `postgres://` URLs, `re_`-prefixed keys
and any 64+ character hex string. **Zero hits.** The four `re_` matches were
Sentry's `before_send` hooks.

**No secret is in git.** `.env*` is ignored and untracked; the only committed
env file is `.env.example`, which holds placeholders and a local-dev Postgres
password.

**The API surface behaves.** Unmatched `/api/` paths return JSON 404 on all
five methods; admin routes 404 to anonymous visitors rather than 403;
`/account` redirects; order lookup returns a byte-identical response for a
real order with the wrong email and a fake order with the wrong email, so it
is not an oracle for which orders exist; the webhook rejects unsigned
deliveries with 400.

**Security headers added** in `next.config.ts` — `X-Frame-Options: DENY`,
`X-Content-Type-Options: nosniff`, `Referrer-Policy:
strict-origin-when-cross-origin`, a `Permissions-Policy` denying camera,
microphone and geolocation, and `poweredByHeader: false`. Vercel already sends
HSTS. Verified live.

**Deliberately not added: a Content-Security-Policy.** On a site with inline
styles that redirects out to a hosted payment page, a guessed CSP silently
breaks checkout. It needs its own pass with the payment flow actually tested.

> **One finding, unresolved by choice: `DATABASE_URL` is stored as Config,
> not Secret**, so its value can be read back from the Vercel dashboard or
> `vercel env pull`. It was created that way by the Neon integration, and
> changing a variable the integration manages risks breaking credential
> rotation on a live store. The severity is low — anyone who can read it
> already has project access, which lets them deploy code that reads the
> database anyway — so this is defence in depth, not a hole. Worth doing on a
> quiet day, with the integration's behaviour checked first.

**Still true from §10:** the rate limiter is in-process rather than Redis-backed.
The gateway's AVS, CVV and velocity filters **are on** — confirmed by Phillip
against the Merchant Interface on 2026-09-02 — which is the real mitigation for
the in-process limiter. *(Corrected 2026-09-02: this paragraph used to end "Sentry has no
project, so a production crash is still invisible", which stopped being true the
same day it was written — Sentry went live 2026-09-01 and was proven capturing a
real server error, §10.)*

## 10. Known limitations before launch

- **Rate limiting is Redis-capable but running in-process.** `lib/rate-limit.ts`
  uses Upstash when `UPSTASH_REDIS_REST_URL` and `UPSTASH_REDIS_REST_TOKEN` are
  set and falls back to the old in-memory map otherwise. **No Upstash database
  exists**, so production is still on the per-instance fallback, where the limit
  is multiplied by the instance count. The fallback is tested and enforces
  correctly; the Redis path is written but has never run. `rateLimit` is now
  async — await it.
- **No email verification** on signup. This is load-bearing elsewhere — it is
  the reason signing in does not adopt guest orders (§8), and the reason the
  post-purchase signup below attaches exactly one order.
- **Automated tests exist as of 2026-08-20, and cover `lib/` and one route.**
  See §16. They are unit tests: no test touches the database, the network or
  the real gateway. The page components and the remaining API routes have no
  coverage.
- **Guest checkout has no account barrier**, which makes card testing easier.
  Checkout and order lookup are both rate limited per IP, but turn on
  Authorize.net's velocity filters too before going live — and remember the
  limiter is in-process (see the first bullet).
- ~~**No post-purchase account creation yet.**~~ **Built 2026-08-20** — see
  §17. Still worth knowing what it deliberately does *not* do: it never links
  more than the single order whose number was presented, so it is not a route
  into someone else's order history.
- ~~**Sentry is wired but dormant.**~~ **Live and proven 2026-09-01.** A
  project exists, `SENTRY_DSN` and `NEXT_PUBLIC_SENTRY_DSN` are set in Vercel
  production, and capture was verified end to end rather than assumed: a
  route that throws was deployed from a working copy, hit until it returned
  500, confirmed as an issue in the Sentry dashboard, then removed. `main`
  never carried it.

  > **Do not name a temporary route `_something`.** Next treats a folder
  > beginning with an underscore as private and excludes it from routing, so
  > `/api/_sentry-check` was answered by the API catch-all's JSON 404 and no
  > error was ever thrown. It looked exactly like Sentry failing to capture.

  **The repo is deliberately not connected to Sentry.** The integration offers
  suspect commits and source context in exchange for read access to a private
  repository that now holds the merchant application details and business
  context. The trade is poor here: source maps are not uploaded either
  (`withSentryConfig` is off, below), so browser stack traces stay minified
  whether or not the repo is linked — and the errors that matter most, the
  webhook and checkout, are server-side and legible already.

  Original note, still accurate about the configuration: `src/instrumentation.ts` and
  `src/instrumentation-client.ts` initialise only when `SENTRY_DSN` /
  `NEXT_PUBLIC_SENTRY_DSN` are set, and **no Sentry project exists**, so a
  production crash is still invisible. `sendDefaultPii` is off and session
  replay is disabled — card entry is on Authorize.net's page, but the billing
  address and email are typed on ours. `withSentryConfig` is deliberately *not*
  applied: it exists for source-map upload, needs an auth token, and is the most
  likely thing to break a Next 16 build. Server errors report without it;
  minified client stack traces are the cost.
- **Subscriptions are gone from the UI** and need real work to return. ARB has
  no hosted billing portal, so pause / cancel / update-card must be built by
  hand, and there is no renewal webhook: renewals arrive as generic
  `net.authorize.payment.authcapture.created` events that have to be correlated
  back to a subscription. Budget for that, not a switch flip.
- Stripe's OTC pre-approval problem is **gone** — the company's merchant
  account already sells this product category. Confirm with Ryan and Nick that
  adding Quell needs no new underwriting.

---

## 11. Environment

`.env` (gitignored; `.env.example` is the template):

```
DATABASE_URL="postgresql://postgres:quelldev@localhost:5433/quell"
AUTH_SECRET="..."                    # 32+ random chars
AUTHORIZENET_API_LOGIN_ID=""         # empty -> checkout returns a clean 503
AUTHORIZENET_TRANSACTION_KEY=""
AUTHORIZENET_SIGNATURE_KEY=""        # 128 hex chars, required for webhooks
AUTHORIZENET_ENVIRONMENT="sandbox"   # never point local dev at production
NEXT_PUBLIC_APP_URL="http://localhost:3000"
RESEND_API_KEY=""                 # empty -> emails print to the console
EMAIL_FROM="Quell <orders@example.com>"   # PLACEHOLDER — see below
ADMIN_EMAILS="moorerevenue@outlook.com"

UPSTASH_REDIS_REST_URL=""            # empty -> rate limiting falls back
UPSTASH_REDIS_REST_TOKEN=""          #          to the in-process map
SENTRY_DSN=""                        # empty -> no error reporting
NEXT_PUBLIC_SENTRY_DSN=""            # public by design, inlined into the bundle
```

> **`EMAIL_FROM` is a live bug waiting to arm.** `example.com` is IANA's
> reserved example domain — it cannot send or receive. Today nothing sends
> because `RESEND_API_KEY` is empty, so the placeholder is harmless. **The
> moment a Resend key is added, every receipt goes out from a dead address** and
> a drug-purchase confirmation from `example.com` reads as phishing. Fix both in
> the same change.
>
> **Intended value as of 2026-08-20: `Quell <orders@quelldrop.com>`** — not the
> meibum.com address previously planned. Quell owns its own domain now (§18) and
> its DNS zone is empty, so Resend's DKIM and SPF records land on a clean zone
> and BlephEx's single SPF record is never touched. A monitored inbox for
> replies and returns is still needed, but no longer gates sending.

Postgres lives at `C:\Users\phill\AppData\Local\QuellPostgres` (binaries and
`data\`), port **5433**, user `postgres`, password `quelldev`, database `quell`.
It was moved out of `%TEMP%` because Windows disk cleanup targets that folder.

To rebuild the database from nothing:

```powershell
npx prisma migrate deploy
npm run db:seed
```

That restores the schema and the product, but **not** user accounts.

---

## 12. Gotchas that cost time

- **OneDrive locks `.next`.** A build can fail with `EPERM: unlink` even with
  no server running. Delete `.next` and rebuild.
- **A killed dev server can corrupt `.next` into serving 404s.** Not the
  documented `EPERM` — a subtler failure where `/` renders fine and *every other
  route* 404s, while all the route files sit untouched on disk. It looks like
  deleted code. It is a stale cache. Delete `.next` and restart. Stopping the
  server cleanly avoids it.
- **Vercel "Sensitive" environment variables are write-only, and `vercel env
  add` defaults to them.** Nothing can read the value back — not the
  dashboard, not `vercel env pull`, not the CLI. A pull returns the literal
  string `[SENSITIVE]` for every one of them, which is 11 characters, so even
  a length check tells you nothing. **A wrong value is therefore
  undiagnosable**: the only move is to overwrite and retest, and any evidence
  of what was actually stored is destroyed in the process.

  This cost a cycle on 2026-08-31. `EMAIL_REPLY_TO` was set, `env ls` showed
  it present, and replies still went to the unmonitored `orders@quelldrop.com`
  — with no way to see what was stored. Re-adding it readably and redeploying
  fixed it, but which of the two was the cause can no longer be established.

  **Store as Sensitive only what is genuinely a credential.** An email address
  that appears in the headers of every message sent is not a secret, and making
  it unreadable buys nothing while costing the ability to verify it:

  ```
  vercel env add EMAIL_REPLY_TO production --value '...' --no-sensitive --force
  ```

  `RESEND_API_KEY`, `AUTH_SECRET`, `DATABASE_URL` and the Authorize.net keys
  stay Sensitive. `EMAIL_FROM`, `EMAIL_REPLY_TO` and `FULFILMENT_EMAILS` are
  Config, and were each verified against the expected string after the change.
- **Piping a value into `vercel env add` appends a newline**, and the newline
  becomes part of the stored secret. This burned an entire debugging cycle: the
  Transaction Key was rejected as "length is greater than MaxLength" (17 chars
  instead of 16), and `NEXT_PUBLIC_APP_URL` broke the production build outright.
  Always use `--value '...'` instead. Symptoms are wildly varied and never point
  at whitespace.
- **PowerShell here-strings mangle `git commit -m`** when the message contains
  quotes — it word-splits and git reads fragments as pathspecs. Write the
  message to a file and use `git commit -F <file>`.
- **`prisma migrate dev` is interactive** and fails in this environment. Use
  `prisma migrate diff --from-config-datasource --to-schema ... --script` to
  generate SQL into a migration folder, then `prisma migrate deploy`.
- **PowerShell mangles UTF-8** when splicing files — it turned `™` into
  mojibake. Use the editor tools for files containing non-ASCII.
- **Satori (`ImageResponse`) rejects multi-child nodes** without an explicit
  `display`, which JSX interpolation silently creates.
- **Vercel answered non-GET requests to unmatched routes with HTTP 200.**
  Found 2026-08-20 while verifying a deploy. A `POST`, `PUT` or `DELETE` to a
  path with no route was handled by Next's `/_not-found` page and came back
  **200 with an HTML body**; `GET` correctly returned 404. Every caller here
  decides success with `if (!res.ok)`, so a mistyped endpoint looked like it
  worked and failed later as a confusing parse error.

  **It cannot be reproduced locally.** The same build under `next start`
  returns 404 on all four methods — it is Vercel's routing layer, not Next.
  That is the transferable lesson: routing and status-code behaviour is one of
  the things where local and deployed genuinely differ, so check the deployed
  site rather than assuming parity.

  Fixed by `src/app/api/[...unmatched]/route.ts`, a catch-all returning JSON
  404 for every method, so unmatched API paths never reach the fallback.
  Concrete routes still win — Next matches specific segments before a
  catch-all — and that was verified by calling every real endpoint with the
  catch-all in place. If it is ever touched, re-check `/api/orders/lookup` **by
  response body, not status**: it legitimately answers 404 too, and only the
  message distinguishes a working endpoint from a shadowed one.

---

## 13. Blocked on other people

Everything here needs someone outside this project. Nothing in the codebase
unblocks them.

### Payment credentials — the shared-account plan is dead

**Superseded 2026-08-19.** Everything previously written here assumed Quell would
share BlephEx's Authorize.net account and Stax merchant account, and worked
through the 24-hour key-rotation window that sharing would have required.

Ryan ruled it out: Quell and BlephEx are separate companies, kept and taxed
separately, and BlephEx's account is already awkward to disentangle because
OptiVize sales run through it too. **Quell gets its own merchant account and
therefore its own Authorize.net account.**

That removes three problems at once — no shared keys, no coordinated redeploy
with BlephEx.com, no 24-hour rotation window, and chargebacks land on Quell's
account rather than Ryan's.

What is left is a pricing decision, not an engineering one:

| Route | Cost | Notes |
|---|---|---|
| **New Stax account** | Ryan pays $489/mo on the existing BlephEx account; Nick has confirmed lower tiers exist and asked for a volume estimate | That $489 is BlephEx's number for different volume — **not a quote for Quell.** Do not compare against it. |
| **Authorize.net All-in-One** | ~$25/mo + 2.9% + 30¢, gateway and merchant account bundled | Excludes high-risk businesses, and it is unclear how they classify an OTC eye drop. Free to apply and they say which plan you qualify for. |

### Applying for the Authorize.net account

Decided 2026-08-20 to open a new account under Phillip's work email so
colleagues can be given access.

**Applying is free and there is no charge before approval** — the application
*is* the signup, and a decline leaves no account and no bill. There is no free
tier to create first; the only free thing is the developer sandbox, which
already exists and is what the site currently runs against.

**The $25/month starts on approval**, processing or not. That is the actual
cost risk, given fulfilment and the mailbox are still open and could take
weeks. *(The domain was one of these until 2026-08-20 — it is now done, §18.)*

**Apply anyway.** Whether an OTC drug making health claims is classified
high-risk is the largest unresolved unknown in the payment path, Authorize.net's
own pricing says card processing is "subject to eligibility", and finding out
takes one to five business days. A decline means a different processor with its
own lead time — far better known now than during launch week. Two or three
idle months is $50–75 to settle it.

> **Do not share one login.** Authorize.net supports multiple users with
> separate credentials under Account → User Administration. Create the account
> on an address that will outlast any one person, then add colleagues as
> individual users. That mailbox receives password resets and security alerts
> for a system that moves money, and a shared login leaves no audit trail.

Unconfirmed: exactly when billing starts relative to approval. Worth checking
during signup rather than assuming.

**Either route changes only four environment variables** — `AUTHORIZENET_API_LOGIN_ID`,
`AUTHORIZENET_TRANSACTION_KEY`, `AUTHORIZENET_SIGNATURE_KEY`,
`AUTHORIZENET_ENVIRONMENT` — plus registering the webhook URL in the new
account's merchant interface. Authorize.net is the *gateway*; the merchant
account is who holds the money. The code only ever talks to the gateway, so
swapping processors costs nothing. Switching *gateways* is the expensive move
and is not being contemplated.

Volume estimate for the application, derived from the site: ~$50 average order
(free shipping at $59 pulls orders to two bottles), highest ticket ~$300 at the
ten-unit cart cap, 100% card-not-present. Only *website* sales flow through this
account — Amazon processes its own, and Ryan expects Amazon to carry the volume.

**These are modelled from pricing, not measured — the site has never taken a
real order.** Normal for a new account, but say "projected" if asked. The
arithmetic: 1 bottle = $36.94, 2 bottles = $59.98 (clears the $59 threshold),
10 bottles = $299.90. A second bottle costs only $23.04 more than a one-bottle
order total, which pulls a large share of orders to two and puts the average
near $51.

### Ryan — the other questions

1. ~~Descriptor~~ — resolves with the separate account; Quell sets its own.
2. ~~How does a Quell order reach fulfilment — XPSShipper or by hand?~~
   **Answered 2026-08-20: by hand from the office**, and the app now supports
   it (§20). What is still needed from Ryan is **who** does the packing and
   posting, **which address** receives the order notifications, and **who
   receives returns** — the terms promise unopened returns for 30 days.
3. ~~What domain should Quell use?~~ **Answered 2026-08-20** — Dr. Rynerson
   already owned four Quell domains on the company GoDaddy account.
   `quelldrop.com` is live and canonical; the rest redirect to it (§18).
4. ~~Book separation~~ — answered, and it is what forced the separate account.
5. ~~New underwriting to add Quell~~ — moot; a new account means new underwriting
   regardless, and a signing officer with a personal guarantee is required.
6. **Revised 2026-08-20 — the sending half of this is solved.** The site will
   send as `orders@quelldrop.com`, whose DNS zone is Quell's own and empty, so
   **no SPF edit to meibum.com is needed and BlephEx's mail is never at risk**.
   What is still wanted from Ryan is a **monitored inbox** for customer replies
   and returns — a Microsoft 365 shared mailbox is free, needs no licence and
   access is grantable. It no longer blocks launch, but the 30-day returns
   promise means someone has to be reading something.
7. **New:** confirm the seller of record. Ryan confirmed Aurora Pharmaceuticals
   is an **LLC**, but not explicitly that Aurora — rather than BlephEx — is the
   selling entity. The site now says Aurora on that basis. The merchant account
   must be opened in the same name.

### Who is who

**Dr. Rynerson is the owner.** Confirmed 2026-08-19. That puts him on the
critical path for two unrelated things — the regulatory claim below, *and* the
merchant application, which needs a personal guarantee, SSN, date of birth,
home address and signature from an owner. Nothing about that application can be
completed without him personally, so his availability sets the timeline. Worth
one conversation covering both rather than two approaches weeks apart.

**Ryan** holds the business registration and banking, and is the route to
whoever operates the meibum.com domain and mail tenant.

### Merchant application — what is needed and from whom

Phillip drives the form; Dr. Rynerson enters the ownership section in person so
the SSN never routes through anyone else. Business banking details are
comparatively low-sensitivity — routing and account numbers are printed on every
cheque the company writes — so Ryan can send those normally.

| Needed | From |
|---|---|
| EIN | Ryan — it is on the IRS letter he already pulled |
| **Physical business address** | **Answered 2026-08-20: 500 Wilson Pike Circle, Suite 103, Brentwood, TN 37027** — the address on the IRS EIN record and a real leased office, shared with the Eye Center of Brentwood (§19). This goes in the no-PO-boxes field. **Not** the carton address, which is a UPS Store mailbox |
| The address on the articles of organization | Ryan — unchecked. Tidiness rather than a blocker: the EIN record is the one an underwriter matches against, and it already shows Wilson Pike |
| State and date of formation | Ryan — on the articles of organization; also public record. **Confirm it is Tennessee**; if the LLC was formed elsewhere, the Tennessee governing-law clause in the terms deserves a second look. |
| Business bank account | Ryan |
| SSN, DOB, home address, signature | Dr. Rynerson, in person. **Sole owner, confirmed 2026-08-20** — one person to disclose, no second owner section |
| Volume, average ticket, product description, URL | Derivable from the site — see §13 above |

**All of it for Aurora Pharmaceuticals, LLC, not BlephEx.** Ryan handles both
companies daily and BlephEx is the reflex answer; if BlephEx's EIN or bank
account goes on the form, the deposits, the card descriptor and both legal
pages end up disagreeing with each other. Opening the account in Aurora's name
also settles the seller-of-record question definitively — the entity holding the
account is the entity taking the money.

### Not a developer question

**The redness claim.** The carton advertises redness relief; the Drug Facts
*Uses* panel does not cover it and the formula contains no vasoconstrictor.
This affects the printed carton, not just the site, and needs Dr. Rynerson or
a regulatory reviewer. The claim currently appears on the homepage hero and the
buy card.

**The legal pages** have been rewritten and reviewed — see §9. They still name
Authorize.net as the processor, which stays accurate whichever merchant account
is chosen, because Authorize.net remains the gateway either way.

**The carton says Aurora Pharmaceuticals, Inc.** Ryan confirmed against the IRS
letter and articles of organization that the entity is an **LLC**. The printed
suffix is therefore wrong on an FDA-regulated drug label, which is required to
identify the manufacturer accurately. Minor, but it belongs in the next print
run, and `MANUFACTURER` deliberately still mirrors the box rather than quietly
diverging from it.

---

## 14. Suggested order of work

1. ~~**Copy edits.**~~ Done 2026-08-18/19 — homepage, about, and both legal pages.
2. ~~**Push to a private GitHub repo.**~~ Done 2026-08-19 — see §0.
3. ~~**Review pass.**~~ Done 2026-08-19. Two real findings, both fixed and
   verified against the database: a login timing side channel that disclosed
   which emails had accounts, and a stale status read in `markCancelled` that
   could silently strand stock. Detail in the commit messages.
4. ~~**Deploy.**~~ Done 2026-08-20. GitHub is connected and pushes deploy; the
   live site was verified current against the URL. This unblocked the merchant
   application and any Meta ad review, both of which check the destination.
5. ~~**Decide whether to proceed with Zen Payments (§21).**~~ **Resolved
   2026-09-01 — approved and live.** The account came through Zen Payments /
   START Merchant Services with the **Authorize.net gateway retained**, which
   was the question the whole decision hung on, so the integration was
   untouched. The rate, reserve and contract terms are still worth having in
   writing (§21). Originally: the application was
   submitted 2026-08-20 and referred to a high-risk ISO; nothing is signed. Get
   the rate, the reserve, the contract terms, and above all **whether the
   Authorize.net gateway is retained** — in writing. Chase Nick's Stax quote in
   parallel, since this changes that comparison.
5b. **Send Ryan the remaining questions in §13.** **Fulfilment** is the open
   one: who packs and posts, which address receives the order notifications,
   and who receives returns. *(Ownership is answered — Dr. Rynerson is the sole
   owner of Aurora.)*
6. ~~**`RESEND_API_KEY` and the sender address.**~~ **Done 2026-08-31 —
   email works, verified against a real inbox and Resend's delivery log (§20).**
   `EMAIL_FROM` is `orders@quelldrop.com` (it was the unsendable
   `orders@example.com`), and `FULFILMENT_EMAILS` and `EMAIL_REPLY_TO` both
   point at `Phillip.moore@meibum.com`, so paid orders and customer replies
   reach a mailbox that exists. **Not yet exercised: the order emails
   themselves** — the receipt and the pack notice have never been sent by a
   real order, only rendered (`npx tsx scripts/preview-emails.ts`).
6b. ~~**Domain.**~~ Done 2026-08-20 — `quelldrop.com` is live and canonical
   (§18). This unblocked the merchant application and Meta domain verification.
7. **Create the Upstash database.** ~~And the Sentry project~~ — **Sentry is
   done 2026-09-01 and verified capturing a real server error (§10).** Upstash
   remains: written, dormant, needs an account and a credential. **Less urgent
   now that the gateway's AVS, CVV and velocity filters are confirmed on**
   (Phillip, 2026-09-02) — those are the real defence against card testing.
   Worth doing anyway: the in-process limiter multiplies the limit by the
   instance count, so checkout and order lookup are far weaker than they read.
8. ~~**Automated tests.**~~ Started 2026-08-20, 215 tests as of 2026-08-31
   (§16). The webhook route — the money path — was covered on 2026-08-31 and
   the tests were checked by mutation; writing them found and fixed a real
   defect in how the two post-payment emails were sequenced. **The gap that
   remains is anything needing a real database**: every Prisma call in the
   suite is still mocked.
9. ~~**Production cutover.**~~ **Done 2026-09-01 — the store takes real money.**
   Production credentials in Vercel, `AUTHORIZENET_ENVIRONMENT=production`,
   webhook registered against `quelldrop.com`, and a real $1.00 card payment
   proven end to end including both emails (§8). **What remains:** refund that
   charge — **done 2026-09-02**, refunded at the gateway and cancelled on the
   site. What remains from the cutover is the **statement descriptor** (§9),
   which is with Zen. The AVS/CVV/velocity filters are confirmed on and the test
   orders are all cancelled.

### Storefront review — the agreed list, 2026-08-31

A full pass over the live site produced seven items. **Phillip agreed to all
seven**, to be worked in this order. They are conversion and trust work, not
defects: nothing here is broken.

1. ~~**The buy control is four screens down.**~~ **Done 2026-08-31.** The
   homepage runs to ~9,350px on a phone — about twelve screens — and the buy
   panel did not start until 3,214px. Someone who arrived already sold had to
   scroll past two thousand pixels of science to spend money. The hero now
   carries the price and a real add-to-cart (`home/HeroBuy.tsx`); the panel
   below keeps the quantity selector, stock badge and detail. **No second
   quantity selector in the hero on purpose** — two on one page is a question
   asked twice, and the cart can change quantity anyway.
2. **No social proof anywhere — now the biggest gap on the site.** The store
   is live and indexed, so strangers arrive with no reason to trust an unknown
   brand. Phillip has patient comments saved; they need a regulatory read
   before publishing (see below). Originally: no reviews, ratings, testimonials or
   practitioner endorsement. For a $29.99 unknown-brand OTC drug bought online
   this is the largest single gap on the site, and it is worth more than any
   design change. **Blocked on real content** — it cannot be invented, and on a
   drug site a fabricated testimonial is a regulatory problem as well as a
   dishonest one. Three genuine customer quotes would do.
3. ~~**Nothing prompts the second bottle.**~~ **Done 2026-08-31.** A prompt
   under Add to cart offers to make it 2 and sets the quantity; it states no
   amount, which survived the shipping rate changing from $6.95 to $10.00 the
   next day. Originally: free shipping begins at $59.00 and the
   product is $29.99, so the threshold is built for a two-pack that is never
   offered. The cart already computes "add $29.01 more"; the same prompt belongs
   at the buy panel.
4. ~~**"Milky brown solution" is buried.**~~ **Done 2026-08-31**, reworded by
   Phillip 2026-09-01 and now beside the buy button. Originally: buried in the FAQ and step 3 of How to Use. It
   is the most likely "is this spoiled?" support call and return on this
   product, and it belongs beside the buy button.
5. ~~**The returns policy is not visible where the decision is made.**~~
   **Done 2026-08-31** — 30-day returns now sits at the buy panel, linking to
   /terms which stays authoritative. Originally: free
   shipping shows at the buy panel; 30-day returns do not. First purchase from
   an unfamiliar brand is exactly when that matters.
6. ~~**The helper covers the hero buttons on a phone.**~~ **Done 2026-09-01,
   and it was worse than first measured** — at 375x667 the widget covered **Add
   to cart** as well, so the primary buy control was unreachable on an ordinary
   phone. It now stays out of the first screen entirely, tracking scroll in
   both directions. Originally: covers the "Why it works" button. Same
   family as the checkout-button defect already fixed — see §22.
7. ~~**Two credibility snags on /about.**~~ **Done 2026-09-01.** The footer
   printed the company address twice, once as the LLC and once as "Manufactured
   by ... Inc"; that line was removed there and kept on /drug-facts where label
   information belongs. On /about, **"Who makes Quell" is now one line** —
   `Aurora Pharmaceuticals, LLC of Brentwood, TN 37027 USA.` — after Ryan
   confirmed the LLC is the entity (see §9). The **meibum.com link stays**:
   Phillip pointed out it is the owner's main site and is printed on the
   carton, so a customer checking the box against the site finds the same
   address. Originally: Aurora Pharmaceuticals **LLC** owns the
   trademark while Aurora Pharmaceuticals **Inc** manufactures — accurate, and
   recorded in §9, but one sentence apart it reads as a typo. And "Online:
   meibum.com" sends Quell customers to BlephEx's site, the same brand seam as
   the email address.

### Smaller things left on the floor

- ~~`scripts\stop-local.ps1` kills every `node` process.~~ Fixed and verified
  2026-08-20 (§1).
- ~~Post-purchase account creation.~~ Built 2026-08-20 (§17).
- `TemplateNotice` was deleted when both legal banners went; if a banner is ever
  wanted again it needs rewriting.
- ~~`npm audit` reports 3 high-severity advisories from Prisma's
  `deepmerge-ts`.~~ Cleared 2026-08-20 — `npm audit` now reports zero. The
  advisory was a stack exhaustion in `deepmerge-ts <8`, reached only through
  `prisma` → `@prisma/config`, which is a **devDependency** that merges
  `prisma.config.ts` at CLI time; `@prisma/client` never depends on it, so it
  never shipped to production. `npm audit fix --force` wanted to *downgrade*
  Prisma 7.9.1 to 6.12.0, which is worse than the problem. Prisma pins
  `deepmerge-ts` at exactly `7.1.5` and 7.9.1 is the latest stable, so the fix
  is an `overrides` entry in `package.json` forcing `^8.0.1`. Safe because
  `@prisma/config` uses only the `deepmerge` export, which v8 still has —
  verified by running `prisma validate`, `prisma generate` and
  `prisma migrate status` afterwards, all of which load `prisma.config.ts`
  through the merge path. Remove the override once Prisma 8 lands: it drops
  `@prisma/config` from the tree entirely.
- The Meta ad account is not created. Groundwork in §15.

---

## 23. Visitor counting, and why it is not Google Analytics

Added 2026-09-02. `/admin/analytics`, the "Traffic" tab.

**Why first-party.** The privacy policy promised no analytics, no advertising
trackers and no third-party cookies. Vercel Analytics or Plausible would have
broken all three; counting here breaks only the first. On a site selling an
FDA-regulated drug that was worth the extra code — and it is the same class of
finding that turned up as Critical on centersfordryeye.com, where Google and
Meta tags load on a patient referral form.

**What is stored:** a random per-tab id, how they arrived, a referring host, and
two timestamps. **No page path, no IP address, no user agent, no cookie**, and
nothing tying a visit to a customer or an order.

**Nothing is ever deleted — Phillip's call, 2026-09-02.** The original 90-day
prune is gone. History is only worth having once there is something to compare
against, and a shop's interesting question is year on year. The cost is
negligible and the code says so, so nobody re-adds pruning out of caution: a
Visit row is an id, a word, a hostname and two timestamps, and a hundred
thousand is single-digit megabytes. **What makes indefinite retention
defensible is what is not stored** — keeping an anonymous count forever is a
different proposition from keeping a browsing history forever, and the
no-page-path decision already ruled the second one out.

The session id lives in `sessionStorage`, not a cookie, so it dies with the tab
and cannot follow anyone between visits. That is load-bearing for the policy
wording — it is what lets the page still say no tracking cookies are set.

**The admin area is not counted.** Otherwise checking the numbers adds to them,
and the site looks busier the more often it is looked at.

### Three defects found by checking the database, not the code

All three would have shipped silently, and none showed up as an error:

- **Every page was counted twice.** React runs effects twice in development and
  a re-render can fire one again anywhere; three navigations produced six rows.
  Fixed with a ref holding the last reported path.
- **The keep-alive counted as a view.** Reading one page for ten minutes read as
  ten views of it. Moot now that the model is one row per visit, but it is the
  reason the redesign came out simpler rather than merely different.
- **The chart bars rendered at zero pixels.** A percentage height against a
  content-sized flex parent resolves to nothing, so a full day of traffic drew
  an empty panel indistinguishable from no data.

The lesson is the one already in §16: the tests pass either way. What caught
these was querying the real table after driving the real site.

### Two things it is not

- **Not Search Console.** Impressions and the queries people typed live there.
  This counts what happens once they arrive.
- **Not a funnel tool.** It counts visits, pages and referrers. Anything more —
  conversion by source, cohorts, attribution — is a lot more code.

### What the privacy policy says now, and the one gap left

Phillip made two calls on 2026-09-02, in this order. **Do not re-litigate
either — but the remaining gap is real and is recorded here on purpose.**

**First** he kept the policy exactly as it was. The full replacement paragraph
that had been drafted is preserved in `a635e6d` if it is ever wanted.

**Second**, on learning what was actually being stored, he removed the single
word **analytics** from the no-tracking sentence (`d7ef81f`). It now reads:

> We do not use advertising trackers or third-party cookies on this site.

**That sentence is true.** The counting is first-party and sets no cookie, so
both surviving clauses hold, and the outright false statement — the larger half
of the problem — is gone.

**The gap that remains** is the "Information collected automatically" list. It
names two things: server logs, and the sign-in cookie. Page views are now a
third thing collected automatically and are not listed. So the policy no longer
says anything false; it is silent about a category it enumerates elsewhere.

One sentence closes it, and it needs no other change:

> Which pages are opened and when, recorded on our own servers so we can see
> how the site is used. This is not linked to you, your account or your orders,
> and nothing is sent to any analytics company.

Given the FDA finding on the sister sites, and that a missing privacy policy is
the Critical item on centersfordryeye.com, this is worth putting to Michael
rather than settling on engineering grounds alone.

### It counts visits, not pages — and that is deliberate

**Phillip's call, 2026-09-02, after asking what "page view" actually meant.**
The first build recorded every page opened, which made a visit a
reconstructible browsing trail: *this tab opened /, then /cart, then
/drug-facts.* Anonymous, but a trail. He asked for a plain counter instead, and
that is what shipped (`3007ba1`).

**There is no page path in the schema. Do not add one back without a policy
change** — the privacy policy is written against a counter, and a path column
quietly turns it into something else.

The model follows the decision rather than working around it. `Visit` is keyed
on the sessionStorage id, so a visit is **one row** however many pages it turns
into — not one per page load plus one per minute of reading. Far fewer rows, and
no ping flag is needed: with only visits counted, a keep-alive cannot inflate
anything, it only moves `lastSeenAt`, which is all the live count reads.

### How they arrived

Added at the same time, from the referrer we were already receiving and
throwing away. Three buckets — **search**, **link**, **direct** — with the
referring host beside it, so "clicked a link" says which link.

Search terms are **not** recorded and should not be. Google strips them from the
referrer, they are the visitor's own words, and Search Console already has them.

Two things here are load-bearing and are easy to break by tidying:

- **`source` is written on create and never on update.** After the first page
  the referrer is our own domain, which correctly reduces to null — so writing
  it on every report would relabel every multi-page visit as "direct", and
  search and link traffic would quietly vanish from the numbers. Verified
  against the running site: a search visit's second page bumped `lastSeenAt`
  and kept `source=search`.
- **An unlisted search engine is recorded as a link, not as search.** The engine
  list is always incomplete. Under-reporting search is the safe way to be wrong;
  the alternative credits SEO for traffic it never earned.

> **Do not copy this design to centersfordryeye.com without thinking again.**
> Dropping the path mattered less here than it would there: every Quell page
> concerns one product, so reading /drug-facts reveals about what visiting at
> all reveals. On DECB a page names a condition, and that site already collects
> patient data with no privacy policy at all.

### Orders and revenue, on the same axes — 2026-09-02

Visits alone answer half a question. The dashboard now carries **orders,
revenue, average order value and conversion** for the same day, month and
all-time views, because traffic that does not convert and conversion without
traffic are different problems and only seeing them side by side says which one
the shop has.

Four judgements in the aggregation, each of which would misreport if changed:

- **Only `paid` and `shipped` count as a sale.** A `pending` order is a
  checkout that may never finish; a `cancelled` one has been refunded or never
  charged. This is the same rule `/admin/customers` uses and **the two must not
  drift apart**.
- **A month with sales but no visit records is still shown**, visits at zero.
  Orders predate the counter, and hiding real revenue is the worse error.
- **No conversion figure when nobody visited.** 0/0 is not 0%; a zero there
  would be a claim about traffic that did not exist.
- **Dashes, not `$0.00`,** on a month with no orders, so an empty month cannot
  be misread as a month of free ones.

Two things to know before anyone reconciles these numbers against something
else:

- **Orders are dated by `createdAt`,** because there is no paid-at column. The
  gap is seconds — the webhook marks an order paid moments after checkout — but
  it will **not** agree exactly with a processor statement, which uses
  settlement dates.
- **Months are UTC**, matching the stored timestamps and the daily figures.

Monthly figures come from `date_trunc` in raw SQL, because Prisma cannot group
by a truncated date. **The counts are cast to `int` in SQL on purpose**:
Postgres `bigint` arrives as a JavaScript `BigInt`, which `JSON.stringify`
refuses, and a server component would then fail at render rather than at the
query. If the table ever outgrows one grouped scan the answer is a rollup
table, but that is a problem for hundreds of thousands of visits, not for this
shop.

### Bottles sold, which is not order count — 2026-09-02

A second daily chart and a **Bottles** column in the monthly table, counted from
`OrderItem.quantity` on orders matching the same `SOLD` rule.

**An order for two is one order and two bottles**, so order count and revenue
both understate what the stock room has to replace. That gap is the reason this
exists, and it is why the two numbers sit next to each other rather than one
standing in for the other.

Both charts render through **one component**. The height fix inside it — a
percentage height resolves only against a parent with a definite one, or every
bar draws at zero pixels and looks exactly like no data — is the kind of thing
that gets fixed in one copy and left broken in the other. It already went wrong
once on 2026-09-02, which is why the component was generalised rather than
duplicated.

> **Known and deliberately not fixed: the page runs 15 parallel queries**, plus
> two for auth. Three are the same visits count over different windows, three
> the same for sales, three more overlapping daily scans; roughly five would do
> with conditional aggregation. It is left alone on purpose — the page is
> admin-only, hit occasionally by three people, every query is index-covered
> and they run concurrently, and consolidating means hand-written CTEs that are
> harder to read and easier to get subtly wrong than the small testable
> functions there now. **Revisit if the page ever feels slow, or if any of it
> is ever exposed on a customer path.** Not a defect today.

> Relevant to the compensation discussion: the proposal to Ryan prices Quell at
> a percentage of sales through quelldrop.com, against his expectation that most
> volume comes through Amazon. Until 2026-09-02 nobody could see what the
> website's traffic actually was. Now they can.

---

## 25. The reviews page — shipped 2026-09-03

**`/reviews`, approved by Michael before it went live.** Social proof was the
biggest gap on the site (§14) and this closes it.

Six quotes supplied by Phillip, permission given, **names substituted**. The
page says so in its own fine print, because a pseudonym passed off as a real
name is the one dishonesty a page like this cannot afford.

### The rule for adding a quote

Live in `product-content.ts` beside the label copy, not in the component,
because **a testimonial is a claim Quell is making** — quoting someone does not
move the responsibility to them. `product-content.test.ts` enforces what the
label supports: no redness, no comparative superiority, no duration of action,
no cure or condition language, every quote attributed, and the disclosure
intact.

Two submissions were held back on 2026-09-03 and are recorded in the code so
nobody re-adds them:

- **"Best eyedrops I've ever used"** — comparative superiority, the same shape
  of sentence the FDA cited on centersfordryeye.com.
- **"They last all day"** — contradicts `DRUG_FACTS.directions` on this very
  site, which says one drop three times a day. **A claim our own label
  disproves is the worst kind**, because the evidence against it is one click
  away.

The guards were checked by mutation: reinserting that quote fails exactly two
tests, naming `"best "` and `"all day"`.

### Two design decisions worth keeping

**The layout is uneven on purpose.** A grid of identical cards is what a
fabricated review wall looks like — same slots, same sizes. Quotes of genuinely
different lengths, set at genuinely different sizes and widths, read as six
different people because that is what they are. Nothing is centred, no two
blocks share a width, and the avatar alternates sides.

**The avatars are illustrations, never photographs, and `Avatar.tsx` says so
where the next person will read it.** The names are substituted, so a photograph
beside a quote would assert something untrue about a real person; a drawing does
not. Phillip supplied all six as cartoons; the drawn SVG fallback stays in the
component for anyone added later without art. Art is downscaled to 512px — it
renders at 44, and full-size sources would have put megabytes into the repo for
no visible difference.

### Not on the homepage

Reached from the nav and nowhere else, so the homepage stays one argument
ending at the buy panel. It is in the sitemap for that reason: nav-only linking
means a crawler would otherwise have to stumble on it.

---

## 24. SEO — audited 2026-09-02, worked 2026-09-03, one item left

**Five of six findings are fixed and live** (`964e011`). The sixth needs Phillip
rather than code. Verified on production after the push:

```
title    Quell — Preservative-Free Lubricating Eye Drops
schema   Answer Brand DefinedRegion FAQPage MerchantReturnPolicy MonetaryAmount
         Offer OfferShippingDetails Organization PostalAddress PriceSpecification
         Product Question WebSite
headings h1 h2 h3 h3 h3 h3
sitemap lastmod  0
```

**Baseline to measure against.** On 2026-09-02, searches for the product name,
the brand and `site:quelldrop.com` returned nothing from the domain, and what
ranked for the product was **Dry Eye Rescue's listing**, not the shop. Expected
rather than alarming — indexing was only allowed on 2026-09-01 and a new domain
takes weeks to months — but that is where this started.

### What was done

1. **Structured data**, first shipped 2026-09-02 (`c1a907c`) and extended on
   2026-09-03. Product + Offer on the homepage, Organization and WebSite
   site-wide, and now **FAQPage**, **OfferShippingDetails** and
   **MerchantReturnPolicy**.

   Four rules are encoded in `lib/structured-data.ts` and guarded by tests,
   because this is read by machines and published to every engine at once, so a
   wrong value travels further than a wrong value on the page and nobody
   looking at the site would spot it:

   - **No `aggregateRating`, no `review`.** Those put stars in a search result.
     Marking up the testimonials would publish "it cured my dry eye" to every
     search engine at once, so **real reviews need the same regulatory read as
     the page copy** (§25) before they are ever marked up.
   - **Price and availability are read from the product row**, the same one the
     page renders, so the two cannot disagree. Zero stock emits `OutOfStock`.
   - **Shipping and returns are read from `lib/shipping.ts` and `/terms`**, not
     restated. The free-shipping rate carries `eligibleTransactionVolume`, so it
     reads as free *over the threshold* rather than free on everything, which is
     not what the checkout does.
   - **`returnFees` is deliberately omitted.** /terms does not say who pays
     return postage. Guessing publishes a commitment nobody at Aurora has made;
     Search Console noting a missing recommended field is the correct outcome.

   The FAQ markup is the same answers as the page, asserted entry by entry
   rather than copied, so the two cannot drift.

2. **The homepage title now names the product.** It was
   `Quell — Give your dry eye the bird!` — nobody searches that phrase, and the
   title tag is the strongest on-page signal there is. It is now
   `Quell — Preservative-Free Lubricating Eye Drops`, built from
   `BRAND.productType` so it follows the product rather than being retyped. The
   slogan still opens the homepage in the H1, where it does its job.

3. **The heading order was fixed.** It skipped a level (`h1` → `h3` → `h2`).

4. **`lastModified` was removed from the sitemap.** It was `new Date()` on every
   entry, which told Google that every page had changed the moment it asked —
   every time it asked. Google's documented response to a lastmod it cannot
   trust is to ignore the field across the whole sitemap, so this was actively
   costing the signal rather than adding one. Worth adding back the day these
   pages have real revision dates to report.

5. **`robots.ts` gained a serving-host guard.** `quell-six.vercel.app` was
   serving `Allow: /` for the identical shop, which invites a duplicate of the
   whole site into the index competing with quelldrop.com. The route now reads
   the `Host` header and returns `Disallow: /` for anything that is not the
   configured host — verified against a production build by driving the header.
   This makes the route dynamic, which is the intended trade.

### The one item left — Bing Webmaster Tools

Not set up. **bing.com/webmasters → My Sites → Import → sign in with Google →
Allow → tick quelldrop.com → Import.** Imported sites are auto-verified and the
sitemap comes across, so nothing on the site changes and there is no meta tag to
add.

> **Sign in with the personal Google account, not `Phillip.moore@meibum.com`.**
> The Search Console property is verified under the personal one, deliberately
> and for a reason worth knowing (§18). The work address will simply show no
> sites, which looks exactly like the import failing.

### Why Bing says the site blocks it

Bing shows *"We would like to show you a description here but the site won't
allow us."* **robots.txt is correct now** — this is a cached judgement from
before launch. `robots.ts` fails closed, so until `ALLOW_INDEXING` was set on
2026-09-01 the file served `Disallow: /`, which is exactly the state that
produces that message. Bing crawled during those eleven days and has not been
back. It corrects itself; Bing Webmaster Tools makes it faster, and its URL
Submission tool makes it faster still.

### Two things found while looking, neither of them SEO

- **A retailer is publishing the claim the site withholds.** Search results
  describe Quell as relieving "dryness, irritation, **redness** and itching".
  Redness is held off Quell's own site pending regulatory review (§9). A third
  party saying it does not put it on our site, but it is worth knowing given
  the FDA finding on the sister properties.
- **"Aurora Pharmaceuticals" collides with a veterinary company** of nearly the
  same name in Minnesota, which has an FDA warning letter. Different company,
  but it is what a customer finds when they check who makes Quell.

---

## 15. Advertising groundwork (Meta / Facebook)

Nothing built. Recorded so the constraints are known before money is spent.

**The site cannot receive paid traffic yet.** Checkout cannot complete without
production credentials, no receipt sends, and the deployed build is three days
stale. Driving paid clicks at that is money spent showing people a broken shop.

**Meta reviews the ad *and* the landing page as one unit** — its MARS system
scans the destination URL, so the site is in scope, not just the creative.

**The personal-attributes rule is the one that will bite.** Ads may not imply the
viewer has a medical condition. Naming the condition is fine; second-person
possession is not.

- Fine: "Preservative-free relief for dry eye"
- Not: "Do you suffer from dry eye?", "Tired of your dry eyes?"

> **The slogan is affected.** "Give **your** dry eye the bird" attaches a
> condition to the viewer, which is close to a textbook violation. Dropping one
> word — **"Give dry eye the bird"** — keeps the joke and the brand without
> asserting anything about the person watching. Use the possessive on packaging
> and the site; use the shorter form in ad copy. Secondary risk: "the bird" is a
> vulgar gesture — mild as written, riskier if the creative *shows* it.

**Account setup**, all free: a Facebook Page, Business Manager, an ad account,
a payment method, business verification (1–3 business days; the document name
must match the legal entity **exactly**, and the articles of organization Ryan
already pulled are an accepted document), and domain verification — **now
unblocked**: `quelldrop.com` went live 2026-08-20 and can be verified, where
`vercel.app` could not (§18).

**Register the business as Aurora Pharmaceuticals, LLC**, not Quell, not
BlephEx.

**The economics are tight and worth facing.** At $29.99 a bottle, contribution
is roughly $18–20 per single-unit order, while typical Facebook acquisition cost
for a $30 DTC health product runs $25–60. That is why Ryan expects Amazon to
carry volume. The one real lever is already built in: free shipping at $59 makes
a two-bottle order $59.98, so pointing ads at the 2-pack roughly doubles AOV and
contribution. If ads run at all, run them at the 2-pack.

**Pixel work, when it happens:** Meta Pixel plus the Conversions API — the
webhook already knows when payment succeeds, which is the right place to fire a
trustworthy server-side `Purchase`. But installing a pixel **contradicts the
privacy policy as written** (§9) and needs a consent mechanism the site does not
have. Policy and pixel ship together or not at all.

---

## 16. Tests

```
npm test          # once
npm run test:watch
```

Vitest, added 2026-08-20. **218 tests on `main`, all passing.** Config lives in
`vitest.config.mts` — note the extension: as `.ts` it is loaded as CommonJS and
Vite warns about ESM syntax on every run.

| File | What it covers |
|---|---|
| `lib/shipping.test.ts` | The `>=` boundary at exactly $59, the two-bottle free-shipping case the ad plan depends on, and the $36.94 total two real sandbox orders were charged |
| `lib/order-number.test.ts` | Format, the confusable characters the alphabet drops, the 20-character gateway cap, and the collision retry |
| `lib/inventory.test.ts` | That the decrement stays conditional (`gte`), and that an oversell logs rather than throws — throwing would make the gateway retry a webhook that already took a payment |
| `lib/rate-limit.test.ts` | The in-process limiter for real; the Upstash wire protocol and every fallback path against a mocked fetch |
| `lib/authorizenet.test.ts` | The BOM, HTTP-200 failures, field truncation, amount formatting, and every rejection case in signature verification |
| `lib/session.test.ts` | Cookie flags, tampered tokens, wrong secret, expiry, and `alg: none` |
| `lib/auth.test.ts` | bcrypt round-trip, cost factor, and that the decoy hash keeps the absent-user branch slow |
| `lib/admin.test.ts` | The allowlist, including that an unset `ADMIN_EMAILS` admits nobody |
| `lib/money.test.ts` | Cents-to-dollars, including negatives for refunds |
| `api/auth/claim-order/route.test.ts` | The new route (§17), including that it links exactly one order |
| `api/webhooks/authorizenet/route.test.ts` | **The money path.** Every refusal before a payload is read, the events it ignores, the amount-mismatch guard, the pending-scoped update that makes a replay safe, and that every downstream failure still answers 200 |
| `components/SiteHelper.test.ts` | That the helper can only say reviewed sentences, and stays off the checkout form (§22) |
| `app/robots.test.ts` | Both indexing guards, including that a missing flag fails closed |
| `lib/carriers.test.ts` | Tracking URLs, and that an unknown carrier links nowhere rather than wrongly |
| `lib/fulfilment.test.ts` | Who receives order notifications, and the ADMIN_EMAILS fallback |
| `lib/email.test.ts` | The pack-this-order and shipping notices, including tracking |

### Two things to know before trusting them

**These are unit tests. Nothing here touches the database, the network or the
real gateway.** Every Prisma call and every `fetch` is mocked. The rate limiter
is the one exception — the in-process backend genuinely runs.

**Read the header comment in `authorizenet.test.ts` before adding to it.** The
two worst bugs this project has had — the element ordering and the signature key
derivation — were *both invisible to unit tests*, because a test that computes
an HMAC the same way the code does agrees with itself whichever reading is
wrong. Both facts were established against the live sandbox. The ordering test
is therefore a **regression latch on a verified fact, not a verification of
it**: it stops a refactor or an "alphabetise these keys" tidy-up from silently
undoing the fix. Do not let it create the impression the ordering is proven
correct here.

The suite was itself checked by mutation rather than assumed to work: changing
`>=` to `>` in `shippingCentsFor`, dropping the `gte` guard from the stock
decrement, and swapping two keys in the gateway request each made the relevant
tests fail, and only those.

### The webhook tests, added 2026-08-31

**This was the largest gap in the suite and the least comfortable one.** The
route decides whether money that has already moved is recorded, whether stock
leaves the shelf, and whether anyone is told to pack a box — and the only
evidence it behaved was one live sandbox run and one accidental replay (§8).

21 tests now cover its decisions. **Still unit tests**: Prisma, the gateway
lookup, stock and mail are mocked, so the database is not covered and neither
is the signature maths, which no unit test can prove (see above). Signature
verification is stubbed deliberately — what is under test is what the route
does with the answer.

**Checked by mutation, not assumed.** Four guarantees were each broken in turn
and the suite caught all four:

| Mutation | Tests that failed |
|---|---|
| Drop `status: 'pending'` from the update — the replay defence | 2 |
| Stop comparing the charged amount to the order total | 1 |
| Await the two sends in sequence rather than settling them apart | 1 |
| Return 500 on a downstream failure, so the gateway would retry | 3 |

**Writing them found one real defect, since fixed.** The confirmation and the
office notification were awaited in sequence, so a rejected send of the first
would skip the second entirely — mail sending is written not to throw on a
rejected *send*, but a DNS failure or socket reset rejects the fetch itself.
The asymmetry is the point: a missing receipt is a support call, an unshipped
paid order that has been charged for is a refund. They are now settled
independently inside the same replay guard, and each failure is logged by name.

### Resolution gotcha, if a new test file fails to import

`import 'server-only'` sits at the top of most of `lib/`. That package's default
export **throws on purpose** — it exists to fail the build when a server module
is pulled into a client bundle. Next satisfies it through the `react-server`
export condition; Vitest does not, so without help every server module fails to
import with *"This module cannot be imported from a Client Component module"*,
which reads like a bug in the code under test.

`vitest.config.mts` aliases `server-only` to the no-op entry the package ships
for that condition. **Setting `resolve.conditions` instead does not work** —
Vitest resolves test modules through its SSR pipeline, which reads
`ssr.resolve.conditions`, so the plain list is ignored and the failure looks
identical. That cost a cycle; do not undo the alias.

---

## 17. Post-purchase account creation

Built 2026-08-20. Guest checkout is the default path, so most buyers reach the
receipt page with no account — and that is the one moment their email and
address are already in hand, so signing up costs them a password and nothing
else.

- `src/components/PostPurchaseSignup.tsx` — the card on the receipt page.
- `src/app/api/auth/claim-order/route.ts` — creates the account and attaches
  the order.
- `src/app/checkout/success/page.tsx` renders it whenever there is an `order`
  in the query string.

### Why it is not a back door into someone else's order history

§8 records a deliberate choice: **signing in does not adopt guest orders that
share your email address**, because there is no email verification on signup, so
anyone could register with someone else's address and inherit their history.
This route does not weaken that.

It attaches **exactly one order** — the one whose number was presented — and the
proof required is order number *plus* email, the identical pair guest lookup
already accepts. Nobody gains access to anything they could not already read at
`/orders`. In particular it does **not** sweep up other orders sharing the
email: possession was proven for one order, so one order is what gets linked.
There is a test named for that property; if it ever passes while more than one
order is linked, the property is gone.

Other behaviours worth not rediscovering:

- A wrong email and a made-up order number return an **identical 404**, same as
  `/api/orders/lookup`. Distinguishing them would confirm which order numbers
  are real, and 8 characters is short enough that confirmation is the expensive
  half of the attack.
- An order already linked to an account is refused. So is an email that already
  has an account — holding the order number does not prove you hold the
  account, so it cannot attach the order to one it cannot authenticate as.
- The link is a conditional `updateMany` on `userId: null`, inside a
  transaction with the user creation. Two requests racing the same order cannot
  both claim it, and the loser's account is rolled back rather than left over
  promising an order it never got.
- Rate limited to **5 per hour per IP**, matching `/api/auth/register`. It
  creates accounts *and* is a second place an order number can be guessed at.
- Already signed in returns 409 rather than creating a second account.

### One UI trap, already hit and fixed

Creating the account signs the customer in and calls `router.refresh()`. The
first version decided *in the page* whether to render the card, so the refresh
re-ran the server component, found a session, and unmounted the component at
the exact moment it had something to say — the card silently vanished instead of
confirming. The page now always renders it when there is an order number and
passes `signedIn` as a prop, so the component survives the refresh and keeps its
own state. Do not move that condition back up into the page.

### Verified against the real system, not just mocks

Run locally against the real Postgres on 2026-08-20, with **two guest orders
sharing one email**:

| Check | Result |
|---|---|
| Card shown to a guest, hidden when signed in | both correct |
| Wrong email | generic 404 message, no account created |
| Correct email | account created, bcrypt `$2b$10$` hash |
| Order linked | `Q-CLAIM001` → new user id |
| **Second order, same email** | **`userId` still null** — §8 holds |
| `/account` | shows one order, not two |
| Already-linked order | 409 |
| Already signed in | 409 |
| Console | no errors |
| 375px | no horizontal overflow with the form open |

**Not exercised:** the real path into this page. Checkout cannot complete on
localhost (§6), so the orders were written directly to the database. The first
production purchase is the first time the whole sequence runs for real.

---

## 18. The domain

**Live on https://quelldrop.com as of 2026-08-20** — see the end of this
section for the verified state. The reasoning that led there is kept below so
it is not re-derived from scratch.

### DNS stays at GoDaddy — decided 2026-09-23

Vercel shows a banner on `quelleye.com` offering to take over the nameservers:
*"your nameservers are still pointed at another DNS provider… DNS records are
created automatically, SSL certificates are provisioned and renewed without
configuration."* **It is an upsell, not a problem report, and the answer is no.**

Measured 2026-09-23, both domains:

```
NS     ns*.domaincontrol.com        (GoDaddy)
A      216.198.79.1, 64.29.17.1     (Vercel anycast)
MX     none
TXT    none

quelleye.com   HTTPS 308 -> quelldrop.com
quelldrop.com  HTTPS 200, serves the site
```

Everything the banner offers already exists: both domains resolve to Vercel and
both have working SSL. There is nothing to fix.

Three reasons to leave it:

- **It would split the DNS.** Aurora owns four domains — quelldrop.com,
  quelleye.com, quelleyes.com, quelltears.com — all managed in one GoDaddy
  account. Moving one to Vercel means two places to check when something is
  wrong, which is worse than either keeping all four together or moving all
  four.
- **quelleye.com only redirects.** It does not serve the app, so there is no
  deployment on it whose DNS needs managing.
- **Downside with no upside.** A nameserver change takes up to 48 hours and
  records can resolve inconsistently meanwhile. That is a real if small risk
  accepted in exchange for nothing.

> **What would change the answer: email.** Neither domain has an MX record
> today, which is why transactional mail carries a Reply-To of
> `Phillip.moore@meibum.com` (§ email). If Aurora ever wants a real mailbox on
> quelldrop.com, having its zone at GoDaddy beside the company's other domains
> makes that easier, not harder — and it keeps the records well away from
> meibum.com's own zone, which is the risk this section has always been about.

The banner will keep appearing. It can be ignored every time.

### Where to buy it

**On the company's existing GoDaddy / Name.com account.** Confirmed 2026-08-20
that it is a *company* account, not a personal one, which is what makes this
the right answer: Dr. Rynerson owns both BlephEx and Aurora, Phillip operates
the site now but the rights go to Dr. Rynerson, and buying it on an account the
company already controls means **there is never a transfer to do.** Phillip
takes delegate access for day-to-day DNS.

> **A correction worth keeping.** An earlier version of this advice said "not
> GoDaddy." That was overstated. The real concern was never the registrar — it
> was not putting Quell's records inside *meibum.com's zone*, where a botched
> SPF edit breaks BlephEx's mail. That risk comes from sharing a **domain**,
> not a **registrar**. A separate domain has its own zone and carries none of
> it.

**Never register it personally and plan to transfer later.** Most registrars
lock transfers for **60 days** after registration and after a registrant
change, so "I'll move it later" can mean two months of being unable to. The
classic failure is a personal registration on a personal card that nobody can
renew once that person moves on.

### Registration settings — all of these matter

| Setting | Value | Why |
|---|---|---|
| Registrant Organization | **Aurora Pharmaceuticals, LLC** | The legally meaningful field. Must match the merchant application, the bank and the site's legal pages |
| Account email | A **company-controlled** address, not a personal one | Access has to survive any one person |
| Payment method | **Company card** | A personal card fails at renewal after handover |
| Auto-renew, registrar lock, WHOIS privacy | All on | Expiry takes down site *and* email at once; privacy keeps the owner's details off scrapers |
| 2FA | On, recovery codes where the company can reach them | This account controls the brand |
| Term | 2–3 years | Cheap, removes a renewal cliff, reads as more established to an underwriter |

Get the owner's legal name letter-perfect. It has been written both
"Rynerson" and "Meynerson" in conversation; confirm the spelling before
anything legal is typed, since it must match across domain, merchant account
and bank.

### Recommendation: quelleyedrops.com, with quelldrops.com as backup

Three reasons:

1. **"Quell" alone does not survive the phone.** It is a homophone for
   "quill". The carton prints a phone number and customers call. "Quell eye
   drops dot com" is self-correcting; "quell dot com" gets spelled wrong.
2. **There is already an established Quell in health** — `quellrelief.com` is
   a nerve-stimulation pain wearable, and `quellfitness.com` is a third Quell.
   An eye-specific domain separates Quell from a different medical product,
   which helps customers and reduces trademark friction.
3. **It matches how people search.** Amazon is expected to carry volume, so
   the site is partly a credential someone checks after seeing the product.
   "Quell eye drops" is the phrase they type.

It also feeds two open decisions: a clean **DBA** ("Quell Eye Drops") for the
merchant application, and a **statement descriptor** customers recognise —
`QUELL EYE DROPS` produces far fewer "what is this charge?" chargebacks than
`AURORA PHARM`.

**Avoid anything containing `rx`.** It looks appealing for a pharma product
and would contradict the product's own regulatory status: Quell is OTC, with
no prescription gating anywhere in the app by design (§2).

### Availability, checked 2026-08-20

Checked by NS lookup. **A nameserver record proves a domain is registered; its
absence strongly suggests available but is not proof** — confirm in the
registrar's cart, and watch for premium pricing on the short ones.

**Taken:** `quell.com`, `quell.co`, `getquell.com`, `tryquell.com`,
`myquell.com`, `usequell.com`, `buyquell.com`, `shopquell.com`,
`quelleye.com`, `quelleyes.com`, `quelltears.com`, `quellhealth.com`,
`quellcare.com`

**Appeared free:** `quelleyedrops.com`, `quelldrops.com`, `quelleyecare.com`,
`quelldryeye.com`, `quelleyedrop.com`, `quelleyerelief.com`, `quellotc.com`

> **Ask Ryan first: does the company already own a Quell domain?**
> `quelleye.com`, `quelleyes.com`, `quelltears.com`, `getquell.com` and
> `tryquell.com` are all registered on GoDaddy nameservers. Most are probably
> squatters, but someone at BlephEx or Aurora may have grabbed one and
> forgotten — `quelleye.com` would be a genuinely good domain to already own.
> Not conclusive either way: meibum.com sits on `ns57`/`ns58` and these are on
> different numbers, but GoDaddy assigns those semi-randomly.

### Once it is bought

1. Add it in Vercel, project `quell`, Settings then Domains.
2. **Keep DNS at the registrar**, adding Vercel's records, rather than moving
   nameservers — the same zone is needed shortly for Resend's DKIM records.
3. **Update `NEXT_PUBLIC_APP_URL` in the Vercel dashboard** and redeploy. Not
   optional: it builds the Authorize.net return URL, and it is what flips
   `robots.ts` from `Disallow: /` to allowing indexing.
4. Confirm HTTPS serves on the real domain and the vercel.app URL still works.
5. Record registrar, account and renewal date here so it is not tribal
   knowledge.

### The account-email question — mostly moot now

**The registrar half solved itself:** the domains were already on the company
GoDaddy account, so no new registrar account was created and no personal
address is attached to one.

What remains is the **Authorize.net** account email, which should be an address
that outlasts any one person — password resets and security alerts for a system
that moves money should not land in an individual's inbox. Any
company-controlled address does, e.g. `admin@meibum.com`; that is a far smaller
ask than a whole new shared mailbox.

Separately, and no longer connected to the above: the site will *send* as
`orders@quelldrop.com` (§9), and a monitored inbox is still wanted for customer
replies and returns.

---


### Live on the real domain, 2026-08-20

**https://quelldrop.com is the canonical address and serves the site.** DNS was
pointed at Vercel and verified end to end; the vercel.app URL still works as a
fallback and is deliberately not redirected.

Dr. Rynerson holds all four domains on the company GoDaddy account. Auto-renew
is on.

| Domain | Expires | Role |
|---|---|---|
| **quelldrop.com** | 2027-04-11 | **Canonical** |
| quelleye.com | ⚠️ 2026-10-09 | 308 → quelldrop.com |
| quelleyes.com | ⚠️ 2026-10-09 | 308 → quelldrop.com |
| quelltears.com | 2028-01-28 | 308 → quelldrop.com |

> Note the two October expiries. Auto-renew is on, but a card that expires
> before then fails silently — the renewal notice is the only warning.

**DNS at GoDaddy, not Vercel nameservers.** Deliberate: the same zone is needed
for Resend's DKIM records when email is set up. Each domain has two apex A
records — `216.198.79.1` and `64.29.17.1` — and keeps its original
`CNAME www -> <domain>` plus GoDaddy's `_domainconnect` record, both of which
are fine and were left alone.

> Vercel's `domains inspect` recommends `76.76.21.21`, but `domains verify`
> returns that as **rank 2**. Rank 1 for this account is the pair above. Use
> the verify output, not inspect.

### Certificates do not issue on their own — this will bite again

**Vercel verified each domain's DNS as correct and then did not issue a
certificate for it.** `quelldrop.com` served a certificate whose only SAN was
`www.quelldrop.com`, so typing the bare domain produced a browser security
warning that looked like a DNS mistake and was not one. The same thing happened
to all three secondary domains.

The fix is one command per domain, covering apex and www together:

```
npx vercel certs issue quelldrop.com www.quelldrop.com
```

Check what is actually being served before believing a warning:

```
echo | openssl s_client -connect quelldrop.com:443 -servername quelldrop.com \
  | openssl x509 -noout -subject -ext subjectAltName
```

If the SAN list does not contain the exact host being typed, it is a missing
certificate, not a DNS problem.

### Verified, not assumed

All eight hosts (four apex, four www) return `configured_correctly` from
Vercel, serve valid TLS (`ssl_verify_result=0`), and the seven aliases all 308
to `quelldrop.com` with the path preserved. Confirmed in a real browser:
`quelleye.com/drug-facts` lands on `quelldrop.com/drug-facts` with the page
intact and no console errors. Every public route returns 200 on the new domain,
`/admin/orders` still 404s signed out, and `robots.txt` still returns
`Disallow: /`.

### Indexed and in Search Console — 2026-09-01

**`ALLOW_INDEXING` is `true` and the site is open to search engines.** Flipped
once the store could actually take money, which is what the flag existed to
wait for. It is stored as readable Config rather than a Secret, so its value
can be verified rather than taken on trust (§12).

`robots.txt` now serves `Allow: /` with `/api/`, `/account`, `/cart`,
`/checkout/` and `/admin` disallowed, and points at the sitemap. The five
public pages are in it — home, drug-facts, about, privacy, terms.

**Google Search Console is verified.** The ownership meta tag is in the root
layout's `metadata.verification.google`. **Do not remove it**: Google rechecks
periodically and silently unverifies the property if it disappears, taking the
search performance data with it.

> **The property is owned by a personal Google account, deliberately.**
> `Phillip.moore@meibum.com` could not be made into a Google Account: it was
> already in use as a **Drive visitor session** — the PIN-code identity Google
> gives someone who opens a shared file without an account — and Google will
> not create an account on an address holding one. Deleting the session would
> have cost access to every Drive file shared with that address, with each
> owner having to re-invite him. Not worth it to save a step. **Add the work
> identity as an Owner** under Settings → Users and permissions once it has a
> Google Account; a property does not need re-verifying to change hands.

Expect nothing in Search Console for several days — a new domain takes days to
weeks to index. The useful panels are **Coverage** first, then **Performance**.

### Indexing is a separate switch from the URL

**Fixed 2026-08-20.** `NEXT_PUBLIC_APP_URL` is now `https://quelldrop.com` in
Vercel, and indexing is gated by its own flag.

The original design decided indexing from that value's hostname, which coupled
two unrelated questions and produced a measured defect. With the variable left
on the old host so the site would stay unindexed, quelldrop.com was serving:

```
<link rel="canonical" href="https://quell-six.vercel.app">
og:url    -> https://quell-six.vercel.app
og:image  -> https://quell-six.vercel.app
sitemap.xml listing only vercel.app URLs
```

So every shared link previewed as vercel.app, and the canonical tag pointed
search engines at a host that is itself `Disallow`.

Indexing now needs **two independent guards**, and either one alone blocks it:

- `ALLOW_INDEXING` must be exactly `"true"`. Unset or anything else disallows,
  so a missing variable can never quietly publish the site.
- The staging-host check stays as belt and braces: a `*.vercel.app` or
  localhost origin is never indexable even with the flag on, so a preview
  deployment cannot leak into search results.

**To go live in search: set `ALLOW_INDEXING=true` in Vercel and redeploy.** Do
it when the store can actually sell — env changes are baked into a deployment
and do not reach running functions.

Verified on the live site after the change: canonical, `og:url`, `og:image` and
every sitemap entry are on `quelldrop.com`, while `robots.txt` still returns
`Disallow: /`.

> **`NEXT_PUBLIC_` variables cannot use sensitive visibility on Production.**
> `vercel env add` defaults to sensitive and fails with a confusing message
> about framework prefixes. It needs `--visibility config --no-sensitive`. And
> still never pipe the value — use `--value` (§12).

---

## 19. Authorize.net application — what the form actually asks

The All-in-One plan ($25/mo + 2.9% + 30¢) is the right one, because Quell needs
its own merchant account. "Gateway Only" would be the pick if the Stax route
had been taken instead. Pricing confirmed against the live plan page 2026-08-20.

**Clicking the plan *is* the application.** There is no account to create and
configure afterwards — you are approved and have one, or declined and have
nothing (and no bill). So do not start it until Dr. Rynerson can sit down with
you; the ownership section cannot be completed by anyone else and a
half-finished application cannot be parked.

### Things the form asks that were not on the earlier checklist

- ~~**"Complete information on all owners with 25% or greater equity."**~~
  **Answered 2026-08-20: Dr. Rynerson is the sole owner of Aurora.** The
  Treasury requirement is plural, but there is only one person to disclose, so
  no second set of SSN/DOB details is needed. This was the item most likely to
  stall the application mid-form; it no longer does.
- **"Primary owner must be a US Citizen with a Social Security Number."**
  Confirms this is Dr. Rynerson's section, not Phillip's.
- **Doing Business As.** Where "Quell Eye Drops" belongs, with Aurora
  Pharmaceuticals, LLC as the legal name. Tends to drive the card statement
  descriptor — decide it deliberately here rather than discovering it on
  customers' statements.
- **Business Address (No PO Boxes) — CONFIRMED PROBLEM, do not use the address
  on the carton.** Researched 2026-08-20: **330 Franklin Road, Suite 135A is
  The UPS Store** in Brentwood Place Shopping Center, and Aurora's `#117` is a
  rented private mailbox there. The UPS Store's own site documents the format —
  `[Name] PMB XXX or # XXX, 330 Franklin Rd Ste #135A`. Corroborated by a
  spread of unrelated businesses at the same suite with different sub-numbers:
  a café at `135A-389`, a pool company at `135A-201`, a nonprofit at `135A-538`.

  It is not literally a USPS PO Box, but it is a **CMRA** — a commercial mail
  receiving agency — which is precisely what a "no PO boxes" rule targets, and
  USPS requires the `#`/`PMB` marker to identify it as one. Expect it to be
  flagged, on an application that already carries an uncertain high-risk
  classification.

  **Aurora's physical address is the same office as the Dry Eye Center of
  Brentwood** (confirmed by Phillip, 2026-08-20). That is what belongs in this
  field. Sharing premises with a related business under the same owner is
  ordinary and not disqualifying.

  **RESOLVED 2026-08-20. Use the EIN address:**

  > **500 Wilson Pike Circle, Suite 103, Brentwood, TN 37027**

  This is the address on Aurora's **IRS EIN record**, which is the strongest
  possible answer: it is not an address asserted only on the application, it is
  the one the IRS already associates with the entity — and the EIN record is
  what an underwriter checks a business address against.

  Verified independently: 500 Wilson Pike Circle is the **Brentwood Business
  Center**, a professionally managed 106,000 sq ft flex-office building in
  Maryland Farms, built 1985. **Suite 103 is the Eye Center of Brentwood's
  corporate office** — a leased tenant suite, with none of the sub-numbering or
  unrelated-tenant clustering that gives away the UPS Store address.

  | Field | Use |
  |---|---|
  | Business Address (No PO Boxes) | 500 Wilson Pike Circle, Suite 103 |
  | Mailing address, if offered | 330 Franklin Road, Suite 135A, #117 |

  **The website and carton showing the mailbox is fine and needs no change.**
  The intuitive worry — that the physical address appears nowhere public — is
  the wrong one. Underwriters check the business address against EIN and
  Secretary of State records, not marketing copy, and the form has separate
  physical and mailing fields precisely because most businesses differ. The
  record that matters already carries the Wilson Pike address.

  Two loose ends, neither blocking:

  - An underwriter looking up Wilson Pike will find the **Eye Center of
    Brentwood**, not Aurora. Normal for related businesses under one owner
    sharing premises, and the EIN association explains it.
  - **Unchecked:** whether the *articles of organization* show Wilson Pike or
    the UPS Store. The EIN is the more important record, so this is tidiness
    rather than a blocker — but if both agree, every record lines up.

  FDA wants a place of business where the firm can be reached, so the carton's
  mailing address is fine there too.
- **Industry / product description** — *"so Authorize.net can match your
  business to an appropriate acquiring bank."* **This is the high-risk
  determination**, and how an OTC drug making health claims gets categorised
  is the single biggest unknown in the payment path. Word it deliberately.
- **"I confirm that I am authorized to submit this application."** If Phillip
  clicks submit for Aurora, Ryan and Dr. Rynerson need to have actually said so.

### Confirm before committing

The plan page lists Virtual Terminal features, not API ones. Quell uses
**Accept Hosted**, **webhooks**, and the **webhook Signature Key** — all
standard gateway features, none of them mentioned on that page. Worth one call
to 1-888-323-4289: *"Does All-in-One include full API access — Accept Hosted,
webhooks, and the webhook signature key?"*

Also worth noting: the **redness claim** (§9) is on the homepage hero and the
buy card, and an underwriter reviewing a health product will read it while
deciding whether Quell is high-risk. It is no longer only a packaging issue.

**Fees at real cart totals:** one bottle ($36.94) costs $1.37; two bottles
($59.98) costs $2.04. Against roughly $18–20 contribution on a single bottle
that is comfortable, and about two orders a month covers the $25.

**Code impact of going live: four environment variables plus registering the
webhook against the new account.** Authorize.net stays the gateway either way.

---


### SUBMITTED 2026-08-20 — awaiting the underwriting decision

The application was completed and filed. Expect a decision in **one to five
business days**, and remember the **$25/month starts on approval** whether or
not anything is processed.

> **Account access is gated on Dr. Rynerson, and that is expected.** Logging in
> after submission triggers identity verification, and the PIN is sent to
> **Dr. Rynerson** — they are the owner of record, with the SSN and the personal
> guarantee, so Authorize.net verifies against them rather than whoever filled
> the form in. Nothing is wrong and nothing is blocked by it: underwriting
> proceeds without anyone logging in.
>
> Account access is only genuinely needed **after approval**, to pull the API
> Login ID, Transaction Key and Signature Key and to register the webhook.
>
> **First thing to do once inside: Account → User Administration, and add
> Phillip as a separate user.** Today access depends on Dr. Rynerson being
> reachable, which is fine for a one-time verification and wrong as a permanent
> arrangement — a system that moves money should not run on one shared login
> with no audit trail.

If they come back with questions, the likely subjects are the
Other/Miscellaneous industry code, the shared Wilson Pike address, or the OTC
drug classification. Answers to all three are in this section.

### What was actually submitted

Recorded verbatim so a later dispute, review or renewal can be answered from
the same facts.

| Field | Submitted |
|---|---|
| Legal Business Name | Aurora Pharmaceuticals, LLC |
| Business Address | 500 Wilson Pike Circle, Suite 103, Brentwood, TN 37027 |
| Mailing address | 330 Franklin Road, Suite 135A, #117 (UPS Store mailbox) |
| Website URL | https://quelldrop.com |
| Industry | **Other / Miscellaneous** |
| Average ticket | $50 (projected) |
| Highest ticket | $300 (projected) |

**Business description, as entered:**

> Online retail of one over-the-counter lubricating eye drop (artificial
> tears), sold direct to consumers on our website. Not a pharmacy; no
> prescriptions or dispensing. One-time purchases only, no recurring billing.
> Shipped from TN, US only.

### Why Other rather than a specific code

The industry field maps to **MCC codes**. Three options were considered and
rejected, and the reasoning is worth keeping because it will recur at Meta and
at any future processor:

- **Health & beauty spas (7298)** — a *services* code for salons. Inaccurate,
  and a category with elevated chargeback rates that would have worsened the
  risk profile for no reason.
- **Optometry / ophthalmology (8042/8043)** — healthcare *services*. Quell
  provides no clinical care; being coded as a provider creates a permanent
  mismatch between the category and the actual transactions.
- **Online marketplace** — means a platform moving money for *third-party
  sellers*. Quell sells its own product first-party. Marketplaces attract
  payment-facilitation and money-transmission requirements that do not apply.
  Being sold *on* Amazon does not make Quell a marketplace, and Amazon's sales
  never touch this account anyway.

**Drug Stores and Pharmacies (5912)** was the closest real code — its
definition explicitly covers retail sale of OTC medications — but was rejected
on two grounds. Its definition centres on *prescription dispensing*, which
Quell does not do, so it describes a store format Quell is not. And online
pharmacy is a recognised high-risk vertical: a card-not-present merchant on
5912 can be asked for pharmacy licensing or LegitScript certification, neither
of which applies to an artificial tear. A short delay from a catch-all code is
cheaper than pharmacy-tier review.

The form warned that Other/Miscellaneous may delay the application. Accepted
deliberately: a delay means a human reads a clear description of an ordinary
product. A wrong code is not fixable later without consequences.

### The description was verified against the live site

An underwriter reads the description and then visits the URL, so every claim
was checked against what quelldrop.com actually serves:

| Claim | Corroboration on the site |
|---|---|
| One OTC lubricating eye drop | Single product, OTC stated throughout |
| Direct to consumers on our website | First-party storefront |
| Not a pharmacy, no prescriptions | "Over-the-counter drug — no prescription needed", plus a FAQ answering it directly |
| One-time purchases only | Buy panel reads "One-time purchase"; no subscription, refill or auto-ship anywhere |
| Shipped from TN | Brentwood, TN in the footer |
| US only | Terms: "We ship within the United States only" |

Nothing on the site over-claims against the label either, after the redness
claim was withheld (§21). The description, the site and the Drug Facts panel
all agree.

### Words deliberately avoided in the description

"Pharmaceuticals" (reads as pharmacy or distributor), "supplement" and
"nutraceutical" (among the most scrutinised words in card processing, and
inaccurate — this is a monograph drug), "medical device" (it is not one), and
any claim beyond the Drug Facts *Uses* panel, including redness.

"FDA approved" was also avoided as **false** — monograph drugs are not
approved, they conform to a monograph. An earlier draft used "FDA-monograph",
which is accurate, but it was dropped for length.

---

## 20. Fulfilment — packed by hand from the office

Decided 2026-08-20 and built the same day. Orders are picked, packed and posted
by hand rather than pushed into XPSShipper. That is the right shape at this
volume — Amazon is expected to carry the volume and the website is low-volume,
so paying for an integration would buy nothing.

Two things had to exist for it to actually work, and neither did.

### The office is now told when an order is paid

Before this, the paid webhook emailed the **customer** a confirmation and
stopped. The only signal that something needed shipping was remembering to open
`/admin/orders`. The first missed order is a week-late shipment and an
apologetic email.

A paid order now emails everyone in `FULFILMENT_EMAILS`, which is
`Phillip.moore@meibum.com` as of 2026-08-31 — an interim answer to the people
question below, not a resolution of it. The message is written
to be *worked from*, not read: units to pack, items, the full shipping address,
the customer's email, and a link into admin. It prints as a usable packing slip.

- **One message per recipient**, not one message with several addresses, so
  nobody can reply-all into a customer thread and no colleague's address is
  disclosed to the others.
- **Inside the same status guard as the confirmation**, so a replayed webhook
  cannot make the office pack the same order twice.
- **Failures are logged, never thrown.** The customer has paid; a mail problem
  must not fail the webhook and risk Authorize.net reprocessing the payment.
  The order is still in `/admin/orders` either way, so the worst case is a
  missed nudge rather than a lost order.
- `FULFILMENT_EMAILS` is comma separated and **falls back to `ADMIN_EMAILS`**,
  so notifications work the moment email is configured without a second
  variable having to be remembered. With neither set it logs loudly, naming the
  order — a paid order nobody was told about is the worst outcome here.

### Tracking numbers reach the customer

There was no tracking field anywhere. Marking an order shipped emailed the
customer a notice containing nothing they could act on, which for hand-packed
orders generates a support request per order.

`Order` now carries `shippedAt`, `trackingCarrier` and `trackingNumber`. The
admin form takes a carrier and a number when marking shipped, and the customer's
notice carries both as a clickable link.

**Tracking is optional throughout.** The number is not always to hand when
someone clicks, and refusing to ship without it would leave orders stuck in the
wrong state. Without one, the email reads exactly as it did before.

> **`lib/carriers.ts` returns null for an unrecognised carrier, on purpose.**
> The email then shows the bare number with no link. A link to the *wrong*
> carrier's site returns "not found", and the customer concludes the parcel is
> lost — worse than no link at all. Carrier is only stored alongside a number,
> and an invalid key is dropped rather than saved.

Carrier detection is deliberately **not** inferred from the number's shape.
USPS and FedEx formats overlap and both have changed; the person who packed the
parcel already knows which carrier they used, so the form asks.

### Verified against the real system

Run against the local Postgres and the real admin UI, not just mocks:

| Check | Result |
|---|---|
| Notification renders for every configured recipient | both, with correct address and totals |
| Marking shipped through the form | `status=shipped`, `shippedAt` set |
| A deliberately whitespace-padded UPS number | stored trimmed, carrier `ups` |
| Customer email | carried the working UPS tracking link |
| No recipients configured | logged loudly, naming the order |

### Email works — verified 2026-08-31

**Resend is configured and mail is being delivered for real.** Proven end to
end rather than assumed: a password reset was triggered against the live site,
it arrived in the recipient's inbox, and it appears in Resend's own delivery
log. Both halves matter — the inbox proves delivery, the Resend log proves the
send actually left the application.

Setup, for the record: Resend account on the work address, domain
`quelldrop.com` verified with three DNS records at GoDaddy (DKIM `TXT` on
`resend._domainkey`, SPF `TXT` and a bounce `MX` on `send`), added by hand
rather than through the auto-configure integration — that integration wants
write access to the GoDaddy account, which also holds **meibum.com**, and the
whole point of sending as quelldrop.com is that BlephEx's zone is never
touched. All three were checked from an outside resolver before verifying, and
the DKIM key was compared character by character rather than by eye.

**No tracking records.** Resend issued no tracking CNAME, so links in emails
are not rewritten and no open-tracking pixel is embedded. That keeps the
privacy policy true as written.

**Reply-To is proven, not merely configured.** The first delivered email still
replied to `orders@quelldrop.com`, which has no inbox — the exact black hole
the setting exists to prevent. Cause was the Vercel Sensitive-variable trap in
§12; after re-storing the value readably and redeploying, replying to a real
received email fills in `Phillip.moore@meibum.com`. Verified by replying to a
message in a real mail client, not by reading configuration.

**Proven end to end by a real order, 2026-08-31.** A sandbox purchase was put
through the live site — order `Q-9BEE9NJD`, transaction `120089508321`,
$29.99 + $6.95 = $36.94:

| Step | Evidence |
|---|---|
| Server-side pricing | $36.94, computed from the database, not trusted from the browser |
| Stock held only on payment | 248 before *and during* checkout; 247 after |
| Webhook signature | verified, using the **"text"** key derivation (§6) |
| Order `pending` → `paid` | with the real transaction id |
| Replay safety | **several deliveries arrived**; the order paid once and stock moved once |
| Receipt | delivered to the customer address given at checkout |
| **Pack notice** | **delivered to `Phillip.moore@meibum.com`** |

The two emails were sent to *different* addresses deliberately, so each path
was proven separately rather than one standing in for the other.

**The pack notice landed in junk.** That is reputation, not configuration:
`quelldrop.com` carries GoDaddy's default DMARC record —
`v=DMARC1; p=reject; adkim=r; aspf=r` — the strictest policy there is, and the
mail passes it. DKIM signs as `quelldrop.com` and the `send.quelldrop.com`
return path aligns under relaxed mode, which is *why* it was delivered rather
than bounced. A new sending domain with no history gets filtered; marking the
sender safe and accumulating volume is the fix. **Nothing to add to DNS** — and
note `p=reject` means anything that ever sends as quelldrop.com without
alignment will be rejected outright, so a second sending service would need its
own DKIM before it could send at all.

**The test orders were cleaned up on 2026-09-01.** Seven are `cancelled` and
one remains `paid`: `Q-7DAGMJPS`, the live $1.00 charge, kept open until it is
refunded at the gateway so the two systems agree. Cancelling restores stock for
a paid order and leaves it alone for a pending one, and sends no email —
afterwards stock read **249**, which is the 250 baseline less the single unit
still held by that open order. Cancelled orders are kept rather than deleted:
they are the record of everything done before going live, and the customers
view counts only paid or shipped, so they do not appear as customers.

> **The first send appeared to fail and had not.** A password reset was
> triggered before any account existed *in the production database* — local and
> deployed have separate databases, and the account had only ever been created
> locally. `forgot-password` only sends when the user exists, and returns the
> same neutral message either way, so nothing was sent and nothing was logged.
> Resend's empty log was the evidence that settled it. **Production had zero
> accounts**, which also meant nobody could open `/admin/orders` on the live
> site — admin needs a signed-in session as well as the allowlist.

### Migrations do not run on deploy

**The build is `prisma generate && next build`. It does not run
`prisma migrate deploy`.** Pushing a schema change without applying it to Neon
first would deploy code whose queries reference columns that do not exist.

The order used for this change, and the one to repeat:

1. Apply the migration to Neon **first** — additive, nullable columns are safe
   ahead of the code, which simply ignores them.
2. Then push.

To run a migration against production, pull the connection string, use it for
one command, and delete it again:

```
npx vercel env pull <tmpfile> --environment production
DATABASE_URL="<from tmpfile>" npx prisma migrate deploy
```

Delete the file immediately afterwards — it contains every production secret,
not just the database URL.

### When the account is approved — the cutover, step by step

Written 2026-08-28, assuming the answer to the gateway question above is
**yes, Authorize.net stays**. If it is no, none of this applies and the
integration is a rebuild.

**Nothing here is code.** The gateway is already integrated, tested against the
live sandbox and proven end to end (§8). What changes is four environment
variables, one webhook registration and a redeploy.

1. **Get the production credentials** from the new merchant account's
   Authorize.net Merchant Interface: **Account → Settings → API Credentials &
   Keys**. You need the **API Login ID** and a **new Transaction Key**. The
   Transaction Key is displayed **once** — if it is lost, it has to be
   regenerated, which invalidates the old one.
2. **Generate a Signature Key** in the same screen. It is a separate value from
   the Transaction Key and it is what the webhook route verifies with. 128 hex
   characters; the code accepts both derivations and logs which one matched
   (§6), so a wrong reading shows up in the logs rather than as silence.
3. **Set four variables on Vercel production**, then redeploy:

   ```
   AUTHORIZENET_API_LOGIN_ID
   AUTHORIZENET_TRANSACTION_KEY
   AUTHORIZENET_SIGNATURE_KEY
   AUTHORIZENET_ENVIRONMENT = production
   ```

   > **Use `--value '...'`, never a pipe.** Piping appends a newline that
   > becomes part of the secret; it cost a whole debugging cycle once already,
   > and the symptom never points at whitespace (§12).

   > **Environment changes only reach a new deployment.** Existing running
   > functions keep the old values, so a redeploy is part of the step, not an
   > afterthought.

4. **Register the webhook against the production host** — the sandbox
   registration does not carry over:

   ```
   POST https://api.authorize.net/rest/v1/webhooks
   Authorization: Basic base64(apiLoginId:transactionKey)
   ```

   Event `net.authorize.payment.authcapture.created`, URL
   `https://quelldrop.com/api/webhooks/authorizenet`. Note the host is
   `api.` not `apitest.`, and the credentials are the production pair.
5. **Turn on the fraud filters** in the Merchant Interface before taking real
   money: AVS, CVV and **velocity**. Guest checkout has no account barrier by
   design, and the app's own rate limiter is still in-process rather than
   Redis-backed (§10), so the gateway's filters are the real control.
6. **Make the first live transaction a small real purchase, then refund it.**
   **Settlement has never been exercised** — the sandbox simulates the
   processor entirely, so money has never actually moved. This is the step that
   proves funding, the statement descriptor and the refund path, and it is
   cheap. Check the descriptor on the real card statement, because that is
   where a wrong one turns into chargebacks.
7. **Only then flip `ALLOW_INDEXING` to `true`** and redeploy, so search
   traffic arrives at a store that can actually take money.

**Do not go live without email.** A card-not-present order with no receipt is a
chargeback waiting to happen, and the customer has no record of what they
bought. **This was satisfied before launch: `RESEND_API_KEY` is set in Vercel
production and mail is proven end to end** — see "Email works — verified
2026-08-31" earlier in this section, and the live order of 2026-09-01, which
delivered both the receipt and the pack notice.
*(Corrected 2026-09-02; this read "unset ... today nothing sends at all", which
was true when written on 2026-08-20 and stopped being true on 2026-08-31.)*


### Still open, and it is a people question

- **Who** packs and posts the parcels.
- **Which address** receives the order notifications. An internal distribution
  list is better than one person's mailbox.
- **Who receives returns.** The terms accept unopened returns for 30 days, so
  someone has to be at the other end of that.

---

## 21. Zen Payments — where the application actually went

**Authorize.net did not underwrite the account themselves. They referred it to
Zen Payments**, an ISO that specialises in **high-risk** merchant accounts and
places files across a network of partner banks.

Read that referral for what it is: the *"subject to eligibility"* footnote
resolving, and not in Quell's favour. An OTC drug making health claims is the
classification risk that was flagged before submitting, and this is what it
looks like when it lands.

Not a disaster — high-risk processing is a real, workable business — but **it is
no longer the product that was applied for**, and nothing should be signed on
the strength of a friendly onboarding call.

### The question that matters most

**Does the account use the Authorize.net gateway?**

- **Yes** → the integration is untouched. Going live is four environment
  variables and a webhook registration, about ten minutes.
- **No** → the whole payment integration needs rebuilding. Weeks, not minutes.

The referral came *from* Authorize.net so the gateway almost certainly stays,
but get it stated explicitly, because everything in this codebase assumes it.

### Get in writing before signing

1. **What the form actually is** — the merchant processing agreement, or an
   authorisation for underwriting? The agreement carries the personal guarantee.
2. **The actual rate** — percentage and per-transaction, plus every recurring
   fee and the chargeback fee.
3. **Reserve** — is there one, what percentage, what hold period, what release
   schedule? *This is the one that hurts most:* a rolling reserve ties up
   working capital on a product with roughly $18–20 contribution per order.
4. **Contract length, cancellation, renewal.**
5. **Funding timeline** — transaction to deposit.
6. **Credit check** — does the process involve one, soft or hard, and **if the
   file goes to more than one partner bank, does each pull separately?** That
   last clause matters specifically because Zen places across many banks;
   several hard inquiries is very different from one.

Published figures suggest a monthly fee plus PCI fee and a per-chargeback fee,
with rates quoted individually by risk profile — but **none of that came from
Zen about this account**, so treat it as background, not as terms. One review
source flags that final contract terms have differed from initial sales quotes,
which is reason enough to read what is actually signed.

### Verification done on the contact, 2026-08-20

Worth recording because the pattern — an unexpected third party asking for a
signature and part of an SSN — is exactly what phishing looks like.

- **Mickey Robertson is a real Account Executive at Zen Payments** (Provo,
  Utah). Consistent LinkedIn, ZoomInfo and org-chart presence, and named
  positively in Trustpilot reviews.
- **`zenpayments.com` has actively managed email authentication** — DMARC at
  `p=quarantine` with reporting to EasyDMARC, SPF covering Microsoft 365,
  Salesforce and Trustpilot, mail handled by Microsoft 365. So a spoofed
  message from that domain should land in spam rather than the inbox, which
  makes mail arriving normally meaningfully more likely to be genuine.
- **`zendashboard.com`** — the portal the signature form lives on — was
  registered in 2017, serves a real login app with a valid certificate. But
  **`zenpayments.com` does not link to it publicly** and its login page carries
  no Zen branding, so the connection could not be confirmed from outside. Not
  evidence of anything wrong; simply unverified.

> **Verify a portal out-of-band, never by asking the person who sent it.** Call
> Zen on a number from `zenpayments.com` itself. None of the reassuring signals
> above are hard to fake — certificates are free, aged domains can be bought,
> branding can be copied.

### On the SSN

Being asked for the owner's Social Security number is **normal and legally
required** — personal guarantee, beneficial-ownership rules for anyone with 25%
or more equity, and OFAC screening. A provider that did *not* ask would be the
odd one.

What matters is *how*: **Dr. Rynerson enters it himself, into the provider's own
form.** Never relayed through Phillip, never by email or text. Note also that
last-four-digits requests are materially less sensitive than a full SSN.

### Still open

- **The DBA change, 2026-09-02 — done on Zen's side.** Phillip and Dr. Rynerson
  completed the Account Change Form and set the descriptor to **`QUELL DROP`**.
  Zen stated they will **not** touch the Authorize.net gateway, because they did
  not set it up: the business name there is a separate change in a separate
  system, on **877-447-3938**, and is still outstanding. See §9.
- Whether to proceed with Zen at all. **Nick's Stax quote was never
  delivered**, and this changes the comparison — worth chasing now that
  Authorize.net has classified Quell as high-risk.
- Worth asking Zen directly how the business was classified and what drove the
  referral. If it is something on the site, that is actionable; and if the file
  is ever shopped elsewhere, knowing what a processor sees is useful.

---

## 22. Storefront UI — cart, the emu, and the helper

### Shipped

**The cart is findable now** (`5f99702`). The "Go to cart" link after adding was
a small text link with a broken hover state — `hover:underline` on an
`inline-flex` underlines the *gaps* between the label, the count and the arrow,
so the rule arrived in three disconnected pieces. It is now a full-width
bordered button. The header cart gained an icon and its own bordered chip with
the count as a corner badge, plus an `aria-label` carrying the count.

**An emu walks across the bottom of the screen when something is added to the
cart** (`src/components/CartEmu.tsx`). On-brand rather than random: the formula
contains emu oil and the slogan is "give dry eye the bird".

Three constraints on it, all verified in a browser rather than assumed:

- **It cannot block the page.** `pointer-events: none`, z-index 40 — under the
  sticky header's 50 — so the cart link it draws attention to stays clickable.
- **It respects `prefers-reduced-motion`**, handled in CSS (`display: none`
  under `reduce`) rather than by sniffing the media query in JavaScript. No
  state, no effect, and it responds if the preference changes mid-session.
- **It cannot stack.** The trigger is a counter rather than a boolean, passed as
  a `key`, so adding three times restarts one emu instead of starting three.

**The hand-drawn bird was replaced on 2026-08-31** with Phillip's artwork,
rigged. The drawing's lessons are kept below because they still apply to any
future vector work, but the SVG itself is gone.

#### The running emu — two frames, 2026-08-31

**The animation is two whole-bird frames swapped at the step rate.** Frame 1 is
Phillip's drawing as supplied: one leg extended behind, one tucked forward.
Frame 2 is the same two legs with their **hip anchors exchanged**, so the bird
is caught in the opposite half of its stride. Nothing else moves except a small
body bob. `emu-run-1.png` and `emu-run-2.png`, 512x336, ~46KB each.

Three things that matter about how the frames were made:

- **The white background is keyed out by flooding inward from the border**, the
  same technique as the helper avatar — a luminance threshold punches holes
  through the beak and the pale neck feathers.
- **The legs are removed from the body along a curve following the belly**, not
  a rectangle. A rectangle leaves two tells, both of which appeared on the first
  attempt: a dead-straight horizontal edge where it crosses feathers, and a
  notch wherever two rectangles fail to meet. The drawn speed lines and the
  ground smear are erased too — they are *drawn* motion and would sit frozen
  while the bird moves.
- **Frame 2 exchanges the legs; it does not mirror them.** Mirroring would point
  the toes backwards, which is instantly wrong on a bird. Both frames are then
  cropped to **one shared bounding box**, so the swap cannot shift the bird by a
  pixel.

**The cart came back with it.** Replacing the SVG bird quietly dropped the
shopping cart it had been pushing, which is the whole point of the animation —
it fires on *add to cart*. The original teal outline cart is carried over from
that drawing and refitted to the artwork, kept in brand teal so the bird stays
the subject. **The handle has to run back and meet the chest**: without it the
two shapes read as a bird walking *beside* a trolley rather than pushing one.
It is drawn in a widened stage coordinate space shared with the frames, so cart
and bird scale as one, and its wheels sit on the same ground line the feet run
along.

The swap uses `steps(1)`, deliberately: a cross-fade between two leg positions
reads as a ghost rather than a stride. Frame 2 is `opacity: 0` in the base
style, so a browser running no animations shows one bird rather than two
overlaid.

> **A rigged version was built first and thrown away.** Each leg was cut into
> thigh and shank and rotated about hip and knee, with the gait written as
> world angles. It worked — but Phillip's instruction was that the drawing
> already contains both poses and swapping them is enough, which is true, and
> it is a great deal less machinery. **Do not rebuild the rig.** If more
> fluidity is ever wanted, the cheaper answer is a third frame, not joints.

Two traps from the rig attempt worth keeping, because both cost real time:

> **A lazily-loaded image inside a zero-sized or transformed container is never
> fetched at all.** `next/image` defaults to `loading="lazy"`, and the
> intersection observer sees no area to intersect, so it never triggers. The
> rigged version shipped to production with **no legs** for exactly this
> reason, and it looked fine locally because dev does not lazy-load the same
> way. Both frames now carry `priority`. They also carry `unoptimized`,
> because the optimizer cannot see the CSS size these are drawn at and
> under-resolves them.

> **To verify a CSS animation, read `document.getAnimations()`, not
> `getComputedStyle`.** Transform and opacity animations run on the
> compositor, and sampling computed style from the main thread returns the same
> value every time — which reads exactly like a frozen animation and sent me
> hunting a bug that did not exist. `getAnimations()` reports `playState`
> and a `currentTime` that actually advances.

**Lessons from the drawing it replaced**, still true for vector work: an outline
drawing (`fill:none` plus a stroke) reads as a stick figure; a circular body
reads as a ball; a short neck reads as a goose, because emus are mostly neck;
evenly spaced parallel feather strokes read as a ribcage, because regularity is
what gives them away; and a neck drawn *after* the body sits on top as a visible
seam.

### The site helper — shipped and live

*(This section was headed "Not shipped — work in progress" and described the
files as uncommitted. That stopped being true when it deployed; corrected
2026-09-02.)*

```
src/components/SiteHelper.tsx        the widget
src/components/SiteHelper.test.ts    content tests, plus the nudge timing
src/components/EmuFace.tsx           the avatar
public/images/emu-helper.png         428x700, keyed out of the artwork below
art/emu-helper-source.png            the 1122x1402 original, outside public/
src/app/globals.css                  the nudge animation
src/app/layout.tsx                   mounts <SiteHelper />
```

**What it is:** a corner widget with a fixed list of questions, each giving a
one-line answer and a link to the right page, plus a "Something else" option
that refuses and hands over to the Drug Facts and the phone number. Since
2026-08-28 it also speaks first, once, after 10 seconds — see below.

#### The nudge shrank and now leaves on its own — 2026-09-02

Phillip's request. `NUDGE_VISIBLE_MS` is **8 seconds**, after which the bubble
dismisses itself and marks itself seen, exactly as if it had been closed by
hand. It is also smaller: `max-w-[15rem]` rather than 17rem, tighter padding,
13px rather than 14px. Measured live on quelldrop.com at 226x80.

Both changes cut the same way as `HIDDEN_ON`: this widget has already taken
taps meant for **Continue to payment** and **Create account**, and every second
it is on screen is a second it can be over something.

**The countdown pauses while it is being attended to** — pointer over it, or
focus inside it. Without that, the bubble can vanish from under a cursor
already travelling towards it and the click lands on whatever was behind, which
is the same failure arrived at from the other direction.

> **That pause uses native listeners on a ref, not React's `onMouseEnter`, and
> it should stay that way.** The React version looked correct and was not:
> measured in a browser, the held state never changed, because React synthesises
> enter and leave from delegated `mouseover`/`mouseout` and a dispatched event
> does not drive that synthesis. Native `mouseenter`/`mouseleave` fire on the
> element itself, do not re-fire when the pointer crosses onto the bubble's own
> close button, and can be exercised in a browser without a real cursor.
> `focusin`/`focusout` rather than `focus`/`blur`, because those do not bubble
> and the focus lands on a button inside the div.

Verified on production rather than asserted: untouched it dismisses after
8058ms; held under the pointer it survived 20s and then went 8079ms after the
pointer left.

**The timer and the copy are one decision.** A test asserts `NUDGE` can be read
in `NUDGE_VISIBLE_MS` at a slow 160wpm plus two seconds to notice it. At fifteen
words there is under half a second of slack, so it will fail if anyone
lengthens the sentence by about three words — which is the intent, not a
nuisance.

**Deliberately not an AI chatbot, and that is the design.** Quell is an
FDA-regulated drug. A language model on this domain could be asked "will this
help my blepharitis?" and produce something helpful-sounding — a medical claim,
on our own site, at scale, unreviewed. That is a worse version of the redness
problem in §9. This can only emit sentences a human wrote: no model, no API
call, **no network request at all**, verified by checking the browser's resource
list. It is also self-hosted rather than Tidio/Crisp/Intercom, because those
load third-party scripts and set cookies, and the privacy policy states the
site runs no third-party trackers.

**The tests guard content, not clicking** — that the helper never says
"redness" (cross-checked against `RELIEVES_WITHHELD`), makes no treatment
claims, matches `DRUG_FACTS.directions` exactly rather than paraphrasing, that
the refusal names a doctor or pharmacist without hedging into an opinion, and
that the nudge is still a verbatim quotation of `EMU_OIL.after`. The guarantee
is that only reviewed sentences ship; those tests stop someone adding a topic
that quietly makes a claim.

#### The artwork, replaced 2026-08-28

**The avatar is now the illustration Phillip supplied**, not the old crop from
the carton photograph. The original is kept at `art/emu-helper-source.png` —
deliberately *outside* `public/`, so 1.4MB of source artwork is in the
repository to regenerate from without being served to every visitor.

The bird stands free in the corner now rather than inside a teal-ringed tile:
the tile only ever existed because the old crop arrived on a black rectangle,
and a frame around a keyed-out image would put that rectangle back.

> **The white background is keyed out by flooding inward from the border, not
> by thresholding.** A luminance threshold is the obvious approach and it is
> wrong here — the beak highlights and the eye glints are white too, so it
> punches holes straight through the face. Flooding from the edge treats only
> white *connected to the border* as background. The full recipe, including the
> feathered edge that stops a white rim appearing on the near-black page, is in
> the comment at the top of `EmuFace.tsx`.

#### The nudge — the one thing on the site that speaks unprompted

After 10 seconds a speech bubble rises out of the emu: **"Did you know? Quell
reinforces the tear film's oil layer to help reduce moisture loss."**

**The claim is not written in the component.** It is `EMU_OIL.after`,
interpolated — the sentence already on the carton panel and the about page,
reused verbatim so the site holds exactly one copy of it. A second, slightly
reworded copy is how a claim drifts, and the one line that speaks without being
asked is the worst place for that to happen. The test asserts the two still
match.

Mechanics, all verified in the browser rather than assumed:

- **The clock is time on the site, not time on the page.** The visit start is
  in `sessionStorage`, so a reload at 8 seconds does not restart it; the
  helper is mounted in the root layout, so client-side navigation never
  remounts it at all. Verified from a cleared session at a 50ms poll: nothing
  at 2.07 seconds, bubble at 10.06 seconds.
- **It speaks once per visit.** Dismissing it, or opening the helper, sets the
  seen flag; every `sessionStorage` access is wrapped, because it throws
  outright in some privacy configurations and a nicety must not take the page
  down with it.
- **The whole bubble is the button** — clicking it opens the helper, which is
  the action it is inviting — with a separate ✕ for dismissal.
- **Reduced motion keeps the bubble.** Only the entrance animation sits inside
  `prefers-reduced-motion: no-preference`. Unlike the walking emu, this one is
  not hidden under `reduce`: it carries a sentence, and someone who asked for
  less movement did not ask for less information.
- **`role="status"`**, so a screen reader is told politely instead of having
  focus taken mid-sentence.

#### It stays off any page you fill in — 2026-08-28, widened 2026-08-31

**The helper was taking taps meant for Continue to payment.** On a 375px
screen the cart's fields scroll up through the bottom-right corner, and the
widget is fixed there. Measured on the live site with `elementFromPoint`, each
field scrolled to the bottom of the viewport: the emu was the top element at
the right-hand end of the email, last name, street, apt, city and ZIP fields —
and of **Continue to payment**, the one button on the site that takes money.

Reserving space at the foot of the page does not fix it. The widget is fixed to
the viewport rather than the document, so mid-scroll positions still pass
underneath it. Not being there is the fix, which is also what serious
storefronts do with a chat widget on checkout.

**It happened again on 2026-08-31, which is why the rule is now the category
rather than the measurement.** Adding the confirm-password field to
registration made that form taller and pushed **Create account** under the
nudge bubble: only the leftmost 12px of the button was still clickable.
`/register` had measured clear before that field existed.

So `HIDDEN_ON` now carries `/cart`, `/login`, `/register`,
`/forgot-password` and `/reset-password` — every page whose whole job is
being filled in and submitted. `/login` and `/reset-password` measure clear
today; they are on the list because a pixel margin is not a property worth
defending one page at a time. Nothing is lost, since no topic answers a
question about accounts or checkout.

`/orders` deliberately stays off the list: the helper's own tracking answer
links there, and a test asserts no topic points at a page the helper has hidden
itself from — an answer that leads somewhere it cannot be reached from is a
dead end.

> **Do not write `**/cart**` in a block comment.** The `*/` inside it closes
> the comment early and the rest of the file becomes syntax errors. That cost a
> cycle while writing the comment above.


**Reviewed with Phillip 2026-08-28.** The artwork and the nudge are approved.
Two things were tried and rejected, so they do not need proposing again: an
empty bubble that appeared 700ms ahead of the sentence (built, looked at, cut —
he did not like it), and typing dots inside it (never built; they would claim a
reply is being composed on a site with nobody at the other end). The delay was
30 seconds and is now 10 at his request.

**Next step:** the question list, the tone, and the shape of the panel are
still open. The production build has not been run against any of this — tests,
`tsc` and `eslint` are clean, and it has only been exercised under `next dev`.
