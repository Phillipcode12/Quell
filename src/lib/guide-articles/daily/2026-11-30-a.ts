import type { Guide } from '@/lib/guide-types'
export const DAILY_20261130_A: Guide[] = [
  /*
   * Sources fetched 2026-11-30 for dry-eye-relief-spanish-fork-ut:
   * - NOAA Regional Climate Centers ACIS (data.rcc-acis.org), 1991-2020 monthly normals,
   *   raw JSON saved at .daily-job/acis1130/USC00428119.json
   *   (SPANISH FORK POWER HOUSE, UT, elev 4720 ft: highs Jan 38.3, Feb 45.1, Jun 85.7,
   *   Jul 93.1, Aug 90.7, Sep 81.1, Nov 50.8, Dec 38.4 F; lows Jan 22.0, Feb 25.7,
   *   Mar 32.7, Jul 61.1, Nov 31.0, Dec 22.7 F; precip Apr 2.47 highest, Jun 0.97,
   *   Jul 0.57 lowest, Aug 0.74, Dec 1.97; sum of months 20.19 in; Jun-Aug 2.28 in;
   *   snowfall Jan 17.3, Feb 14.1, Mar 6.8, Apr 4.2, Oct 0.5, Nov 7.4, Dec 15.7 in,
   *   May-Sep 0.0; sum 66.0 in)
   * Neighbor read first: Provo (2026-11-15-b), built on Provo BYU, Y Mountain, Utah Lake,
   * Sundance and campus study. This one uses only the Spanish Fork station. No landmarks.
   */
  {
    slug: 'dry-eye-relief-spanish-fork-ut',
    title: 'Dry eye relief in Spanish Fork, Utah',
    description:
      'Spanish Fork’s July averages just over half an inch of rain and its winters bring 66 inches of snow. What NOAA’s numbers mean for dry eyes, month by month.',
    category: 'local',
    addedOn: '2026-11-30',
    body: [
      {
        p: `Dry eye relief in Spanish Fork means planning around two hard seasons. NOAA’s normals for the local station show July with barely half an inch of rain and highs near 93°F, then a winter with about 66 inches of snow and a furnace running from November into March. Keep vents and wind off your face, blink fully at screens, and use a lubricating drop as its label directs. Pain, vision changes or dryness that keeps returning belong with an eye doctor.`,
      },
      { h: 'Spanish Fork weather by the numbers' },
      {
        p: `The NOAA station that carries the town’s name is the Spanish Fork Power House station, at about 4,720 feet. NOAA’s 1991–2020 climate normals for it, as published through the National Weather Service’s NOWData, show a town with four very different seasons and not much water in any of them:`,
      },
      {
        list: [
          `About 20.19 inches of precipitation in a normal year, counting melted snow.`,
          `July is the driest month at 0.57 inches, with August (0.74) and June (0.97) close behind. Those three months together bring only 2.28 inches.`,
          `April is the wettest month, at 2.47 inches.`,
          `Normal snowfall adds up to about 66 inches, led by January (17.3), December (15.7) and February (14.1).`,
          `July’s normal high is 93.1°F. January’s is 38.3°F, with a normal low of 22°F.`,
        ],
      },
      { h: 'Why July and August are the hard months' },
      {
        p: `Summer is when the station’s rain gauge nearly goes quiet. A month with half an inch of rain and highs in the 90s leaves the air thirsty, and the tear film is one of the wettest surfaces it can reach. The film has three layers: an oil layer on top that slows evaporation, a watery middle and a mucus layer against the eye. Dry, hot, moving air pulls water through that top layer faster, so eyes that feel fine at breakfast can feel gritty by the time the afternoon heat peaks.`,
      },
      {
        p: `The daily swing is part of the pattern. July’s normal low is 61.1°F, about 32 degrees below the high, so a cool, comfortable morning turns into a very different afternoon. A few habits fit that rhythm:`,
      },
      {
        list: [
          `Do mowing, garden work and outdoor chores early, before the heat builds.`,
          `Wear wraparound sunglasses for yard work; they block blowing grass and dust along with glare.`,
          `Aim the car’s air conditioning at your chest, not your face, on errands in the afternoon.`,
          `On a long screen day indoors, look away every 20 minutes and blink fully a few times.`,
        ],
      },
      { h: 'Sixty-six inches of snow and a furnace that rarely rests' },
      {
        p: `Normal lows sit below freezing in November, December, January and February, and March only edges past it at 32.7°F. That means heating systems carry most of the load for close to five months. Furnace air is the main dry-eye problem of a Spanish Fork winter. Cold outdoor air holds little moisture, and warming it inside without adding any drops its relative humidity, so a family room can feel parched while snow piles up in the yard.`,
      },
      {
        list: [
          `Close or redirect a floor register that blows toward the couch or the bed.`,
          `Run a clean humidifier in the bedroom, following its maker’s cleaning directions.`,
          `Keep space heaters pointed at your feet, not your face.`,
          `Give your eyes a break from the TV or phone during long evenings indoors.`,
        ],
      },
      {
        p: `Our guide to [winter heating and dry eyes](/guides/winter-heating-and-dry-eyes) goes room by room if your house feels driest from December on.`,
      },
      { h: 'Snow glare, scraping and the winter drive' },
      {
        p: `A storm that leaves fresh snow on the ground also leaves a bright, reflective surface once the sky clears. Squinting against that glare while shoveling the driveway is hard on eyes that already feel dry, and sunglasses help. In the car, the defroster tends to aim warm, dry air straight up the windshield and back toward the driver. Once the glass clears, switch the airflow to the floor vents and keep the dash vents angled away from your eyes.`,
      },
      { h: 'Spring: wetter, but still a dry-eye season for some' },
      {
        p: `March and April bring the station’s steadiest moisture, with April at 2.47 inches and some late snow on top (6.8 inches in March, 4.2 in April). Nights warm past freezing, and the furnace finally gets a rest. Spring cleanup is its own source of trouble, though: raking dead growth, sweeping out the garage and clearing the gutters all stir up dust. Glasses or sunglasses, and a pause to blink when grit flies, help more than pushing through.`,
      },
      { h: 'What the altitude adds' },
      {
        p: `At about 4,720 feet, Spanish Fork sits high enough that summer sun is strong and evaporation is quick. Our guide to [dry air, wind and altitude](/guides/dry-air-wind-and-altitude) explains why high, dry places speed up moisture loss from the eye, and what tends to help.`,
      },
      { h: 'Quell’s label, as printed' },
      {
        p: `Quell is a lubricating eye drop designed to reinforce the tear film’s oil layer to help reduce moisture loss. The Drug Facts panel gives its Uses as: {uses}. Directions: {directions}. And one line to follow each time: {tip}.`,
      },
      {
        p: `Read the warning before the first drop: {warnings}. Storage matters at both ends of a Spanish Fork year, because a car in a July parking lot and a car in a January driveway both leave the label’s range: {storage}. Keep the bottle in a bag that comes inside with you. The full panel is on our [Drug Facts page](/drug-facts).`,
      },
      { h: 'Ordering Quell to Spanish Fork' },
      {
        p: `Quell ships from Brentwood, Tennessee, to Spanish Fork and every other US address. Checkout works as a guest, shipping is {shipping}, and orders of {freeBottles} or more bottles ship free. A tracking email follows once the package is on its way, but no delivery date is promised, so reorder before the bottle runs low. Unopened bottles can be refunded within {returnDays} days of delivery without sending them back. See the [Spanish Fork page](/eye-drops/spanish-fork-ut) and the [Utah page](/eye-drops/state/utah), or order from the [home page](/#buy).`,
      },
      { h: 'When to see an eye doctor' },
      {
        p: `A drop is for everyday dryness. When dryness keeps returning through a season, or comes with symptoms that don’t fit dry air, an eye doctor can find the cause and decide what to do. The label is plain about when to stop: {stopUse}`,
      },
      {
        p: `Anything that gets into the eye, such as grit, fertilizer, de-icer or a splash from the garage, is a job for an eye doctor, urgent care or Poison Control, not a lubricating drop. Our list of [eye symptoms that need a doctor](/guides/eye-symptoms-that-need-a-doctor) covers the ones not to wait on, and the [dry eye self-check](/self-check) can help you describe what you feel. It’s not a diagnosis.`,
      },
    ],
    faq: [
      {
        q: 'How much snow does Spanish Fork, Utah get?',
        a: `NOAA’s 1991–2020 normals for the Spanish Fork Power House station add up to about 66 inches of snow in a normal year, with January (17.3 inches), December (15.7) and February (14.1) the snowiest months.`,
      },
      {
        q: 'What is the driest month in Spanish Fork?',
        a: `July, at 0.57 inches of precipitation in NOAA’s normals for the Spanish Fork Power House station. August (0.74 inches) and June (0.97) are the next driest, so summer is the station’s dry season.`,
      },
      {
        q: 'What is the elevation of Spanish Fork, Utah?',
        a: `NOAA lists the Spanish Fork Power House weather station at about 4,720 feet. Dry air at that height pulls moisture from the eye’s surface quickly, especially on hot summer afternoons.`,
      },
      {
        q: 'Can I order Quell eye drops to Spanish Fork?',
        a: `Yes. Quell ships from Brentwood, Tennessee, to Spanish Fork and anywhere else in the US, with guest checkout and a tracking email. No delivery date is promised, so order before you run out.`,
      },
    ],
  },
  /*
   * Sources fetched 2026-11-30 for dry-eye-relief-troy-ny:
   * - NOAA Regional Climate Centers ACIS (data.rcc-acis.org), 1991-2020 monthly normals,
   *   raw JSON saved at .daily-job/acis1130/USC00308600.json
   *   (TROY LOCK AND DAM, NY, elev 15 ft: highs Jan 34.2, Feb 37.1, Mar 46.0, Apr 60.2,
   *   Jul 85.6, Aug 84.1, Oct 63.7, Nov 51.0, Dec 39.7 F; lows Jan 16.9, Feb 18.2,
   *   Mar 26.2, Apr 37.7, Jul 64.1, Oct 43.2, Nov 33.2, Dec 24.7 F; precip Feb 2.43 lowest,
   *   Jan 2.65, Jun 4.61, Jul 4.64 highest, Oct 4.23; sum of months 42.09 in;
   *   snowfall all M, so no snowfall figure is given)
   * Neighbors read first: Albany (2026-11-16-c: airport station, session days, April
   * humidity, the track and the lakes) and Saratoga Springs (2026-11-29-d: shoveling,
   * short days, summer AC). No river or landmark named: built on the station alone.
   */
  {
    slug: 'dry-eye-relief-troy-ny',
    title: 'Dry eye relief in Troy, New York',
    description:
      'Troy gets about 42 inches of rain and melted snow a year, yet eyes feel driest in winter. NOAA’s monthly numbers and day-to-day dry eye relief.',
    category: 'local',
    addedOn: '2026-11-30',
    body: [
      {
        p: `Dry eye relief in Troy is mostly about the indoor air. NOAA’s normals for the Troy Lock and Dam station show about 42 inches of precipitation spread across every month, but lows below freezing from December through March, so heat runs for a third of the year and dries the rooms you live in. Keep vents off your face, add moisture to the bedroom, blink fully at screens, and use a lubricating drop as its label directs. See an eye doctor if dryness persists.`,
      },
      { h: 'Troy’s climate, month by month' },
      {
        p: `The NOAA station that carries the city’s name is the Troy Lock and Dam station, at about 15 feet above sea level. NOAA’s 1991–2020 climate normals for it, as published through the National Weather Service’s NOWData, read like this:`,
      },
      {
        list: [
          `About 42.09 inches of precipitation in a normal year, with no month below 2.4 inches.`,
          `February is the driest month at 2.43 inches; July is the wettest at 4.64, with June (4.61) close behind.`,
          `January’s normal high is 34.2°F and its normal low is 16.9°F.`,
          `Normal lows stay below freezing in December (24.7°F), January, February and March (26.2°F).`,
          `July’s normal high is 85.6°F, with a low of 64.1°F.`,
        ],
      },
      {
        p: `The station’s snowfall normals are missing from NOAA’s data, so this guide gives no snowfall figure for Troy.`,
      },
      { h: 'A wet climate with a dry-eye season' },
      {
        p: `On paper, Troy never has a dry month. That surprises people whose eyes feel worst in January. The explanation is temperature. Air near 17°F holds very little water to begin with. When a furnace, boiler or heat pump warms that air to the high 60s without adding moisture, its relative humidity falls sharply. The eye’s tear film, with its oil layer on top, a watery middle and mucus underneath, loses water faster in that air. So the dry season in Troy is an indoor one, and it runs roughly from the first hard cold in December until the lows climb back above freezing in April.`,
      },
      { h: 'November: the heat comes on' },
      {
        p: `November is the hinge month. Its normal low of 33.2°F sits just above freezing, and its high of 51°F makes for chilly afternoons, so thermostats get turned up through the month even before winter sets in. Eyes that were comfortable in October, a wet month here at 4.23 inches, can start to feel scratchy by Thanksgiving. A few steps for the start of the heating season:`,
      },
      {
        list: [
          `Change the furnace filter and vacuum the registers before the first cold week, so less dust rides the warm air.`,
          `Set up a humidifier in the bedroom and clean it on the schedule its maker gives.`,
          `Move a desk or reading chair away from a radiator, baseboard heater or vent.`,
          `Keep a space heater aimed low, at your legs, never at your face.`,
        ],
      },
      { h: 'The coldest stretch: December through February' },
      {
        p: `With January lows near 17°F and February not much warmer at 18.2°F, the heat in Troy homes, offices and classrooms rarely shuts off. That’s when screen time and indoor air team up. People blink less while concentrating on a monitor or phone, and each blink they skip is a chance for the tear film to thin in dry, heated air. Try the 20-20-20 habit: every 20 minutes, look about 20 feet away for 20 seconds and blink fully a few times.`,
      },
      {
        p: `Outdoors, the problem is cold wind rather than dry air. Waiting for a bus, walking a dog or clearing a windshield in the morning means moving air on the eye’s surface. Wraparound sunglasses or regular glasses block some of it. In the car, let the defroster clear the glass, then send the heat to the floor so it isn’t blowing into your eyes for the whole drive.`,
      },
      { h: 'March and April: the thaw' },
      {
        p: `March is still cold at night (a normal low of 26.2°F), but its high of 46°F is a clear step up, and April’s normal low of 37.7°F finally clears freezing. As the furnace runs less, many people notice their eyes settle. Spring cleaning stirs up a winter’s worth of dust, though, so open windows on a calm day and wear glasses if you’re sweeping out a garage or basement.`,
      },
      { h: 'Summer in Troy' },
      {
        p: `June and July are the wettest months at the station, and highs in the mid-80s come with humid air. Eyes usually feel better then. Air conditioning is the thing to watch: a vent blowing across a desk or a car’s dash vents pointed at your face dry the eyes in the same way furnace air does. Angle them away.`,
      },
      { h: 'What Quell’s label says' },
      {
        p: `Quell is an over-the-counter lubricating eye drop, designed to reinforce the tear film’s oil layer to help reduce moisture loss. Its Drug Facts panel lists the Uses as: {uses}. The directions read: {directions}. While using it: {tip}.`,
      },
      {
        p: `In a Troy winter, storage is about the cold. The label says: {storage}. With normal January lows around 17°F, a bottle left in a parked car is far outside that range, so bring it inside. The panel’s warning reads: {warnings}. Everything else is on our [Drug Facts page](/drug-facts).`,
      },
      { h: 'Ordering Quell to Troy' },
      {
        p: `Orders ship from Brentwood, Tennessee, to Troy and any other US address. There’s no account to create; checkout works as a guest. Shipping is {shipping}, or free on {freeBottles} or more bottles. You’ll get a tracking email once the order ships, though no delivery date is promised. Unopened bottles can be refunded within {returnDays} days of delivery, with nothing to send back. Visit the [Troy page](/eye-drops/troy-ny) or the [New York page](/eye-drops/state/new-york), or go straight to the [order form](/#buy).`,
      },
      { h: 'When dryness needs an eye exam' },
      {
        p: `Drops are for everyday dryness. If your eyes stay uncomfortable after the heat goes off in spring, or keep getting worse through the winter, an optometrist or ophthalmologist can find the cause and decide what to do. Quell’s label is direct about when to stop: {stopUse}`,
      },
      {
        p: `Bring the names of anything you put in your eyes, and a note of when the dryness is worst, to the visit. Our guide to [eye symptoms that need a doctor](/guides/eye-symptoms-that-need-a-doctor) lists the signs that shouldn’t wait.`,
      },
    ],
    faq: [
      {
        q: 'How much rain does Troy, NY get a year?',
        a: `NOAA’s 1991–2020 normals for the Troy Lock and Dam station total about 42.09 inches of precipitation a year. February is the driest month at 2.43 inches and July the wettest at 4.64.`,
      },
      {
        q: 'How cold does it get in Troy, New York in winter?',
        a: `January’s normal low at the Troy Lock and Dam station is 16.9°F, with a normal high of 34.2°F. Normal lows stay below freezing from December through March.`,
      },
      {
        q: 'Why do my eyes feel dry in Troy when it’s so wet?',
        a: `Troy’s precipitation is spread across every month, but winter air is cold and holds little water. Once indoor heat warms it, the relative humidity drops, and the tear film loses moisture faster.`,
      },
      {
        q: 'Does Quell deliver to Troy, NY?',
        a: `Yes. Quell ships from Brentwood, Tennessee, to Troy and every other US address, with guest checkout and a tracking email. No delivery date is promised, so order a little ahead.`,
      },
    ],
  },
  {
    slug: 'is-it-safe-to-buy-opened-or-secondhand-eye-drops',
    title: 'Is it safe to buy opened or secondhand eye drops?',
    description:
      'An opened bottle of eye drops has a history you can’t check. Why to skip secondhand and resale bottles, what a sealed one tells you, and where Quell is sold.',
    category: 'ordering',
    addedOn: '2026-11-30',
    body: [
      {
        p: `No. Skip any eye drop bottle that has already been opened, whether it comes from a resale listing, a yard sale or a friend clearing out a cabinet. You can’t know where it was stored, whether the tip touched a surface, or whose eyes it has been near. Buy a sealed bottle from the maker or a pharmacy instead, check the seal and the label when it arrives, and keep opened bottles to one person.`,
      },
      { h: 'Why an opened bottle is a different product' },
      {
        p: `A sealed bottle has had one owner since it was filled: the company that made it. Once the cap comes off, everything that happens to it depends on the person holding it. Eye drop labels say so in their own way. Quell’s panel has a line meant for every single use: {tip}. Nobody selling an opened bottle can show you that the tip never brushed an eyelash, a countertop or the inside of a purse.`,
      },
      {
        p: `Then there is temperature. The label sets a storage range: {storage}. A bottle that spent a July afternoon in a car or a January night in a garage may have been outside that range for hours, and nothing about the bottle will tell you. The seller may not know either.`,
      },
      { h: 'What a resale listing can’t tell you' },
      {
        list: [
          `How long the bottle has been open, and how many times it has been used.`,
          `Whether it was ever used by more than one person.`,
          `Where it was kept: a bathroom shelf, a hot car, a cold mailbox.`,
          `Whether the tip ever touched anything.`,
          `Whether the solution has changed since it was opened.`,
        ],
      },
      {
        p: `Even a photo of a full-looking bottle answers none of these. Eye drop bottles hold a small amount, so a bottle used for a week can look nearly untouched.`,
      },
      { h: 'Unopened, but secondhand: what to check' },
      {
        p: `A sealed bottle someone bought and never used is a different case, though it still carries some unknowns about storage. If you’re weighing one, look closely before you put anything in your eye:`,
      },
      {
        list: [
          `The tamper seal is intact, with no tears, gaps or signs it was lifted and pressed back down.`,
          `The carton and bottle labels match, and the Drug Facts panel is readable.`,
          `The expiration date is printed and still ahead of you.`,
          `The solution looks the way the label says it should.`,
        ],
      },
      {
        p: `For Quell, that last point has a specific answer. The panel says: {milky}. That color is expected: {appearance} What isn’t expected is a change, and the label names it plainly. The Do not use line reads: {doNotUse}.`,
      },
      {
        p: `If any of those checks fail, or the seller can’t say where the bottle came from, pass. Our guide on [how to tell if eye drops are counterfeit](/guides/how-to-tell-if-eye-drops-are-counterfeit) covers packaging details worth comparing.`,
      },
      { h: 'Can you take an opened bottle from a friend?' },
      {
        p: `A friend offering a half-used bottle means well, but the same unknowns apply, plus one more: it has been in their eyes. Eye drops are meant for one person. Our guide on [whether you can share eye drops](/guides/can-you-share-eye-drops) explains why. If a friend’s drop helped them and you want to try it, write down the name and buy your own sealed bottle.`,
      },
      { h: 'Where to buy Quell new' },
      {
        p: `Quell is sold through this site, which is the [official place to buy it](/guides/is-quelldrop-the-official-quell-site), and every order ships sealed from Brentwood, Tennessee. Checkout works as a guest, buyers must be 18 or older, and shipping is {shipping}, or free on {freeBottles} or more bottles. If an order arrives damaged, incorrect or with a broken seal, we replace it. You can read the full [Drug Facts](/drug-facts) before you buy, so you know what the bottle should look like when it arrives.`,
      },
      { h: 'If you already used a secondhand bottle' },
      {
        p: `Stop using it, and don’t pass it on to anyone else. If your eyes feel fine, simply start fresh with a sealed bottle. If they feel worse, the label’s stop-use guidance applies: {stopUse} Bring the bottle to the appointment so the doctor can see what it was.`,
      },
      { h: 'What to do with extra bottles of your own' },
      {
        p: `If you bought more Quell than you need, there’s no reason to sell it. Unopened bottles can be refunded within {returnDays} days of delivery, and you don’t have to send them back. Our page on [refunds for unopened bottles](/guides/how-to-return-an-unopened-bottle) walks through it. Opened bottles should stay with the person using them until they’re finished or thrown out.`,
      },
    ],
    faq: [
      {
        q: 'Can I buy used eye drops online?',
        a: `It isn’t a good idea. An opened bottle’s storage, tip contact and past users can’t be checked from a listing, so buy a sealed bottle from the maker or a pharmacy instead.`,
      },
      {
        q: 'Is it OK to buy unopened eye drops from a reseller?',
        a: `A sealed bottle is far less risky than an opened one, but you still can’t know how it was stored. Check the seal, the expiration date and the label, and skip it if anything looks off or the seller can’t say where it came from.`,
      },
      {
        q: 'Should I sell eye drops I don’t need?',
        a: `For Quell, there’s no need. Unopened bottles can be refunded within {returnDays} days of delivery without sending them back. Opened bottles should stay with the one person using them.`,
      },
      {
        q: 'What if a friend gives me their opened eye drops?',
        a: `Thank them and buy your own. Eye drops are meant for one person, and an opened bottle has a history you can’t check, including whether the tip touched anything.`,
      },
    ],
  },
  {
    slug: 'can-i-buy-eye-drops-anonymously',
    title: 'Can I buy eye drops anonymously?',
    description:
      'Not fully: an order needs a name, address, email and phone. What Quell keeps, what stays in your browser, what never reaches us, and how to ask for deletion.',
    category: 'ordering',
    addedOn: '2026-11-30',
    body: [
      {
        p: `Not completely. To ship eye drops, any online store needs a name, a delivery address and a way to reach you, and Quell’s checkout asks for a name, street address, email and phone number. You can keep it lean, though: there’s no account to create, card details go only to the payment provider’s page, and the details a guest checkout remembers stay in your own browser. We don’t sell personal information.`,
      },
      { h: 'What checkout asks for, and why each piece is needed' },
      {
        p: `Quell’s checkout has two parts. On this site you enter an email address and a Ship to section. Then the card is handled on the payment provider’s secure page. Each piece has a job:`,
      },
      {
        list: [
          `Name and street address: the package has to be addressed to someone at a real place.`,
          `Email: the order confirmation and the tracking link go there, and checkout checks that the address can receive mail so the receipt doesn’t vanish.`,
          `Phone number: the shipment needs a contact number, and checkout won’t continue without a usable one.`,
          `Card and billing address: entered only on the payment provider’s page, not on ours.`,
        ],
      },
      {
        p: `Buyers must be 18 or older. Nothing at checkout asks for a date of birth, a photo ID, a Social Security number or anything about your health or your eyes. Our guide on [whether you need ID to buy eye drops](/guides/do-you-need-id-to-buy-eye-drops) goes into the age question.`,
      },
      { h: 'Can I buy eye drops without an account?' },
      {
        p: `Yes. Every order is a guest order, so there’s no password to set and no profile to keep. You can look up an order later on the [orders page](/orders).`,
      },
      { h: 'What never reaches Quell' },
      {
        p: `Card numbers are typed directly into the payment provider’s page. According to our Privacy Policy, they never pass through or rest on our servers; we keep only a payment reference and whether the charge went through. Card details aren’t saved anywhere on this site. The policy also says the site uses no advertising trackers or third-party cookies.`,
      },
      {
        p: `If you’d rather not put your main card number online at all, some banks issue a virtual card number for one store or one purchase. Our guide on [using a virtual card number for eye drops](/guides/can-i-use-a-virtual-card-number-to-buy-eye-drops) explains how that works with Quell.`,
      },
      { h: 'What stays in your browser, and how to clear it' },
      {
        p: `When you check out as a guest, your name, address, email and phone are saved in your own browser so you don’t have to type them next time. That copy stays on your device. On a shared or borrowed computer, that’s worth undoing. Use the “Not you? Clear details” link on the cart page, or clear the browser’s site data for quelldrop.com. A private browsing window keeps less behind in the first place.`,
      },
      { h: 'What Quell keeps after you order' },
      {
        p: `An order record has to exist: what was bought, where it went, and the payment reference. The Privacy Policy says order records are kept as long as needed for tax, accounting and product safety recordkeeping, the last of which applies to over-the-counter drug sales. The information is shared only with the service providers that make an order happen (payment processing, shipping, hosting and email) under contracts limiting how they use it, and with regulators where the law requires it.`,
      },
      { h: 'Emails after a purchase' },
      {
        p: `Expect an order confirmation and a shipping email with tracking. Quell has no subscription, and after an order there is one reorder reminder email, not a stream of marketing. If you’d rather not get that reminder, our guide on [unsubscribing from Quell emails](/guides/can-i-unsubscribe-from-quell-emails) shows what to do.`,
      },
      { h: 'Buying for someone else without your name on the box' },
      {
        p: `When you send a bottle to someone else, the package is addressed to them, and the order confirmation, with the total, goes to the email you entered. Your own name still sits with the order and the payment. Our guide on whether [a gift recipient sees the price](/guides/will-the-gift-recipient-see-the-price) covers what the recipient does and doesn’t see.`,
      },
      { h: 'Asking us to delete your information' },
      {
        p: `You can ask to see, correct or export what we hold about you, and to delete anything we aren’t legally required to keep. Call {phone} ({hours}) or write to {company}, {address}. Order records needed for tax and product safety stay, but non-essential account data is deleted on request. The full text is in our [Privacy Policy](/privacy).`,
      },
    ],
    faq: [
      {
        q: 'Can you buy eye drops online without giving your name?',
        a: `No. A package has to be addressed to a person at a real address, so Quell’s checkout asks for a name, street address, email and phone number. There is no account to create.`,
      },
      {
        q: 'Does Quell keep my credit card number?',
        a: `No. Card details are entered on the payment provider’s secure page and, per our Privacy Policy, never pass through or rest on our servers. We keep only a payment reference and the outcome of the charge.`,
      },
      {
        q: 'How do I remove my saved checkout details from a computer?',
        a: `Use the “Not you? Clear details” link on the cart page, or clear the browser’s site data for quelldrop.com. Guest checkout details are saved only in that browser.`,
      },
      {
        q: 'Does Quell keep a record of my eye drop order?',
        a: `Yes. Order records are kept as long as needed for tax, accounting and product safety recordkeeping. Anything we aren’t legally required to keep can be deleted on request; call {phone} ({hours}).`,
      },
    ],
  },
  {
    slug: 'can-i-ship-eye-drops-to-a-school',
    title: 'Can I ship eye drops to a school?',
    description:
      'Yes, Quell ships to any US address, schools included. How to address a package to a teacher or staff member, who signs for it, and timing around breaks.',
    category: 'shipping',
    addedOn: '2026-11-30',
    body: [
      {
        p: `Yes. Quell ships to any US street address, including a school, so a teacher, nurse, coach or office worker can have eye drops sent to work. Put the staff member’s full name on the package, use the school’s street address, and add a room number or department in the optional second line. Check with the front office first, and avoid shipping right before a break, when the building may be closed.`,
      },
      { h: 'How to address a package to a school' },
      {
        p: `Quell’s checkout has one Ship to section: first name, last name, street address, an optional apartment or suite line, city, state, ZIP code and a phone number. For a school, fill it in like this:`,
      },
      {
        list: [
          `First and last name: the staff member who will use the drops, spelled the way the office knows them.`,
          `Street address: the school’s physical street address, not a district office across town.`,
          `Second line: the school name plus a room, department or office, such as “Room 214” or “Athletic Office.”`,
          `Phone: a number the recipient will answer, so delivery updates reach them.`,
        ],
      },
      {
        p: `Many schools have a separate mailing address for letters, or route everything through a district office. Ask the front desk which address packages should use. Our guide on [getting the shipping address right](/guides/getting-the-address-right) covers common mistakes, and the one on [shipping in care of someone else](/guides/shipping-eye-drops-in-care-of-someone-else) helps when the package needs to pass through another person.`,
      },
      { h: 'Who receives packages at a school' },
      {
        p: `Every building handles deliveries its own way. In some, packages land at the main office and staff pick them up from a mailbox or shelf. In others, a custodian or receiving clerk signs for them at a loading door and sorts them later. A quick question to the office settles it: where do packages go, how are staff told, and is anything left outside after hours? Knowing the answer keeps a small box from sitting unnoticed for days.`,
      },
      { h: 'Timing around winter break and holidays' },
      {
        p: `School calendars are the main thing to plan around. If the building closes for winter break, a package could arrive to a locked door, or sit in a cold vestibule until classes resume. We don’t promise a delivery date, so build in room. Christmas falls on Friday, December 25, this year, and New Year’s Day on Friday, January 1, 2027, and many schools close for some or all of the stretch between. If the order is going out close to a break, ship it to the staff member’s home instead. Our guide to [shipping to an office closed for the holidays](/guides/shipping-eye-drops-to-an-office-closed-for-holidays) covers the same problem for workplaces in general.`,
      },
      { h: 'Cold vestibules and hot loading docks' },
      {
        p: `The label gives a storage range: {storage}. A package left in an unheated entry in January, or on a sunny dock in late spring, can go well outside it. Ask the office to bring packages inside, and have the recipient pick it up the day tracking shows it delivered. If a bottle arrives damaged, incorrect or with a broken seal, we replace it.`,
      },
      { h: 'Colleges and universities are different' },
      {
        p: `A college campus usually runs its own mail center, with rules for faculty, staff and students that differ by building. Use the full departmental address the campus publishes, and ask the department’s office manager how packages are handled. For students living on campus, our guide to [shipping eye drops to a college dorm](/guides/shipping-eye-drops-to-a-college-dorm) has the details. Buyers must be 18 or older.`,
      },
      { h: 'The drops are for the adult, not the students' },
      {
        p: `A bottle sent to a teacher is for that teacher’s own eyes. Quell’s label doesn’t give directions for children, so it shouldn’t go into a classroom supply box or a nurse’s office stock for students; questions about a child’s eyes belong with their doctor. Keep the bottle in a bag or desk drawer, out of students’ reach. The label says: {swallowed}.`,
      },
      { h: 'Sending it as a gift' },
      {
        p: `Plenty of these orders are thank-you gifts for a teacher who spends long days under bright lights at a screen and a whiteboard. Our guide to [Christmas gifts for a teacher with dry eyes](/guides/christmas-gifts-for-a-teacher-with-dry-eyes) has ideas. Use your own email at checkout so the confirmation, which shows the order total, comes to you rather than to the school.`,
      },
      { h: 'If tracking says delivered and the teacher doesn’t have it' },
      {
        p: `Start with the front office and anyone who signs for deliveries, then check a mailroom or receiving area. Packages at schools often sit a day before reaching the right room. If it still can’t be found, see our guide to [tracking that says delivered with no package](/guides/tracking-says-delivered-but-no-parcel), or call us at {phone} ({hours}).`,
      },
    ],
    faq: [
      {
        q: 'Can I have eye drops delivered to a teacher at school?',
        a: `Yes. Use the teacher’s full name, the school’s street address, and a room number or office in the second address line. Ask the front office how packages are handled first.`,
      },
      {
        q: 'What address should I use to ship a package to a school?',
        a: `Use the school building’s physical street address, unless the office tells you packages go elsewhere. Some schools use a separate mailing address or route deliveries through a district office.`,
      },
      {
        q: 'Should I ship a gift to a school over winter break?',
        a: `It’s safer not to. The building may be closed, and a package could sit in the cold until classes start again. Ship to the recipient’s home if the order goes out close to a break.`,
      },
      {
        q: 'Can a school nurse use Quell for students?',
        a: `Quell’s label doesn’t give directions for children, so it isn’t for a student supply. Questions about a child’s eyes belong with the child’s doctor.`,
      },
    ],
  },
  {
    slug: 'dry-eyes-at-a-december-graduation',
    title: 'Dry eyes at a December graduation',
    description:
      'A winter commencement means heated arena air, hours of sitting, stage lights and happy tears. How to keep dry eyes comfortable from parking lot to photos.',
    category: 'seasonal',
    addedOn: '2026-11-30',
    body: [
      {
        p: `To keep dry eyes comfortable at a December graduation, plan for warm, dry arena or gym air, a long stretch in one seat, bright stage lights and screens, and a cold walk in and out. Pick a seat away from heating vents, blink fully instead of watching the whole ceremony through your phone, pat tears with a clean tissue rather than rubbing, and carry a lubricating drop to use as its label directs.`,
      },
      { h: 'Why a winter commencement is hard on eyes' },
      {
        p: `December ceremonies move indoors, into arenas, field houses, auditoriums and school gyms. To stay comfortable for a full house of coats and people, those buildings run their heat, and heated winter air holds little moisture. Dry, warm, moving air speeds evaporation from the tear film, the thin layer of oil, water and mucus that keeps the eye’s surface smooth. Add a couple of hours of staring at a distant stage and a giant video screen, and blinking slows down too. Each skipped or half blink leaves the tear film a little thinner.`,
      },
      {
        p: `The walk in matters as well. Parking lots and campus sidewalks in December can be windy and cold, and that moving air dries the eye before you even find your seat.`,
      },
      { h: 'Before you leave home' },
      {
        list: [
          `Check the schedule so you know how long you’ll be in your seat, and plan any drop around the label’s directions rather than the program.`,
          `Pack the bottle in an inside coat pocket or a bag that stays with you, not in the car.`,
          `Bring a small pack of clean tissues for tears and a pair of sunglasses for the walk from the lot.`,
          `If you wear glasses, wear them rather than squinting at the stage.`,
          `Charge your phone so you aren’t hunched over a low-battery screen hunting for settings.`,
        ],
      },
      { h: 'Choosing a seat' },
      {
        p: `Many venues seat guests in tiers or bleachers, and the air near the top of a big room is often warmer than near the floor. Look up for ceiling vents or blowers, and along the walls for heaters, and avoid sitting in their direct path. An aisle seat lets you step out to the concourse for a minute without climbing over a row of relatives. If the family has to save a block of seats early, take a turn and let the person with the driest eyes pick the spot.`,
      },
      { h: 'During the ceremony' },
      {
        p: `Commencements have long stretches of names, and it’s tempting to keep your eyes glued to the stage. Use those stretches. Every few minutes, look down at the program, close your eyes for a couple of seconds, and give a few full, slow blinks. That spreads a fresh layer of tears across the eye.`,
      },
      {
        p: `The phone is the other trap. Filming the entire ceremony keeps your eyes locked on a small bright screen, and screen focus reduces blinking. Pick your moment: start recording when your graduate’s row stands up, then put the phone away. Many schools post a recording or a photo service afterward, which you can check on the school’s own site.`,
      },
      { h: 'Happy tears, and what to do after' },
      {
        p: `Commencement is an emotional day for a lot of families. Crying itself isn’t a problem, but wiping and rubbing afterward can be. Rubbing pulls at the eyelids and can push makeup, lint or grit toward the eye. Pat gently around the eye with a clean tissue instead. If your eyes feel scratchy once the tears stop, a few full blinks and some time in a quieter part of the concourse can help before the recessional.`,
      },
      { h: 'If you’re the graduate' },
      {
        p: `Adults crossing the stage in December, whether finishing a degree mid-year or completing a program after years of night classes, deal with the same air plus a few extras. Stage lighting is bright and can feel warm, and waiting in a line backstage or in a hallway often means standing near heating vents. Blink before you walk, keep your eyes on the person handing you the diploma rather than the lights, and keep your bottle with whoever is holding your coat and bag.`,
      },
      { h: 'Photos outside afterward' },
      {
        p: `The rush to take pictures outside the venue usually happens in December wind and, depending on the hour, low winter sun. Turn so the wind is at your back while you wait for everyone to gather. Sunglasses until the shot is ready save a lot of squinting. Our guide to [dry eyes in holiday family photos](/guides/dry-eyes-in-holiday-family-photos) covers the posing side, and [dry eyes at a winter wedding](/guides/dry-eyes-at-a-winter-wedding) has more on long indoor ceremonies in cold weather.`,
      },
      { h: 'Using Quell on graduation day' },
      {
        p: `Quell is a lubricating eye drop, designed to reinforce the tear film’s oil layer to help reduce moisture loss. Its Uses: {uses}. Its directions: {directions}. Because a crowded arena isn’t the cleanest place, wash or sanitize your hands first, and follow this line every time: {tip}. A restroom or a quiet corner of the concourse is easier than your seat.`,
      },
      {
        p: `Keep the bottle out of a cold car while you’re inside: {storage}. Before the first use, read the warning: {warnings}. The [Drug Facts page](/drug-facts) has the full panel.`,
      },
      { h: 'When it isn’t just a long day' },
      {
        p: `Dry, tired-feeling eyes after a long ceremony usually ease once you’re home. If they don’t, or something more is going on, the label is clear: {stopUse} Anything that gets into the eye, like confetti, glitter, a flying cap corner or a splash, is for an eye doctor or urgent care, not a lubricating drop. More winter-occasion guides are on our [gifts and holidays page](/guides/topic/seasonal).`,
      },
    ],
    faq: [
      {
        q: 'Why do my eyes feel dry at a graduation ceremony?',
        a: `Indoor December ceremonies run heat in big rooms, and warm, dry air speeds evaporation from the tear film. Hours of watching a stage or a phone screen also slow blinking.`,
      },
      {
        q: 'Can I use eye drops during a graduation ceremony?',
        a: `You can follow the label’s directions wherever you are, but a restroom or quiet concourse corner is easier than a crowded seat. Clean your hands first and keep the tip from touching anything.`,
      },
      {
        q: 'How do I keep from rubbing my eyes after crying at graduation?',
        a: `Bring clean tissues and pat gently around the eyes instead of wiping. A few full blinks and a minute away from the crowd help once the tears stop.`,
      },
      {
        q: 'Where should I sit at an indoor graduation if I have dry eyes?',
        a: `Look for vents and heaters and sit outside their direct path. An aisle seat makes it easy to step out for a minute without disturbing your row.`,
      },
    ],
  },
  {
    slug: 'dry-eyes-at-a-holiday-lights-walk',
    title: 'Dry eyes at a holiday lights walk',
    description:
      'Walking a garden, park or zoo lights display means cold night air, bright points of light and a phone in hand. How to keep dry eyes comfortable on the path.',
    category: 'seasonal',
    addedOn: '2026-11-30',
    body: [
      {
        p: `To keep dry eyes comfortable on a holiday lights walk, guard against cold, moving night air and long stares at bright displays and phone screens. Wear glasses or clear wraparound lenses against the wind, blink fully between displays, keep fire pits and heaters off your face, and carry a lubricating drop in an inside pocket to use as its label directs. If anything gets into your eye, leave the path and get it checked.`,
      },
      { h: 'What the walk does to your eyes' },
      {
        p: `Walk-through light displays at gardens, parks and zoos have become a December habit for a lot of families. They mean an hour or more outdoors after dark, usually at a slow pace in cold air. Moving air, from wind or simply from walking into it, speeds evaporation from the tear film, the oil, water and mucus layers that coat the eye. Winter air is dry to begin with. So the eye’s surface loses moisture faster on the path than it does in your living room.`,
      },
      {
        p: `The lights themselves add something. Bright, sparkly displays draw a fixed stare, the way a screen does, and people blink less when they’re staring. Long light tunnels and synchronized shows are the worst for it, because the whole point is to keep looking.`,
      },
      { h: 'Dress your eyes for the cold' },
      {
        list: [
          `Wear your glasses if you have them; the frames block some of the wind.`,
          `Clear wraparound safety-style glasses or clear sports glasses work at night, when sunglasses would be too dark.`,
          `A hat with a brim and a scarf pulled up over the chin reduce the air reaching your face.`,
          `Walk with the wind at your back where the path allows, and turn away from strong gusts.`,
        ],
      },
      { h: 'On the path' },
      {
        p: `Make each display a stop, not a stare. Look, then close your eyes for a second or two and give a few slow, full blinks before moving on. In a light tunnel, glance down at the path every so often. That small habit spreads a fresh layer of tears and gives your eyes a break from the glare.`,
      },
      {
        p: `If your eyes start to sting or water heavily, step to the side, turn your back to the wind and rest them closed for a minute. Watering in cold wind is common; it doesn’t mean your eyes have plenty of moisture where it counts.`,
      },
      { h: 'Phones, photos and video' },
      {
        p: `A bright phone screen in a dark garden pulls your focus in close and slows blinking even more than the lights do. Turn the screen brightness down a notch for the evening. Take a few photos at the displays you care about most, then put the phone away. Holding it up to film the whole route keeps one arm cold and your eyes fixed on a small rectangle for most of the walk.`,
      },
      { h: 'Fire pits, heaters and cocoa stands' },
      {
        p: `Many lights events have fire pits, patio heaters or warming tents along the way. They feel wonderful on cold hands, but hot, dry air blowing at your face dries the eyes quickly, and wood smoke stings. Warm your hands with your face turned away, and move upwind of any smoke. If smoke, ash, a spark or anything else gets into an eye and doesn’t clear with blinking, leave the event and see an eye doctor or urgent care.`,
      },
      { h: 'Driving home' },
      {
        p: `The drive home is the last stretch. Car heaters push warm, dry air toward the front seats, and the defroster sends it straight up the windshield. Once the glass is clear, switch to the floor vents. For more on light displays seen from the road, see our guide to [driving to see Christmas lights with dry eyes](/guides/driving-to-see-christmas-lights-with-dry-eyes).`,
      },
      { h: 'Bringing Quell along' },
      {
        p: `Quell is a lubricating eye drop designed to reinforce the tear film’s oil layer to help reduce moisture loss. Its Uses: {uses}. Directions: {directions}. Put it in before you head out if that fits your schedule, or at a warming hut or restroom with clean hands, and follow this line every time: {tip}.`,
      },
      {
        p: `Keep the bottle in an inside pocket, close to your body, rather than an outer pocket or a bag left in the car. The label sets a storage range: {storage}. Read the warning before first use: {warnings}. Everything else is on the [Drug Facts page](/drug-facts).`,
      },
      { h: 'When to see an eye doctor' },
      {
        p: `Eyes that feel dry and tired after a cold evening outdoors usually settle once you’re back inside and warm. If they don’t, or if they hurt, the label says when to stop: {stopUse} Our list of [eye symptoms that need a doctor](/guides/eye-symptoms-that-need-a-doctor) covers the warning signs, and more December guides are on our [holidays page](/guides/topic/seasonal).`,
      },
    ],
    faq: [
      {
        q: 'Why do my eyes water at outdoor Christmas light displays?',
        a: `Cold, moving night air dries the eye’s surface, and watering is a common response. Glasses, a brim, and turning your back to the wind help, along with full blinks between displays.`,
      },
      {
        q: 'Should I wear glasses to a holiday lights walk?',
        a: `Glasses or clear wraparound lenses block some of the cold wind, which helps dry eyes. Sunglasses are too dark after sunset, so choose clear lenses.`,
      },
      {
        q: 'Can staring at Christmas lights dry out your eyes?',
        a: `Staring at anything bright, lights or screens, tends to slow blinking, and fewer blinks let the tear film thin. Look away and blink fully every few displays.`,
      },
      {
        q: 'Where should I keep eye drops at an outdoor winter event?',
        a: `In an inside pocket, close to your body. The label gives a storage range, and an outer pocket or a car on a cold night can fall well below it.`,
      },
    ],
  },
  {
    slug: 'why-do-my-dry-eyes-keep-coming-back',
    title: 'Why do my dry eyes keep coming back?',
    description:
      'Eye drops ease dryness, but the air, screens and habits behind it return every day. Why dryness keeps coming back, what to change, and when to see a doctor.',
    category: 'choosing',
    addedOn: '2026-11-30',
    body: [
      {
        p: `Dry eyes usually keep coming back because whatever dries them keeps coming back: heated or air-conditioned rooms, screens that slow blinking, wind, a car vent, a long commute. A lubricating drop eases the dryness it meets; it doesn’t change the room you sit in. If you’ve changed the air and your habits and dryness still returns again and again, an eye doctor can find the cause and decide what to do.`,
      },
      { h: 'A drop eases dryness; it doesn’t change the cause' },
      {
        p: `The tear film has three layers: an oil layer on top that slows evaporation, a watery middle, and a mucus layer that helps tears cling to the eye. Dry, warm, windy or air-conditioned air pulls water out of that film faster, and screens reduce blinking, which is how tears get spread back across the eye. A lubricating drop adds support to the film. Quell, for example, is designed to reinforce the tear film’s oil layer to help reduce moisture loss. But tomorrow the furnace runs again and the laptop opens again, so the same strain returns.`,
      },
      {
        p: `That’s why the label gives a schedule rather than a single dose. Quell’s directions read: {directions}. Using a drop through the day is normal for everyday dryness. Needing it more and more, or finding that it no longer seems to help, is a different signal.`,
      },
      { h: 'The usual repeat triggers' },
      {
        list: [
          `The heating season, from the first cold week until spring.`,
          `Air conditioning in offices, cars and stores through the summer.`,
          `Long screen sessions, especially reading, coding or spreadsheets.`,
          `A vent, fan or space heater that blows across your face at the same spot every day.`,
          `Weekly routines: a long drive, a flight, a shift in a dry building.`,
          `Sleeping with a ceiling fan or a heat register aimed at the bed.`,
        ],
      },
      {
        p: `Seen this way, dryness that returns every afternoon, every Monday or every winter isn’t random. It follows a routine. Our guide on [why eyes feel dry some days and not others](/guides/why-do-my-eyes-feel-dry-some-days-and-not-others) looks at day-to-day swings; this one is about the dryness that keeps returning no matter how many good days you string together.`,
      },
      { h: 'Find the pattern in a week' },
      {
        p: `A short log is the fastest way to see what’s driving it. For seven days, jot down:`,
      },
      {
        list: [
          `What time your eyes first felt dry, and where you were.`,
          `Hours on a screen, and whether you took breaks.`,
          `Whether the heat or air conditioning was running, and which way the vents pointed.`,
          `Time spent outdoors in wind or cold, or in a car.`,
          `When you used a drop, and how your eyes felt an hour later.`,
        ],
      },
      {
        p: `If the dry spells cluster around one room, one task or one time of day, that’s what to change. If they don’t follow any pattern at all, that’s worth mentioning to an eye doctor.`,
      },
      { h: 'Changes that go after the cause' },
      {
        list: [
          `Redirect vents away from your face at your desk, in the car and by the bed.`,
          `Run a clean humidifier in the room where you spend the most hours.`,
          `Every 20 minutes at a screen, look about 20 feet away for 20 seconds and blink fully.`,
          `Lower the monitor slightly so you look a little down at it.`,
          `Wear wraparound glasses outdoors in wind.`,
          `Point a space heater at your feet, not your face.`,
        ],
      },
      {
        p: `Give changes like these a couple of weeks. They work on the conditions, so they help on the days you forget the drops, too.`,
      },
      { h: 'When “keeps coming back” means see a doctor' },
      {
        p: `The label sets a clear line, and it applies however many times dryness has come and gone before: {stopUse} Our guide on [dry eyes lasting two weeks](/guides/dry-eyes-for-two-weeks) covers what to do when it won’t settle at all.`,
      },
      {
        p: `Also book an appointment if dryness keeps returning even after you’ve fixed the air and your screen habits, if one eye is consistently worse, if it comes with pain or blurry vision that doesn’t clear when you blink, or if you find you need drops more often each month. An optometrist or ophthalmologist can find the cause and decide what to do. Our guide on [whether to see an optometrist or ophthalmologist](/guides/optometrist-or-ophthalmologist) helps you choose.`,
      },
      { h: 'What to bring to the appointment' },
      {
        list: [
          `Your week-long log, or a few notes on when dryness returns.`,
          `Every drop or product you put in or near your eyes, ideally the bottles.`,
          `A list of medicines you take; the doctor or pharmacist can say whether any matter.`,
          `Your answers from our [dry eye self-check](/self-check), which helps organize symptoms. It’s not a diagnosis.`,
        ],
      },
    ],
    faq: [
      {
        q: 'Why does my dry eye keep coming back after using drops?',
        a: `A drop eases the dryness it meets but doesn’t change what caused it. If the heated air, screen habits or vents are still there tomorrow, the dryness tends to return with them.`,
      },
      {
        q: 'Is it normal to need eye drops every day?',
        a: `Quell’s directions give a daily schedule, so using it through the day for everyday dryness is expected. Needing drops more and more often is worth raising with an eye doctor.`,
      },
      {
        q: 'How do I stop dry eyes from coming back?',
        a: `Go after the conditions: redirect vents, humidify the room you use most, take screen breaks, and wear glasses in wind. If dryness still keeps returning, an eye doctor can look for the cause.`,
      },
      {
        q: 'When should I see a doctor for dry eyes that keep coming back?',
        a: `When dryness returns despite changing the air and your habits, when one eye is worse, or when there’s pain or vision change. The label also says to stop and ask a doctor if it persists for 72 hours.`,
      },
    ],
  },
  {
    slug: 'dry-eyes-for-cleanroom-workers',
    title: 'Dry eyes for cleanroom workers',
    description:
      'Filtered air that never stops moving, full gowning, inspection screens and long stretches before a break. How cleanroom workers can handle dry eyes on shift.',
    category: 'using',
    addedOn: '2026-11-30',
    body: [
      {
        p: `Cleanroom workers get dry eyes because the job combines constantly moving filtered air, controlled indoor climate, close inspection work at microscopes and screens, and long stretches gowned up with no easy way to touch your face. Plan drops around gowning, using a lubricating drop as its label directs in the locker or break area with clean hands, follow your facility’s rules on what goes inside, and blink deliberately during close work.`,
      },
      { h: 'What the air in a cleanroom is like' },
      {
        p: `A cleanroom exists to keep particles out, and the main tool is air. Filtered air is pushed through the room continuously to sweep particles away from the product, so you’re working in a steady current for the whole shift. Temperature and humidity are set for the process: semiconductors, medical devices, pharmaceuticals, optics or aerospace parts each have their own targets, and your facility’s engineers set them. Whatever the numbers are where you work, moving air across the eye speeds evaporation from the tear film, the layered coating of oil, water and mucus that keeps the eye’s surface smooth.`,
      },
      {
        p: `Unlike an office, there’s nowhere to escape the airflow at your station. You can’t prop a door open, turn off a fan or move a desk out of the draft. That makes the habits you control matter more.`,
      },
      { h: 'Gowning and the hours between breaks' },
      {
        p: `Full gowning, with a hood, face mask, gloves, coveralls and eyewear in many facilities, takes time to put on and take off, so people tend to stay inside for long blocks. Gloved hands can’t rub an eye, and they shouldn’t, both for the product and for your eyes. If your eyes start to feel dry an hour into a block, there’s usually nothing to do about it until the next break.`,
      },
      {
        list: [
          `Use a drop, if you use one, in the locker room before you gown, following the label’s directions.`,
          `Plan another around your scheduled breaks, after you’ve de-gowned and washed your hands.`,
          `Don’t carry a bottle into the cleanroom unless your facility’s procedures allow it; many limit personal items inside.`,
          `Ask your supervisor or the contamination control team what’s permitted, rather than guessing.`,
        ],
      },
      { h: 'Microscopes, inspection and screens' },
      {
        p: `Much cleanroom work is close and exacting: inspecting wafers, checking welds or seals under magnification, reading values off a tool’s display, or logging results on a terminal. Concentration reduces blinking, and the blinks that happen are often partial, so the tear film thins between them. Build a blinking habit into the work itself:`,
      },
      {
        list: [
          `After each part, lot or tray, close your eyes for two seconds and give a few full blinks.`,
          `Look away from the eyepiece or the display to the far wall for a few seconds when you change tasks.`,
          `Adjust tool screens and terminals so you look slightly down, not up, where your station allows it.`,
        ],
      },
      {
        p: `Our guide to [dry eyes from looking through a microscope](/guides/dry-eyes-from-looking-through-a-microscope) goes into eyepiece work in more detail.`,
      },
      { h: 'Masks, hoods and eyewear' },
      {
        p: `The gear you wear is set by your facility for the process, and it isn’t something to change on your own. What you can do is make sure it fits. A hood or mask that sits poorly can shift every time you move your head, and eyewear that slides down keeps your eyes busy refocusing. If something about the fit bothers your eyes, raise it with your supervisor or safety team, who can look at alternatives that meet the room’s requirements.`,
      },
      { h: 'If something gets in your eye' },
      {
        p: `Cleanrooms often use process chemicals, solvents and cleaning agents. A splash, a particle or any chemical in the eye is not a dry-eye moment. Follow your site’s emergency procedures, including the eyewash station, and get medical care; for chemical exposures, the product’s safety information and Poison Control can tell you what to do next. A lubricating drop isn’t for any of that.`,
      },
      { h: 'Off shift' },
      {
        p: `Hours in moving, conditioned air add up, so give your eyes an easier evening. Keep the car’s vents off your face on the drive home, aim the heat or air conditioning away from the couch, and take breaks from the phone. If you work rotating or late shifts, keep the bedroom air comfortable and the ceiling fan off your face while you sleep. Our guide on [dry eyes on night shift](/guides/dry-eyes-on-the-night-shift) has more for people whose day runs backward.`,
      },
      { h: 'What Quell’s label says' },
      {
        p: `Quell is a lubricating eye drop designed to reinforce the tear film’s oil layer to help reduce moisture loss. Uses: {uses}. Directions: {directions}. Every time you use it: {tip}. In a contamination-conscious workplace, that line deserves extra attention, so wash your hands first and keep the cap clean.`,
      },
      {
        p: `Read the warning before the first drop: {warnings}. Store it in your locker or bag within the label’s range: {storage}. The label doesn’t give directions for use with contact lenses or alongside other eye drops; ask your eye doctor or pharmacist about either. The full panel is on our [Drug Facts page](/drug-facts).`,
      },
      { h: 'When to see an eye doctor' },
      {
        p: `If your eyes stay dry on days off, keep getting worse over weeks, or one eye feels different from the other, see an optometrist or ophthalmologist. They can find the cause and decide what to do, and they can tell you what to discuss with your employer’s occupational health team. The label’s stop-use line applies to everyone: {stopUse} Our list of [eye symptoms that need a doctor](/guides/eye-symptoms-that-need-a-doctor) covers the urgent ones.`,
      },
    ],
    faq: [
      {
        q: 'Why do my eyes get dry working in a cleanroom?',
        a: `Filtered air moves through a cleanroom continuously, and moving air speeds evaporation from the tear film. Close inspection work also slows blinking, and gowning makes it hard to take a break.`,
      },
      {
        q: 'Can I take eye drops into a cleanroom?',
        a: `That depends on your facility’s procedures, and many limit personal items inside. Ask your supervisor or contamination control team, and plan to use drops in the locker or break area instead.`,
      },
      {
        q: 'When should cleanroom workers use eye drops?',
        a: `Before gowning and during scheduled breaks, after washing your hands, following the label’s directions. Quell’s directions read: {directions}.`,
      },
      {
        q: 'What should I do if a chemical splashes in my eye in a cleanroom?',
        a: `Follow your site’s emergency procedures, use the eyewash station and get medical care. A lubricating eye drop isn’t for chemical exposure.`,
      },
    ],
  },
  {
    slug: 'are-lubricant-eye-drops-water-based',
    title: 'Are lubricant eye drops water-based?',
    description:
      'Many lubricant eye drops are mostly water, but some also carry oils. How to tell from the Drug Facts panel, and what Quell’s label shows about water and oil.',
    category: 'formula',
    addedOn: '2026-11-30',
    body: [
      {
        p: `Many lubricant eye drops are water-based, but not all of them. “Water-based” isn’t a term printed on Drug Facts labels, so check the ingredient lists instead. Quell, for example, lists sterile water among its inactive ingredients and light mineral oil among its actives, with emu oil among the inactives too. That makes it a mix of water and oil, which is why the label describes it as a milky brown solution.`,
      },
      { h: 'What people mean by “water-based”' },
      {
        p: `When shoppers ask whether a drop is water-based, they usually mean one of two things: is it a thin, clear, watery drop, or does it contain oil? The Drug Facts panel doesn’t use either phrase. It gives you the facts to answer the question yourself: an Active ingredients section, each with a Purpose, and an Inactive ingredients list. Reading both tells you whether oils are in the bottle and roughly what role the label assigns them.`,
      },
      { h: 'How to read a panel for water and oil' },
      {
        list: [
          `Look at the Active ingredients first, and note the Purpose beside each one. Quell’s panel, for instance, lists one active as an Emollient, and that one is an oil.`,
          `Scan the Inactive ingredients for water. It may appear as water, purified water or sterile water.`,
          `Scan the same list for any oil named outright, like emu oil, castor oil or another plant or animal oil.`,
          `Check the Other information section for how the drop looks. A milky appearance is a clue that oil and water are combined.`,
        ],
      },
      {
        p: `If a panel lists water and no oils at all, the drop is water-based in the everyday sense. If it lists both, it’s a mix. Our guide to [oil-based eye drops](/guides/oil-based-eye-drops-what-that-means) covers the oil side of that question in more depth.`,
      },
      { h: 'What Quell’s label lists' },
      {
        p: `Quell’s Drug Facts panel names three active ingredients: {actives}. The panel gives {glycerol} and {polysorbate} the Purpose “Lubricant,” and {mineralOil} the Purpose “Emollient.”`,
      },
      {
        p: `The inactive ingredients, {inactiveCount} of them, are: {inactives}. Sterile water is in that list, along with emu oil. So Quell carries water and two oils, one active and one inactive, in the same bottle.`,
      },
      {
        p: `That combination is deliberate. Quell is designed to reinforce the tear film’s oil layer to help reduce moisture loss. The tear film itself is a layered mix: an oil layer on top that slows evaporation, a watery middle, and a mucus layer next to the eye. A drop that includes oil is aimed at that top layer as well as the water beneath it.`,
      },
      { h: 'Why a water-and-oil drop looks milky' },
      {
        p: `Oil and water don’t blend into a clear liquid the way sugar dissolves in tea. When a drop holds both, it tends to look cloudy or milky rather than see-through. Quell’s label says so directly in its Other information section: {milky}. Our product note adds: {appearance}`,
      },
      {
        p: `What the label does flag is a change: {doNotUse}. So the milky brown look is expected, and a different color is a reason to stop and set the bottle aside. Drops that hold both oil and water are sometimes called emulsions; our guide on [emulsion eye drops](/guides/what-are-emulsion-eye-drops) explains the term.`,
      },
      { h: 'Is the water in eye drops just tap water?' },
      {
        p: `No. Quell lists sterile water specifically. Our guide to [sterile water in eye drops](/guides/sterile-water-in-eye-drops) covers what that means and why ordinary tap or bottled water isn’t a substitute for an eye drop. Never put anything in your eye that wasn’t made and labeled for the eye.`,
      },
      { h: 'Water-based or oil-containing: which should you choose?' },
      {
        p: `The label won’t answer that for you, and neither can we. What the panels do give you is a clear view of what each drop contains, so you can compare products side by side. If you’re weighing a water-based drop against one with oils, an eye doctor or pharmacist can help you decide based on what you’re feeling. Bring the boxes, or photos of both Drug Facts panels, to that conversation. Our page on [reading Drug Facts before you buy](/guides/reading-eye-drop-drug-facts-before-you-buy) shows where each section sits.`,
      },
      { h: 'What the label covers, and what it leaves out' },
      {
        p: `Quell’s Uses: {uses}. Directions: {directions}. Warning: {warnings}. Storage: {storage}. The label doesn’t give directions for contact lens wearers, for children, or for using it with other eye drops, and it doesn’t compare itself with water-based products. Those questions belong with a pharmacist or eye doctor. The complete panel is on our [Drug Facts page](/drug-facts).`,
      },
    ],
    faq: [
      {
        q: 'Are all lubricant eye drops water-based?',
        a: `No. Many are mostly water, but some also contain oils, either as an active ingredient with the Purpose “Emollient” or in the inactive list. The Drug Facts panel shows which.`,
      },
      {
        q: 'How can I tell if eye drops have oil in them?',
        a: `Read both ingredient lists on the Drug Facts panel. Look for an emollient among the actives and any named oil among the inactives, and check whether the label describes the drop as milky.`,
      },
      {
        q: 'Is Quell water-based or oil-based?',
        a: `It has both. Quell lists sterile water among its inactive ingredients, light mineral oil as an active emollient, and emu oil among its inactives, which is why it looks milky brown.`,
      },
      {
        q: 'Why are some lubricant eye drops milky instead of clear?',
        a: `A drop that holds both oil and water usually looks cloudy rather than clear. Quell’s label describes it as a milky brown solution, and a change in color is the label’s signal not to use it.`,
      },
    ],
  },
]
