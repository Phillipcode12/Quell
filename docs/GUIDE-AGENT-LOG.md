# Daily guide job — run log

The scheduled task `quell-daily-seo-guides` (11 a.m. daily, set up 2026-11-11)
appends one entry per run here, newest last. See PROJECT_STATE §59 for why it
exists and the rules it runs under.

Each entry: date · guides published (by category) · city pages added ·
topics skipped and why (the next run's starting list) · anything failed ·
build time and deployment count.

---

## 2026-11-11 — setup (no articles)

- Built: daily guide files (`src/lib/guide-articles/daily/`), FAQ sections with
  FAQPage markup, topic pages (`/guides/topic/<key>`), `lastmod` in the guide
  sitemap, `/llms.txt`, the `local` category ("Dry eyes where you live").
- Tools: `scripts/keyword-suggest.mjs`, `scripts/guides-inventory.ts`,
  `scripts/guides-register.ts`, `scripts/guides-verify-live.ts`.
- Daily-job checks in `src/lib/guides.test.ts`: ≥800 words, direct-answer
  opening of 25–90 words, ≥5 sections, ≥3 links, 3–6 FAQs, unique FAQ
  questions site-wide, dated `addedOn`.
- City pages: 1,800 of 1,923 published; 123 left, 25 a day from the first run.
- Google autocomplete on 2026-11-11 for "eye drops for": dry eyes, pink eye,
  allergies, stye, contacts, red eyes, dogs, itchy eyes, cats, glaucoma. Only
  dry eyes and itchy eyes are usable (label Uses); the rest are claims or
  pets — never write them.

---

## 2026-11-11 — first daily run

- **Published: 75 guides + 25 city pages = 100.**
  - By category: local 15 (new category), using 22, ordering 7, seasonal 10,
    formula 8, label 5, choosing 5, shipping 3.
  - Totals after this run: 214 guides.
- **City pages:** 1,800 → 1,825 (`PUBLISHED_LOCATION_COUNT`); 98 left, so
  about four more daily raises of 25.
- **Local guides (15):** Denver, Colorado Springs, Cheyenne, Phoenix,
  Flagstaff, Las Vegas, Reno, Salt Lake City, Albuquerque, El Paso, Lubbock,
  Billings, Fargo, Minneapolis, Anchorage.
  - Every figure was fetched from NOAA/NWS/NCEI, USGS, USNO or an official
    city or state site on the day; the URLs are in a comment above each guide.
  - Numbers that couldn't be verified were left out (e.g. Denver humidity,
    elevations from tourism sites, NOAA wind-table values with unclear units).
  - Useful sources for future runs:
    - NCEI station normals CSVs:
      `ncei.noaa.gov/data/normals-annualseasonal/1991-2020/access/USW000xxxxx.csv`.
    - NOAA Comparative Climatic Data humidity table:
      `ncei.noaa.gov/sites/default/files/2024-11/relhum23.txt` (morning and
      afternoon RH by city).
    - NWS monthly climate reports (CLM product).
- **10 strongest search phrases used:** dry eyes in winter / cold weather, dry
  eyes in arizona, dry eyes in denver, are eye drops fsa eligible, can you
  bring eye drops on a plane, eye drops for gamers, eye drops for truck
  drivers, dry eyes cpap, dry eyes after swimming, how to tell if eye drops are
  expired.
- **Skipped, and why (starting list for the next run):**
  - **Claims, conditions or pets:** autocomplete for "otc eye drops" and
    "preservative free eye drops" is dominated by pink eye, stye, allergies,
    red eyes, contacts, LASIK, dogs and cats. Also menopause, perimenopause,
    accutane and dehydration angles on "dry eyes in the morning" and "dry eyes
    from".
  - **Brand-name completions:** e.g. "... hsa eligible" and "... last after
    opening".
  - **"why are otc eye drops so expensive":** no price facts allowed.
  - **"how long do preservative free eye drops last after opening":** check the
    label and the existing guides first. Write it only if the answer can be "the
    label says X / doesn't say", with no invented discard period.
  - **Payment methods and PO-box delivery:** need checking against the checkout
    code before a guide.
  - **Boise:** no live city page (not in the published set).
  - **Next local candidates:** Tucson, Santa Fe, Chicago, Casper, Great Falls,
    Rapid City, Bismarck, Duluth MN, Fairbanks, Sioux Falls, Omaha, Wichita,
    Amarillo, Spokane, Bend, Honolulu, Buffalo, Milwaukee, Detroit, Boston.
- **Checks:**
  - Full vitest suite: 624 passed.
  - `npm run build`: passed, 86 s locally.
  - `tsc --noEmit`: clean.
  - Read 10 guides end to end and made two fixes: Denver "arrive by mail" →
    "Denver included", and the Anchorage delivery line no longer implies
    distance is why no date is promised.
  - The manuka honey facts were re-checked against mpi.govt.nz search results:
    the five-attribute definition and the export testing requirement are
    confirmed.
- **Lessons:**
  - The Read tool's hook blocks `%TEMP%`, so read the inventory file with
    `cat`.
  - Writers used `scripts/_*_tmp.ts` scratch files; check `git status` for
    leftovers before committing.
  - fmcsa.dot.gov, congress.gov and the regular eCFR pages often block fetches;
    use govinfo.gov or the eCFR versioner API instead.
- **Deploy:**
  - Commit 52a0ee0 built on Vercel in about 1 minute (Ready).
  - `guides-verify-live`: 75/75 OK.
  - The new city pages return 200 (spot-checked Mukilteo WA and American
    Canyon CA).
  - Deployments: 3 in total, so there was nothing to prune.
  - *(These lines were added after the push and are committed with the next
    run.)*

---

## 2026-11-12 — second daily run

- **Published: 75 guides + 25 city pages = 100.**
  - By category: local 25, using 21, seasonal 10, shipping 7, ordering 3,
    label 3, formula 3, choosing 3.
  - Totals after this run: 289 guides (150 from the daily job).
- **City pages:** 1,825 → 1,850 (`PUBLISHED_LOCATION_COUNT`); 73 left, so
  three more daily raises (25, 25, 23).
- **Search Console cities done (local, all 25 linked to their live city page):**
  Camarillo CA, Chaska MN, Newnan GA, Lynchburg VA, Niagara Falls NY,
  Los Angeles CA, San Luis Obispo CA, Stamford CT, Anderson IN, Weatherford TX,
  San Juan Capistrano CA, Lakeville MN, Kingsport TN, Sandy Springs GA,
  Eau Claire WI, Beverly Hills CA, Milford CT, Smyrna TN, Woburn MA,
  Port St. Lucie FL, Dana Point CA, Golden Valley MN, Bristol CT,
  Greenfield IN, Idaho Falls ID.
  - Every figure from NCEI 1991–2020 normals (nearest station named in the
    prose), NOAA's relhum23 table, NWS, NPS, MN DNR or official city sites;
    URLs in a comment above each guide. Where a city has no station or no
    humidity row, the guide says which neighbor it used (e.g. Laguna Beach for
    Dana Point, Pocatello humidity for Idaho Falls, La Crosse for Eau Claire).
  - Twin Cities suburbs used non-MSP stations (New Hope, Farmington 3 NW) so
    they don't echo the Minneapolis guide.
  - **Next from the Search Console list:** Murfreesboro TN, Amherst MA,
    Muncie IN, Woodstock GA, Richmond KY, Corvallis OR, Visalia CA, Antioch CA,
    Lake Jackson TX, Columbia SC, Sumter SC, Dunwoody GA (Anchorage already
    done 2026-11-11). Then yesterday's list: Tucson, Santa Fe, Chicago, Casper,
    Great Falls, Rapid City, Bismarck, Duluth, Fairbanks, Sioux Falls, Omaha,
    Wichita, Amarillo, Spokane, Bend, Honolulu, Buffalo, Milwaukee, Detroit,
    Boston.
