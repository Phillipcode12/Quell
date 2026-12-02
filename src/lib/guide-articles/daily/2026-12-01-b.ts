import type { Guide } from '@/lib/guide-types'
export const DAILY_20261201_B: Guide[] = [
  /*
   * Sources fetched 2026-12-01 for dry-eye-relief-millville-nj:
   * - NOAA Regional Climate Centers ACIS, 1991-2020 monthly normals for
   *   MILLVILLE MUNICIPAL AIRPORT (USW00013735), saved at
   *   .daily-job/acis1201/USW00013735.json (elev 58 ft; rows month, normal
   *   max F, precip in, normal min F, snow in):
   *   Jan 42.2/3.13/23.8/M, Feb 44.6/2.63/24.6/M, Mar 52.3/4.09/31.4/M,
   *   Apr 63.7/3.53/40.6/M, May 72.9/3.12/50.4/M, Jun 81.6/3.91/60.2/M,
   *   Jul 86.1/4.26/66.2/M, Aug 84.3/4.61/64.4/M, Sep 78.0/3.15/57.2/M,
   *   Oct 66.9/3.82/45.0/M, Nov 56.1/3.17/34.9/M, Dec 46.7/3.95/27.9/M.
   *   Sum computed here: precip 43.37 in. Snowfall normals missing ("M"):
   *   no snow figure given.
   * - New Jersey Fish & Wildlife (nj.gov/dep/fgw): Union Lake Wildlife
   *   Management Area spans Millville and Vineland; state boat ramp off
   *   Carmel Road in Millville (nj.gov/dep/fgw/news/2020/unionlkramp.htm).
   * No humidity or wind figure for this station: none given.
   */
  {
    slug: 'dry-eye-relief-millville-nj',
    title: 'Dry eye relief in Millville, New Jersey',
    description:
      'Millville’s airport station logs about 43.4 inches of rain a year, yet lows dip below freezing four months running. What dries eyes here, and what helps.',
    category: 'local',
    addedOn: '2026-12-01',
    body: [
      {
        p: `Dry eye relief in Millville starts indoors. NOAA’s 1991–2020 normals for Millville Municipal Airport show about 43.4 inches of precipitation a year, so the town is rarely parched outside, but average lows stay below freezing from December through March, and heated rooms lose moisture fast. Point vents away from your face, take blink breaks at screens, use a lubricating drop as its label directs, and let an eye doctor sort out dryness that keeps coming back.`,
      },
      { h: 'A weather station inside the city limits' },
      {
        p: `Plenty of towns borrow a neighbor’s weather record. Millville doesn’t have to. NOAA keeps a long-term normals station at Millville Municipal Airport, 58 feet above sea level in Cumberland County, and its 1991–2020 averages are available through the Regional Climate Centers’ ACIS database, the same source the National Weather Service uses for its NOWData pages. Here is what those averages describe:`,
      },
      {
        list: [
          `The coldest month is January, averaging a 42.2°F afternoon and a 23.8°F night. February is close behind, with a 24.6°F average low.`,
          `March still averages a low of 31.4°F, so the freezing-night season stretches from December well into spring.`,
          `December itself runs from about 27.9°F at night to 46.7°F in the afternoon.`,
          `July is the warm peak, with an 86.1°F average high and a 66.2°F average low.`,
          `Rain and melted snow total roughly 43.4 inches a year. August is the wettest month at 4.61 inches; February is the driest at 2.63.`,
        ],
      },
      {
        p: `The station’s normals carry no snowfall figure, so you won’t find a snow total here. The pattern that matters for your eyes is clear anyway: a damp place with a long heating season.`,
      },
      { h: 'Why do my eyes feel dry in Millville in winter?' },
      {
        p: `Freezing air carries very little water. When a furnace or heat pump warms it to room temperature without adding moisture, its relative humidity falls, and the air starts pulling water from whatever it touches, including the thin tear film over your eyes. That film has three layers: mucus against the eye, water in the middle, and oil on top that slows evaporation. In a heated Millville living room in January, the water layer thins faster between blinks, and by evening your eyes can feel gritty or tired even though it rained outside earlier in the week.`,
      },
      {
        list: [
          `Run a humidifier in the bedroom through the heating months, and clean it as often as its maker says.`,
          `Shift your recliner or desk so a floor register or wall unit isn’t blowing across your face.`,
          `Turn the thermostat down a few degrees at bedtime; slightly cooler air dries the room a little less.`,
          `If a ceiling fan runs in winter to push warm air down, try it on its lowest setting or off at night.`,
        ],
      },
      { h: 'Wind across Union Lake and open ground' },
      {
        p: `Cumberland County is low, flat country, and wind moves across it easily. New Jersey Fish & Wildlife manages the Union Lake Wildlife Management Area, which spans Millville and Vineland, with a state boat ramp off Carmel Road in Millville. Anyone who has fished from a boat there on a raw December morning knows how wind over open water makes eyes sting and then stream. Watering in wind is common when the tear film is irritated, so wet eyes outdoors don’t mean your eyes are fine indoors.`,
      },
      {
        list: [
          `Wraparound sunglasses or clear safety glasses block a good share of the wind and the glare off the water.`,
          `Sit with your back to the gusts while you rig a line or pour coffee.`,
          `Carry your eye drop bottle in an inside jacket pocket. Its label says: {storage}. A tackle box left in a truck bed until morning can fall well below that.`,
          `Wash or wipe your hands before using drops, since bait and fish slime aren’t things to bring near your eyes.`,
        ],
      },
      { h: 'Summer: August rain and cold offices' },
      {
        p: `Millville’s summers are warm and wet, with July averaging an 86.1°F high and August bringing the most rain of the year. The outdoor air is rarely the trouble in those months. The trouble is the hours spent in air conditioning: a warehouse office, a hospital floor, a car with the vents on full. Air conditioners pull water out of the air as they cool it, and a vent aimed at your face speeds evaporation the way wind does. Angle the louvers toward the ceiling or the floor, and step outside for a few minutes at lunch.`,
      },
      { h: 'Screens, shifts and long drives' },
      {
        p: `People blink less often while reading a screen, and many of those blinks are partial. A long shift at a monitor, an evening scrolling a phone, or a drive home with the defroster blowing upward all combine slower blinking with drier air. A few habits help in any season:`,
      },
      {
        list: [
          `Every 20 minutes, look at something across the room or out the window and close your eyes fully a few times.`,
          `Set your monitor a little below eye level so your lids don’t have to open as wide.`,
          `In the car, once the windshield clears, move the vents toward the glass or your feet.`,
          `Put the phone down for the first and last half hour of the day.`,
        ],
      },
      { h: 'What Quell’s label says' },
      {
        p: `Quell is a lubricating eye drop designed to reinforce the tear film’s oil layer to help reduce moisture loss. Its Drug Facts panel lists its Uses as: {uses}. The directions read: {directions}. To keep the dropper clean, the label adds: {tip}.`,
      },
      {
        p: `The panel’s caution reads: {warnings}. Under “Do not use,” it lists: {doNotUse}. You can read every line on the [Drug Facts page](/drug-facts) before you decide.`,
      },
      { h: 'Getting Quell delivered in Millville' },
      {
        p: `Orders ship from Brentwood, Tennessee, to Millville and every other US address. You can check out as a guest, shipping is {shipping}, and orders of {freeBottles} or more bottles ship free. A tracking email follows, though no delivery date is promised, so reorder while you still have a few days of drops left. If you change your mind, unopened bottles can be refunded within {returnDays} days of delivery without sending them back. The [Millville page](/eye-drops/millville-nj) and the [New Jersey page](/eye-drops/state/new-jersey) have local details, or you can [order from the home page](/#buy).`,
      },
      { h: 'Looking for dry eye care in Millville?' },
      {
        p: `A lubricating drop is for relief within its label’s Uses. Working out why your eyes are dry, and deciding what to do about it, belongs to an eye doctor, and dryness that returns every heating season is a good reason for a visit. The label is plain about when to stop: {stopUse} Our [eye symptoms that need a doctor](/guides/eye-symptoms-that-need-a-doctor) guide lists the signs, and the [self-check](/self-check) can help you put your symptoms into words, though it’s not a diagnosis.`,
      },
    ],
    faq: [
      {
        q: 'How cold does Millville, NJ get in January?',
        a: `NOAA’s 1991–2020 normals for Millville Municipal Airport give January an average low of 23.8°F and an average high of 42.2°F, making it the coldest month of the year there.`,
      },
      {
        q: 'What is the wettest month in Millville, New Jersey?',
        a: `August, at about 4.61 inches in NOAA’s 1991–2020 normals for the Millville airport station. February is the driest month at 2.63 inches, and the year totals roughly 43.4 inches.`,
      },
      {
        q: 'Does Millville, NJ have its own weather station?',
        a: `Yes. NOAA keeps a long-term climate normals station at Millville Municipal Airport, at 58 feet above sea level, so the town’s averages come from inside its own limits rather than a neighboring city.`,
      },
      {
        q: 'Can I get Quell delivered to Millville, NJ?',
        a: `Yes. Quell ships from Brentwood, Tennessee, to any US address, including Millville, with guest checkout and a tracking email. Shipping is {shipping}, or free on {freeBottles} or more bottles.`,
      },
    ],
  },

  /*
   * Sources fetched 2026-12-01 for dry-eye-relief-ardmore-ok:
   * - NOAA Regional Climate Centers ACIS, 1991-2020 monthly normals for
   *   ARDMORE (USC00340292), saved at .daily-job/acis1201/USC00340292.json
   *   (elev 841 ft; rows month, normal max F, precip in, normal min F, snow in):
   *   Jan 53.7/1.84/31.5/0.8, Feb 58.7/2.21/36.5/0.7, Mar 66.8/2.81/44.9/0.1,
   *   Apr 75.0/3.28/53.5/0.0, May 82.1/5.72/62.2/0.0, Jun 89.8/4.58/70.8/0.0,
   *   Jul 95.3/2.49/74.5/0.0, Aug 95.0/2.67/74.0/0.0, Sep 87.0/3.60/66.8/0.0,
   *   Oct 77.2/3.86/54.5/0.0, Nov 65.2/2.37/43.3/0.1, Dec 55.4/2.60/34.6/1.0.
   *   Sums computed here: precip 38.03 in, snow 2.7 in.
   * - https://www.travelok.com/state-parks/4358 and
   *   https://www.travelok.com/articles/lake-murray-state-park-an-overview
   *   (Oklahoma's official tourism site): Lake Murray State Park, Ardmore,
   *   "Oklahoma's oldest and largest state park"; I-35 Exit 24 to the main
   *   entrance; Tucker Tower.
   * No humidity or wind figure for this station: none given.
   */
  {
    slug: 'dry-eye-relief-ardmore-ok',
    title: 'Dry eye relief in Ardmore, Oklahoma',
    description:
      'Ardmore’s driest month is January, at 1.84 inches, and July highs average 95.3°F. NOAA’s numbers and how to ease dry eyes in southern Oklahoma.',
    category: 'local',
    addedOn: '2026-12-01',
    body: [
      {
        p: `Dry eye relief in Ardmore means planning for two hard stretches: a mild but dry winter and a long, hot summer spent in air conditioning. NOAA’s 1991–2020 normals for the Ardmore station put January’s rainfall at just 1.84 inches, the lowest of the year, and July’s average high at 95.3°F. Keep heated and cooled air off your face, block the wind outdoors, blink fully at screens, use a lubricating drop as its label directs, and see an eye doctor if dryness persists.`,
      },
      { h: 'Ardmore’s climate in NOAA’s numbers' },
      {
        p: `NOAA keeps a long-term weather station in Ardmore, the Carter County seat, at 841 feet above sea level. Its 1991–2020 climate normals, served through the Regional Climate Centers’ ACIS database, sketch a southern Oklahoma year that swings from cool and dry to hot and humid-feeling:`,
      },
      {
        list: [
          `Winter is gentle by Plains standards. January averages a 53.7°F high and a 31.5°F low; December runs 55.4°F and 34.6°F.`,
          `Snow is a rare guest, about 2.7 inches in a normal season. December’s 1.0 inch and January’s 0.8 make up most of it.`,
          `The year’s precipitation adds up to about 38.0 inches.`,
          `May is the wettest month at 5.72 inches, with June next at 4.58.`,
          `January is the driest at 1.84 inches, and November, December and February all stay under 2.7.`,
          `Summer peaks in July at 95.3°F and August at 95.0°F, with nights near 74°F.`,
        ],
      },
      { h: 'Why do my eyes get dry in Ardmore in winter?' },
      {
        p: `Ardmore’s winter doesn’t look severe on a thermometer, but it’s the driest part of the year on the rain gauge. From November through February, monthly precipitation averages run between 1.84 and 2.6 inches, and January nights average just below freezing. That combination brings out the furnace in the evening and the space heater at your feet in the morning. Warming cold, dry air drops its relative humidity even further, and the tear film’s water layer evaporates faster between blinks. Many people here notice gritty, tired eyes in January more than in the hot months.`,
      },
      {
        list: [
          `Aim space heaters at your legs, never up at your face.`,
          `Run a humidifier in the bedroom during the heating season and keep it clean.`,
          `Set the furnace a few degrees lower while you sleep.`,
          `On sunny winter afternoons, open the blinds and turn the heat down instead of up.`,
        ],
      },
      { h: 'Summer heat and long hours of air conditioning' },
      {
        p: `With afternoon highs averaging 95°F through July and August, Ardmore lives indoors in summer: offices, stores, trucks and living rooms where the air conditioning seldom rests. Air conditioners remove moisture as they cool, and a vent that blows straight at your face acts like a steady breeze across the eye. July and August are also drier than May and June, at about 2.5 and 2.7 inches. The fix is mostly about direction. Angle dashboard vents toward your chest or the side windows, move a desk out from under a ceiling diffuser, and take short breaks outside when the shade allows.`,
      },
      {
        p: `A car parked in an Ardmore lot in July gets far hotter than the air outside. Quell’s label says: {storage}. A glove box or console in August can climb past that, so keep the bottle in a bag or pocket that comes inside with you.`,
      },
      { h: 'A day at Lake Murray State Park' },
      {
        p: `TravelOK, Oklahoma’s official tourism site, describes Lake Murray State Park in Ardmore as the state’s oldest and largest state park, reached from Interstate 35 at Exit 24, with Tucker Tower among its landmarks. A day there means sun and wind off the water, whether you’re in a boat, on a trail or at a campsite. Both speed evaporation from the eye, and the glare off the lake makes you squint, which disturbs a full blink.`,
      },
      {
        list: [
          `Wear wraparound sunglasses on the water; they cut glare and act as a windbreak.`,
          `Sit with the wind at your back when you can.`,
          `Keep campfire smoke out of your face by moving upwind.`,
          `Pack the bottle in a cooler’s dry pocket or your own day bag, not on a hot boat seat.`,
        ],
      },
      { h: 'Screens and the drive on I-35' },
      {
        p: `Long highway stretches and long days at a monitor both slow blinking. Your eyes fix on one distance, and the blink rate drops without your noticing. On a drive, the heater or air conditioner adds a steady flow of dry air. Pull off every couple of hours, look at something far away, and close your eyes fully a few times before you get back on the road. At a desk, try a short pause every 20 minutes and keep the screen slightly below eye level.`,
      },
      { h: 'What Quell’s label says' },
      {
        p: `Quell is designed to reinforce the tear film’s oil layer to help reduce moisture loss. Its Uses line reads: {uses}. The directions say: {directions}. For the bottle itself: {tip}. The caution on the panel reads: {warnings}. The full panel is on our [Drug Facts page](/drug-facts).`,
      },
      { h: 'Ordering Quell to Ardmore' },
      {
        p: `We ship from Brentwood, Tennessee, to Ardmore and anywhere else in the United States. Guest checkout is available, shipping is {shipping}, and {freeBottles} or more bottles ship free. You’ll get tracking by email, but no delivery date is promised, so order before you run low. Unopened bottles can be refunded within {returnDays} days of delivery if you change your mind, and you don’t mail them back. See the [Ardmore page](/eye-drops/ardmore-ok), the [Oklahoma page](/eye-drops/state/oklahoma), or [buy from the home page](/#buy).`,
      },
      { h: 'Where to go for dry eye care in Ardmore' },
      {
        p: `Drops give relief within what the label lists. Finding the cause of your dryness and choosing what to do about it are jobs for an eye doctor, especially if it returns every winter or every summer. The label sets the point to stop: {stopUse} Our guide to [optometrist or ophthalmologist](/guides/optometrist-or-ophthalmologist) explains who does what.`,
      },
    ],
    faq: [
      {
        q: 'Does it snow in Ardmore, Oklahoma?',
        a: `A little. NOAA’s 1991–2020 normals for the Ardmore station show about 2.7 inches of snow in a normal season, mostly in December and January.`,
      },
      {
        q: 'What is the driest month in Ardmore, OK?',
        a: `January, at about 1.84 inches of precipitation in NOAA’s 1991–2020 normals for Ardmore. May is the wettest, at 5.72 inches.`,
      },
      {
        q: 'How hot does Ardmore get in the summer?',
        a: `July averages a high of 95.3°F and August 95.0°F at the Ardmore station, with nights near 74°F. Long days in air conditioning are a common reason eyes feel dry there in summer.`,
      },
      {
        q: 'Does Quell ship to Ardmore, Oklahoma?',
        a: `Yes. Quell ships from Brentwood, Tennessee, to any US address, including Ardmore, with guest checkout and tracking by email. Shipping is {shipping}, or free on {freeBottles} or more bottles.`,
      },
    ],
  },

  {
    slug: 'using-a-new-fsa-card-for-eye-drops-in-january',
    title: 'Using a new FSA card for eye drops in January',
    description:
      'A new plan year can mean a new FSA card, a fresh balance and a few surprises at checkout. How to use it for OTC eye drops in January, step by step.',
    category: 'ordering',
    addedOn: '2026-12-01',
    body: [
      {
        p: `You can usually use a new FSA card for over-the-counter eye drops as soon as your plan year starts and the card is active. Since the CARES Act of 2020, the IRS has counted OTC medicines as qualified medical expenses without a prescription. January hiccups tend to come from the card, not the drops: it may need activating, its funds may load on a set date, and a grace period can decide which year’s money pays.`,
      },
      { h: 'Do OTC eye drops still count in a new plan year?' },
      {
        p: `Yes. The rule doesn’t reset each January. The CARES Act, signed in March 2020, changed the tax code so that over-the-counter medicines bought after December 31, 2019, count as medical expenses for health FSAs and HSAs without a doctor’s prescription, and the IRS has applied it that way since. A lubricating eye drop sold with a Drug Facts panel is an OTC medicine, so it falls under that rule in every plan year, not only the one in which you first enrolled.`,
      },
      {
        p: `What can change from year to year is your plan: the employer, the administrator, the amount you elected, and the plan’s own procedures. If you switched jobs, moved from a general health FSA to a limited-purpose one, or your employer changed administrators over the holidays, read the new plan summary before you assume last year’s habits still work. Our guide to [limited purpose FSAs](/guides/limited-purpose-fsa-eye-drops) covers the plan type that usually leaves eye drops out.`,
      },
      { h: 'Why your new FSA card might not work on January 1' },
      {
        p: `Most January declines have plain explanations, and none of them has anything to do with eye drops being ineligible:`,
      },
      {
        list: [
          `The card hasn’t been activated. New cards usually arrive in December with a sticker or letter explaining how to switch them on, by phone or in the administrator’s app.`,
          `Your plan year doesn’t start in January. Some employers run plan years from July or October, so a card mailed in December may not hold usable funds yet.`,
          `The new election hasn’t loaded. Administrators load the year’s election on the plan’s start date, which can lag a day or two behind January 1 if it falls on a holiday weekend.`,
          `You’re using the old card. Some administrators reuse one card for several years, while others issue a new number. If you got a new card, the old one may have closed.`,
          `The card was mailed to an old address. If you moved during the year, check that the administrator has your current one.`,
        ],
      },
      { h: 'Grace periods and carryovers: which year’s money pays?' },
      {
        p: `Federal rules let employers add one of two cushions to a health FSA, and each plan picks its own. A grace period gives you up to two and a half extra months after the plan year ends to spend the old balance. A carryover lets a limited amount roll into the new year instead. Your plan may offer one, the other, or neither.`,
      },
      {
        p: `In January the grace period matters most. During it, some plans pay new purchases out of last year’s leftover balance first and only then touch the new election. Others keep the two years apart and ask you to choose. If you’re trying to use up the old money before it’s gone, log in to the administrator’s site after an order and see which balance went down. The details are in our guide to [FSA carryover and grace periods](/guides/fsa-carryover-and-grace-period-for-eye-drops), and only your plan can say how its own rules work.`,
      },
      { h: 'How to order eye drops with your new FSA card' },
      {
        list: [
          `Activate the card and confirm in the administrator’s app or site that the new year’s funds show as available.`,
          `Read the [Drug Facts](/drug-facts) panel first, including the caution line: {warnings}.`,
          `Add bottles to your cart and check out as a guest. No account is needed.`,
          `On the secure payment page, enter the FSA card the same way you would a debit card, with the billing address the administrator has on file.`,
          `Save the order confirmation email. It lists the order number, product, quantity and price, and the email’s own sent date shows when you bought it, which is what most administrators ask to see if they request proof.`,
          `If the administrator later asks you to substantiate the purchase, upload that email or a screenshot of it in their app.`,
        ],
      },
      {
        p: `Shipping is {shipping}, and orders of {freeBottles} or more bottles ship free. Whether a plan reimburses shipping charges is up to the plan, so if yours doesn’t, an order that reaches the free-shipping quantity keeps the whole total on one eligible line.`,
      },
      { h: 'If the card is declined at checkout' },
      {
        p: `A decline on an FSA card says little about the product. The card network sometimes looks at the type of merchant, not what you’re buying, and some plans restrict cards to pharmacies or medical providers. If the card doesn’t go through, you have two routes. You can call the number on the back of the card and ask whether it has been activated and funded. Or you can pay with a personal card, keep the confirmation email, and file a claim for reimbursement through the plan’s website or app. Our step-by-step guide to [filing an FSA claim for eye drops](/guides/how-to-file-an-fsa-claim-for-eye-drops) walks through that.`,
      },
      { h: 'Planning the rest of the year' },
      {
        p: `January is a good time to think about how many bottles you’re likely to use, since your election is set for the year and usually can’t change without a qualifying life event. The label’s directions are: {directions}. Each bottle holds {size}. Rather than buying a year’s supply in one order, many people reorder as they go, which keeps each bottle well within its date and spreads purchases through the year. If you change your mind about a bottle you haven’t opened, it can be refunded within {returnDays} days of delivery without sending it back.`,
      },
      {
        p: `When you’re ready, you can [order from the home page](/#buy).`,
      },
    ],
    faq: [
      {
        q: 'Why is my new FSA card declined in January?',
        a: `Usually because the card hasn’t been activated, the plan year hasn’t started, or the new election hasn’t loaded yet. Call the number on the back of the card, or pay another way and file a claim for reimbursement.`,
      },
      {
        q: 'Do I need to activate a new FSA card?',
        a: `Most administrators require it. The card usually arrives with a sticker or letter explaining how to activate it by phone or in the administrator’s app.`,
      },
      {
        q: 'Does my old FSA card still work in the new plan year?',
        a: `It depends on the administrator. Some keep one card for several years and simply load new funds; others issue a new card number and close the old one. Your plan’s letter or app will say which.`,
      },
      {
        q: 'Which FSA balance pays during the grace period?',
        a: `That depends on the plan. Some draw from last year’s leftover balance first during the grace period, while others keep the years separate. Check your balances after an order to see which went down.`,
      },
    ],
  },

  {
    slug: 'can-you-use-a-wellness-stipend-for-eye-drops',
    title: 'Can you use a wellness stipend for eye drops?',
    description:
      'Some employers give a wellness stipend or lifestyle spending account. Whether eye drops qualify is your employer’s call. How to check and what to submit.',
    category: 'ordering',
    addedOn: '2026-12-01',
    body: [
      {
        p: `Maybe. A wellness stipend or lifestyle spending account is an employer benefit with rules the employer writes, not the IRS rules that govern HSAs and FSAs. Some stipends cover health and self-care products, which can include over-the-counter eye drops; others are limited to gym memberships, classes or equipment. Check your benefit’s list of eligible expenses or ask HR, and keep your order confirmation email as the receipt.`,
      },
      { h: 'What is a wellness stipend?' },
      {
        p: `Employers use several names for the same idea: wellness stipend, lifestyle spending account, well-being allowance, personal wellness fund. The employer sets aside an amount for each employee, decides what it can be spent on, and pays it out, usually by reimbursing you after you buy something and submit a receipt. Some programs use a dedicated card instead. Because the employer designs the program, two companies’ stipends can look nothing alike.`,
      },
      {
        p: `That sets it apart from a health FSA or an HSA. Those accounts follow federal tax rules, and since the CARES Act of 2020 the IRS has counted over-the-counter medicines as eligible for them without a prescription. A stipend has no such built-in list. If your employer’s program says “health products” or “self-care,” eye drops may fit; if it says “fitness,” they probably don’t.`,
      },
      { h: 'How to find out whether eye drops are covered' },
      {
        list: [
          `Open the benefits portal or the plan document and look for a list of eligible categories. Words like health, pharmacy, self-care, sleep or personal care are good signs.`,
          `Search the list for “over-the-counter” or “OTC.” Some programs name OTC medicine directly, either to include it or to exclude it.`,
          `Look for an excluded list too. Some stipends rule out anything that an FSA or HSA could pay for, to keep the two benefits from overlapping.`,
          `If it’s still unclear, email HR or the program administrator and ask: “Do over-the-counter lubricating eye drops qualify under the wellness stipend?” A written answer is handy to keep with your claim.`,
        ],
      },
      { h: 'Stipend or FSA: which should pay?' },
      {
        p: `If you have both a health FSA and a stipend, the FSA is usually the clearer route for eye drops, because OTC medicines are eligible under federal rules and the money comes out of your pay before tax. Many stipend programs are paid as part of your wages, and HR or payroll can tell you how yours is reported. Some employers also tell you not to claim the same purchase from two benefits, which is a sensible rule to follow either way: one receipt, one claim. Our guide to [HSA and FSA funds for eye drops](/guides/hsa-fsa-and-eye-drops) covers the tax-advantaged accounts.`,
      },
      { h: 'What receipt does a stipend claim need?' },
      {
        p: `Most programs ask for proof of what you bought, when, and how much you paid. The order confirmation email from Quell has those details: the order number, the product name, the number of bottles, the price, shipping and the total, and the email’s sent date shows the day you ordered. Save it as a PDF or take a screenshot right after you order. If the program also wants proof of payment, your card statement line can go alongside it. Our guide to [getting a receipt for your order](/guides/getting-a-receipt-for-your-order) explains where that email comes from and what it shows.`,
      },
      {
        list: [
          `Submit soon after ordering; many stipends reset at the end of a quarter or year and won’t take late claims.`,
          `Pick the program’s closest category, such as health or self-care, and describe the item plainly: “lubricating eye drops, OTC.”`,
          `Keep a copy of everything you upload, along with any approval email.`,
        ],
      },
      { h: 'Paying for the order' },
      {
        p: `Most stipends reimburse you, so you pay with your own card first. Checkout works as a guest. If your program issues its own card, use it like any other card at the payment page, and if it’s declined, pay another way and claim reimbursement instead. Quell has no promo codes or subscription, so the price you see in the [cart](/cart) before paying is the price that goes on the receipt. Shipping is {shipping}, or free on {freeBottles} or more bottles.`,
      },
      {
        p: `If a stipend has only a small amount left before it resets, it may cover one bottle, with the rest of an order on your own card. Placing a smaller order that fits the remaining stipend keeps the claim simple.`,
      },
      { h: 'Before you order' },
      {
        p: `A stipend makes eye drops cheaper, but the reason to buy them is still your eyes. Read the [Drug Facts](/drug-facts) first. Quell’s Uses line reads: {uses}. The caution reads: {warnings}. If you buy and then change your mind, unopened bottles can be refunded within {returnDays} days of delivery without sending them back. Let your stipend administrator know if a refunded item was already reimbursed, so their records match.`,
      },
    ],
    faq: [
      {
        q: 'What is a lifestyle spending account?',
        a: `It’s an employer-funded benefit, sometimes called a wellness stipend, that pays for things the employer chooses, often fitness, self-care or health products. Unlike an FSA or HSA, its rules come from the employer rather than federal tax law.`,
      },
      {
        q: 'Can a wellness stipend pay for over-the-counter medicine?',
        a: `Only if your employer’s program allows it. Some include OTC health products and some exclude anything an FSA or HSA could cover, so check the eligible list or ask HR.`,
      },
      {
        q: 'What receipt do I need for a wellness stipend claim?',
        a: `Usually a receipt showing the item, date and amount paid. Quell’s order confirmation email lists the product, quantity, price, shipping and total, which covers what most programs ask for.`,
      },
      {
        q: 'Is a wellness stipend the same as an FSA?',
        a: `No. A health FSA follows federal tax rules and, since the CARES Act, covers OTC medicines without a prescription. A wellness stipend is designed by the employer, who decides what it pays for.`,
      },
    ],
  },

  {
    slug: 'dry-eyes-during-a-winter-power-outage',
    title: 'Dry eyes during a winter power outage',
    description:
      'An outage cools the house, then the heat roars back and dries the air. How to keep your eyes comfortable through both, and where to keep your eye drops.',
    category: 'seasonal',
    addedOn: '2026-12-01',
    body: [
      {
        p: `A winter power outage is hard on dry eyes in two stages. While the power is out, people crowd around fireplaces, wood stoves and candles, read by lantern and stare at phones on low brightness. When it comes back, the furnace runs flat out and dries the house. Sit to the side of heat and smoke, blink often in dim light, keep your drop bottle in an inside pocket, and humidify once the power returns.`,
      },
      { h: 'The first hours: a cooling house' },
      {
        p: `A house without power loses heat steadily, faster in a drafty older home and slower in a well-insulated one. As rooms cool, people gather in the warmest one, often the room with a fireplace, a wood stove or gas logs that run without electricity. Those sources put out a lot of dry, radiant heat in one direction. Sit close and face the fire for an hour and the side of your face and your eyes take the full blast. The air around a fire also moves, drawn toward the flames and up the chimney, and moving air speeds evaporation from the eye.`,
      },
      {
        list: [
          `Sit at an angle to the fire rather than directly in front of it.`,
          `Put a chair back or a blanket between you and a wood stove if you’re sleeping in the same room.`,
          `Keep the damper and flue working as designed so smoke goes up, not into the room.`,
          `Follow local emergency guidance on heating during an outage, and never run a generator, grill or camp stove indoors.`,
        ],
      },
      { h: 'Candles, lanterns and smoke' },
      {
        p: `Candles are the light many people reach for first. Any flame produces a little soot and warm, rising air. Set candles on a table rather than at eye level, and keep them away from where you’re reading so you aren’t leaning over the flame. Battery lanterns and headlamps avoid smoke entirely. If you rely on a headlamp to read, tip it down toward the page so the beam doesn’t bounce back into your eyes, and keep spare batteries where you can find them in the dark.`,
      },
      { h: 'Reading and screens in dim light' },
      {
        p: `An outage often turns into a long evening of reading by lantern or scrolling a phone for updates. Dim light makes you lean in and stare, and staring slows blinking. The phone is a special case: many people lower the brightness to save battery, then squint at it for an hour. Each time you finish a page or a news update, look up across the room and close your eyes slowly two or three times. Hold the book or phone a little farther away than feels natural, which tends to relax the stare.`,
      },
      { h: 'Why do my eyes feel drier when the power comes back on?' },
      {
        p: `When the power returns, the thermostat sees a cold house and calls for heat until it catches up. A furnace or heat pump running for hours without a break pushes a steady stream of warm, dry air through every register. Space heaters, switched on all at once to warm up a bedroom, add their own blast. Warming cold air without adding water drops its relative humidity, so the house can feel drier in the first evening after an outage than it did before the storm. That’s often when people notice their eyes sting.`,
      },
      {
        list: [
          `Restart the bedroom humidifier as soon as power is back, after checking that the water in it hasn’t sat for days. Empty and clean it if it has.`,
          `Bring the thermostat up a few degrees at a time instead of all the way at once.`,
          `Aim space heaters at your feet, never at your face, and keep them clear of bedding.`,
          `Close the doors of rooms you aren’t using so the heat reaches the ones you are.`,
        ],
      },
      { h: 'Keeping your eye drops usable through an outage' },
      {
        p: `Quell’s label gives a storage range: {storage}. A house without heat for a day or two can drop below the low end of that range, especially near exterior walls and windows. A car parked outside through a freezing night certainly can. During an outage, keep the bottle on you, in an inside shirt or jacket pocket, where your body keeps it close to room temperature. Don’t warm it on a stove, a radiator, next to the fire or on top of a space heater, all of which can push it far past the high end of the range.`,
      },
      {
        p: `The label also reminds you: {tip}. With running water sometimes limited in an outage, plan for clean hands before each use, and keep the cap on between uses so dust and soot stay out. The label lists one reason not to use the product: {doNotUse}. Read the full panel on the [Drug Facts page](/drug-facts).`,
      },
      { h: 'What Quell is for' },
      {
        p: `Quell is a lubricating eye drop designed to reinforce the tear film’s oil layer to help reduce moisture loss. Its Uses are: {uses}. The directions say: {directions}. Our separate guide to [eye drops in a winter storm kit](/guides/eye-drops-for-a-winter-storm-kit) covers what to pack before a storm; this one is about the hours during and after.`,
      },
      { h: 'When to call a doctor instead' },
      {
        p: `Ash, a wood splinter or a speck of soot in the eye that your own tears don’t wash out needs an eye doctor or urgent care, not drops, and rubbing makes it worse. The label’s own stopping point is: {stopUse} If a storm makes it hard to reach a clinic, a nurse line or telehealth service can help you decide what can wait. For anything urgent, call 911.`,
      },
      {
        p: `If you’d like a bottle on hand before the next storm, you can [order here](/#buy). No delivery date is promised, so order well before the weather turns.`,
      },
    ],
    faq: [
      {
        q: 'Why do my eyes feel dry after the power comes back on?',
        a: `When power returns, the furnace and any space heaters run hard to warm a cold house. Heating cold air without adding moisture makes it drier, which speeds evaporation from the eye’s surface.`,
      },
      {
        q: 'Where should I keep eye drops during a winter power outage?',
        a: `On you, in an inside pocket. Quell’s label says {storage}, and an unheated house or a cold car can fall below that range. Don’t warm the bottle near a fire, stove or space heater.`,
      },
      {
        q: 'Can sitting by a fireplace make your eyes dry?',
        a: `It can. A fire puts out dry, radiant heat and draws air past your face toward the flames, and both speed evaporation from the eye. Sit at an angle to the fire and take breaks away from it.`,
      },
      {
        q: 'Is it okay to read by candlelight during a power outage?',
        a: `Many people do. Keep the candle below eye level and off to the side, look up from the page often, and blink fully. A battery lantern or headlamp gives light without smoke.`,
      },
    ],
  },

  {
    slug: 'dry-eyes-on-a-dog-sled-ride',
    title: 'Dry eyes on a dog sled ride',
    description:
      'A dog sled ride means cold wind at speed, snow glare and spray kicked up by the team. How to protect dry eyes on the trail and where to carry your drops.',
    category: 'seasonal',
    addedOn: '2026-12-01',
    body: [
      {
        p: `On a dog sled ride, your eyes meet cold air moving at the team’s speed, bright glare off the snow, and flecks of snow thrown back by the dogs. All three speed evaporation from the eye or make you squint and blink less. Wear goggles or wraparound sunglasses, tuck your chin behind a neck gaiter, keep your eye drop bottle in an inside pocket, and use drops when the sled stops, not while it’s moving.`,
      },
      { h: 'What a sled ride is like for your eyes' },
      {
        p: `Tourist sled rides run in snow country across the northern states and the mountains: forest trails in the upper Midwest and northern New England, high valleys in the Rockies, and long winter trails in Alaska. Whether you ride in the basket as a passenger or stand on the runners behind a guide, the experience is similar. A team settles into a steady trot, and you feel a constant breeze in your face that the thermometer doesn’t show. On a day that’s already below freezing, that moving air feels far colder and strips moisture from the eye’s surface quickly.`,
      },
      {
        p: `Your tear film has three layers: a mucus layer against the eye, a watery middle, and a thin oil layer on top that slows evaporation. Steady wind thins that film faster than blinking can replace it. Many riders find their eyes stream at first, then feel scratchy and tired by the end of the ride. Watering in cold wind is a reflex, and it doesn’t mean the eye’s surface is well covered.`,
      },
      { h: 'Goggles or sunglasses for dog sledding?' },
      {
        p: `Either can work, and the choice depends on the day. Ski goggles seal around the eyes, which blocks wind and flying snow most completely, but they can fog when you breathe hard or step into a warm cabin. Wraparound sunglasses fog less and are easier to take on and off, though wind sneaks in around the edges. On a bright, clear day, the glare off fresh snow makes tinted lenses worth having. On a gray day under trees, a lighter or clear lens helps you see the trail.`,
      },
      {
        list: [
          `Bring the goggles or glasses you already ski or snowshoe in; a new pair can rub in unexpected places.`,
          `Pull a neck gaiter or balaclava up to just below the goggles to close the gap where cold air gets in.`,
          `Point your exhaled breath downward under the gaiter to cut down on fogging.`,
          `If you wear prescription glasses, ask the outfitter ahead whether their goggles fit over them, or bring your own over-the-glasses pair.`,
        ],
      },
      { h: 'Snow spray and what to do if it hits your eye' },
      {
        p: `A dog team kicks up snow, especially on fresh powder or in a turn, and a passenger sits low enough to catch some of it. Goggles take care of most. If a chunk of snow or ice hits your eye, blink and let your tears wash it out. Don’t rub. A small, clean bit of snow usually melts and rinses away. If it feels like something is still there, if grit from the trail is stuck, or if the eye hurts or your vision changes, tell your guide and have an eye doctor or urgent care look at it rather than reaching for drops.`,
      },
      { h: 'Where to carry eye drops on a sled ride' },
      {
        p: `Quell’s label lists a storage range: {storage}. A bottle in an outer pocket or a day pack strapped to the sled can drop well below that within an hour on a cold trail. Keep it in an inside chest pocket, where your body keeps it close to room temperature. Make sure the pocket zips, since a bottle that slips out on the trail is gone for good in deep snow.`,
      },
      {
        list: [
          `Wait for a stop, like a rest break for the dogs or the end of the ride, before using drops.`,
          `Pull off your glove liner and make sure your fingertips are clean and dry.`,
          `The label reminds you: {tip}. With cold, stiff hands, take an extra moment so the tip doesn’t touch your lashes or skin.`,
          `Turn your back to the wind and keep your head tipped back for a few seconds after the drop goes in.`,
        ],
      },
      { h: 'Before and after the ride' },
      {
        p: `Most rides begin and end at a warming hut, a lodge or a heated vehicle, and that warm, dry air is the second half of the problem. Going from wind to a hot room means your eyes go from cold and streaming to dry and tight in a few minutes. Sit away from the woodstove or the heater vent, take your goggles off slowly so they don’t fog, and give your eyes a few slow, full blinks. Drinking something warm is fine for comfort, though it doesn’t do anything for the eye itself.`,
      },
      {
        p: `If you’re traveling to a snow destination for the ride, the hotel room and the flight there can be dry too. Our guide to [dry eyes under ski goggles](/guides/dry-eyes-under-ski-goggles) covers goggle fit in more detail, and [ski trips, cold wind and dry eyes](/guides/ski-trips-and-dry-eyes) looks at the rest of a mountain trip.`,
      },
      { h: 'Booking a ride when you already have dry eyes' },
      {
        p: `Many outfitters list what to wear, and some lend goggles or face protection. It helps to ask how long the ride lasts, how many stops it includes and whether you’ll ride in the basket or help drive. A longer ride with a stop halfway gives you a chance to use drops and rest your eyes. Passengers can also turn their heads aside on a straight stretch, which drivers on the runners usually can’t.`,
      },
      { h: 'What the label says' },
      {
        p: `Quell is a lubricating eye drop designed to reinforce the tear film’s oil layer to help reduce moisture loss. Its Uses read: {uses}. The directions are: {directions}. The caution line reads: {warnings}. The full panel is on our [Drug Facts page](/drug-facts), and if you’d like a bottle for the trip, you can [order here](/#buy). No delivery date is promised, so order well before you leave.`,
      },
    ],
    faq: [
      {
        q: 'Should I wear goggles on a dog sled ride?',
        a: `Goggles or wraparound sunglasses both help. Goggles block wind and snow spray most completely; sunglasses fog less. On bright days, a tinted lens cuts glare off the snow.`,
      },
      {
        q: 'Why do my eyes water on a dog sled?',
        a: `Cold wind at the team’s speed irritates the eye’s surface and speeds evaporation, and watering is the eye’s reflex. It doesn’t mean the eye is well covered, which is why eyes can feel dry afterward.`,
      },
      {
        q: 'Can I bring eye drops on a dog sledding tour?',
        a: `Yes. Keep the bottle in a zipped inside pocket so it stays near body temperature, and use it during a stop rather than while the sled is moving.`,
      },
      {
        q: 'What should I wear on my face for dog sledding?',
        a: `A neck gaiter or balaclava pulled up to the bottom of your goggles or sunglasses closes the gap where cold air reaches your eyes. Breathe downward under it to limit fogging.`,
      },
    ],
  },

  {
    slug: 'dry-eyes-for-ski-resort-snowmaking-crews',
    title: 'Dry eyes for ski resort snowmaking crews',
    description:
      'Snowmakers work cold nights in wind, spray and headlamp glare, then warm up in a heated shop. How crews can keep their eyes comfortable through the shift.',
    category: 'using',
    addedOn: '2026-12-01',
    body: [
      {
        p: `Snowmaking crews work some of the hardest conditions on any mountain for dry eyes: freezing night air, wind on exposed ridges, fine spray drifting off the guns, and the glare of headlamps on new snow, followed by breaks in a hot, dry shop. Wear the eye protection your employer requires, use a neck gaiter to close the gap under your goggles, keep drops in an inside pocket, and use them on breaks with clean hands.`,
      },
      { h: 'Why snowmakers get dry eyes' },
      {
        p: `Snowmaking happens when it’s coldest, which usually means nights and early mornings in late fall and early winter. Crews move hoses, set and aim guns, check hydrants and adjust settings across a run for hours. Several things work against the tear film at once:`,
      },
      {
        list: [
          `Cold air holds little moisture, and wind across an open trail speeds evaporation from the eye’s surface.`,
          `Snowmaking plumes carry a fine mist of water and ice that drifts with the wind into faces.`,
          `Headlamps and work lights reflect off fresh snow, and people tend to squint and blink less while concentrating in bright light against the dark.`,
          `Riding a snowmobile or a chairlift between stations adds more moving air.`,
          `Breaks happen in a shop or a pump house heated to keep hands working, and that heated air is very dry.`,
        ],
      },
      {
        p: `The tear film has three parts: mucus against the eye, water in the middle, and oil on top that slows evaporation. Blinking spreads it fresh. Hours of cold wind followed by a warm, dry shop thin it from both directions.`,
      },
      { h: 'Eye protection on the snowmaking crew' },
      {
        p: `Resorts set their own personal protective equipment rules for snowmakers, and those come first. Goggles or safety glasses that meet your employer’s standard protect against spray, ice chunks, hose whip and debris. From a dry-eye point of view, eyewear that wraps or seals cuts wind across the eye a great deal. A few practical points crews often mention:`,
      },
      {
        list: [
          `Carry a second pair of goggles or lenses in an inside pocket. When one fogs or ices over, swapping is faster than clearing it in the wind.`,
          `A neck gaiter pulled to the bottom of the goggles keeps cold air from rushing up under them.`,
          `Exhale downward. Breath that rises into goggles fogs them and then freezes.`,
          `Keep the headlamp angled slightly down so the beam lands on your work rather than bouncing off the snow straight back at you.`,
        ],
      },
      { h: 'Using eye drops on a snowmaking shift' },
      {
        p: `The middle of a run, with a gun roaring and spray in the air, isn’t the place to put drops in. Wait for a break in the shop or a sheltered spot. Quell’s directions read: {directions}. On a long night shift, it’s natural to spread those across the shift and the hours around it.`,
      },
      {
        list: [
          `Step inside or behind a building out of the wind.`,
          `Take off gloves and wash or wipe your hands. Hydrant grease, hose grime and glove lint shouldn’t get near your eyes.`,
          `Follow the label: {tip}. Cold fingers are clumsy, so steady your hand against your cheek.`,
          `Tip your head back, place the drop, and close your eyes for a few seconds before putting goggles back on.`,
        ],
      },
      {
        p: `The label also says, plainly: {warnings}. Keep it apart from any other bottles in your kit so it never gets mixed up with them.`,
      },
      { h: 'Keeping the bottle warm enough' },
      {
        p: `Quell’s label lists a storage range: {storage}. A bottle left on the snowmobile, in a toolbox at a hydrant, or in a truck parked at the base through a cold night can drop far below that. An inside chest pocket keeps it close to body temperature. Between shifts, store it at home or in a locker inside the heated building, not on top of a heater, a compressor or a space heater in the shop, which can push it past the high end of the range.`,
      },
      { h: 'Breaks in the shop and sleeping after a night shift' },
      {
        p: `A shop kept warm enough to thaw hands is usually dry. Sit away from the heater’s airflow, and if your crew has the option, a small humidifier in the break area can make it more comfortable. After a night shift, many snowmakers sleep through the morning in a room with the heat on. Point heat away from the bed, keep the room a little cooler, and consider a bedroom humidifier. Phones in bed after a shift slow your blink rate too, so set it down before you try to sleep.`,
      },
      { h: 'When to see a doctor' },
      {
        p: `If spray, ice or debris hits your eye and something still feels stuck after blinking, or if your eye hurts or your vision changes, report it to your supervisor and get it looked at by an eye doctor or urgent care. Don’t use drops to try to wash out a foreign body. The label’s own guidance: {stopUse} Our guide to [eye symptoms that need a doctor](/guides/eye-symptoms-that-need-a-doctor) lists more signs.`,
      },
      { h: 'Getting drops for the season' },
      {
        p: `Quell is a lubricating eye drop designed to reinforce the tear film’s oil layer to help reduce moisture loss. It ships from Brentwood, Tennessee, to any US address, including resort employee housing, as long as the address is complete. Our guide to [shipping to a ski resort](/guides/can-i-ship-eye-drops-to-a-ski-resort) covers addresses on the mountain. Shipping is {shipping}, or free on {freeBottles} or more bottles, which can make sense for a crew ordering together. Read the [Drug Facts](/drug-facts) first, then [order here](/#buy).`,
      },
    ],
    faq: [
      {
        q: 'Why do my eyes get dry making snow at night?',
        a: `Snowmakers spend hours in cold wind and drifting spray, under headlamps that make people stare and blink less, then warm up in a dry, heated shop. All of that thins the tear film.`,
      },
      {
        q: 'What eye protection do snowmakers wear?',
        a: `That’s set by the resort’s safety rules. Goggles or safety glasses that meet the employer’s standard protect against spray and debris, and wrapping or sealed eyewear also cuts the wind on your eyes.`,
      },
      {
        q: 'Where should snowmakers keep eye drops on a cold shift?',
        a: `In an inside chest pocket, close to body temperature. Quell’s label says {storage}, and a toolbox or snowmobile seat on a freezing night can fall well below that.`,
      },
      {
        q: 'Can I use eye drops while working on a snow gun?',
        a: `Wait for a break in a sheltered spot. Take off your gloves, clean your hands, and put the drop in out of the wind and spray before putting your goggles back on.`,
      },
    ],
  },

  {
    slug: 'dry-eyes-for-cell-tower-climbers',
    title: 'Dry eyes for cell tower climbers',
    description:
      'Tower climbers face wind at height, sun glare and long drives between sites. How to keep eyes comfortable on the climb, in the truck and on the drop zone.',
    category: 'using',
    addedOn: '2026-12-01',
    body: [
      {
        p: `Cell tower climbers get dry eyes from steady wind at height, glare from open sky, and long hours in a truck with the vents running between sites. Wear the eye protection your employer requires, choose wraparound safety glasses that block wind, keep drops in a zipped pocket for use on the ground, and take screen and driving breaks to blink fully. See an eye doctor for pain, vision changes or debris that won’t rinse out.`,
      },
      { h: 'Why tower work is hard on the eyes' },
      {
        p: `Wind usually picks up with height, and a climber on an antenna mount is exposed on every side with nothing to block it. A tower crew’s day can include several climbs, each spent looking up, squinting at bolts, cables and connectors against a bright sky. Several factors stack up:`,
      },
      {
        list: [
          `Moving air across the eye speeds evaporation from the tear film, the same way wind dries wet laundry.`,
          `Bright sky and sun glare make you squint, which interferes with a full blink.`,
          `Close, careful work, like torquing hardware or reading labels on equipment, keeps your eyes fixed and slows blinking.`,
          `Dust and rust flakes can shake loose from steel as you climb and fall toward your face.`,
          `In winter, cold, dry air at height thins the tear film even faster.`,
        ],
      },
      {
        p: `The tear film covers the eye in three layers: a mucus layer against the surface, water in the middle, and oil on top to slow evaporation. Every blink renews it. When wind and concentration combine, it thins faster than blinking keeps up.`,
      },
      { h: 'Safety glasses at height' },
      {
        p: `Your employer’s safety program and the site’s rules decide what eye protection you wear, and they come first. Within those rules, wraparound safety glasses with side coverage block the most wind. A few points climbers often bring up:`,
      },
      {
        list: [
          `Tinted safety lenses help on bright days, while clear or light lenses suit overcast skies and evening work.`,
          `A retainer strap keeps glasses from falling if you bump them, which matters more on a tower than anywhere else.`,
          `Anti-fog coatings help when you’re breathing hard on a long climb.`,
          `If you wear prescription glasses, ask about prescription safety eyewear rather than stacking pairs.`,
        ],
      },
      { h: 'Using eye drops on a tower job' },
      {
        p: `Putting in eye drops means tipping your head back and briefly closing your eyes, which belongs on the ground or in the truck, never while you’re climbing or tied off. Plan drops for before a climb, during a break at the base, and at the end of the day. Quell’s directions read: {directions}.`,
      },
      {
        list: [
          `Get to the ground or into the cab, out of the wind.`,
          `Take off your gloves and clean your hands. Grease, rust and cable dust shouldn’t reach your eyes.`,
          `Follow the label: {tip}.`,
          `Rest your eyes closed for a few seconds afterward, then put your safety glasses back on.`,
        ],
      },
      {
        p: `Something blown into the eye at height that doesn’t wash out with blinking is a different matter. Don’t rub it, don’t try to flush it out with drops, and report it to your lead. An eye doctor or urgent care should check it.`,
      },
      { h: 'Long drives between sites' },
      {
        p: `Tower crews often cover long distances in a day, and the truck has its own dry air. A heater or air conditioner aimed at your face does what wind does at height. Point dash vents toward the windshield or the floor, and when it’s your turn to ride, put the phone down and look out the window at distant hills or fields. Stop every couple of hours to stretch and blink. On sunny highway stretches, sunglasses cut glare off the hood and the road.`,
      },
      { h: 'Laptops, reports and photos' },
      {
        p: `Much of the job ends at a screen: photos of each install, closeout documents, and site reports typed in a hotel room. Screen time lowers the blink rate. Every 20 minutes, look away at something across the room and blink fully a few times. Keep the laptop slightly below eye level so your lids don’t open as wide, and turn the hotel heater’s fan so it doesn’t blow across the desk.`,
      },
      { h: 'Keeping drops in the truck or your kit' },
      {
        p: `Quell’s label lists a storage range: {storage}. A truck cab in summer sun can climb well past the upper end of that, and a toolbox on a winter site can fall below the lower one. Carry the bottle in a zipped jacket or shirt pocket, or keep it in a small bag that comes into the hotel at night. Keep it apart from any other bottles in your kit. The label says plainly: {warnings}.`,
      },
      { h: 'About Quell' },
      {
        p: `Quell is a lubricating eye drop designed to reinforce the tear film’s oil layer to help reduce moisture loss. Its Uses read: {uses}. The [Drug Facts page](/drug-facts) has the full panel. If you’re on the road for weeks, our guide to [shipping eye drops to a job site](/guides/shipping-eye-drops-to-a-job-site) covers addresses that work for traveling crews. Shipping is {shipping}, or free on {freeBottles} or more bottles. You can [order here](/#buy).`,
      },
      { h: 'When to see an eye doctor' },
      {
        p: `Persistent dryness, eyes that feel worse each season, or anything that affects how clearly you see the hardware in front of you is worth an eye exam. The label’s own guidance is: {stopUse}`,
      },
    ],
    faq: [
      {
        q: 'Why do my eyes get dry climbing cell towers?',
        a: `Wind tends to be stronger at height, and climbers spend hours in it while squinting at bright sky and focusing on small hardware, which slows blinking. Long drives with the truck vents on add more dry air.`,
      },
      {
        q: 'What safety glasses are good for tower climbing?',
        a: `Your employer’s safety program sets the standard. Within it, wraparound lenses with side coverage block the most wind, and a retainer strap keeps glasses from falling.`,
      },
      {
        q: 'Can tower climbers use eye drops while working?',
        a: `Use them on the ground or in the truck, not while climbing or tied off. Clean your hands first and get out of the wind before tipping your head back.`,
      },
      {
        q: 'Can tower crews leave eye drops in the truck between sites?',
        a: `Not for long in hot or freezing weather. Quell’s label says {storage}, so carry the bottle in a pocket or a bag that comes indoors with you.`,
      },
    ],
  },

  {
    slug: 'why-are-my-eyes-dry-at-home-but-not-at-work',
    title: 'Why are my eyes dry at home but not at work?',
    description:
      'If your eyes feel fine at the office but dry out every evening at home, the cause is usually in the house: heat, fans, TV and late screens. How to sort it out.',
    category: 'choosing',
    addedOn: '2026-12-01',
    body: [
      {
        p: `When eyes feel fine at work but dry at home, the difference usually lies in the air and the habits at home. Houses are often heated or cooled more aggressively than offices, with a vent, fan or space heater close to the couch or bed, and evenings bring long, unblinking stretches of TV and phone. Change one thing at a time to find the cause, and see an eye doctor if dryness keeps returning.`,
      },
      { h: 'How the place you sit changes your eyes' },
      {
        p: `The eye’s surface is covered by the tear film: a mucus layer next to the eye, water in the middle and a thin oil layer on top that slows evaporation. Blinking spreads it fresh. Two things decide how dry your eyes feel at the end of a few hours: how quickly that film evaporates, which depends on the air around you, and how often and how fully you blink, which depends on what you’re doing. Home and work can differ on both.`,
      },
      { h: 'Home heating and cooling are often harsher' },
      {
        p: `Many office buildings run central systems that mix in outside air and cycle gently. Homes tend toward bigger swings. A thermostat set to 72°F on a January evening runs the furnace hard, a wood stove or fireplace throws dry heat across the living room, and a space heater by the couch blows straight at your face. In summer, a window unit next to the bed or a living room air conditioner on high pulls moisture from the air as it cools. All of these speed evaporation from the tear film.`,
      },
      {
        list: [
          `Look at where the nearest register, radiator, space heater or air conditioner is in relation to your usual seat and your pillow.`,
          `Notice whether the dryness starts soon after the heat or air conditioning kicks on.`,
          `Check ceiling fans. Many run all night at home but don’t exist at the office.`,
          `A small hygrometer, sold at hardware stores, shows the room’s humidity so you can compare rooms and seasons.`,
        ],
      },
      { h: 'Evening screens are different from work screens' },
      {
        p: `It seems odd that eyes would feel worse at home when work means hours at a monitor, but home screen time is often more absorbing. A movie, a game or an hour scrolling a phone in bed holds your attention longer than a spreadsheet, and people blink less when they’re absorbed. Phones are held closer than monitors, and lying in bed with a phone overhead keeps your eyes opened wider. At work, meetings, conversations and walks to the printer break up the staring in a way a couch evening doesn’t.`,
      },
      {
        list: [
          `Put the phone down for the last half hour before sleep.`,
          `During a show, look away from the TV at the end of each scene and blink slowly a few times.`,
          `Keep a lamp on while watching or scrolling; a dark room with one bright screen invites a fixed stare.`,
          `Sit back from the TV rather than close to it.`,
        ],
      },
      { h: 'The end of the day itself' },
      {
        p: `Home is also where you are at the end of a long day. Tired eyes and dry eyes often feel alike, and after eight or ten hours of work, your eyes may simply be done. If the dryness only appears on weeknights and fades on weekends at home, fatigue is a likely part of it. If it’s just as bad on a Saturday afternoon on the couch, look harder at the room. Our guide to [dry eyes in the evening](/guides/dry-eyes-in-the-evening) goes further into the late-day pattern.`,
      },
      { h: 'Bedrooms and mornings' },
      {
        p: `Some people notice home dryness mostly on waking. Hours of sleep with a vent or fan pushing air across the bed, or a bedroom heated warm and dry all night, can leave eyes gritty in the morning. Point the airflow away from the bed, turn the thermostat down at bedtime and consider a humidifier in the bedroom during the heating season, cleaned as its maker says. If your eyelids may not close completely while you sleep, that’s something to raise with an eye doctor.`,
      },
      { h: 'How to test it, one change at a time' },
      {
        list: [
          `For a week, jot down when your eyes feel driest at home and what you were doing: TV, phone, reading, cooking, sleeping.`,
          `Note which room you were in and whether the heat, air conditioning or fan was running.`,
          `Change one thing, such as turning off the ceiling fan, moving your chair away from the vent or setting the phone aside an hour before bed.`,
          `Give it several days, then try the next change.`,
          `Bring your notes to an eye doctor if nothing helps. A record of when and where your eyes feel dry is useful in an exam.`,
        ],
      },
      {
        p: `Our [self-check](/self-check) can help you organize what you notice, though it’s not a diagnosis.`,
      },
      { h: 'Where eye drops fit' },
      {
        p: `A lubricating drop can be part of the evening routine along with the changes above. Quell is designed to reinforce the tear film’s oil layer to help reduce moisture loss. Its label lists its Uses as: {uses}. The directions read: {directions}. At home, a sensible place for the bottle is a cool drawer or shelf, not beside the space heater or on a sunny windowsill, since the label says: {storage}.`,
      },
      {
        p: `The caution on the label reads: {warnings}. The [Drug Facts page](/drug-facts) has the full panel, and the [home page](/#buy) has ordering details.`,
      },
      { h: 'When home dryness needs a doctor' },
      {
        p: `If you’ve made changes at home and your eyes still feel dry most evenings, or if dryness comes with pain, blurred vision that doesn’t clear with blinking, or sensitivity to light, an eye doctor is the right next step. Working out the cause belongs to them. The label’s own guidance is: {stopUse}`,
      },
    ],
    faq: [
      {
        q: 'Why do my eyes get dry at home in the evening?',
        a: `Evenings at home often combine heated or cooled air from a nearby vent, fan or space heater with long, absorbing screen time, which slows blinking. End-of-day fatigue can add to it.`,
      },
      {
        q: 'Can my house make my eyes dry?',
        a: `The air in it can. A furnace, wood stove, space heater, window air conditioner or ceiling fan can dry or move the air near your face and speed evaporation from your eyes.`,
      },
      {
        q: 'Why are my eyes fine at the office but not at home?',
        a: `Offices often have gentler, steadier ventilation and more breaks in screen time. Home can mean a closer heat source, a fan, and hours of TV or phone use with fewer blinks.`,
      },
      {
        q: 'How do I figure out what is drying my eyes at home?',
        a: `Keep simple notes for a week on when, where and doing what your eyes feel driest, then change one thing at a time. Bring the notes to an eye doctor if nothing helps.`,
      },
    ],
  },

  {
    slug: 'dry-eyes-for-ice-sculptors',
    title: 'Dry eyes for ice sculptors',
    description:
      'Ice carvers work in freezers, outdoor cold and flying ice chips, often under bright lights. How to keep your eyes comfortable from the studio to the festival.',
    category: 'using',
    addedOn: '2026-12-01',
    body: [
      {
        p: `Ice sculptors get dry eyes from very cold, dry freezer or outdoor air, wind at winter festivals, fine ice chips thrown by chainsaws and grinders, and long, focused stares at detail work under bright lights. Wear the eye protection your shop or event requires, choose sealed goggles for power tools, keep your eye drop bottle in an inside pocket, and use drops on breaks with clean, dry hands.`,
      },
      { h: 'Why ice carving dries the eyes' },
      {
        p: `Carving ice means working where the air is coldest. Studio carvers spend hours in walk-in freezers or chilled rooms so blocks don’t soften, and event carvers stand outside at winter carnivals, weddings and holiday displays, sometimes through the night. Very cold air holds almost no moisture, so it pulls water from the eye’s surface quickly. The tear film that covers the eye has three layers: mucus against the eye, water in the middle and a thin oil layer on top that slows evaporation. In freezing air, that film thins between blinks faster than usual.`,
      },
      {
        list: [
          `Chainsaws, die grinders and rotary tools throw a constant spray of ice chips and fine frost.`,
          `Detail work, like cutting lettering or feathering a wing, holds your eyes fixed on one spot, and blinking slows.`,
          `Display lights and the glare off clear ice make you squint.`,
          `Outdoor events add wind, and a crowd watching means fewer breaks.`,
          `Between sessions, warm vans and green rooms dry the eyes from the other direction.`,
        ],
      },
      { h: 'Eye protection when carving with power tools' },
      {
        p: `Your studio’s or event’s safety rules come first, along with the tool makers’ instructions. Sealed goggles or a face shield over safety glasses keep ice chips out far better than open glasses, and they also block a good deal of the cold air moving across the eye. Fogging is the usual complaint in freezers, because warm breath meets a cold lens.`,
      },
      {
        list: [
          `Use goggles with anti-fog coating or vents, and keep a spare pair warm in an inside pocket for quick swaps.`,
          `Wear a neck gaiter below the goggles, and breathe downward so your breath doesn’t rise into the lenses.`,
          `When you switch from a chainsaw to hand chisels, keep the safety glasses on; chips still fly.`,
          `Wipe lenses with a clean, dry cloth, not a wet glove, which leaves streaks that freeze.`,
        ],
      },
      { h: 'Detail work, lights and blinking' },
      {
        p: `The finishing stage of a sculpture is slow and exacting, and the harder you concentrate, the less you blink. Bright work lights on clear ice add glare. Every few minutes, step back to look at the whole piece from across the room or the plaza. That shift in focus naturally brings a few full blinks. Angle work lights so they hit the ice from the side rather than shining back toward you, and if you use a headlamp, tip it down onto the cut.`,
      },
      { h: 'If an ice chip hits your eye' },
      {
        p: `A small piece of clean ice usually melts and rinses away with your tears. Blink, don’t rub, and step away from the tools. Grit from the floor, sawdust from a wooden base or a metal flake from a tool is a different matter. If something still feels stuck, or if your eye hurts or your vision changes, stop carving and have an eye doctor or urgent care look at it. Drops aren’t meant for washing out debris.`,
      },
      { h: 'Using eye drops on a carving day' },
      {
        p: `Quell’s directions read: {directions}. On a long carving day, that fits naturally around breaks: before you start, at a meal and after you pack up.`,
      },
      {
        list: [
          `Leave the freezer or step out of the wind.`,
          `Take off your gloves and dry your hands. Cold, wet fingers are clumsy and can drip water onto the dropper.`,
          `Follow the label: {tip}.`,
          `Tip your head back, place the drop and close your eyes for a few seconds before your goggles go back on.`,
        ],
      },
      { h: 'Keeping drops from freezing' },
      {
        p: `Quell’s label gives a storage range: {storage}. A walk-in freezer is far below that, and so is a tool bag left outside at a winter festival or a van parked through a freezing night. Carry the bottle in an inside chest pocket where your body keeps it near room temperature, and store it indoors between jobs. Don’t warm it on a heat gun, a propane heater or a vehicle vent, any of which can push it past the high end of the range.`,
      },
      { h: 'After the carving' },
      {
        p: `Moving from a freezer or a frozen plaza into a heated room can leave your eyes feeling tight and dry. Sit away from heater vents, take goggles off slowly so they don’t fog, and give your eyes a few slow, full blinks. At home in winter, a bedroom humidifier and a slightly cooler thermostat at night can help. Our guide to [dry eyes from cold air](/guides/dry-eyes-from-cold-air) explains why freezing weather is so drying.`,
      },
      { h: 'About Quell' },
      {
        p: `Quell is a lubricating eye drop designed to reinforce the tear film’s oil layer to help reduce moisture loss. Its Uses read: {uses}. The caution on the label reads: {warnings}. Read the full panel on the [Drug Facts page](/drug-facts) before ordering. It ships from Brentwood, Tennessee, to US addresses for {shipping}, or free on {freeBottles} or more bottles, and no delivery date is promised, so order ahead of a busy event season. You can [order here](/#buy). The label sets its own stopping point: {stopUse}`,
      },
    ],
    faq: [
      {
        q: 'Why do my eyes get dry carving ice?',
        a: `Ice carvers work in freezing, very dry air, often with wind or fans, and detail work under bright lights slows blinking. Warm, dry rooms between sessions add to it.`,
      },
      {
        q: 'What eye protection do ice sculptors use?',
        a: `Follow your studio’s or event’s safety rules and the tool makers’ instructions. Sealed goggles or a face shield over safety glasses keep ice chips out and also block cold air.`,
      },
      {
        q: 'How do I keep my goggles from fogging in a freezer?',
        a: `Use anti-fog or vented goggles, wear a neck gaiter, breathe downward, and keep a spare pair warm in an inside pocket to swap in when one fogs.`,
      },
      {
        q: 'Can eye drops freeze in a walk-in freezer?',
        a: `A freezer is far below Quell’s labeled storage range, {storage}. Keep the bottle in an inside chest pocket and store it indoors between jobs.`,
      },
    ],
  },
]