- **Search Console phrasings extended:** polysorbate 80 (what-does-polysorbate-80-do-in-eye-drops),
  emollient eye drops, eye drop volume per drop (how-much-liquid-is-in-one-eye-drop),
  eye drops delivery near me, queel / quello / quell lotion (is-it-quell-or-queel),
  help with eye drops (Port St. Lucie guide's how-to section).
- **10 strongest search phrases used:** dry eye relief camarillo, eye drops
  los angeles, polysorbate 80 eye drops, emollient eye drops, eye drop volume
  per drop, eye drops delivery near me, can you buy eye drops with ebt, are eye
  drops safe to use while pregnant (answered from the label's silence), dry
  itchy eyes in winter, eye drops vs eye ointment. ("how to put in eye drops
  without flinching" was not given its own guide; a candidate for a later run.)
- **Skipped, and why:**
  - USP medicine-dropper figures (20 drops per mL): only found on an
    unofficial mirror, so the drop-volume guide says drop size isn't printed
    on labels instead.
  - Payment methods, PO boxes, sales tax: still unverified against checkout.
  - "lubricant eye drops uses", "eye drops ingredients to avoid", "dry eye
    relief without drops / at home": too close to existing guides or a
    home-remedy angle.
  - Off limits as before: pink eye (Woburn's query), vitamins (Smyrna,
    Murfreesboro), "dry eye syndrome treatment" (Greenfield, Anderson).
- **Checks:** full vitest 631 passed; `npm run build` passed in 54 s locally;
  `tsc --noEmit` clean. Fixed in review: an "FDA approved" phrase in the NDC
  guide (the test caught it), a retyped label line in the Queel FAQ (now
  `{warnings}`), awkward "{doNotUse}, don’t use it" phrasing in 7 places, an
  unsourced Point Mugu line, an over-reassuring line in the taste guide. The
  12-digit NDC date (March 7, 2033) was checked against the Federal Register
  final rule of 2026-03-05.
- **Lessons:**
  - The app process exited mid-run (about 17:20–18:30); writers A and B had
    finished, C/D/E had 10 of 15 each and were resumed. The lock file held.
  - `eCFR` blocks automated reads; govinfo.gov worked.
  - Writers check their own slugs against every rule, since a failing test
    reports only the first guide that breaks it.
- **Deploy:**
  - Commit 8749878 built on Vercel in about 1 minute (Ready).
  - `guides-verify-live`: 75/75 OK. Live sitemap lists 1,850 city pages; the
    newest (east-moline-il, mill-creek-wa, angleton-tx) return 200.
  - Pruning: `vercel remove --safe --yes` now answers "confirmation_required … --yes doesn't approve this command", so a person must approve each deletion. Phillip approved it in chat; quell-n2zzlulsi was removed with `--confirm-name`, leaving 3. Unattended runs should skip pruning and ask in the report.
  - *(These lines were added after the push and are committed with the next
    run.)*

---

## 2026-11-13 — third daily run

- **Published: 75 guides + 25 city pages = 100.**
  - By category: local 25, using 19, seasonal 9, formula 6, ordering 4,
    shipping 4, label 4, choosing 4.
  - Totals after this run: 364 guides (225 from the daily job).
- **City pages:** 1,850 → 1,875 (`PUBLISHED_LOCATION_COUNT`); 48 left, so two
  more raises (25, then 23).
- **Search Console cities done (all 12 remaining from the list):** Murfreesboro
  TN, Amherst MA, Muncie IN, Woodstock GA, Richmond KY, Corvallis OR, Visalia
  CA, Antioch CA, Lake Jackson TX, Columbia SC, Sumter SC, Dunwoody GA. The
  Search Console city list is now finished; the next export from Phillip will
  bring new ones.
- **Other local guides:** Tucson, Santa Fe, Chicago, Casper, Great Falls,
  Rapid City, Bismarck, Duluth, Fairbanks, Sioux Falls, Omaha, Wichita,
  Amarillo. Every figure from NCEI 1991–2020 normals, NOAA relhum/wind
  tables, NWS, USNO or official city/state sites; URLs in a comment above
  each guide. Where a city has no humidity row, the guide names the
  neighbor used (Nashville for Murfreesboro, Hartford for Amherst, Salem for
  Corvallis, Fresno for Visalia, Stockton for Antioch, Houston for Lake
  Jackson, etc.). Dunwoody uses Hartsfield so it doesn't echo Sandy Springs
  (DeKalb-Peachtree).
  - **Next local candidates:** Spokane, Bend, Honolulu, Buffalo, Milwaukee,
    Detroit, Boston, then state-capital and high-plains cities not yet
    covered (Boise has no live city page; check the inventory first).
- **Search Console phrasings extended:** "safety of polysorbate 80 in eye
  drops" (is-polysorbate-80-in-eye-drops-safe), "polysorbate 80 vs 20",
  "lubricant eye drops" / "eye drops and lubricants"
  (lubricant-vs-lubricating-eye-drops), "how many drops of eye drops should i
  take" (exact title), "eye drops left in hot car" → its winter twin
  (can-eye-drops-freeze-in-a-cold-car), "lubricating eye drops" (emulsion and
  oil-based guides).
- **10 strongest search phrases used:** how to put in eye drops without
  flinching, why are my eyes dry all of a sudden, dry eyes in fall, are dry
  eyes worse in summer or winter, oil based eye drops for dry eyes, how long
  do eye drops last after opening (answered: the label sets no discard
  period), do eye drops help tired eyes, why are my eyes dry and burning, eye
  drops before or after shower, can you share eye drops.
- **Skipped, and why:**
  - Off limits as before: vitamins (Murfreesboro), pink eye/stye (Lake
    Jackson), glaucoma (Columbia), "dry eye syndrome" (Muncie).
  - "dry eyes in the morning menopause/perimenopause", "after lasik/cataract
    surgery", "eye drops before or after warm compress": conditions or
    procedures.
  - Brand completions on "eye drops hsa" and "oil based eye drops".
  - Limited-purpose FSA coverage of OTC eye drops: plan-specific, not written.
  - FSA carryover dollar figure: no $ amounts allowed; guide sends readers to
    their plan administrator.
- **Fixed in review:** 11 doubled periods after `{stopUse}` in file b (the
  token ends with a period; writers should never put "." after it); removed
  an unverified "light mineral oil only in combination" line and an implied
  efficacy line from the oil-based guide. Order-email guide checked against
  code: hosted Authorize.net payment page and the order-number alphabet
  (no 0, 1, I, L, O, U) are accurate.
- **Lessons for writers:**
  - "tiredness" and "preparedness" fail the redness scan (substring match).
  - The test bans "treat" in every form, so "treating it is an eye doctor's
    job" fails; use "working out the cause and what to do about it".
  - `{stopUse}` and `{appearance}` end with a period; other tokens don't.
- **Checks:** full vitest 631 passed; `npm run build` passed in 84 s locally;
  `tsc --noEmit` clean. Read 10 guides end to end.
- **Deploy:**
  - Commit 0e9f685 built on Vercel in about 1 minute (Ready).
  - `guides-verify-live`: 75/75 OK. New city pages piqua-oh and
    libertyville-il return 200.
  - Pruning: Phillip approved in chat. Only 4 deployments existed (the
    earlier "8" double-counted the ls output); quell-r6nowswt2 was removed
    with --confirm-name, leaving 3. Count with grep Ready, not grep https.
  - *(These lines were added after the push and are committed with the next
    run.)*

---

## 2026-11-14 — fourth daily run

- **Published: 75 guides + 25 city pages = 100.**
  - By category: using 23, local 17, seasonal 11, choosing 9, ordering 8,
    label 4, formula 1, shipping 1, returns 1.
  - Totals after this run: 439 guides (300 from the daily job).
- **City pages:** 1,875 → 1,900 (`PUBLISHED_LOCATION_COUNT`); 23 left, so
  one final raise of 23 tomorrow (G = 77 that day), then 100 guides a day.
- **Local guides (17, each linked to its live city page and state page):**
  Spokane, Bend, Portland OR, Seattle, Honolulu, San Diego, Sacramento,
  Buffalo, Pittsburgh, Boston, Burlington VT, Milwaukee, Detroit, Des Moines,
  Kansas City MO, St. Louis, Oklahoma City. Every figure from NCEI 1991–2020
  normals and NOAA's relhum23 table (URLs in a comment above each guide).
  Bend has no humidity row; Burns OR is used and named. Honolulu vog from the
  USGS Hawaiian Volcano Observatory FAQ.
  - **Next local candidates (all have live city pages):** Missoula, Helena,
    Laramie, Pueblo, Grand Junction, Yuma, St. George, Provo, Ogden, Midland,
    Odessa, San Antonio, Austin, Houston, Miami, Syracuse, Rochester NY,
    Cleveland, Indianapolis, Nashville, Atlanta, Portland ME. (Boise still has
    no city page.)
- **Explainers with official sources checked today:** 21 CFR Part 349 and
  OTC Monograph M018 (glycerin and polysorbate 80 as demulcents, light mineral
  oil as emollient); 21 CFR 200.50 (ophthalmic sterility; OTC seal + 211.132),
  211.132 (tamper-evident), 211.137/211.166 (expiration dating), 201.63
  (pregnancy/breast-feeding warning applies to systemically absorbed OTC
  drugs); IRS Pubs 502 (OTC not deductible except insulin; 7.5 percent of
  AGI), 503 (dependent care FSA), 969 (HSA portability, spouse/dependents,
  OTC qualified); TSA 3.4 oz liquids rule; PubChem for glyceryl undecylenate.
- **10 strongest search phrases used:** eye drops hsa approved, eye drops in
  bulk, can you use eye drops in your ears, dry eyes in the middle of the
  night, dry eyes in the morning when i wake up, eye drops travel size, eye
  drop travel case / cooler, do eye drops help with eye strain, how to make
  eye drops more effective, are eye drops tax deductible.
- **Skipped, and why:**
  - Autocomplete dominated by claims or off-limits angles: "dry eyes when
    sick/high", "eye drops after cataract surgery/lasik", "eye drops every
    hour" (prescription completions), "dry eyes at night perimenopause",
    "how to make eye drops at home / with honey" (home remedy), "dry eyes from
    crying" (reflex tears aren't an on-site fact), brand completions on "eye
    drops hsa eligible" and "buy eye drops".
  - "why do my eyes feel hot / heavy": too close to existing burning and
    tired-eyes guides.
  - Still unverified against checkout: payment methods, PO boxes, APO/FPO,
    sales tax, HSA cards at checkout.
  - Wildfire smoke (Spokane), Santa Ana humidity figures (San Diego), NWS
    Sacramento wind events, Oklahoma City wind speeds: no official source
    reached today, left out.
- **Fixed in review (10 guides read end to end):** removed an unsourced
  "less rain than desert cities" comparison (Honolulu), a "fine for a
  passenger" implication (pilot gifts), and an "incorrect orders are
  replaced" stretch for expired-on-arrival bottles (expiration guide).
  Confirmed against /terms §7 that a refund on only some unopened bottles in
  an order matches the policy ("an unopened bottle").
- **Checks:** full vitest 631 passed; `npm run build` passed in 74 s
  locally; `tsc --noEmit` clean.
- **Deploy:**
  - Commit daf5afc built on Vercel in about 2 minutes (Ready).
  - `guides-verify-live`: 75/75 OK. New city pages miamisburg-oh and
    johnstown-co return 200.
  - Pruning: Phillip approved in chat. quell-nw13j72co (3 days old) was
    removed with --confirm-name, leaving 3; quelldrop.com still 200.
  - *(These lines were added after the push and are committed with the next
    run.)*

---

## 2026-11-15 — fifth daily run

- **Published: 77 guides + 23 city pages = 100.**
  - By category: local 36, using 20, seasonal 10, ordering 4, label 3,
    formula 2, returns 1, shipping 1.
  - Totals after this run: 516 guides (377 from the daily job).
  - Local ran heavier than the 20 percent guide on purpose: the Search
    Console export shows city searches are what Google tests Quell for, the
    ordering topics are close to saturated (see skipped), and local guides
    are the most distinct pages we can write.
- **City pages:** 1,900 → 1,923 (`PUBLISHED_LOCATION_COUNT`). **All 1,923
  are now live; the ramp is finished.** From tomorrow G = 100 guides.
- **Local guides (36, each linked to its live city page and state page):**
  Missoula, Helena, Laramie, Pueblo, Grand Junction, Yuma, St. George, Provo,
  Midland, San Antonio, Austin, Houston, Dallas, Miami, Tampa, New Orleans,
  Syracuse, Rochester NY, Cleveland, Columbus, Indianapolis, Nashville,
  Knoxville, Memphis, Louisville, Atlanta, Charlotte, Raleigh, Richmond VA,
  Washington DC, Baltimore, Philadelphia, New York City, Portland ME, Boise
  (city page is /eye-drops/boise-city-id), Tulsa. Figures from NCEI 1991–2020
  normals plus NOAA relhum23/wndspd23 (URLs in a comment above each guide).
  Stand-ins named in the prose: Laramie wind from Cheyenne (no humidity),
  St. George humidity from Las Vegas, Provo humidity from Salt Lake City;
  Yuma has no humidity or wind row, so both are left out. Wind is only
  compared, never given as a speed (the table prints no units). DC's station
  is Reagan National, in Arlington VA, and the guide says so.
  - **Next local candidates (all live):** Ogden, Odessa, Logan UT, Pocatello,
    Twin Falls, Casa Grande, Prescott, Las Cruces, Roswell NM, Abilene, San
    Angelo, Corpus Christi, Jacksonville, Orlando, Savannah, Charleston SC,
    Birmingham, Little Rock, Jackson MS, Cincinnati, Toledo, Grand Rapids,
    Lansing, Madison, Green Bay, Peoria, Springfield IL/MO, Lincoln NE,
    Topeka, Hartford, Providence, Albany NY, Manchester NH, Charleston WV.
- **Other guides:** gas-station eye drops, secure payment page (checked
  read-only against authorizenet.ts and the checkout routes: hosted
  Authorize.net page, one-time 15-minute token, 10-bottle cap, paid only on
  the signed notification), order-number alphabet (order-number.ts: `Q-` + 8
  of 30 characters, no 0/1/I/L/O/U), leaking box (replacement policy),
  paying less (no coupons; shipping rule, HSA/FSA), Medicare and OTC drops
  (Medicare & You 2027 handbook; IRS Pub 969), the Other information and
  Directions sections (21 CFR 201.66), barcode/UPC 860008931115 (GS1 US),
  sterile water (21 CFR 200.50), demulcent vs. emollient (21 CFR 349.3,
  349.12, 349.14), swallowed eye drops (Poison Help 1-800-222-1222 from
  poisoncenters.org and poison.org), 17 people/situation guides, 10 seasonal.
- **10 strongest search phrases used:** dry eye relief <city> (36 cities),
  eye drops near me gas station, dry eyes in december, what happens if you
  use too much eye drops at once, does medicare cover over the counter eye
  drops, what to do if someone swallows eye drops, christmas gifts for a
  software developer, what can i do for dry eyes besides eye drops, sterile
  water in eye drops, demulcent vs emollient.
- **Skipped, and why:**
  - Ordering/shipping/returns are near saturated: cancel or change an order
    and refund timing (not stated on the site), PO boxes, APO/FPO, sales tax,
    payment methods beyond cards and HSA cards at checkout (still unverified),
    Amazon availability (unknown).
  - "eye drops while fasting" (religious ruling, nothing official to cite),
    "dry eyes from dehydration" (no on-site fact), "dry eyes and headache /
    blurry vision / light sensitivity" (symptoms), "eye drops on accutane"
    (drug interaction), brand completions on HSA/FSA and "buy eye drops
    online" (prescription brands).
  - Writer C flagged for a human look: 21 CFR 349.14 lists light mineral oil
    as allowed "in combination with one or more other emollient agents", and
    Quell's only emollient active is light mineral oil. The guides make no
    claim about monograph conformance; this is a regulatory question for
    Aurora, not for the guides.
- **Fixed in review (10 read end to end):** removed a hydration tip framed as
  eye help (Nashville) and an unsourced "tired eyes blink less well"
  (architects). Writers dropped unverified items themselves (Memphis rain
  rank, Atlanta elevation claim, Midland windiest season, "don't induce
  vomiting").
- **Lessons for writers:** "programmer" fails the British-word scan
  (contains "programme"); "overnight" and "all day" keep tripping the scan;
  `{doNotUse}` and `{directions}` start with a capital, so don't drop them
  mid-sentence.
- **Checks:** full vitest 631 passed; `npm run build` passed in 66 s
  locally; `tsc --noEmit` clean.
- **Deploy:**
  - Commit 1e356bd built on Vercel in about 2 minutes (Ready).
  - `guides-verify-live`: 77/77 OK. New city pages cullman-al,
    port-angeles-wa and oconomowoc-wi return 200.
  - Pruning held: Vercel CLI 65 answers `remove --safe --yes` with
    "confirmation_required" ("--yes doesn't approve this command") and wants
    `--confirm-name` only after a human approves. No one was present, so
    quell-7ogflht08 (3 days old) is still there: 4 deployments, one over
    the target of 3. Ask Phillip, then run
    `npx vercel remove https://quell-7ogflht08-quell1.vercel.app --safe --confirm-name https://quell-7ogflht08-quell1.vercel.app`.
  - *(These lines were added after the push and are committed with the next
    run.)*

---

## 2026-11-16 — sixth daily run (first 100-guide day)

- **Published: 100 guides + 0 city pages = 100.** First day that hit the full
  100 (earlier runs gave writers about 15 each; today each of the five got 20).
  - By category: local 45, using 30, seasonal 14, label 7, ordering 4.
  - Totals after this run: 616 guides (477 from the daily job).
  - Local ran heavy again for the same reason as 11-15: city searches are what
    Google tests Quell for, and ordering/shipping/returns are near saturated.
- **City pages:** ramp finished on 11-15 (1,923 of 1,923); nothing to add.
- **Search Console list:** every city in docs/SEARCH-CONSOLE-QUERIES.md item 1
  is now done (checked against the inventory). Next Search Console step is
  Phillip's next export.
- **Local guides (45, each linked to its live city page and state page):**
  Pocatello, Roswell NM, Abilene, San Angelo, Corpus Christi, Jacksonville FL,
  Orlando, Savannah, Charleston WV, Birmingham, Little Rock, Jackson MS,
  Cincinnati (station is CVG in Kentucky, said so), Toledo, Grand Rapids,
  Lansing, Madison, Green Bay, Peoria, Springfield IL, Springfield MO, Lincoln
  NE, Topeka, Hartford (Bradley, Windsor Locks), Providence (T. F. Green,
  Warwick), Albany NY, Concord NH, Waco, Shreveport, Mobile, Huntsville,
  Lexington KY, Evansville, Fort Wayne, South Bend, Rockford, Dubuque, Sioux
  City, North Platte, Dodge City, Elko, Medford, Eugene, Yakima, Fresno.
  NCEI 1991–2020 normals per WBAN plus relhum23/wndspd23 (saved in
  .daily-job). San Angelo and Eugene have no snowfall normal; left out.
  - **Next local candidates (live city pages + NOAA humidity rows):**
    Bakersfield, Redding, Salem OR, Concordia KS (city page?), Ogden, Odessa,
    Logan UT, Twin Falls, Prescott, Las Cruces, Casa Grande. Check each slug in
    locations.generated.ts and its WBAN in relhum23 first (Goodland, Scottsbluff
    and Winnemucca have NOAA rows but no city page).
- **Other guides:** 30 people/situations (lawyers, librarians, construction,
  bartenders, ground crews, park rangers, mail carriers, crane operators, oil
  field, landscapers, HVAC, stock traders, medical-image readers, housekeepers,
  kayaking, drone pilots, birdwatching, stargazing, caregivers, real estate
  agents, ski patrol, film crews, casino dealers, bakers, sign language
  interpreters, loggers, commercial fishermen, highway workers, why dry all the
  time, sticky eyelids); 14 seasonal (November, January, Thanksgiving parade,
  tree farm, decorating, winter wedding, screen-time resolution, holiday
  concert, gifts for runner/golfer/mechanic/writer/business traveler/commuter);
  label (bad for you, addicted, mineral oil side effects, ophthalmic,
  distributed by, Drug Facts history, parts of a bottle); ordering (HSA for
  parents, letter of medical necessity, HSA before it opened, home first aid
  kit).
  - Official sources fetched today: IRS Pubs 969 and 501 (2025), the IRS
    CARES Act OTC page, 21 CFR 200.50, 201.1, 201.66, 211.132 via the eCFR API
    (the ecfr.gov web pages block automated requests; the API works), FDA's
    Drug Facts consumer page, tsa.gov liquids rule.
- **10 strongest search phrases used:** dry eye relief <city> (45 cities), are
  eye drops bad for you, is it bad to use eye drops too much / regularly,
  mineral oil eye drops side effects, why do my eyes feel dry all the time,
  dry eyes at work, dry eyes when tired, how to keep eyes moist, eye drops for
  dry eyes winter, letter of medical necessity for eye drops.
- **Skipped, and why:** autocomplete for "can eye drops…", "eye drops for…",
  "eye drops after/before…" and "best time to use eye drops" is dominated by
  conditions, surgery, prescription brands, pets and contacts; "dry eyes when
  sick/high", "dry eyes from accutane/allergies/crying/dehydration" (claims or
  no on-site fact); "eye drops vs eye wash", "gritty eyes", "limited-purpose
  FSA" and "AC dry eyes" are already answered as FAQs on other guides; "does
  glycerin…" completions are about teeth and skin. All formula inactives are
  already covered, so formula had 0 today.
- **Fixed in review (10 read end to end):** removed three unverified "under
  OSHA rules" employer-duty claims (construction workers) and an ANSI Z87.1 /
  Z87+ citation (landscapers). Checked the letter-of-necessity guide's receipt
  description against lib/email.ts (order number, subtotal, shipping, company
  name: correct). Writers themselves cut unverified city comparisons, a
  hydration tip, "snow blindness" and other unsourced lines.
- **For a human look:** writer E noted the actives on the label as transcribed
  in product-content.ts (Glycerol, Polysorbate 80, Light Mineral Oil) aren't
  alphabetical, which 21 CFR 201.66 asks for; worth checking against the
  physical carton. Not a guide issue. Local landmarks in the city guides
  (Vulcan, WaterFire, Lambeau and so on) are from general knowledge.
- **Checks:** full vitest 631 passed; `npm run build` passed in 62 s
  locally; `tsc --noEmit` clean.
- **Deploy:**
  - Commit c1297e1 built on Vercel in about 2 minutes (Ready).
  - `guides-verify-live`: 100/100 OK.
  - Pruning: held at first (`vercel remove --safe --yes` answers
    "confirmation_required"); Phillip approved in chat the same day and
    quell-l3nabllmr and quell-7ogflht08 were removed with --confirm-name,
    leaving 3; quelldrop.com still 200. Command used:
    `npx vercel remove https://quell-l3nabllmr-quell1.vercel.app https://quell-7ogflht08-quell1.vercel.app --safe --confirm-name https://quell-l3nabllmr-quell1.vercel.app --confirm-name https://quell-7ogflht08-quell1.vercel.app`
  - *(This entry was written after the push and is committed with the next
    run.)*

---

## 2026-11-17 — seventh daily run

- **Published: 100 guides + 0 city pages = 100.**
  - By category: local 48, using 27, seasonal 13, ordering 7, label 5.
  - Totals after this run: 716 guides (577 from the daily job).
- **City pages:** ramp finished 11-15 (1,923 of 1,923); nothing to add.
- **Local guides (48, each linked to its city and state page):** Montgomery,
  Fort Smith, Bakersfield, Long Beach, Redding, San Francisco (downtown
  station, not SFO), Santa Barbara, Stockton, Bridgeport (Sikorsky, Stratford),
  Wilmington DE, Daytona Beach, Fort Myers (Page Field), Gainesville, Key West,
  Pensacola, Tallahassee, West Palm Beach, Athens GA, Augusta GA, Columbus GA,
  Lewiston ID, Moline (Quad City Intl), Waterloo, Paducah (Barkley Regional),
  Baton Rouge, Lake Charles, Worcester, Flint, Rochester MN, Columbia MO,
  Kalispell (normals from USC00244558; USW00024146 has no normals file),
  Grand Island, Atlantic City (airport in Egg Harbor Twp), Binghamton,
  Asheville, Wilmington NC, Grand Forks, Dayton, Salem OR (no snowfall normal),
  Erie, Chattanooga, Brownsville, Wichita Falls, Roanoke, Olympia, La Crosse,
  Meridian, Galveston (humidity table covers 1948–1962 only; said so).
  - Picked with `.daily-job/pick-local.cjs`: NOAA relhum23 stations whose city
    page is live and has no local guide yet.
  - **Next local candidates (live, with NOAA rows):** Tupelo, Muskegon,
    Norfolk NE, Newark NJ, Williston ND, Akron, Mansfield, Youngstown,
    Allentown, Williamsport, Aberdeen SD, Del Rio, Port Arthur, Victoria TX,
    Norfolk VA, Walla Walla, Huntington WV, Santa Maria CA. After those the
    relhum23 list is used up; next runs need another source of place facts
    (e.g. NCEI normals without humidity) or fewer local guides.
- **Other guides:** ordering (HSA for an adult child, buying a gift with HSA
  money, FSA for a partner, is it legal to buy eye drops online, HSA after 65,
  keeping HSA receipts, FSA after leaving a job); seasonal (winter symptoms,
  forced-air heat, radiator heat, after flying, what humidity is good, cold
  wind, dark early, winter bonfire, holiday light show, gifts for a knitter,
  angler, gardener, new parents); using (miners, electricians, roofers, cold
  storage, jewelers, rock climbing, surfing, movie theater, new parent, VR
  headset, phone in bed, data entry, lab workers, evening, driving at night,
  video calls, long bus ride, trade show, data center, software developers,
  airport screeners, TSA, lying down, driving after drops, drops running down
  the face, blinking after, remembering doses); label (how to tell if drops are
  preservative-free, the Purpose column, why inactives are alphabetical, light
  vs. regular mineral oil, how to report a problem / MedWatch).
  - Official sources fetched: IRS Pubs 969, 501, 502 (2025) and the IRS
    domestic-partner Q&A; 26 CFR 54.4980B-2 (COBRA and FSAs); 21 CFR 201.66,
    349.14, 172.878, 200.50, 701.3 via the eCFR API (needs `curl
    --compressed`); tsa.gov liquids rule; FDA BeSafeRx and MedWatch pages;
    EPA "Care for Your Air" and mold pages (30 to 50 percent); NIST DST page;
    NWS wind chill FAQ and glossary (Santa Ana, tule fog).
- **10 strongest search phrases used:** dry eye relief <city> (48 cities), can
  i use my hsa for my adult child, can i use my fsa for my girlfriend, can i
  use my hsa after 65, how do i know if my eye drops are preservative free,
  are eye drops tsa compliant, what humidity is good for dry eyes, light
  mineral oil vs mineral oil, dry eyes driving at night, should you blink after
  eye drops.
- **Skipped, and why:** "dry eyes thanksgiving" (no completions); "red-eye
  flight" (banned phrase); "store at room temperature" meaning (USP
  definition not verifiable for free); "Questions?" section of the label
  (not known whether Quell's carton has one); expired/contaminated drops,
  gift-card-with-HSA (already answered or thin); brand, pet, contact-lens,
  allergy and condition completions as always.
- **Fixed in review (10 read end to end):** gift-card FAQ overstated what
  Pub 969 says (now "doesn't list gift cards… would likely be taxable"); the
  mineral-oil guide quoted 349.14's "in combination with one or more other
  emollient agents" for light mineral oil, which invites the monograph
  question flagged on 11-15, so it was removed; a dangling {doNotUse}
  sentence in rock climbing.
- **For a human look:** writers used some general-knowledge local color
  (Masters week, Bike Week, Azalea Festival, Nebraska State Fair, Dayton Air
  Show, Platte crane season). Low risk, not sourced. The "light = thinner
  grade" wording in the mineral-oil guide comes from existing site copy.
- **Checks:** full vitest 637 passed; `npm run build` passed in 64 s
  locally; `tsc --noEmit` clean.
- **Deploy:**
  - Commit d39e768 built on Vercel in about 2 minutes (Ready).
  - `guides-verify-live`: 100/100 OK.
  - Pruning: removed quell-ff9ady2kk (1 day old) with `--safe
    --confirm-name`, leaving 3 (live quell-nv7nsuxo2 + quell-5feur11q2 +
    quell-4ly0rvfqe). quelldrop.com 200.
  - *(This entry was written after the push and is committed with the next
    run.)*

---

## 2026-11-18 — eighth daily run

- **Published: 100 guides + 0 city pages = 100.**
  - By category: local 47, seasonal 21, using 13, ordering 10, choosing 8, label 1.
  - Totals after this run: 816 guides (677 from the daily job).
- **City pages:** ramp finished 11-15 (1,923 of 1,923); nothing to add.
- **NOAA's NCEI file server was down** (normals CSVs 404, ghcnd 503). Used
  NOAA's Regional Climate Centers ACIS service instead
  (`data.rcc-acis.org/StnData` with `"normal":"1"`; the data behind NWS
  NOWData), via `.daily-job/acis.sh <SID>`. Elevation comes back in feet;
  "M" = missing. ACIS returned 0/1 flags instead of day counts for days
  ≥90°F / ≤32°F, so none were used. Snowfall is missing for most non-snowy
  stations.
- **Local guides (47, each linked to its city and state page):**
  - From the relhum23 list (now used up): Santa Maria, Muskegon, Tupelo,
    Norfolk NE, Newark NJ, Williston, Akron, Mansfield, Youngstown,
    Allentown, Williamsport, Aberdeen SD, Del Rio, Port Arthur, Victoria,
    Norfolk VA, Walla Walla, Huntington WV.
  - New source: city pages no guide links to (`.daily-job/pick-1118.cjs`
    writes `uncovered-1118.json`, 1,712 cities, in population order), each
    with its own airport station in ACIS: Fort Worth (FTW), San Jose (SJC),
    Oakland (OAK), Riverside (RAL), Greensboro (GSO), Laredo (LRD),
    Winston-Salem (INT), Fayetteville NC (FAY), Fort Lauderdale (FLL),
    Lancaster CA (WJF), Charleston SC (CHS), Macon (MCN), McAllen (MFE),
    Cedar Rapids (CID), New Haven (HVN), College Station (CLL), Clarksville
    (CKV), Everett (PAE), St. Paul (STP), St. Petersburg (SPG), Scottsdale
    (SDL), Virginia Beach (NTU), Melbourne FL (MLB), Santa Rosa (STS),
    Olathe (OJC), Sunnyvale (NUQ), Arlington TX (GKY), Tacoma (TIW),
    Ontario CA (ONT).
  - Skipped as too close to an existing guide's station or landscape:
    Oxnard (Camarillo guide covers the Oxnard Plain), Santa Ana (John Wayne
    already used), Palmdale (next to Lancaster), Hampton and Hayward (third
    city in Hampton Roads / Bay Area today).
  - **Next local candidates (checked in ACIS today):** Henderson NV,
    Chandler AZ, Norman OK, Victorville, Springfield MA (Chicopee), Hampton
    VA, Hayward, Palmdale. Henderson/Chandler/Norman/Victorville/Chicopee
    returned no max-temp normals; try other elements or COOP stations.
    Beyond those, walk `uncovered-1118.json` and check each city's airport
    code in ACIS.
- **Other guides:** ordering (FSA vs HSA, FSAFEDS, limited-purpose FSA,
  reimbursing yourself from an HSA, FSA amount at open enrollment, FSA for
  last year's purchase, HSA for vision care, does HSA roll over, buying for
  employees, FSA receipt request); seasonal (gifts for a hairstylist, hiker,
  mail carrier, firefighter, dental hygienist, veterinarian, RV owners, adult
  children, coach, police officer, accountant, lawyer, professor,
  electrician, practical gifts for adults; hot tub in winter, wood stove, RV
  in winter, snowshoeing, winter commute, heated garage); using (nail techs,
  grad students, sales reps, train crews, cap left off, e-bike/scooter,
  shooting range, e-reader, surgeons, dry in the car, public speakers, power
  line workers, hospital stay); choosing (gritty eyes, watery but dry, eye
  wash vs drops, saline vs drops, gel vs drops, dry for two weeks, dry when I
  focus, dry when it's humid); label (side effects).
  - Official sources fetched: IRS Pubs 969 and 502, IR-2020-122;
    fsafeds.gov eligible-expense lists, claim and key-dates pages (curl gets
    a Cloudflare 403; read in the browser pane); 21 CFR 349.3/.12/.20/.78 and
    201.66 via eCFR; TSA liquids page; one NWS San Diego forecast discussion
    (Oct 2023 Santa Ana event, via the Iowa Mesonet text archive).
- **10 strongest search phrases used:** dry eye relief <city> (47 cities),
  fsa vs hsa, fsafeds, limited purpose fsa, can hsa be used for vision,
  gritty eyes, watery eyes but dry, eye wash vs eye drops, eye drops vs
  saline solution, christmas gifts for adult children.
- **Skipped, and why:** "dry eyes when sick", "after crying", "dehydration",
  "on accutane/adderall", "eye drops and blood pressure" (conditions,
  medicines or no official source); "fsa store" (a brand); PO box, APO and
  territory shipping, billing-vs-shipping address, prepaid cards, refund
  timing (site behavior not verified); "rewetting drops" (contact lenses);
  explainers (every label ingredient and term already has a guide). Topic
  space outside local is getting thin: ordering/shipping/returns/label/
  formula are close to saturated.
- **Writer notes for the brief:** the claims scan bans the stem "treat", so
  "diagnosis and treatment belong to an eye doctor" fails; "preventive"
  fails on "prevent"; "lasts for" and "all day" fail. Update the brief.
- **Reviewed end to end (10):** FSAFEDS, side effects, limited-purpose FSA,
  Newark, eye wash, two weeks, adult-children gifts, Riverside, Virginia
  Beach, hospital stay. No changes needed. Verified the confirmation-email
  contents claim (items, totals, company footer) in `src/lib/email.ts` and
  the no-gift-wrap claim against seasonal.ts. Phrase scan over all 100
  clean.
- **For a human look:** writers named well-known local places without a
  fetched source (Fort Bragg, Branch Brook Park, Mount Rubidoux, Mission Inn
  Festival of Lights, Austin Peay, NAS Oceana as master jet base, Cape
  Canaveral launches). The Victoria guide cites NOAA's June 1 to November 30
  hurricane season.
- **Checks:** full vitest 637 passed; `npm run build` passed in 96 s
  locally; `tsc --noEmit` clean.
- **Deploy:**
  - Commit 3824f76 built on Vercel in about 2 minutes (Ready).
  - `guides-verify-live`: 100/100 OK.
  - Pruning: removed quell-4ly0rvfqe with `--safe --confirm-name`, leaving
    3 (live quell-r1z9br44c + quell-nv7nsuxo2 + quell-5feur11q2).
    quelldrop.com 200.
  - *(This entry was written after the push and is committed with the next
    run.)*

---

## 2026-11-19 — ninth daily run

- **Started late** (17:12 local, not 11 a.m.); no lock was present.
- **Published: 100 guides + 0 city pages = 100.**
  - By category: local 46, choosing 24, seasonal 15, using 15.
  - Totals after this run: 916 guides (777 from the daily job).
- **City pages:** ramp finished 11-15 (1,923 of 1,923); nothing to add.
- **Local guides (46, each linked to its city and state page).** Source:
  `.daily-job/pick-1119.cjs` → `uncovered-1119.json` (1,665 cities no guide
  links yet), skipping suburbs of metros that already have a guide. Each
  station checked in NOAA ACIS first; raw JSON in `.daily-job/acis1119/`.
  Aurora IL (ARR), Modesto (MOD), Denton (DTO), Albany GA (ABY), Ann Arbor
  (ARB), Bellingham (BLI), Lafayette LA (LFT), Manchester NH (MHT), St. Cloud
  (STC), Indio (TRM), Warren MI (MTC/Selfridge), Merced (MCE), McKinney (TKI),
  Ames (AMW), Bloomington IN (BMG), Gulfport (GPT), Ogden (OGD), Danbury
  (DXR), Kenosha (ENW), Napa (APC), Champaign (CMI), Conroe (CXO), Scranton
  (AVP), Bowling Green (BWG), Greenville SC (GSP), Lawrence KS (LWC),
  Tuscaloosa (TCL), Kennewick (PSC), Yuba City (MYV), Longview (GGG), Tyler
  (TYR), Iowa City (IOW), Kalamazoo (AZO), Dothan (DHN), Jackson TN (MKL),
  Reading (RDG), Oshkosh (OSH), Hillsboro OR (HIO), Gastonia (AKH), Lawton
  (LAW), Salinas (SNS), Jonesboro (JBR), Fayetteville AR (FYV), St. Joseph
  (STJ), Lafayette IN (LAF), Decatur IL (DEC).
  - **Next local candidates:** keep walking `uncovered-1119.json`. Springdale/Rogers AR (XNA) returned data today but sits next to Fayetteville. These returned no normals in ACIS today; retry or try COOP stations: Mesa (FFZ), Chandler (CHD), Henderson (HND), Fort Collins (FNL; try COOP 053005), Greeley (GXY), Joliet (JOT), Victorville (VCV), Norman (OUN), Lakeland (LAL), Las Cruces (LRU), Waterbury (OXC), Killeen (GRK), Springfield MA (CEF). Also no data today: Hemet (HMT), Frederick MD (FDK), Greenville NC (PGV), Warner Robins (WRB), Ocala (OCF), Casa Grande (CGZ), Janesville (JVL), Jacksonville NC (OAJ).
- **Other guides:** using (welders, flight attendants, barbers, plumbers,
  vets and vet techs, translators, home inspectors, potters, glassblowers,
  fly fishing, rowers, chess players, social media managers, parking
  attendants, print shop workers); seasonal (Christmas gifts for a barista,
  pastor, grandpa, bus driver, real estate agent, night shift worker, social
  worker, boss, neighbor, mother-in-law, sister, brother, new homeowner;
  white elephant; sledding); choosing (why do my eyes feel heavy/hot/sore,
  feel like rubbing my eyes, which eye drops to use, screen breaks, dry or
  tired, eyesight getting worse, how often to see an eye doctor, how
  lubricating drops work, types of lubricating drops, should I switch,
  store brand vs name brand, all dry eye drops the same, what to avoid,
  what makes it worse, go away on their own, dry vs normal eyes, drops when
  you don't need them, after crying, sunglasses indoors, sleeping in
  mascara, dry after a nap, sitting close to the TV).
- **10 strongest search phrases used:** dry eye relief <city> (46 cities),
  why do my eyes feel hot, why do my eyes feel sore, what makes dry eyes
  worse, can dry eyes go away on their own, how do lubricating eye drops
  work, types of lubricating eye drops, are all dry eye drops the same,
  is it bad to sit too close to the tv, christmas gifts for grandpa.
- **Replaced in review:** "Rewetting drops vs. lubricating eye drops"
  (a contact-lens product topic) and "Should I use eye drops if I got soap in
  my eye?" (first aid and a Poison Control number beyond the label). Both
  were rewritten as the nap and TV guides.
- **Skipped, and why:** "are eye drops ..." completions (all answered
  already), "dry eyes vs tired eyes" (covered), "how often should I blink"
  (needs a study figure), "how often to get eyes checked" (no allowed
  source), eye pain, blurry vision, headaches (conditions). The people and
  gift space is close to saturated: grep `.daily-job/titles-1119.txt`
  before picking.
- **Fixed in review:** Dothan guide named the Army post "Fort Novosel"
  (renamed back to Fort Rucker in 2025); now unnamed ("the Army's aviation
  center").
- **Writer notes:** "tiredness" fails the "redness" scan (no word
  boundary); "next day's" fails the delivery-time scan.
- **For a human look:** local landmarks stated from general knowledge
  without a fetched source (Dothan "Peanut Capital of the World", Decatur
  "Soybean Capital of the World", Tyler "Rose Capital", Iowa City "UNESCO
  City of Literature", Hanford Site in Richland, BMW in Greer, Mercedes in
  Vance, Corvette plant in Bowling Green, Lake Monroe/Candlewood Lake as
  state's largest). One choosing guide's FAQ says Quell has no store-brand
  version.
- **Reviewed end to end or in full skim (12):** rewetting, soap (both
  replaced), mascara, sunglasses indoors, eyesight getting worse, store
  brand, go away on their own, how often to see an eye doctor, eyes feel
  hot, eyes feel sore, Dothan, Kennewick.
- **Checks:** full vitest 638 passed; `npm run build` passed (99 s first,
  64 s final); `tsc --noEmit` clean.
- **Deploy:**
  - Commit 3f81293 built on Vercel in about 1 minute (Ready).
  - `guides-verify-live`: 100/100 OK.
  - Deployments: 3 total (live quell-6pwb13h1h + quell-466dyjqhh +
    quell-2p9uow6v0); nothing removed. quelldrop.com 200.
  - *(This entry was written after the push and is committed with the next
    run.)*

---

## 2026-11-20 — tenth daily run

- **Started 11:50 local**; no lock was present.
- **Published: 100 guides + 0 city pages = 100.**
  - By category: local 45, using 20, seasonal 14, choosing 11, ordering 6, label 4.
  - Totals after this run: 1,016 guides (877 from the daily job).
- **City pages:** ramp finished 11-15 (1,923 of 1,923); nothing to add.
- **Local guides (45, each linked to its city and state page).** Picked from
  `.daily-job/uncovered-1120.json` (1,619 cities no guide links yet), skipping
  metros that already have a guide; each station checked in NOAA ACIS first
  (raw JSON in `.daily-job/acis1120/`). Killeen (ILE), Terre Haute (HUF),
  Bozeman (BZN), Sarasota (SRQ), Logan (LGU), Valdosta (VLD), Twin Falls
  (TWF), Manhattan KS (MHK), Joplin (JLN), Utica (RME), Santa Cruz (WVI),
  Monroe LA (MLU), Florence SC (FLO), Florence AL (MSL), Elmira (ELM), Bangor
  (BGR), Charlottesville (CHO), Naples (APF), Wausau (AUW), Prescott (PRC),
  Eureka (ACV), Wenatchee (EAT), Farmington NM (FMN), Stillwater (SWO),
  Sheboygan (SBM), Minot (MOT), Salina (SLN), York PA (THV), El Centro (IPL),
  Alexandria LA (AEX), Saginaw (MBS), Jefferson City (JEF), Cedar City (CDC),
  Quincy IL (UIN), Rome GA (RMG), Hot Springs (HOT), Panama City (ECP), Butte
  (BTM), Kingman (IGM), Lima (AOH), Lufkin (LFK), Gillette (GCC), Pullman
  (PUW), Poughkeepsie (POU), Carlsbad NM (CNM).
  - **Next local candidates (returned normals today, not yet written):**
    Battle Creek (BTL, next to Kalamazoo), Findlay (FDY), Elyria (LPR), Vineland
    (MIV Millville), Texarkana (TXK), Cape Girardeau (CGI), Rocky Mount (RWI),
    Hickory (HKY), Altoona (AOO), Hutchinson (HUT, near Wichita), Pine Bluff
    (PBF, near Little Rock), Odessa (ODO, next to Midland), Davenport (DVN,
    Quad Cities guide exists), Harlingen (HRL, Valley guides exist), Canton
    (CAK used by Akron), Racine (RAC, next to Kenosha).
  - **No max-temp normals in ACIS today:** Chico (CIC), Temple (TPL), Appleton
    (ATW), Conway AR (CXW), Owensboro (OWB), Kokomo (OKK), Lake Havasu (HII),
    Coeur d'Alene (COE), Elkhart (EKM), Bentonville (VBT), Gary (GYY),
    Schenectady (SCH), Bossier City (BAD), Ithaca (ITH), Mankato (MKT), Hobbs
    (HOB), Columbus IN (BAK), Harrisonburg (SHD), Enid (WDG), Hattiesburg
    (PIB), Blacksburg (BCB), Bremerton (PWT), Sierra Vista (FHU), State College
    (UNV), Myrtle Beach (MYR), Lewiston ME (LEW), Clovis NM (CVN), Kearney
    (EAR), Aiken (AIK), Houma (HUM), Alamogordo (ALM).
- **Other guides:** seasonal (Christmas gifts for dad, mom, husband, wife,
  birdwatcher, college students, stargazer; Friendsgiving, Thanksgiving
  football, Cyber Monday shopping, Thanksgiving houseguests; cross-country
  skiing, curling, holiday baking); using (radiology techs, dental
  assistants, OR staff, home health aides, forklift operators, ferry crews,
  tow truck drivers, sanitation workers, data analysts, proofreaders, IT help
  desk, cybersecurity analysts, hotel front desk, laundry and dry cleaning,
  food trucks, dishwashers, archery, bowling, darts or pool, esports);
  choosing (closest to natural tears, same drops as my friend, buying for the
  first time, dry when wearing glasses, dehumidifier, dry after a shower, dry
  out so fast, are eye drops worth it, vs reading glasses, humidifier or
  drops, drops vs glasses); ordering (unfinished checkout, checkout error
  messages, bottle limit, split HSA payment, family members on your HSA card,
  refunds on HSA/FSA purchases; all checked against the site's code, terms
  and IRS Pubs 969/502); label (fl oz, "When using this product", do not use
  vs stop use, both eyes).
- **10 strongest search phrases used:** dry eye relief <city> (45 cities),
  christmas gifts for dad, christmas gifts for mom, friendsgiving, can a
  dehumidifier cause dry eyes, why do my eyes feel dry after a shower, are
  eye drops worth it, eye drops vs reading glasses, can family members use
  your hsa card, which eye drops are closest to natural tears.
- **Skipped, and why:** "christmas gifts for best friend" ("best" is banned
  by the claims scan, so the title can't pass); ice fishing, ice skating,
  hockey, court reporters, video editors, stock traders, call centers, data
  centers, crane operators, miners, air traffic controllers, 911
  dispatchers, warehouse, casino dealers, bartenders, line cooks, bakers,
  housekeepers, retail, lifeguards, climbing gyms, pickleball/tennis, hotel
  rooms, blurry after drops, "how many bottles a month" (all already have
  guides); "drive home after dark" (night-driving guide covers it); winter
  birdwatching (too close to the birdwatching guide); stepchild HSA rules
  (needs IRS Pub 501 and touches children); account sign-up topics
  (registration is switched off). People, gift and winter-activity space is
  close to saturated; Google autocomplete returned nothing for curling,
  holiday baking and the office-job seeds.
- **Fixed in review:** cut a section on prescription eye drops that change
  focus (reading-glasses guide; prescription products are off limits);
  removed "Apple Capital of the World" from Wenatchee (city page 403, not
  verified); removed "among the driest places in California" from El Centro
  (unsourced comparison); removed "written for adults" from the both-eyes
  label guide (not on the label). Verified the refund guide's damaged/broken
  seal 30-day replacement against /terms.
- **Writer notes:** "best friend" fails on "best"; "tiredness" fails the
  "redness" scan; the five-word distinctness test sometimes times out at 5 s
  when five writers run tests at once (passes alone; writers used
  `--testTimeout=60000`).
- **For a human look:** neighbor towns in shipping paragraphs and some local
  color stated from general knowledge (e.g. Harker Heights, Copperas Cove,
  Hahira, Belgrade, Webb City, Wappingers Falls; Lufkin's timber history;
  Saginaw lake-effect storms; ranch land west of Killeen); Wenatchee
  Confluence State Park from a search summary; the refund guide says card
  refunds "normally" return to the card charged (general practice, hedged).
- **Reviewed end to end (12):** same drops as my friend, vs reading glasses,
  Killeen, Wenatchee, family members on HSA card, unfinished checkout, both
  eyes, HSA/FSA refunds, Christmas gifts for dad, Friendsgiving,
  dehumidifier, El Centro.
- **Checks:** full vitest 638 passed; `npm run build` passed in 74 s
  locally; `tsc --noEmit` clean.
- **Deploy:**
  - Commit e79d941 built on Vercel in about 2 minutes (Ready).
  - `guides-verify-live`: 100/100 OK.
  - Pruning: removed quell-2p9uow6v0 with `--safe --confirm-name`, leaving 3
    (live quell-bzps9f6i8 + quell-6pwb13h1h + quell-466dyjqhh).
    quelldrop.com 200.
  - *(This entry was written after the push and is committed with the next
    run.)*

---

## 2026-11-21 — eleventh daily run

- **Started 13:04 local**; no lock was present. Phillip was live part of the
  way through (see "Also shipped" below).
- **Published: 100 guides + 0 city pages = 100.**
  - By category: local 35, using 15, choosing 14, seasonal 14, ordering 8,
    formula 6, label 4, shipping 4.
  - Totals after this run: 1,116 guides (977 from the daily job).
- **City pages:** ramp finished 11-15; nothing to add.
- **Local guides (35):** each station checked in ACIS first (raw JSON in
  `.daily-job/acis1121/`). Battle Creek (BTL), Altoona (AOO), Anniston (ANB),
  Carlsbad CA (CRQ), Hampton (LFI), Newport News (PHF), Greenville MS (GLH),
  Cape Girardeau (CGI), Carbondale (MDH), Concord CA (CCR), Decatur AL (DCU),
  Elyria (LPR), Hialeah (OPF), Pembroke Pines (HWO), Findlay (FDY), Fullerton
  (FUL), Goldsboro (GSB), Rocky Mount (RWI), Hayward (HWD), Hickory (HKY),
  Hutchinson (HUT), New Braunfels (BAZ), New Iberia (ARA), North Las Vegas
  (VGT), Odessa (ODO), Oxnard (OXR), Pearland (LVJ), Pine Bluff (PBF), Punta
  Gorda (PGD), Racine (RAC), Sanford FL (SFB), Texarkana (TXK), Vancouver WA
  (VUO), Vineland (MIV), Winter Haven (GIF).
  - **Dropped as too close to an existing guide's station or valley:**
    Beaumont (BPT is Port Arthur's), Overland Park (OJC is Olathe's), Canton
    (CAK is Akron's), Davenport (Moline/Quad Cities), Harlingen (Brownsville,
    McAllen), Palmdale (Lancaster), Pompano Beach (third South Florida
    suburb today). Usable next time with a fresh angle: Pompano Beach (PMP).
  - **No normals in ACIS today:** Auburn AL, Bloomington IL, Bullhead City,
    Casa Grande, Chandler, Columbus MS, Danville IL, Fort Collins, Gadsden,
    Galesburg, Georgetown TX, Glendale AZ, Goodyear, Grand Prairie, Greeley,
    Greenville NC, Hammond LA, Henderson NV, Jacksonville NC, Joliet,
    Kankakee, Kissimmee, Lakeland, Las Cruces, Mesa, Nampa, Norman, Ocala,
    Ruston, San Marcos, Torrance, Victorville, Waterbury.
  - **Untried candidates for next run:** suburbs are most of the 1,539
    cities still unlinked (`.daily-job/uncovered-1121.json`); small airports
    rarely have normals, so check ACIS in bulk first.
- **Other guides:** seasonal (Christmas gifts for grandma, father-in-law,
  aunt; Small Business Saturday, puzzles and board games, Christmas cards;
  year-end work crunch, holiday retail shifts, grading before winter break;
  Christmas flight, relative's guest room, Christmas cruise; New Year
  routine, back at work after the holidays); using (drywall finishers,
  flooring installers, auto body techs, corrections officers, crossing
  guards, animal control, animators, podcasters, theater actors, patio
  heaters, model building, mini-split heat pumps, ranchers, arborists, land
  surveyors); choosing (what's making my eyes dry, sensitive eyes, blinking
  vs drops, how often preservative-free, wait between drops, how long to use
  drops, eye drops in the nose, cold drops, while fasting, moisturizing vs
  lubricating, drops vs water, before or after computer work, are my drops
  working, time-zone changes); ordering (unused FSA money, HSA after Dec 31,
  ship to a different address than billing, will the recipient see the
  price, order lookup "no order found", reorder reminder timing, fake
  delivery texts, shared computer); formula (full ingredient list, the
  before-and-after picture on the box, three actives, glycerin, emu oil,
  manuka honey and honey allergy); label ("caution should be used",
  "relieve dryness of the eye", storage temperature, who to call); shipping
  (APO/FPO, why a phone number, stolen package, pack or ship for holiday
  travel).
- **10 strongest search phrases used:** dry eye relief <city> (35 cities),
  christmas gifts for grandma, do fsa funds expire december 31, can you add
  to your hsa after december 31, will the gift recipient see the price, can
  you put eye drops in your nose, can you use eye drops while fasting,
  moisturizing vs lubricating eye drops, what does glycerin do in eye drops,
  eye drop package stolen.
- **Skipped, and why:** nearly every seed in the brief already had a guide
  (trades, public-service jobs, creative jobs, home heating, "can I" and
  "how often" questions, hotel and relative shipping, all natural inactives).
  Writers moved to the nearest untaken angle. D's "jigsaw puzzles" was
  replaced with mini-splits because B wrote puzzles and board games.
  fsafeds.gov returned 403, so nothing cites it. ACIS day-count reduces
  (days over 90, nights under 32) returned nonsense and were not used.
- **For a human look:** neighbor towns, rivers and counties stated from
  general knowledge (writers listed them: e.g. Calhoun County, Catawba
  Valley, Charlotte Harbor, Lake Monroe, Columbia River commute); the
  hurricane season dates (June 1 to November 30) from general knowledge;
  Langley and Seymour Johnson named only as ACIS station names. The APO/FPO
  guide says the address form would accept one but nothing promises service,
  and sends readers to call first.
- **Reviewed end to end (11):** nose, cold drops, fasting, "caution should
  be used", Christmas gifts for grandma, HSA after Dec 31, will the
  recipient see the price, and the openings and numbers of Hampton, Hialeah,
  Odessa and Vancouver (checked against ACIS; all matched).
- **Checks:** full vitest 639 passed; `npm run build` passed in 128 s
  locally; `tsc --noEmit` clean.
- **Also shipped in today's push (Phillip, live):** Bing Webmaster Tools
  verification tag `msvalidate.01` in `src/app/layout.tsx` (the GSC import
  opens a Google popup Chrome tools can't reach); "What converted" section
  in `docs/SEARCH-CONSOLE-QUERIES.md` from sale Q-RX4K7PP7. The push also
  carried dee55e7 ("Tag the abandoned-cart email link…"), committed by
  another session before this run's push.
- **Deploy:**
  - Commit d1cb3d5 built on Vercel in about 2 minutes (Ready).
  - `guides-verify-live`: 100/100 OK. Bing tag confirmed on quelldrop.com.
  - Pruning: removed quell-bzps9f6i8 with `--safe --confirm-name`, leaving 3
    (live quell-pq7nhkj46 + quell-bzp93618c + quell-3fbxl397x).
    quelldrop.com 200.
  - *(This entry was written after the push and is committed with the next
    run.)*

---

## 2026-11-22 — twelfth daily run

- **Started 11:05 local**; no lock was present.
- **Published: 100 guides + 0 city pages = 100.**
  - By category: local 21, using 19, seasonal 17, choosing 15, ordering 8,
    shipping 6, label 5, returns 5, formula 4.
  - Totals after this run: 1,216 guides (1,077 from the daily job).
- **City pages:** ramp finished 11-15; nothing to add.
- **Local guides (21):** each station checked in ACIS this morning (raw JSON
  in `.daily-job/acis1122/`). Pompano Beach (PMP), Clearwater (PIE, no
  elevation returned), Cape Coral (RSW), Sugar Land (SGR), Kent (Renton RNT),
  Gresham (Troutdale TTD), Spokane Valley (Felts Field SFF), Livermore (LVK),
  Broken Arrow (Jones Riverside RVS), Edmond (Wiley Post PWA), Kansas City KS
  (downtown MKC), Centennial (APA), Chula Vista (Brown Field SDM), Escondido
  (Ramona RNM), Chino (CNO), Lowell (Lawrence LWM), Paterson (Teterboro TEB),
  White Plains (HPN), Lindenhurst (Republic FRG), Joliet (Romeoville LOT),
  Waukegan (UGN).
  - **Checked today with normals, not yet used:** Lee's Summit MO (LXT; no
    live page, so for Independence MO), Bedford MA (BED; Cambridge or
    Lexington area), Detroit City (DET; Sterling Heights), West Chicago
    DuPage (DPA; Elgin), Aurora IL airport (ARR; Naperville), Palwaukee
    (PWK; Evanston), Caldwell NJ (CDW; Clifton), Islip (ISP; Long Island),
    Burnet TX (BMQ), Hondo TX (HDO), Boeing Field (BFI), Imperial Beach (NRS).
  - **Not usable:** JQF, EFD, ADS, BJC, SBD, AJO, MCC, SUU, POC, EMT, PWT,
    GTU, HYI, EDC returned nothing; NFG has no precipitation. Skipped as
    already a neighbor's station: CQT (Los Angeles), SAC (Sacramento), FAT
    (Fresno), HOU (Houston).
- **Other guides (writers swapped many assigned topics that already had
  guides; the inventory is dense, grep before assigning):** ordering
  (declined card, company card, another state, cancel, prepaid card, charged
  twice, does Quell sell my data, weekend orders); shipping (winter storm
  delay, package got wet, mailbox, second home, pickup, someone who is
  moving); returns (refund window start, refund timing, send back, returned
  to sender, crushed box); label (what a label doesn't tell you, 1 drop 3
  times, Poison Control line, label too small to read, continued
  irritation); formula (drop volume, lubricant vs emollient, dyes or
  fragrance, preservative-free glycerin); choosing (rewetting drops, eyes
  closed, waiting for an appointment, dry in the corner, dry when I blink,
  skincare, why drops feel good, lash lift, warm compress, eyelash serum,
  facial, brow waxing, blue light glasses, dry at work fine at home,
  floaters); using (car salespeople, insurance adjusters, bank tellers,
  property managers, receptionists, night custodians, dairy farmers,
  winter sailors, museum guards, church musicians, dog groomers, nannies,
  indoor pools, long nails, mirror, squeeze, bathroom, nightstand, gloves,
  ski goggles); seasonal (gifts for uncle, son-in-law, daughter-in-law,
  grown nephew and niece, cousin, godparent, nanny, someone who works from
  home, woodworker, musician, engineer, veteran; Christmas lights drive,
  wrapping marathon, bell ringers).
- **10 strongest search phrases used:** dry eye relief <city> (21 cities),
  eye drop volume per drop, lubricant eye drops vs rewetting drops, glycerin
  eye drops preservative free, can you put eye drops in with your eyes
  closed, do blue light glasses help dry eyes, do eye drops help with
  floaters, why was my card declined, can i cancel my order, christmas gifts
  for a son-in-law.
- **Skipped, and why:** "Does Quell ship to Puerto Rico?" (checkout accepts
  any two-letter state code, so the code can't answer it); "is polysorbate
  80 a preservative" (an existing FAQ answers it); online vs pharmacy,
  ships internationally, eyes-only, without a prescription, real estate
  agents, cashiers, before an eye exam, one eye drier, still dry after drops,
  too many drops, CAD drafters, book lover, retired friend, ice rink, glare
  at night, tired eyes, running down the cheek (all already answered).
- **Fixed in review (11 read end to end):** floaters (cut a reassurance that
  "it doesn't mean something serious"), why drops feel good (cut an
  unsourced comparison with other drops), Pompano Beach (July was called
  the hottest month; August is, per ACIS), privacy (dropped "the cart is
  never sent to the site"; see below). Also read: dyes and fragrance, blue
  light glasses, Centennial (sums and the Kansas City comparison checked
  against ACIS), cancel, veteran gifts, drop volume, dairy farmers.
- **For a human look:** the /privacy page says the cart is stored in the
  browser and "never sent to us", which may not fit the abandoned-cart
  emails. Phillip, 2026-11-22: "Leave it." Don't raise it again; guides
  just shouldn't repeat that sentence. Writers named some
  neighbor towns from general knowledge (Dunedin, Largo, Pine Island,
  Missouri City, Richmond TX) and called Edmond a "college town".
- **Checks:** full vitest 651 passed; `npm run build` passed in 67 s
  locally; `tsc --noEmit` clean.
- **Deploy:**
  - Commit 735cb76 built on Vercel in about 2 minutes (Ready). The push also
    carried 86a2a51 ("Email previews: include both cart reminders"), which
    another session had committed but not pushed.
  - `guides-verify-live`: 100/100 OK.
  - Pruning: removed quell-pq7nhkj46 with `--safe --confirm-name`, leaving
    3 (live quell-k2mgz2ak9 + quell-lw0ml1ohv + quell-k52z599zd).
    quelldrop.com 200.
  - *(This entry was written after the push and is committed with the next
    run.)*

---

## 2026-11-23 — thirteenth daily run

- **Started 13:23 local**; no lock was present.
- **Published: 100 guides + 0 city pages = 100.**
  - By category: using 22, local 20, choosing 18, seasonal 16, ordering 8,
    formula 4, label 4, returns 4, shipping 4.
  - Totals after this run: 1,316 guides (1,177 from the daily job).
  - Ordering, shipping and returns came in under the 30 percent target on
    purpose: nearly every honest question in those categories is already
    answered (156 guides), and the open ones need site facts the code
    doesn't hold (PO boxes, debit cards, statement name, signatures).
- **City pages:** ramp finished 11-15; nothing to add.
- **Local guides (20):** each station checked in ACIS this morning (raw JSON
  in `.daily-job/acis1123/`, writers' low-temperature pulls in
  `.daily-job/<letter>/`). Independence MO (LXT), Harlingen (HRL), Roseburg
  (RBG), Evanston (PWK), Cambridge MA (BED), Huntsville TX (UTS), New Bern
  (EWN), Holland MI (BIV), Sterling Heights (DET), Kingsville (NQI),
  Danville VA (DAN), Naperville (ARR), Elgin (DPA), Stephenville (SEP 9NNE
  coop), Greenwood SC (GRD), Overland Park (OJC), Clifton NJ (CDW),
  Corsicana (CRS), Eagle Pass (EGP 3N coop), Jackson MI (JXN).
  - Overland Park shares OJC with the existing Olathe guide, and Naperville
    shares ARR with the Aurora guide; both were built on different angles
    and link the neighbor.
  - **Checked today with normals, not yet used:** Islip (ISP; no Islip city
    page, try a Long Island page), Port Arthur's BPT (Beaumont would repeat
    Port Arthur), San Antonio Stinson (SSF; Schertz, Converse, Universal
    City), Pasco (PSC; Kennewick has a guide), Saginaw MBS and
    Wilkes-Barre AVP (both have neighbors' guides).
  - **No normals in ACIS today:** GYI, OCH, PRX, ASL, ERV, GVT, SEQ, BGS,
    TYQ, FIN, F70, MAN, TIX, ITH, UNV, SHD, HXD, MYR, SRB, MKT, TBR, GAD,
    STE, MTW, OKV, JHW, BCB, AUO, BVS, KLS, AIK, HYW, RUQ, TTA, LGC; LMT and
    BHL returned nothing.
- **Other guides:** using (judges, climbing gym route setters, offshore oil
  rig workers, DJs, sonographers, wind turbine technicians, cable
  installers, sound engineers, poker players, catering and banquet staff,
  online tutors, actuaries, butchers, estheticians, florists, massage
  therapists, physical therapists, machinists, carpenters, flight
  instructors, meteorologists, brewery workers); seasonal (gifts for a
  widowed parent, close friend, caregiver, stepparent, librarian; Christmas
  Eve candlelight service, caroling, assembling gifts on Christmas Eve;
  baseboard heat, airport layover, parked car with the heat on, first snow
  day, ceiling fan, air purifier, hair dryer, humidity forecast); choosing
  (headaches from screens, preservatives, eye twitching, dark circles,
  blurry vision, dry some days not others, makeup, sitting by a window, dry
  lately, moving to a dry climate, basement, sunny winter days, stress,
  oily feel, couples sharing, dropped bottle, hospital room, dentist);
  ordering (unrecognized charge, late at night, roommate, card name vs ship
  name, two orders, slow connection, parent without email, splitting a gift
  with siblings); shipping (office closed for holidays, college winter
  break, gated community, mobile home park); returns (gift after Christmas,
  order you didn't place, opened one return the rest, exchanges); label
  ("changes in your vision", Celsius and Fahrenheit, keeping the box, "eye
  pain"); formula (oil-based drops, steroids, active vs inactive, alcohol).
- **10 strongest search phrases used:** dry eye relief <city> (20 cities),
  do eye drops help with blurry vision, can eye drops help with eye
  twitching, why do eye drops have preservatives, do eye drops have
  steroids in them, do eye drops contain alcohol, why have my eyes been so
  dry lately, can couples use the same eye drops, can eye drops help with
  headaches from screens, christmas gifts for a widowed parent.
- **Skipped, and why (already answered; writers swapped in-category):**
  rock climbers, power line workers, restaurant servers, call-center
  workers, stargazers, forced-air heat, car heater, clocks falling back,
  grandkids' gifts, coworker gifts, holiday open house, hotel room, purse,
  dilation (an existing FAQ), bottle life, "apply 1 drop", time of day,
  blurry after drops, makeup order, shower, crying, try drops before a
  doctor, what to look for when buying, what drops feel like working,
  refund to a canceled card, held packages, storage temperature. "Best
  friend" fails the banned-word scan, so "close friend". Not attempted for
  lack of site facts: PO boxes, Apple Pay or debit, statement name,
  signature on delivery.
- **Fixed in review (11 read end to end):** steroids (an awkward
  {doNotUse} sentence), eye pain (cut a contact-lens instruction and an odd
  "reviewed summary" phrase), Eagle Pass (cut "climbs well past 86°F within
  an hour"; reworded the {doNotUse} line). Also read: twitching, dark
  circles, Harlingen, blurry vision, widowed parent, Cambridge, stress,
  alcohol. During writing, B and E collided on an identical FAQ about
  moving; both swapped topics, and E fixed a "treat" in the librarian gift
  guide.
- **For a human look:** general-knowledge lines writers flagged: hurricane
  season peaking in September (Harlingen), Roseburg on I-5 between Eugene
  and Medford, Stephenville in Erath County, nearby towns named in shipping
  lines, steroid eye drops being prescription medicines, glycerol and
  caprylyl glycol not being drinking alcohol, "the site doesn't sell gift
  cards" (no gift-card code found).
- **Checks:** `npx vitest run` failed only on a timeout: the five-word
  similarity test took over the default 5 s under the full parallel suite.
  It passes alone and the full suite passes 651/651 with
  `--testTimeout=60000`. The test file was not edited; someone should
  decide whether to give that test its own timeout, since it grows daily.
  `npm run build` passed in 66 s locally; `tsc --noEmit` clean.
- **Deploy:**
  - Commit b19d27c built on Vercel in about 3 minutes (Ready).
  - `guides-verify-live`: 100/100 OK.
  - Pruning: removed quell-k52z599zd with `--safe --confirm-name`, leaving 3
    (live quell-ihe8s8zrd + quell-k2mgz2ak9 + quell-lw0ml1ohv).
    quelldrop.com 200.
  - *(This entry was written after the push and is committed with the next
    run.)*

---

## 2026-11-24 — fourteenth daily run

- **Started 11:01 local**; no lock was present.
- **Published: 100 guides + 0 city pages = 100.**
  - By category: local 20, using 16, seasonal 15, choosing 15, ordering 12,
    formula 6, label 6, returns 5, shipping 5.
  - Totals after this run: 1,416 guides (1,277 from the daily job).
- **City pages:** ramp finished 11-15; nothing to add.
- **Local guides (20), new station method:** FAA-code lookups mostly return
  nothing in ACIS now, so stations came from ACIS MultiStnData by state
  (`.daily-job/acis-state.sh <ST>` → `acis1124/list-<ST>.txt`, every
  station with full 1991–2020 normals), matched to uncovered city pages by
  station name (`.daily-job/match.cjs`). Raw per-station JSON with lows in
  `.daily-job/acis1124/<GHCN id>.json` (`acis2.sh`). Used: San Marcos
  (USC00417983), Kerrville (3 NNE), Beaumont (Beaumont City), Nacogdoches,
  Sherman, Big Spring (USW00023041), Fort Collins, Boulder, Greeley (UNC),
  Chico (University Farm), Monterey (Peninsula AP), South Lake Tahoe (AP),
  Paso Robles (Municipal AP), Ocala, Crestview (AP), Homestead (Gen
  Aviation AP), Sierra Vista, Boone (1 SE), Durham, Shelby (2 NW).
  - **Matched with normals, not yet used** (from today's lists for TX, FL,
    AZ, CA, NC, CO): Richardson, Edinburg, Georgetown, Baytown, Burleson,
    Grapevine, Waxahachie, Weslaco, Cleburne, Greenville TX, Alvin, Paris
    TX, Marshall TX, Terrell, Boerne; Hollywood FL, Palm Bay, Lakeland,
    Palm Coast, Kissimmee, Miami Beach, Palm Beach Gardens, Bradenton,
    Fort Pierce, Titusville, DeLand, Plant City, Leesburg, Venice,
    Jacksonville Beach; Tempe, Casa Grande, Lake Havasu City, Bullhead
    City; Anaheim, Irvine, Santa Ana, Fremont, Oceanside, Palmdale,
    Victorville, Torrance, Pasadena CA, Vallejo, Fairfield, Berkeley,
    Vacaville, Burbank, El Cajon, Palm Springs, Redlands, Davis, Hanford,
    Gilroy, Petaluma; Cary, High Point, Concord NC, Greenville NC, Chapel
    Hill, Burlington NC, Wilson, Salisbury, Statesville; Lakewood CO,
    Longmont, Loveland, Castle Rock, Montrose. Check neighbors first.
- **Non-local:** the inventory is now so dense that writers swapped about
  half of the assigned non-local topics for untaken ones in the same
  category. Written: using (pharmacy technicians, medical coders, baristas,
  makeup artists, opticians, event planners, grocery cashiers, hospital
  chaplains, pest control technicians, locksmiths, crossword solvers,
  journalists, movers, shuttle drivers, calligraphy, upholsterers);
  seasonal (splitting firewood, hayride/sleigh ride, aging parent living
  alone, Black Friday trips, hanging Christmas lights, flight attendant
  gifts, frying a turkey, empty nesters, raking leaves, Turkey Trot, in-laws
  you don't know well, walking the dog in winter, cold tailgate, holiday
  craft fair, home cook gifts); choosing (dry when I close them, when sick,
  after being outside, once a day, keeping eyes from drying out, windy days,
  afternoon, computer but not TV, before or after going out in the cold,
  after 28 days, wrong eye, dark mode, warm drops, choosing for someone
  else, rest or drops); ordering (in-laws, Thanksgiving weekend, tablet,
  church or club, household, order total before paying, away from home,
  neighbor, which email, delivery date, elderly neighbor, adult child);
  shipping (senior living, tracking not updating, delivered to a neighbor,
  yourself at someone else's house, Thanksgiving weekend); returns (box
  arrives open, calling for someone else, missing bottle, opened and didn't
  like it, gift arrives damaged); formula (emu and mineral oil, hyaluronic
  acid, parabens, homeopathic, oil-free, antihistamine); label (ask a
  doctor, worsens or persists, taking the label to a visit, 3 times a day on
  nights, caregiver, going over a label with an aging parent).
- **10 strongest search phrases used:** dry eye relief <city> (20 cities),
  why do my eyes feel dry when i close them, why do my eyes feel dry when
  i'm sick, what happens if you use eye drops after 28 days, is it okay to
  use eye drops once a day, christmas gifts for an aging parent who lives
  alone, is there hyaluronic acid in eye drops, does dark mode help dry
  eyes, can you use warm eye drops, black friday shopping.
- **Skipped as already answered (don't assign again):** lab technicians,
  stock traders, video editors, HVAC technicians, insurance adjusters, home
  health aides, birdwatchers, rideshare drivers, quilters, tax preparers;
  Thanksgiving parade, ice skating rink, Christmas tree farm, deer/hunting,
  hot oven, new retiree, garage workshop, nurse gifts, book-lover gifts,
  year-end FSA; every day, before bed, nap, blink, glasses (all angles),
  blue light, fasting, wake up, tired, evening, after opening, ears/nose,
  how long before a doctor; business orders for employees, another state,
  spouse's card, coworker; vacation rental, rural address, freeze in transit,
  holiday address; wrong address, wrong number of bottles, who to call;
  fragrance/dye, how many ingredients, animal ingredients, lubricant vs
  emollient; "for use in the eyes only", egg or bird allergies, protectant,
  keep out of reach.
- **Fixed in review (14 read end to end):** Big Spring (cut two sentences
  inferring dry air from low precipitation), homeopathic (doubled period
  after {emuOil}; used the label's spelling of the Terminalia inactive).
  Also read: San Marcos, Beaumont, Boone, sick, delivery date (checked
  /terms "Delivery estimates are estimates"), antihistamine, aging parent
  gifts, chaplains, 28 days, hyaluronic acid, box arrives open (checked
  /terms "replace it at no charge"), Turkey Trot. During writing, A, D and
  E all drafted a Turkey Trot guide; only D's was kept.
- **For a human look:** Boone called a college town with nearby ski slopes
  and Blowing Rock; Beaumont names Nederland and Lumberton; Sierra Vista
  names Huachuca City; Paso Robles names Templeton and Atascadero; the
  antihistamine guide says the Uses line doesn't mention itching (true of
  the Uses line, though the site's RELIEVES list includes itching).
- **Checks:** full `npx vitest run --testTimeout=60000` 651/651; `npm run
  build` 83 s locally; `tsc --noEmit` clean.
- **Deploy:**
  - Commit 60c0a32 built on Vercel in about 2.5 minutes (Ready).
  - `guides-verify-live`: 100/100 OK.
  - Pruning: removed quell-lw0ml1ohv with `--safe --confirm-name`, leaving 3
    (live quell-m1yi93rz4 + quell-ihe8s8zrd + quell-k2mgz2ak9).
    quelldrop.com 200.
  - *(This entry was written after the push and is committed with the next
    run.)*

---

## 2026-11-25 — fifteenth daily run

- **Started 11:10 local**; no lock was present.
- **Published: 100 guides + 0 city pages = 100.**
  - By category: local 20, using 16, seasonal 15, choosing 15, ordering 12,
    formula 6, label 6, returns 5, shipping 5.
  - Totals after this run: 1,516 guides (1,377 from the daily job).
- **City pages:** ramp finished 11-15; nothing to add.
- **Local guides (20)**, stations picked from yesterday's "matched with
  normals, not yet used" list; raw ACIS JSON (with lows) in
  `.daily-job/acis1125/<SID>.json`, city lists `local-<letter>-1125.txt`:
  Georgetown TX (Georgetown Lake), Weslaco TX, Paris TX, Marshall TX,
  Boerne TX (links the San Antonio guide and page), Lakeland FL (Lakeland
  2), Palm Coast FL (6NE), Titusville FL, Venice FL, Palmdale CA (AP), Palm
  Springs CA (ASOS), Davis CA (2 WSW Exp Farm), Gilroy CA, Lake Havasu City
  AZ, Casa Grande AZ, Montrose CO (Regional AP), Castle Rock CO, Wilson NC
  (3 SW), Statesville NC (2 NNE), Salisbury NC.
  - **Still matched with normals, not yet used:** Richardson, Edinburg,
    Baytown, Burleson, Grapevine, Waxahachie, Cleburne, Greenville TX,
    Alvin, Terrell; Hollywood FL, Palm Bay, Kissimmee, Miami Beach, Palm
    Beach Gardens, Bradenton, Fort Pierce, DeLand, Plant City, Leesburg,
    Jacksonville Beach; Tempe, Bullhead City; Anaheim, Irvine, Santa Ana,
    Fremont, Oceanside, Victorville, Torrance, Pasadena CA, Vallejo,
    Fairfield, Berkeley, Vacaville, Burbank, El Cajon, Redlands, Hanford;
    Cary, High Point, Concord NC, Greenville NC, Chapel Hill, Burlington NC;
    Lakewood CO, Longmont, Loveland. After that, run acis-state.sh for new
    states (none outside TX, FL, AZ, CA, NC, CO has been listed yet).
- **Non-local written:** using (snowboarders, ski instructors, snowcat
  operators, zookeepers, tour guides, port and dock workers, field
  geologists, archaeologists, vineyard workers in winter, greenhouse
  workers, tailors and seamstresses, phlebotomists, respiratory therapists,
  kennel staff, stable hands and farriers, Christmas tree lot workers);
  seasonal (gifts for a boyfriend, girlfriend, someone who has everything,
  an adult grandchild, a personal trainer; Christmas morning, driving home
  after Thanksgiving, tree lighting, outdoor bowl game, office
  Friendsgiving potluck, new video game over Christmas break, cleaning
  before holiday guests, volunteering at a holiday meal, New Year's Day
  polar plunge, walking in a Christmas parade); choosing (bad to use often,
  how often, expired, do drops actually help, scratched eye, swollen
  eyelid, tight, cold, scratchy, what drops are good for dry eyes, gentle
  enough for daily use, what to buy at the store, considered medication,
  make your eyes water, supposed to be thick); ordering (boyfriend or
  girlfriend, did my order go through, coworker, without a doctor's note,
  for a friend, public Wi-Fi, where to buy preservative-free online, out of
  stock, HSA after switching to a PPO, two people one email, insurance,
  card security code); shipping (ski resort, care-of address, duplex or
  back unit, "label created", "out for delivery"); returns (canceled trip,
  allergic, arrived too late, parent can't use them, partial refund);
  formula (lanolin, propylene glycol or boric acid, mineral oil in your
  eyes, plant oils, milk in milky drops, main ingredient); label ("any
  surface", as needed, check before first use, gift recipients, how to
  pronounce, comparing two labels).
- **10 strongest search phrases used:** dry eye relief <city> (20 cities),
  is it bad to use eye drops often, how often should you use eye drops, is
  it bad to use expired eye drops, does insurance cover eye drops, where
  can i buy preservative free eye drops online, what eye drops are good for
  dry eyes, christmas gifts for boyfriend, christmas gifts for girlfriend,
  why do my eyes feel scratchy.
- **Skipped as already answered (don't assign again):** potters, church
  musicians, coach gifts, snowshoeing, winter bonfire, Friendsgiving at
  home, gritty, after crying, tired-looking, wind, burn/sting, cold
  storage, Thanksgiving Day ordering, work address shipping, hospital
  shipping, gift returns after Christmas, missing bottle, refund to a
  canceled card, "temporary relief", "Purpose", polysorbate 80 and
  glycerin angles (about ten guides), emu oil and manuka honey, "regularly".
  Left out for lack of site facts: Puerto Rico/territory shipping, PayPal,
  foreign cards, phone payment.
- **Collisions during writing:** writers C/A/D/E collided on order-for-a-
  friend, Christmas Day ordering, castor oil, doctor-said-stop refunds,
  puffy eyes and "check a new bottle"; each was resolved before the end
  (one copy kept, the others swapped).
- **Fixed in review (11 read end to end):** B's file printed "{stopUse}."
  in 18 places (the token already ends in a period, so pages showed "72
  hours.."); expired drops (cut an unverified line about carton printing);
  Lake Havasu City (cut "one of the driest places you can live beside a
  big lake" and "winter residents fill the town"; fixed "mid 60s" to "low
  60s"); plant oils ("only ingredient with oil in its name" was false: now
  "only inactive ingredient"). Also read: scratched eye, swollen eyelid
  (both defer to a doctor throughout), HSA after a PPO switch, Boerne,
  allergic returns, considered medication, insurance, boyfriend gifts,
  Weslaco.
- **For a human look:** nearby towns named without an official check
  (Hallsville and Jefferson near Marshall, Nokomis and Englewood near
  Venice, Sedalia and Larkspur near Castle Rock); TSA 3.4-ounce rule stated
  from knowledge in two guides; HSA-after-PPO reasoning rests on how Pub
  969 is structured rather than one explicit sentence; ingredient
  pronunciations from general knowledge; the kennel guide gives Poison
  Control's 1-800-222-1222 (already on the site).
- **Checks:** full `npx vitest run --testTimeout=60000` 651/651; `npm run
  build` 101 s locally; `tsc --noEmit` clean.
- **Deploy:**
  - Commit f76b86b built on Vercel in about 2 minutes (Ready).
  - `guides-verify-live`: 100/100 OK.
  - Pruning: removed quell-k2mgz2ak9 with `--safe --confirm-name`, leaving 3
    (live quell-otrcwovzq + quell-m1yi93rz4 + quell-ihe8s8zrd).
    quelldrop.com 200.
  - *(This entry was written after the push and is committed with the next
    run.)*

---

## 2026-11-27 — sixteenth daily run

- **Started 14:43 local** (later than the 11 a.m. slot); no lock was
  present. **No run happened on 2026-11-26** (Thanksgiving): there is no
  11-26 file and no log entry, so that day has 0 pages.
- **Published: 100 guides + 0 city pages = 100.**
  - By category: local 20, using 16, seasonal 15, choosing 13, ordering 13,
    formula 6, label 6, shipping 6, returns 5.
  - Totals after this run: 1,616 guides (1,477 from the daily job).
- **City pages:** ramp finished 11-15; nothing to add.
- **Local guides (20).** Three come straight from Search Console export 2
  (searched "dry eye treatment <city>"): Christiansburg VA (Christiansburg
  coop USC00441692), Watauga TX (Fort Worth Alliance AP), Bonney Lake WA
  (Buckley 1 NE). The other 17 come from the "matched with normals, not yet
  used" list: Richardson, Edinburg, Baytown, Burleson, Waxahachie,
  Greenville TX (KGVL Radio); Hollywood FL, Palm Bay, Kissimmee (Kissimmee
  2), Bradenton (5 ESE); Tempe (ASU); Anaheim, Fremont, Redlands; Cary,
  High Point; Longmont (2 ESE). Raw ACIS JSON in `.daily-job/acis1127/`,
  city lists `local-<letter>-1127.txt`. VA and WA station lists were added
  as `acis1124/list-VA.txt` and `list-WA.txt`.
  - **Search Console cities still without a guide:** Briargate and Cordera
    (covered inside the strengthened Colorado Springs guide instead),
    Buckhead (Atlanta), Ocean View (ambiguous; skipped). Every other city on
    its two lists now has a local guide.
  - **Still matched with normals, not yet used:** Grapevine, Cleburne,
    Alvin, Terrell TX; Miami Beach, Palm Beach Gardens, Fort Pierce, DeLand,
    Plant City, Leesburg, Jacksonville Beach FL; Bullhead City AZ; Irvine,
    Santa Ana, Oceanside, Victorville, Torrance, Pasadena, Vallejo,
    Fairfield, Berkeley, Vacaville, Burbank, El Cajon, Hanford CA; Concord,
    Greenville, Chapel Hill, Burlington NC; Lakewood, Loveland CO. Then run
    acis-state.sh for new states (VA and WA lists now exist).
- **STRENGTHENED (the first time this was done):**
  - `dry-itchy-eyes-in-winter`: new first paragraph for "how to keep eyes
    from drying out in winter", sections "Winter dry eye symptoms to notice"
    and "How to relieve dry eyes in winter, through the day", 2 FAQs (6 now).
  - `dry-eye-relief-in-niagara-falls`: relief-first opening naming
    optometrists and ophthalmologists, sections on finding an eye doctor
    there and getting the most from an appointment, 2 FAQs (6 now).
  - `why-can-i-taste-eye-drops`: opening answers "can you taste eye drops
    in your mouth", sections on the weird taste and on tasting right away,
    later or not at all, 2 FAQs (6 now).
  - `what-are-lubricating-eye-drops` (featured.ts): opening names "lubricant
    eye drops" and their uses, 3 new sections (uses; lubricant vs.
    lubricating; eye drops and lubricants), 3 FAQs (it had none); one em
    dash replaced with a colon.
  - `dry-eyes-in-colorado-springs`: new opening naming Briargate and
    Cordera, sections for those neighborhoods, home relief and the eye
    doctor visit, 2 FAQs (6 now). No new numbers.
  - Also fixed 11 doubled periods after `{stopUse}` in 2026-11-12-a.ts
    (pages printed "72 hours.."). No guide file has any left.
  - Don't strengthen these five again before 2026-12-11. Next candidates
    from export 2: dry-eye-relief-in-camarillo, dry-eye-relief-beverly-hills,
    eye-drops-for-itchy-eyes, do-eye-drops-expire,
    what-eye-drops-can-i-buy-without-a-prescription.
- **Non-local written:** using (hockey players, dancers, TV news and
  broadcast crews, beekeepers, service members in the field, valet
  attendants, poultry farm workers, driving with the top down, combine and
  tractor operators, distillery workers, window washers, solar installers,
  concrete and masonry workers, art restorers, orchestra musicians, sim
  racing and flight sims); seasonal (gifts for a welder, chef, pharmacist,
  sailor or boater, scientist, artist or painter, therapist, roommate,
  mentor; hotel room over the holidays, holiday movie marathon, holiday
  basketball tournament, Nutcracker performance, mountain driving in
  winter, live nativity); choosing (dry after screens, after hot yoga,
  after skiing; normal to blink a lot, squint in the sun, keep eyes open
  too long; OTC vs. prescription, daytime vs. nighttime, dry eye drops vs.
  regular; what to look for on a budget, somewhere hot; before an MRI,
  before allergy testing); ordering (suspected-fraud decline, virtual card
  numbers, card blocked online, Christmas Day ordering, wait for Cyber
  Monday, Christmas shipping cutoff, last week of December FSA, FSA for a
  gift, stocking up with FSA, which email is the FSA receipt, HSA vs. FSA
  itemized receipt, bought from a fake site, free-trial offers); shipping
  (fraternity or sorority house, "in transit", package lockbox, new
  construction home, December holiday rush, marina or liveaboard); returns
  (Black Friday purchase, doctor says stop, bought the wrong drops, closing
  your account, after a loved one passes away); formula (polysorbate 80
  pharmacist questions, emollient drops vs. creams, light mineral oil
  share, ingredients to avoid, how often glycerin drops, what else is in
  preservative-free drops); label (used before reading the warnings, Drug
  Facts before you buy, doctor's directions differ, label rubbed off, what
  TM means, lost the box).
- **10 strongest search phrases used:** dry eye treatment christiansburg,
  dry eye treatment watauga tx, how to prevent dry eyes in winter (answered
  without "prevent"), can you taste eye drops in your mouth, lubricant eye
  drops, dry eye in briargate, card declined suspected fraud, is there a
  christmas shipping cutoff, can i use eye drops before an mri, what
  ingredients in eye drops should you avoid.
- **Skipped as already answered (don't assign again):** power line workers,
  winter wedding, Christmas caroling, shipping to a hotel, Alaska/Hawaii
  shipping, college dorm shipping, porch theft, "why was my card declined",
  FSA deadline / use-it-or-lose-it / grace period / carryover, receipts
  (three exist), polysorbate 80 safety, light mineral oil (six angles),
  safe online buying / fake sites / counterfeits / social ads / public
  Wi-Fi, before a blood test (the fasting guide covers it), most "X vs. eye
  drops" and "why do my eyes feel dry ..." phrasings. B and E each drafted,
  then removed, the same two topics (temporary work housing; wrong price on
  an order), so neither was published: both are still open.
- **Fixed in review (10 read end to end):** ingredients to avoid (it
  called the label's "Terminalia Chubula" "Terminalia chebula, as printed
  on the panel": cut, now {inactives}; also cut an unsourced line calling
  preservatives a common source of irritation, in body and FAQ). Also
  read: Christmas shipping cutoff (no date promised; checked /terms), MRI
  (defers to the imaging center), glycerin frequency, Watauga, service
  members (no APO/FPO claim), light mineral oil (the half-of-the-others
  ratio checked against DRUG_FACTS), suspected-fraud decline (Authorize.net
  is named on /privacy), Black Friday returns ("contact us within 30 days"
  is the wording in /terms), loved one passes away.
- **For a human look:** Anaheim says Santa Ana winds tend to come in fall
  and winter, and Hollywood gives hurricane season as June 1 to November
  30, both from general knowledge; Poison Control 1-800-222-1222 from
  memory (already on the site); Tempe's Town Lake details from tempe.gov;
  the TM vs. registered-mark explanation and the MRI airflow line are
  general knowledge; the FSA guides say Pub 969 doesn't settle order date
  vs. delivery date.
- **Checks:** full `npx vitest run --testTimeout=60000` 651/651; `npm run
  build` 122 s locally; `tsc --noEmit` clean.
- **Deploy:**
  - Commit 7d31e19 built on Vercel in about 2 minutes (Ready). The push
    also carried 5d56f2a and 2788187 (Search Console export 2, PROJECT_STATE
    §60), which had been committed locally on 11-25 but never pushed.
  - `guides-verify-live`: 100/100 OK.
  - Pruning: removed quell-ihe8s8zrd with `--safe --confirm-name`, leaving 3
    (live quell-jv3z7pvi1 + quell-otrcwovzq + quell-m1yi93rz4).
    quelldrop.com 200.
  - *(This entry was written after the push and is committed with the next
    run.)*

---

## 2026-11-28 — seventeenth daily run

- **Started 12:28 local** (later than the 11 a.m. slot); no lock was present.
- **Published: 100 guides + 0 city pages = 100.**
  - By category: local 20, using 16, seasonal 15, choosing 13, ordering 13,
    formula 6, label 6, shipping 6, returns 5.
  - Totals after this run: 1,716 guides (1,577 from the daily job).
- **City pages:** ramp finished 11-15; nothing to add.
- **Local guides (20)**, all from the "matched with normals, not yet used"
  list: Grapevine (Grapevine Dam), Cleburne, Alvin, Terrell (Municipal AP)
  TX; Miami Beach, Palm Beach Gardens, Fort Pierce (St. Lucie County Intl
  AP), DeLand (1 SSE), Plant City FL; Bullhead City AZ; Irvine (Irvine
  Ranch), Santa Ana (John Wayne AP), Oceanside (Municipal AP), Victorville,
  Torrance (Airport), Pasadena, Berkeley CA; Concord, Chapel Hill (Williams
  AP) NC; Loveland (2N) CO. Raw ACIS JSON (with mint) in
  `.daily-job/acis1128/`, city lists `local-<letter>-1128.txt`.
  - **Still matched with normals, not yet used:** Leesburg, Jacksonville
    Beach FL; Vallejo, Fairfield, Vacaville, Burbank, El Cajon, Hanford CA;
    Greenville, Burlington NC; Lakewood CO. After those, run acis-state.sh
    for new states.
  - **Search Console cities still without a guide:** Briargate and Cordera
    (inside the Colorado Springs guide), Buckhead (Atlanta), Ocean View
    (ambiguous).
- **STRENGTHENED (5):**
  - `dry-eye-relief-in-camarillo` (11-12-a): opening for "dry eye relief
    camarillo"; sections on finding help there, dryness that keeps coming
    back, what to bring to an appointment; 2 FAQs (6 now).
  - `dry-eye-relief-beverly-hills` (11-12-d): opening for "eye drops beverly
    hills"; sections on the label's irritation lines and buying OTC drops
    there; 2 FAQs (6 now); fixed a sentence that implied the label covers
    itching.
  - `eye-drops-for-itchy-eyes` (choosing.ts): new opening for "eye drop for
    itchy eyes"; sections on why dry eyes itch, what to read on a label,
    signs it may be something else; 3 FAQs (it had none). 772 words.
  - `do-eye-drops-expire` (label.ts): new opening; sections on unopened
    bottles, "after 30 days" (the label has no such line) and expired
    drops; 3 FAQs (it had none). 193 to 655 words.
  - `what-eye-drops-can-i-buy-without-a-prescription` (11-11-e): opening on
    what OTC drops are; sections on what OTC means, what to compare, where
    to buy; 2 FAQs (5 now).
  - Don't strengthen these before 2026-12-12. Next candidates from export
    2: is-it-normal-for-vision-to-blur-after-eye-drops (27, pos 17: check
    the rule, it may be under 20), dry-eyes-from-lack-of-sleep (22, 35),
    dry-eye-relief-san-luis-obispo (22, 51), dry-eye-relief-milford-ct (20,
    49), dry-eye-relief-sandy-springs-ga (20, 50), dry-eye-relief-honolulu-hi
    (19, 34), dry-eye-relief-in-chaska (19, 43),
    what-to-do-for-dry-eyes-besides-eye-drops (19, 67).
- **10 strongest search phrases used:** dry eye relief camarillo, eye drops
  beverly hills, eye drop for itchy eyes, do eye drops expire, otc eye
  drops, what payment methods does quell accept, eye drops without
  chemicals, what is eye drop suspension, hairspray in eyes what to do,
  does quell contain edta.
- **Skipped as already answered (don't assign again):** holiday lights tour
  by car, radiator apartment, late Christmas Eve, airport layover, December
  houseguests, presentation/public speaking, jigsaw puzzle, son- and
  daughter-in-law gifts, gifts for someone who has everything, New Year's
  Eve party, Christmas tree lot or farm, airport ramp workers, prepaid
  Visa, polysorbate as lubricant, castor oil, "after an eye exam",
  "after waking up". Sales tax dropped (the code sends no tax line, but
  whether a buyer owes tax is state law; a public "no tax" page is
  Phillip's call). Collisions resolved between writers: jury duty (D kept),
  new gadgets on Christmas (dropped), car wash (E kept), delivery exception
  (D kept), gift to yourself or them (E kept), temporary work address (C
  kept).
- **Removed in review and replaced:** `can-you-make-manuka-honey-eye-drops-at-home`
  (home-remedy angle is on the skip list even when cautionary) replaced by
  `eye-drops-without-chemicals-what-that-means`;
  `drug-facts-vs-supplement-facts-on-eye-products` (supplements are off
  limits) replaced by `eye-drop-suspension-vs-solution-on-the-label`.
- **Fixed in review (11 read end to end):** contacts guide (a garbled
  "The panel also says: If this product changes color." now introduces
  {doNotUse} properly; the guide gives no lens directions, only "ask your
  eye doctor"); hairspray (removed a contact-lens step and a "stings more
  than it harms" claim); "what happens if you don't use drops" (cut an
  invented missed-dose rule). Also read: Grapevine, Torrance, payment
  methods, EDTA, Giving Tuesday charity, and the two replacements via their
  writers' reports.
- **For a human look:** Camarillo still has an old "drink water" tip
  (hydration tips were banned later; left as is); Torrance "reaches the
  Pacific on its western edge" and Pasadena "below the San Gabriel
  Mountains" are general knowledge; EDTA's other label names are general
  chemistry; the payment guide says the payment page asks for card,
  security code and billing address (from checkout settings) and makes no
  card-brand or debit claim; Poison Control 1-800-222-1222 from memory
  (already on the site).
- **Checks:** full `npx vitest run --testTimeout=60000` 651/651; `npm run
  build` 134 s first time, 96 s after the replacements; `tsc --noEmit`
  clean.
- **Deploy:**
  - Commit 3f0f668 built on Vercel in about 2 minutes (Ready).
  - `guides-verify-live`: 100/100 OK.
  - Pruning: removed quell-m1yi93rz4 with `--safe --confirm-name`, leaving 3
    (live quell-1etrcbj92 + quell-jv3z7pvi1 + quell-otrcwovzq).
    quelldrop.com 200.
  - *(This entry was written after the push and is committed with the next
    run.)*

---

## 2026-11-29 — eighteenth daily run (the old 100-a-day task)

- **Started 16:16 local**; no lock was present.
- **CONFLICT, needs Phillip:** commit bb36b9f (another session, 16:20 today)
  records that Phillip lowered the daily job to **20 guides a day from
  2026-11-29**, under a new scheduled task "Quell — 20 SEO pages a day". This
  run was the old `quell-daily-seo-guides` task (100 a day), which still
  fired. It didn't see bb36b9f until after the push, so 100 went live today.
  The old task was not touched (scheduled jobs are Phillip's). If both tasks
  stay enabled, tomorrow will publish 100 + 20.
  - **Phillip's answer (same day): keep all 100.** Nothing was removed.
  - The push also carried 6344b98 (another session's local commit: the
    similarity test gets a 3-minute timeout, threshold unchanged).
- **Published: 100 guides + 0 city pages = 100.**
  - By category: local 20, using 16, seasonal 15, choosing 13, ordering 13,
    formula 6, label 6, shipping 6, returns 5.
  - Totals after this run: 1,816 guides (1,677 from the daily job).
- **City pages:** ramp finished 11-15; nothing to add.
- **Local guides (20):** the 11 left on 11-28's matched list (Leesburg,
  Jacksonville Beach FL; Vallejo, Fairfield, Vacaville, Burbank, El Cajon,
  Hanford CA; Greenville, Burlington NC; Lakewood CO) plus 9 from new state
  fetches (Sparks NV; New Brunswick NJ; Ithaca, Saratoga Springs, Watertown
  NY; Norman, Enid, Muskogee OK; Bountiful UT). Raw ACIS JSON in
  `.daily-job/acis1129/`, state lists `acis1129/list-{NV,NJ,NY,UT,OK}.txt`,
  uncovered-city list `.daily-job/uncovered-1129.json` (1,299 city pages
  still without a local guide, largest first: Mesa, Henderson, Jersey City,
  Plano, Gilbert, Chandler...; these lacked a name-matched station).
  - **Matched with normals, not yet used:** Spanish Fork, Orem, Tooele,
    Pleasant Grove, Brigham City UT; Troy, Middletown, North Tonawanda,
    Jamestown, Auburn, Lockport NY; Plainfield, Millville NJ; Bartlesville,
    Ardmore, Ponca City, Duncan, Durant, Claremore, El Reno OK. (Check
    precipitation "0.0" stations: some are missing data, not dry.)
- **STRENGTHENED (5):**
  - `dry-eyes-from-lack-of-sleep` (11-11-d): opening for "can lack of
    sleep cause dry eyes"; sections on fixing it after a short night, dry
    eyes when sleeping, dryness keeping you awake; 2 FAQs (6 now).
  - `dry-eye-relief-san-luis-obispo` (11-12-b): opening for "dry eye relief
    san luis obispo"; sections on chronic dryness and finding a dry eye
    doctor there; 2 FAQs (6 now).
  - `dry-eye-relief-milford-ct` (11-12-d): opening for relief in Milford;
    sections on finding a dry eye doctor, what to bring, what to ask; 2
    FAQs (6 now).
  - `dry-eye-relief-sandy-springs-ga` (11-12-c): opening names City Springs
    (confirmed on citysprings.com); sections on City Springs evenings,
    finding a doctor, what to bring; 2 FAQs (5 now).
  - `dry-eye-relief-honolulu-hi` (11-14-b): opening names Oahu; sections on
    finding a dry eye specialist on Oahu and what to bring; 1 FAQ (5 now).
  - Don't strengthen these before 2026-12-13. Remaining export-2
    candidates: dry-eye-relief-in-chaska (19, 43),
    what-to-do-for-dry-eyes-besides-eye-drops (19, 67),
    why-are-my-eyes-dry-and-burning (17, 76),
    mineral-oil-eye-drops-side-effects (16, 32), dry-eyes-in-reno (15, 41),
    dry-eyes-when-driving-in-winter (15, 66).
- **Also corrected:** `what-happens-if-you-dont-finish-checkout` (11-20-b)
  still said one cart email "ever"; since 11-21 the code sends up to two.
  Description, opening, section and FAQ now match `lib/email.ts`.
- **10 strongest search phrases used:** can lack of sleep cause dry eyes,
  dry eye relief san luis obispo, dry eye doctor in milford ct, oahu dry eye
  specialist, dry eyes when tired, dry eyes for days, eye drops what does pf
  mean, glycerin vs carboxymethylcellulose, eye drops without polysorbate 80,
  do hsa purchases go on form 8889.
- **Skipped as already answered (don't assign again):** hotel room in
  winter, indoor ice rink, holiday parade, holiday movie marathon, long
  train ride, New Year's resolution, finals week, candlelight Christmas Eve
  service, crowded mall in December, Cyber Monday screen time, returning
  gifts after Christmas, spam-folder confirmation email,
  store-brand vs name-brand (exists in 11-19-c). Geminid meteor shower
  dropped (no official 2026 peak date found).
- **Still open (writers collided and every copy was deleted):** "Dry eyes
  at a December graduation" and a winter moving-day guide. Neither is
  published; assign once.
- **Removed in review and replaced:** `can-you-make-manuka-honey-eye-drops-at-home`
  (home remedy; same as 11-28) replaced by `is-there-fish-oil-or-omega-3-in-quell`;
  `does-the-eye-drop-label-say-what-age-its-for` (children are a skip
  topic) replaced by `eye-drop-label-lines-to-check-every-time`.
- **Fixed in review (10 read end to end):** CMC comparison (cut unsourced
  "made from cellulose", "the other way round"); DMV vision test (cut "most
  people find their vision settles"); frozen delivery (cut "Quell is mostly
  water", softened who gets a refund); dry eyes for days (the label doesn't
  say when its 72 hours begin; now says so instead of inventing a rule);
  fish oil (cut a "many people take supplements" line and "native to
  Australia"). Also read: unsubscribe (checked sender orders@quelldrop.com
  and the reminder copy in lib/email.ts), which carrier (names none), label
  age (replaced), HSA Form 8889 (quotes Pub 969), Norman OK (snow total
  checked against ACIS).
- **For a human look:** TSA 3.4-ounce figure in a C guide from memory;
  county names (Lake County FL, Pitt County NC, Washoe County NV) are
  general geography; the refund time-zone guide converts {hours} for
  standard time; the unsubscribe guide tells people to reply or call to
  stop the reorder/cart emails (there is no link, per Phillip's choice).
- **Checks:** full `npx vitest run --testTimeout=60000` 651/651; `npm run
  build` 93 s; `tsc --noEmit` clean.
- **Deploy:**
  - Commit ced698f built on Vercel in about 3 minutes (Ready).
  - `guides-verify-live`: 100/100 OK.
  - Pruning: removed quell-jv3z7pvi1 with `--safe --confirm-name`, leaving 3
    (live quell-o3vhhg46l + quell-5lmhsx56x + quell-1etrcbj92).
    quelldrop.com 200.
  - *(This entry was written after the push and is committed with the next
    run.)*

---

## 2026-11-30 — first run at 20 a day

- **Started 15:46 local** (the 11 a.m. run fired late, when the app opened); no lock was present. The scheduled-task list now has one Quell job, "Quell — 20 SEO pages a day", so the 100 + 20 double-run risk from 11-29 is gone.
- **Published: 20 guides + 0 city pages = 20**, two writers (A, B).
  - By category: local 4, ordering 3, shipping 2, returns 1, seasonal 3, choosing 2, using 3, formula 1, label 1.
  - Totals after this run: 1,836 guides.
- **City pages:** ramp finished 11-15; nothing to add.
- **Local guides (4), from the 11-29 matched list:** Spanish Fork UT (Spanish Fork Power House, USC00428119), Troy NY (Troy Lock and Dam, USC00308600; snowfall missing), Plainfield NJ (Plainfield, USC00287079), Bartlesville OK (Bartlesville Municipal AP, USW00003959). Raw JSON in `.daily-job/acis1130/`.
  - **Still matched with normals, not yet used:** Orem (precip missing), Tooele, Pleasant Grove, Brigham City UT; Middletown, North Tonawanda, Jamestown, Auburn, Lockport NY; Millville NJ; Ardmore, Ponca City, Duncan, Durant, Claremore, El Reno OK.
  - Search Console city list: only Briargate/Cordera (inside the Colorado Springs guide), Buckhead and Ocean View remain, as before.
- **New slugs:** A: dry-eye-relief-spanish-fork-ut, dry-eye-relief-troy-ny, is-it-safe-to-buy-opened-or-secondhand-eye-drops, can-i-buy-eye-drops-anonymously, can-i-ship-eye-drops-to-a-school, dry-eyes-at-a-december-graduation, dry-eyes-at-a-holiday-lights-walk, why-do-my-dry-eyes-keep-coming-back, dry-eyes-for-cleanroom-workers, are-lubricant-eye-drops-water-based. B: dry-eye-relief-plainfield-nj, dry-eye-relief-bartlesville-ok, dry-eyes-on-moving-day-in-winter, do-dry-eyes-get-worse-when-the-weather-changes, eye-drop-refund-policies-what-to-check, ordering-eye-drops-online-with-low-vision, forgot-the-apartment-number-on-an-eye-drop-order, dry-eyes-after-a-double-shift, dry-eyes-for-notary-signing-agents, how-to-read-an-eye-drop-prescription-label.
  - The two topics left open on 11-29 (December graduation, winter moving day) are now done.
- **STRENGTHENED (5):** don't strengthen these before 2026-12-14.
  - `dry-eye-relief-in-chaska` (11-12-a): opening for "dry eye relief chaska"; sections on finding a dry eye doctor in Chaska, what to bring, what to ask; 2 FAQs (6 now).
  - `dry-eyes-in-reno` (11-11-c): sections on finding an eye doctor in Reno and "Why is my skin so dry in Reno, too?" (dry air only, skin questions to a pharmacist or dermatologist); 2 FAQs (6 now).
  - `why-are-my-eyes-dry-and-burning` (11-13-d): opening for the exact phrase; sections on burning and watering together, burning after crying, what to tell a doctor; 2 FAQs (6 now).
  - `mineral-oil-eye-drops-side-effects` (11-16-c): opening rewritten from the label; sections "Are mineral oil eye drops safe?" (no safety claim), preservatives, what to tell a pharmacist; 2 FAQs (6 now).
  - `dry-eyes-when-driving-in-winter` (11-11-c): opening answers the driving question first; sections on headlight glare, clean glass, a winter eye kit, relief beyond the car; 2 FAQs (6 now).
  - Export-2 candidates left: what-to-do-for-dry-eyes-besides-eye-drops (19, 67; near the "home remedy" skip, so strengthen only as relief + doctor). After that, wait for Export 3 (about 12-09).
- **10 strongest search phrases used:** dry eye relief chaska, why is my skin so dry in reno, mineral oil eye drops side effects, is mineral oil safe in eye drops, how to relieve dry eyes in winter, eyes dry and burning, why does my dry eye keep coming back, dry eyes weather change, how to read eye drop prescription, can i buy eye drops.
- **Skipped as already answered (don't assign again):** "dry eyes that come and go" (covered by why-do-my-eyes-feel-dry-some-days-and-not-others, 11-23); "should I buy eye drops if I'm not sure what's wrong" (near-duplicate of can-i-use-eye-drops-without-seeing-a-doctor, 11-29); "how to ship eye drops" (can-you-mail-eye-drops). Polysorbate/emollient/lubricant formula seeds are exhausted; "order eye drops online usa" has no searches.
- **Fixed in review (10 read end to end):** burning guide used "next day" twice (delivery-word scan; now "a day later"); anonymous-buying guide said "if you create an account" though registration is closed (removed) and that the phone is "for delivery updates" (now: the shipment needs a contact number, per the checkout route); refund-policy guide said "Quell isn't sold in stores" (softened to "ordered on this site rather than picked up at a counter", matching where-to-buy-quell). Also read: Troy NY, cleanroom workers, secondhand bottles, low vision, apartment number (checked "Apt, suite (optional)" in CartView and terms §7 wording), December graduation, notary signing agents, mineral-oil strengthen (Emollient purpose checked in product-content).
- **For a human look:** the prescription-label guide quotes abbreviations (gtt, OD/OS/OU, BID/TID/QID, QD/QOD, qhs, PRN) from a North Carolina DHHS adult-care-home handout, an official state source but not on the job's usual list; Bartlesville names the Price Tower (NPS record) and Plainfield the Netherwood NJ Transit station, both checked by the writer on official sites.
- **Checks:** full `npx vitest run --testTimeout=60000` 651/651; `npm run build` 111 s (106 s first pass); `tsc --noEmit` clean.
- **Deploy:**
  - Commit 8eac903 built on Vercel in about 2 minutes (Ready).
  - `guides-verify-live`: 20/20 OK.
  - Pruning: removed quell-1etrcbj92 with `--safe --confirm-name`, leaving 3 (live quell-dwtjocast + quell-o3vhhg46l + quell-5lmhsx56x). quelldrop.com 200.
  - *(This entry was written after the push and is committed with the next run.)*

## 2026-11-30 (evening) — positive-framing pass over every guide

- **Phillip:** "make sure we don't say anything bad about Quell or act as though certain people shouldn't use it. only positive SEO." Asked how to handle the egg or bird caution, he chose: keep it where it's quoted as a neutral label line ({warnings}), but never build a title, heading, FAQ, description or opening around who shouldn't use Quell.
- A scan flagged 737 passages in 459 guides; three editors (split by file) rewrote about 250 guides; 3 more lines fixed by hand. Rubric: `.daily-job/positive/rubric.md`.
- **Titles changed (slugs kept):** egg-or-bird-allergy-and-quell → "Egg or bird allergy and Quell’s emu oil"; can-i-return-eye-drops-if-im-allergic → "Ingredient questions after ordering eye drops?"; honey-allergy-and-manuka-honey-eye-drops → "Manuka honey eye drops: questions about honey"; side-effects-of-lubricating-eye-drops → "What a lubricating drop’s label says to check"; mineral-oil-eye-drops-side-effects → "Mineral oil eye drops: reading the Drug Facts"; parent-cant-use-the-eye-drops-i-sent → "Sent eye drops to a parent? How refunds work"; opened Quell guide → "...changed your mind?".
- Removed: "Who should not use Quell eye drops?" FAQs, "skip it / choose a different gift" lines, "read this before ordering, not after", "if it isn't right for you" refund wording (now "if you change your mind"). Kept: label tokens, neutral "the label gives no directions for contact lenses/children/other drops; ask an eye doctor or pharmacist", and see-a-doctor advice for pain, vision changes or something in the eye.
- **Rule added to the daily task's SKILL.md** (skip list + writing rules) and to memory, so future runs follow it.
- Checks: full vitest 651/651, build 79 s, tsc clean.

## 2026-12-01

- **Started 18:14 local**; no lock was present. Two writers (A, B).
- **Published: 20 guides + 0 city pages = 20.**
  - By category: local 4, using 5, ordering 4, seasonal 3, shipping 2, choosing 2.
  - Totals after this run: 1,856 guides.
- **City pages:** ramp finished 11-15; nothing to add.
- **Local guides (4), from the 11-29 matched list:** Tooele UT (TOOELE, USC00428771), Middletown NY (MIDDLETOWN 2 NW, USC00305310; snowfall missing), Millville NJ (Millville Municipal AP, USW00013735; snowfall missing), Ardmore OK (ARDMORE, USC00340292). Raw JSON in `.daily-job/acis1201/`. Millville names Union Lake WMA (NJ Fish & Wildlife); Ardmore names Lake Murray State Park (TravelOK).
  - **Still matched with normals, not yet used:** Orem (precip missing), Pleasant Grove, Brigham City UT; North Tonawanda, Jamestown, Auburn, Lockport NY; Ponca City, Duncan, Durant, Claremore, El Reno OK. After those, refetch new states (uncovered list `.daily-job/uncovered-1129.json`).
- **New slugs:** A: dry-eye-relief-tooele-ut, dry-eye-relief-middletown-ny, dry-eyes-while-snow-tubing, shipping-eye-drops-to-a-fire-station, shipping-eye-drops-to-a-hunting-camp, ordering-eye-drops-during-an-airport-layover, signing-in-to-quell-with-an-emailed-code, dry-eyes-for-maple-syrup-makers, putting-in-eye-drops-in-a-moving-car, why-do-my-eyes-feel-dry-in-the-grocery-store. B: dry-eye-relief-millville-nj, dry-eye-relief-ardmore-ok, using-a-new-fsa-card-for-eye-drops-in-january, can-you-use-a-wellness-stipend-for-eye-drops, dry-eyes-during-a-winter-power-outage, dry-eyes-on-a-dog-sled-ride, dry-eyes-for-ski-resort-snowmaking-crews, dry-eyes-for-cell-tower-climbers, why-are-my-eyes-dry-at-home-but-not-at-work, dry-eyes-for-ice-sculptors.
- **STRENGTHENED (1):** `what-to-do-for-dry-eyes-besides-eye-drops` (11-15-b): opening answers the exact phrase (73 words); sections on dry eyes at night, at work without drops, and with contacts (label silent, ask the fitting eye doctor); 2 FAQs (6 now). Don't strengthen before 2026-12-15. **Export-2 candidates are now used up; wait for Export 3 (about 12-09).**
- **10 strongest search phrases used:** what to do for dry eyes besides eye drops, dry eye relief tooele, dry eye relief millville nj, dry eye relief ardmore ok, can you use fsa card in january, can you use a wellness stipend for eye drops, can i sign in without a password, can you put eye drops in while driving, why are my eyes dry at home but not at work, eyes dry after power comes back on.
- **Skipped as already answered (don't assign again):** wrong shipping address (wrong-shipping-address), be home for delivery (what-if-no-one-is-home-when-eye-drops-arrive), ordering on Christmas Day (exists), HSA after retiring (can-i-use-my-hsa-after-65-for-eye-drops), airport deicing crews (dry-eyes-for-airport-ground-crews), still dry after drops (why-do-my-eyes-still-feel-dry-after-eye-drops), drops after dilation (FAQ in using-eye-drops-before-an-eye-exam), FSA+HSA together, what OTC means, weather vs screen (dry-eyes-from-screens-vs-dry-air), genealogists (dry-eyes-researching-family-history), chimney sweeps (writers collided; neither kept it, so it's open once). **The topic space is very saturated:** grep `.daily-job/slugs.txt` for every candidate before assigning; most obvious buying and job topics now exist.
- **Fixed in review (10 read end to end):** wellness stipend and FSA-card guides said the confirmation email shows "the date" (it shows order number and items; the email's sent date carries the day; checked lib/email.ts); fire-station guide said a crushed box alone gets a replacement (now damaged or leaking bottle, broken seal, wrong order); maple guide said syrup is "far hotter" than boiling water (now "boils at a higher temperature"); power-outage guide cut an unsourced claim about unscented candles. Sign-in guide checked against signin-code.ts (10 minutes, 5 tries), auth-mail-guard.ts (per-inbox daily cap) and the button labels in AuthForm/CodeSignInForm. Also read: Tooele, Ardmore, Millville, airport layover, moving car.
- **For a human look:** the sign-in guide describes a feature shipped today (§62); if codes, limits or button labels change, update it. The layover guide repeats the 3.4-ounce TSA figure other guides use.
- **Checks:** full `npx vitest run --testTimeout=60000` 660/660; `npm run build` 148 s; `tsc --noEmit` clean.
- **Deploy:**
  - Commit 9a34da9 (the push also carried 42f5c4c, the §62 PROJECT_STATE note) built on Vercel in about 2 minutes (Ready).
  - `guides-verify-live`: first pass 19/20 (shipping-eye-drops-to-a-hunting-camp 404, a cache miss; 200 a minute later); second pass 20/20 OK.
  - Pruning: removed quell-q687ajp6e, quell-dwtjocast, quell-o3vhhg46l with `--safe --confirm-name`, leaving 3 (live quell-opm03plkg + quell-j3qp5psk2 + quell-cp0ls7p0l). quelldrop.com 200.
  - *(This entry was written after the push and is committed with the next run.)*

## 2026-12-02

- **Started 12:31 local**; no lock was present. Two writers (A, B).
- **Published: 20 guides + 0 city pages = 20.**
  - By category: local 6, ordering 4, seasonal 5, using 5.
  - Totals after this run: 1,876 guides.
- **City pages:** ramp finished 11-15; nothing to add.
- **Local guides (6), from the 11-29 matched list:** Pleasant Grove UT (PLEASANT GROVE, USC00426919), Brigham City UT (BRIGHAM CITY WASTE PLANT, USC00420928), North Tonawanda NY (NORTH TONAWANDA, USC00306047), Jamestown NY (JAMESTOWN 4 ENE, USC00304207), Ponca City OK (PONCA CITY MUNICIPAL AP, USW00013969; snowfall missing), Duncan OK (DUNCAN, USC00342660). Humidity/wind from other stations, each named as a different place (Salt Lake City, Buffalo, Erie PA, Oklahoma City, Tulsa, Wichita Falls TX). Raw JSON in `.daily-job/a1202/` and `.daily-job/b1202/`. Six instead of four because the non-local topic space is nearly used up.
  - **Still matched with normals, not yet used:** Orem (precip missing) UT; Auburn, Lockport NY; Durant, Claremore, El Reno OK. After those, refetch new states (uncovered list `.daily-job/uncovered-1129.json`).
- **New slugs:** A: dry-eye-relief-pleasant-grove-ut, dry-eye-relief-north-tonawanda-ny, dry-eye-relief-duncan-ok, ordering-eye-drops-on-a-library-computer, helping-someone-order-eye-drops-over-the-phone, dry-eyes-during-an-ice-storm, dry-eyes-at-a-kwanzaa-celebration, dry-eyes-during-an-arctic-cold-snap, dry-eyes-for-chimney-sweeps, dry-eyes-for-grain-elevator-workers. B: dry-eye-relief-brigham-city-ut, dry-eye-relief-ponca-city-ok, dry-eye-relief-jamestown-ny, ordering-eye-drops-when-youre-snowed-in, browser-autofill-on-an-eye-drop-order, dry-eyes-on-the-winter-solstice, dry-eyes-at-a-las-posadas-procession, dry-eyes-for-ice-rink-staff, dry-eyes-for-voice-actors, dry-eyes-for-church-media-volunteers.
  - Chimney sweeps (open since 12-01) is now done.
- **STRENGTHENED (0):** Export-2 candidates were used up on 12-01; wait for Export 3 (about 12-09).
- **10 strongest search phrases used:** dry eye relief pleasant grove, dry eye relief brigham city, dry eye relief ponca city, dry eye relief jamestown ny, ordering eye drops on a library computer, browser autofill wrong address, can i order eye drops during a snowstorm, what time is the winter solstice 2026, what are the dates of kwanzaa 2026, dry eyes when sick/when tired (autocomplete check; both exist).
- **Skipped as already answered or unverifiable (don't assign again):** ship to two addresses (can-i-place-two-separate-eye-drop-orders), lab technicians (dry-eyes-for-lab-workers), PO box (no handling in code and carrier rules not verified), debit card and gift note (no site fact to stand on). Autocomplete "dry eyes from glp 1 / tretinoin / when pregnant" skipped (medicines and pregnancy are doctor questions). Explainer topics (inactives, label lines, demulcent, lubricant) are exhausted. **Grep `.daily-job/slugs.txt` before assigning; most job, winter and buying topics now exist.**
- **Fixed in review (10 read end to end: Pleasant Grove, library computer, phone helper, Kwanzaa, grain elevator, Brigham City, snowed in, autofill, solstice, Las Posadas):** `{stopUse}` ends with its own period, so nine "{stopUse}." in file b rendered "hours.."; fixed (no older guide has it). Autofill guide implied a shipped order could be caught and redirected ("the earlier it's raised, the better the chance"); cut, since guides say nothing about changing orders. Kwanzaa guide said "bring a bottle to share" (sharing a bottle); now "as a gift". Phone wording checked against CartView ("For delivery updates, the carrier asks for a number").
- **For a human look:** Kwanzaa dates and customs cite History.com (the official Kwanzaa site gave no dates; Smithsonian and Britannica refused the fetch). Las Posadas cites Visit Albuquerque, NPS Pecos and Visit San Antonio. Solstice time from the US Naval Observatory (20:50 UT, Dec 21, 2026). Grain elevator guide names OSHA's grain-handling page and 29 CFR 1910.272 (OSHA, not the banned 21 CFR). The Kwanzaa guide repeats the 3.4-ounce TSA figure.
- **Checks:** full `npx vitest run --testTimeout=60000` 660/660; `npm run build` 169 s; `tsc --noEmit` clean. Review edits (text only) came after the build; guides.test.ts re-run 54/54.
- **Deploy:**
  - Commit 73fc29a built on Vercel in about 2 minutes (Ready).
  - `guides-verify-live`: 20/20 OK.
  - Pruning: removed quell-cp0ls7p0l with `--safe --confirm-name`, leaving 3 (live quell-ge5homx8l + quell-opm03plkg + quell-j3qp5psk2). quelldrop.com 200.
  - *(This entry was written after the push and is committed with the next run.)*

## 2026-12-03

- **Started 11:40 local**; no lock was present. Two writers (A, B).
- **Published: 20 guides + 0 city pages = 20.**
  - By category: local 4, seasonal 6, using 10. **No ordering/shipping/returns guides today:** every buying, payment, FSA/HSA, address and delivery question checked (Apple Pay/PayPal, run-out period, leaving a job, PO box, spam folder, RV park, leasing office, territories, descriptor and more) is already answered by an existing guide or FAQ, or has no site fact to stand on.
  - Totals after this run: 1,896 guides.
- **City pages:** ramp finished 11-15; nothing to add.
- **Local guides (4), from the 11-29 matched list:** Auburn NY (AUBURN, USC00300321; humidity/wind from Syracuse), Lockport NY (LOCKPORT 2SE, USC00304844; snowfall missing; Buffalo), Durant OK (DURANT, USC00342678; Dallas), Claremore OK (CLAREMORE 2 ENE, USC00341828; snowfall missing; Tulsa). Raw JSON in `.daily-job/a1203/` and `.daily-job/b1203/`.
  - **Still matched, not yet used:** Orem UT (precip missing) and El Reno OK (no city page; would link the state page only). After those, refetch new states (`.daily-job/uncovered-1129.json`).
- **New slugs:** A: dry-eye-relief-auburn-ny, dry-eye-relief-durant-ok, is-dry-eye-worse-in-winter, dry-eyes-watching-the-geminid-meteor-shower, dry-eyes-for-package-sorters-in-peak-season, dry-eyes-for-live-captioners, dry-eyes-doing-embroidery-or-cross-stitch, dry-eyes-for-figure-skaters, dry-eyes-watching-shows-with-subtitles, dry-eyes-doing-diamond-painting. B: dry-eye-relief-lockport-ny, dry-eye-relief-claremore-ok, dry-eyes-lighting-hanukkah-candles, does-wind-chill-dry-out-your-eyes, dry-eyes-on-a-christmas-bird-count, are-dry-eyes-seasonal, dry-eyes-building-model-trains-or-miniatures, dry-eyes-for-photo-retouchers, dry-eyes-for-quilters, dry-eyes-for-gis-and-mapping-analysts.
- **STRENGTHENED (0):** Export-2 candidates used up on 12-01; wait for Export 3 (about 12-09).
- **10 strongest search phrases used:** is dry eye worse in winter, does winter cause dry eyes, can cold weather cause dry eyes, are dry eyes seasonal, dry eyes in december, dry eye relief auburn ny, dry eye relief lockport ny, dry eye relief durant ok, dry eye relief claremore ok, geminid meteor shower 2026 peak.
- **Skipped as already answered (don't assign again):** "dry eyes only at work" (why-are-my-eyes-dry-at-work-but-fine-at-home, 11-22-e) and "how to tell if eye drops are preservative-free" (how-do-i-know-if-my-eye-drops-are-preservative-free, 11-17-a): my slug grep missed both because the wording differed; writer A caught them and wrote subtitles and diamond painting instead. **Grep titles by meaning, not only by slug words.** Model trains took a railroading angle because dry-eyes-when-building-models exists. Puerto Rico/territory shipping skipped (no stated policy). Autocomplete "eye drops before bed or in the morning", "how long for eye drops to absorb/wear off", "dry eyes for months" skipped (covered, or doctor territory).
- **Fixed in review (11 read end to end: Auburn, Claremore, Geminids, Hanukkah, wind chill, Durant, winter, package sorters, subtitles, Lockport, seasonal):** `{storage}` begins "Store between..." so three sentences that dropped it mid-sentence ("Store it within the label’s range, {storage}") were rewritten as "The label’s storage line reads: {storage}." (Geminids, winter, figure skaters); wind-chill list introduced as "Two things" with four items; Claremore "far hotter" softened to "can run warmer than that range"; "about a few minutes" fixed.
- **For a human look:** Hanukkah dates from Hebcal (Dec 4 at sundown to Dec 12 at nightfall); Geminid peak Dec 13–14 from the American Meteor Society calendar; Christmas Bird Count "December 14 to January 5" from audubon.org; wind chill definition and the 0°F/15 mph/-19°F example from the NWS wind chill page; Lockport Flight of Five from the NYS Canal Corporation; Claremore's Will Rogers Memorial Museum and Durant/Lake Texoma from TravelOK; Auburn's Emerson Park from I LOVE NY.
- **Checks:** full `npx vitest run --testTimeout=60000` 660/660; `npm run build` 256 s; `tsc --noEmit` clean. Review edits (text only) came after the build; guides.test.ts re-run 54/54.
- **Deploy:**
  - Commit 67f0966 built on Vercel in about 3 minutes (Ready).
  - `guides-verify-live`: 20/20 OK.
  - Pruning: removed quell-j3qp5psk2 with `--safe --confirm-name`, leaving 3 (live quell-hmwevwzfe + quell-ge5homx8l + quell-opm03plkg). quelldrop.com 200.
  - *(This entry was written after the push and is committed with the next run.)*
