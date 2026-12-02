import type { Guide } from '@/lib/guide-types'
export const DAILY_20261202_A: Guide[] = [
  /*
   * Sources fetched 2026-12-02 for dry-eye-relief-pleasant-grove-ut:
   * - NOAA Regional Climate Centers ACIS, https://data.rcc-acis.org/StnData,
   *   1991-2020 monthly normals for PLEASANT GROVE, UT (SID USC00426919,
   *   station elevation 4,690 ft). Raw JSON: .daily-job/a1202/USC00426919.json
   *   and USC00426919-min.json.
   *   (normal max: Jan 40.8, Feb 47.2, Jul 93.4, Aug 91.3, Dec 41.4 F; normal min:
   *   Jan 23.8, Jul 63.9, Dec 24.8 F; precip: annual 16.43 in, May 2.01, Apr 1.98,
   *   Jan 1.97, Jun 0.86, Jul 0.59, Aug 0.76; snow: annual 41.4 in, Jan 11.5,
   *   Dec 10.3, Feb 8.3)
   * - https://www.ncei.noaa.gov/sites/default/files/2024-11/relhum23.txt
   *   (SALT LAKE CITY, UT, WBAN 24127, the nearest station in the table:
   *   Jul 47/21, Aug 48/23, Jun 53/25, Dec 77/72, Jan 78/70 morning/afternoon)
   * - https://www.ncei.noaa.gov/sites/default/files/2024-11/wndspd23.txt
   *   (SALT LAKE CITY: Jan 2.9 its calmest month, Apr 4.2 its windiest)
   */
  {
    slug: 'dry-eye-relief-pleasant-grove-ut',
    title: 'Dry eye relief in Pleasant Grove, Utah',
    description:
      'Pleasant Grove gets about 16.4 inches of precipitation a year at 4,690 feet. NOAA’s numbers, the dry months, and everyday dry eye relief for Utah County.',
    category: 'local',
    addedOn: '2026-12-02',
    body: [
      {
        p: `Dry eye relief in Pleasant Grove means planning around thin, dry air. NOAA’s normals for the town’s weather station, at 4,690 feet, show about 16.4 inches of precipitation a year, with July the driest month. Keep wind and furnace vents off your face, blink fully at screens, use a lubricating drop as its label directs, and see an eye doctor in Pleasant Grove, Utah, for pain or vision changes.`,
      },
      { h: 'What NOAA’s records say about Pleasant Grove' },
      {
        p: `NOAA’s 1991–2020 climate normals for the Pleasant Grove cooperative station, as published through the National Weather Service’s NOWData, describe a high, semi-dry town with real seasons at both ends:`,
      },
      {
        list: [
          `Station elevation: 4,690 feet.`,
          `Normal yearly precipitation: about 16.43 inches.`,
          `Wettest months: May (2.01 inches), April (1.98) and January (1.97).`,
          `Driest months: July (0.59 inches), August (0.76) and June (0.86).`,
          `Normal July high: 93.4°F, with nights near 63.9°F.`,
          `Normal January high: 40.8°F, with nights near 23.8°F.`,
          `Normal yearly snowfall: about 41.4 inches, led by January (11.5) and December (10.3).`,
        ],
      },
      {
        p: `Put together, summer brings heat with very little rain, and winter brings cold nights, snow on the ground and months of indoor heating. Both halves of the year work against a comfortable tear film in different ways.`,
      },
      { h: 'Summer afternoons along the Wasatch Front' },
      {
        p: `The Pleasant Grove station doesn’t record humidity. The nearest station in NOAA’s humidity table is Salt Lake City’s airport, a different place, so read its figures as a regional picture rather than a reading for your street. There, July afternoons average 21 percent relative humidity and August afternoons 23 percent, against mornings in the high 40s. Air that dry pulls water from the surface of the eye quickly between blinks, and the 90-degree afternoons the Pleasant Grove station records make the outdoor hours feel drier still.`,
      },
      {
        list: [
          `Do yard work, runs and canyon hikes in the morning, when humidity in the regional record runs about twice the afternoon level.`,
          `Wear wraparound sunglasses on the trail or at the ballpark; they cut wind and glare together.`,
          `Point the car’s air vents at your chest instead of your face on the drive up the canyon.`,
          `Take short breaks in shade and give your eyes a few slow, complete blinks.`,
        ],
      },
      { h: 'Winter: snow outside, furnace air inside' },
      {
        p: `From December through February the station’s normal highs sit in the low 40s and nights fall into the mid-20s, so furnaces run for months. Outdoor winter humidity in the Salt Lake City record is far higher than in summer, with January afternoons near 70 percent, but that changes once the air comes indoors. Heating cold air without adding moisture lowers its relative humidity, which is why a warm living room can leave your eyes feeling gritty while snow sits on the lawn.`,
      },
      {
        list: [
          `Run a clean humidifier in the bedroom; [does a humidifier help dry eyes?](/guides/does-a-humidifier-help-dry-eyes) covers what it can and can’t do.`,
          `Move your favorite chair away from floor registers and baseboard heat.`,
          `Turn the thermostat down a little at night.`,
          `Wear goggles rather than sunglasses on ski days, since the chairlift adds cold wind to dry mountain air.`,
        ],
      },
      { h: 'Calm winters, windy springs' },
      {
        p: `NOAA’s wind table shows January as Salt Lake City’s calmest month and April its windiest. Still winter air is easier on the eyes outdoors, but cold, calm days tend to keep you inside, at a desk or on a phone, where the furnace and the screen do the drying. On windy spring days the pattern reverses, and a breeze across open fields or a soccer complex can dry your eyes faster than the temperature would suggest. Our guide on [dry air, wind and altitude](/guides/dry-air-wind-and-altitude) explains how those three add up.`,
      },
      { h: 'Screens, school and commuting' },
      {
        p: `Plenty of school and office hours in Utah County happen on laptops. Staring at a screen slows blinking and lets partial blinks take over, so the tear film thins between them. Set a reminder to look across the room for a few seconds, finish each blink, and lower the monitor slightly so your eyes aren’t opened as wide. The guide to [holiday screen time and dry eyes](/guides/holiday-screen-time-and-dry-eyes) has more ideas for long sessions.`,
      },
      { h: 'Using Quell as its label directs' },
      {
        p: `Quell is a lubricating eye drop designed to reinforce the tear film’s oil layer to help reduce moisture loss. The Drug Facts panel lists its Uses: {uses}. Directions: {directions}. Its handling line reads: {tip}.`,
      },
      {
        p: `The label also says: {warnings}. On storage, it reads: {storage}. A car parked at a trailhead in July or left out on a January night can fall outside that range, so keep the bottle in a bag or pocket that comes indoors with you. The full panel is on the [Drug Facts page](/drug-facts).`,
      },
      { h: 'Getting Quell in Pleasant Grove' },
      {
        p: `Quell ships from Brentwood, Tennessee, to Pleasant Grove, Lindon, American Fork and any other US address. You can check out as a guest, standard shipping is {shipping}, and orders of {freeThreshold} or more ship free. No delivery date is promised, so reorder before the bottle runs out. If you change your mind, unopened bottles can be refunded within {returnDays} days of delivery without sending them back. Local details are on the [Pleasant Grove page](/eye-drops/pleasant-grove-ut) and the [Utah page](/eye-drops/state/utah).`,
      },
      { h: 'When to see an eye doctor in Pleasant Grove' },
      {
        p: `Drops and humidifiers are everyday comfort steps. An eye doctor is the one to examine your eyes and explain what’s behind dryness that keeps returning. The label puts it this way: {stopUse} A sudden change in how you see, light sensitivity, or pain that doesn’t settle deserves a prompt visit. Our list of [eye symptoms that need a doctor](/guides/eye-symptoms-that-need-a-doctor) can help you decide how soon.`,
      },
    ],
    faq: [
      {
        q: 'How much rain does Pleasant Grove, Utah get a year?',
        a: 'NOAA’s 1991–2020 normals for the Pleasant Grove station show about 16.43 inches of precipitation in a normal year. May is the wettest month at 2.01 inches, and July the driest at 0.59.',
      },
      {
        q: 'What is the elevation of Pleasant Grove, Utah?',
        a: 'NOAA lists the Pleasant Grove weather station at 4,690 feet. At that height, dry summer air and winter furnace heat both speed up tear evaporation.',
      },
      {
        q: 'Why do my eyes feel dry in Pleasant Grove in the summer?',
        a: 'July is the station’s driest month, with normal highs of 93.4°F, and afternoons in the nearest regional humidity record average about 21 percent. Morning outings, wraparound sunglasses and full blinks help.',
      },
      {
        q: 'Can I order Quell eye drops to Pleasant Grove?',
        a: 'Yes. Quell ships from Brentwood, Tennessee, to any US address, including Pleasant Grove, with guest checkout. No delivery date is promised, so order before you run low.',
      },
    ],
  },

  /*
   * Sources fetched 2026-12-02 for dry-eye-relief-north-tonawanda-ny:
   * - NOAA Regional Climate Centers ACIS, https://data.rcc-acis.org/StnData,
   *   1991-2020 monthly normals for NORTH TONAWANDA, NY (SID USC00306047,
   *   station elevation 578 ft). Raw JSON: .daily-job/a1202/USC00306047.json
   *   and USC00306047-min.json.
   *   (normal max: Jan 33.2, Feb 35.5, Jul 82.8, Dec 38.0 F; normal min: Jan 16.7,
   *   Feb 16.9, Jul 59.1 F; precip: annual 40.14 in, Oct 3.94, Sep 3.90,
   *   Feb 2.44; snow: annual 79.8 in, Jan 22.9, Dec 18.5, Feb 16.1, Mar 13.1,
   *   Nov 6.0)
   * - https://www.ncei.noaa.gov/sites/default/files/2024-11/relhum23.txt
   *   (BUFFALO, NY, WBAN 14733: Jan 79/72, Feb 79/69, Dec 80/71, May 74/55,
   *   Jul 78/55, annual 79/62 morning/afternoon)
   * - https://www.ncei.noaa.gov/sites/default/files/2024-11/wndspd23.txt
   *   (BUFFALO: Jan 5.5 its windiest month, Aug 3.7 its calmest)
   */
  {
    slug: 'dry-eye-relief-north-tonawanda-ny',
    title: 'Dry eye relief in North Tonawanda, New York',
    description:
      'North Tonawanda averages about 80 inches of snow a year, and January is its coldest stretch. Why winter dries your eyes indoors, and what helps day to day.',
    category: 'local',
    addedOn: '2026-12-02',
    body: [
      {
        p: `In North Tonawanda, dry eyes are mostly a winter-indoors problem. NOAA’s normals for the city’s station show about 40 inches of precipitation and nearly 80 inches of snow a year, so the outdoor air is rarely dry, but long months of furnace heat dry the air inside. Humidify the rooms you use, shield your eyes from lake wind, blink fully at screens, and use a lubricating drop as labeled.`,
      },
      { h: 'North Tonawanda’s climate in NOAA’s numbers' },
      {
        p: `NOAA’s 1991–2020 climate normals for the North Tonawanda cooperative station, which sits at 578 feet, show a wet, snowy place with a short warm season:`,
      },
      {
        list: [
          `About 40.14 inches of precipitation in a normal year, spread across every month.`,
          `October (3.94 inches) and September (3.90) are the wettest months; February (2.44) is the driest.`,
          `About 79.8 inches of snow a year: 22.9 in January, 18.5 in December, 16.1 in February and 13.1 in March.`,
          `Normal January highs of 33.2°F, with nights near 16.7°F.`,
          `Normal July highs of 82.8°F, with nights near 59.1°F.`,
        ],
      },
      { h: 'Is the air in North Tonawanda dry?' },
      {
        p: `Outdoors, not often. The station doesn’t measure humidity, but Buffalo’s airport, the nearest station in NOAA’s humidity table, averages 72 percent relative humidity on January afternoons and 71 percent in December. The drier afternoons there come in late spring and summer, near 55 percent from May through July, and even those are moderate. So when your eyes feel scratchy in North Tonawanda, look first at where you’ve been sitting, not at the sky.`,
      },
      { h: 'Why winter indoors feels so dry' },
      {
        p: `Cold air holds very little water. When January night air in the teens is pulled inside and warmed to room temperature, the amount of water stays the same while the air’s capacity rises, so its relative humidity drops sharply. With normal highs in the 30s from December through February, furnaces in Western New York run for months, and the rooms people spend the most time in, kitchens, bedrooms and offices, end up the driest air of the year.`,
      },
      {
        list: [
          `Run a clean humidifier where you sleep and keep it filled.`,
          `Angle floor registers or the space heater away from where you sit; [dry eyes from a space heater](/guides/dry-eyes-from-a-space-heater) has placement tips.`,
          `Set the thermostat a little lower at night.`,
          `Keep the car’s defrost on the windshield, not on your face.`,
        ],
      },
      { h: 'Wind off the water and snow days' },
      {
        p: `NOAA’s wind table shows January as Buffalo’s windiest month and August its calmest. Cold wind on an exposed face makes the eyes water and then sting once the reflex tears dry, which is a familiar feeling after clearing a driveway. During a heavy snow month like January, that can happen several times a week.`,
      },
      {
        list: [
          `Wear wraparound glasses or ski goggles while shoveling or using a snowblower; [dry eyes using a snowblower](/guides/dry-eyes-using-a-snowblower) goes into detail.`,
          `Stand with your back to the wind when you stop to rest.`,
          `Walk along the canal paths and the river on calmer days, when wind and glare off the water are lower.`,
        ],
      },
      { h: 'Summer along the river and the canal' },
      {
        p: `North Tonawanda’s summers are mild, with July highs in the low 80s. The eyes can still dry out on a boat on the Niagara River or the Erie Canal, where wind and sun reflect off open water. Sunglasses that wrap around the sides, a brimmed hat, and a few deliberate blinks every so often do more than you might expect. In the car or an air-conditioned office, aim the vents away from your face.`,
      },
      { h: 'Screens through the long winter' },
      {
        p: `Short days and snow keep people indoors, and much of that time goes to phones, laptops and televisions. Focusing on a screen reduces how often you blink, and partial blinks leave the lower part of the eye exposed. Look away at something across the room now and then, finish each blink, and keep the screen slightly below eye level.`,
      },
      { h: 'What Quell’s label says' },
      {
        p: `Quell is designed to reinforce the tear film’s oil layer to help reduce moisture loss. Its Drug Facts list these Uses: {uses}. The directions read: {directions}. When using it: {tip}.`,
      },
      {
        p: `{doNotUse}, says the panel’s do-not-use line, and the warnings section reads: {warnings}. Storage is given as: {storage}. On a January night, a bottle left in the car would fall well below that range, so bring it inside with you. Every line of the label is on the [Drug Facts page](/drug-facts).`,
      },
      { h: 'Ordering Quell in North Tonawanda' },
      {
        p: `Quell ships from Brentwood, Tennessee, to North Tonawanda, Tonawanda, Wheatfield and anywhere else in the United States. Guest checkout works, standard shipping is {shipping}, and orders of {freeThreshold} or more ship free. No delivery date is promised, so order before you run low, especially ahead of a snowy week. See the [North Tonawanda page](/eye-drops/north-tonawanda-ny) and the [New York page](/eye-drops/state/new-york) for more.`,
      },
      { h: 'When to call an eye doctor' },
      {
        p: `Comfort steps help with dry rooms and cold wind, but persistent dryness is worth an eye exam. The label says: {stopUse} Pain, light sensitivity, or blurred vision that doesn’t clear with blinking are good reasons to call an eye doctor near North Tonawanda. Our guide to [eye symptoms that need a doctor](/guides/eye-symptoms-that-need-a-doctor) lists others.`,
      },
    ],
    faq: [
      {
        q: 'How much snow does North Tonawanda get a year?',
        a: 'NOAA’s 1991–2020 normals for the North Tonawanda station show about 79.8 inches of snow in a normal year, with January the snowiest month at 22.9 inches and December next at 18.5.',
      },
      {
        q: 'Why are my eyes dry in North Tonawanda in the winter?',
        a: 'Outdoor winter air near Buffalo is fairly humid, but heating cold air indoors lowers its relative humidity. Furnaces run for months, so a humidifier, careful vent placement and full blinks at screens help.',
      },
      {
        q: 'What is the wettest month in North Tonawanda, NY?',
        a: 'October, at about 3.94 inches in NOAA’s 1991–2020 normals for the North Tonawanda station, followed closely by September at 3.90. February is the driest month at 2.44 inches.',
      },
      {
        q: 'Does Quell ship to North Tonawanda, New York?',
        a: 'Yes. Quell ships from Brentwood, Tennessee, to North Tonawanda and every other US address. You can check out as a guest, and no delivery date is promised.',
      },
    ],
  },

  /*
   * Sources fetched 2026-12-02 for dry-eye-relief-duncan-ok:
   * - NOAA Regional Climate Centers ACIS, https://data.rcc-acis.org/StnData,
   *   1991-2020 monthly normals for DUNCAN, OK (SID USC00342660, station
   *   elevation 1,130 ft). Raw JSON: .daily-job/a1202/USC00342660.json and
   *   USC00342660-min.json.
   *   (normal max: Jan 51.9, Jul 93.5, Aug 93.2, Dec 53.6 F; normal min: Jan
   *   28.4, Jul 71.6, Dec 30.7 F; precip: annual 37.14 in, May 5.58, Jun 4.49,
   *   Jan 1.52, Dec 2.04; snow: annual 2.8 in, Jan 1.1)
   * - https://www.ncei.noaa.gov/sites/default/files/2024-11/relhum23.txt
   *   (WICHITA FALLS, TX, WBAN 13966, the nearest station in the table:
   *   Jul 77/45, Aug 77/44, Mar 77/49, Apr 78/48, Jan 77/54 morning/afternoon)
   * - https://www.ncei.noaa.gov/sites/default/files/2024-11/wndspd23.txt
   *   (WICHITA FALLS: Apr 5.7 its windiest month, Sep 4.3 its calmest)
   * Live city slug duncan-ok confirmed in src/lib/locations.generated.ts.
   */
  {
    slug: 'dry-eye-relief-duncan-ok',
    title: 'Dry eye relief in Duncan, Oklahoma',
    description:
      'Duncan’s July and August highs average about 93°F, and spring brings wind. NOAA’s climate normals and practical dry eye relief for Stephens County.',
    category: 'local',
    addedOn: '2026-12-02',
    body: [
      {
        p: `Dry eye relief in Duncan follows the seasons: hot, windy summers outdoors, air-conditioned rooms inside, and a short heating season in winter. NOAA’s normals for the Duncan station show July and August highs near 93°F and about 37 inches of rain a year. Shield your eyes from wind, keep vents off your face, blink fully at screens, and use a lubricating drop as its label directs.`,
      },
      { h: 'Duncan’s weather by the numbers' },
      {
        p: `NOAA’s 1991–2020 climate normals for the Duncan cooperative station, at a station elevation of 1,130 feet, as published through the National Weather Service’s NOWData:`,
      },
      {
        list: [
          `About 37.14 inches of precipitation a year.`,
          `May is the wettest month at 5.58 inches, followed by June at 4.49.`,
          `January is the driest at 1.52 inches, and December brings 2.04.`,
          `Normal highs of 93.5°F in July and 93.2°F in August, with summer nights near 71°F.`,
          `Normal January highs of 51.9°F, with nights near 28.4°F.`,
          `Snow is light: about 2.8 inches in a normal year, most of it in January.`,
        ],
      },
      { h: 'Hot summer afternoons' },
      {
        p: `The Duncan station doesn’t record humidity. Wichita Falls, Texas, is the nearest station in NOAA’s humidity table, and it’s a different city, so use it as a regional guide only. There, July and August afternoons average 44 to 45 percent relative humidity, far below the mornings in the high 70s. Put that together with highs in the 90s in Duncan and a long summer day outside, and your tear film is losing water faster in the afternoon than at breakfast.`,
      },
      {
        list: [
          `Schedule mowing, ranch chores and outdoor work early, while the air is damper.`,
          `Wear wraparound sunglasses; they block both wind and the glare off bright pavement.`,
          `In the truck, aim the air conditioning at your chest instead of your eyes.`,
          `Take a break in shade and blink slowly a few times when your eyes start to sting.`,
        ],
      },
      { h: 'Spring wind on open country' },
      {
        p: `NOAA’s wind table shows April as the windiest month at Wichita Falls and March close behind, with September the calmest. Wind does to the eye what a fan does to a wet towel, carrying moisture away. Spring afternoons at Wichita Falls are some of the driest of the year too, around 48 to 49 percent in March and April. Glasses with side coverage help on the golf course, at the lake, or out at a ballgame. [Why do my eyes feel dry when it’s windy?](/guides/why-do-my-eyes-feel-dry-when-its-windy) explains the mechanism.`,
      },
      { h: 'Winter heat and short cold spells' },
      {
        p: `Duncan’s January highs average in the low 50s, but normal nights dip below freezing from December through February, so heaters still run. A space heater by the recliner or a gas fireplace in the den dries the air within a few feet of it. Keep a little distance, angle the heat toward your legs, and consider a small humidifier where you sleep. Our guide to [winter heating and dry eyes](/guides/winter-heating-and-dry-eyes) goes room by room.`,
      },
      { h: 'Work days in Duncan' },
      {
        p: `Some jobs put the eyes in moving air or dust all shift, from yard and shop work to farm and ranch chores, and others keep them on a screen. Outside, safety glasses with side shields block wind and grit. At a desk, a short look across the room every so often and a deliberate full blink help the tear film spread again. The guide for [farmers](/guides/dry-eyes-for-farmers) has more on long days outdoors.`,
      },
      { h: 'Quell and its label' },
      {
        p: `Quell is a lubricating eye drop designed to reinforce the tear film’s oil layer to help reduce moisture loss. Its Drug Facts panel gives the Uses as: {uses}. Directions are: {directions}. Keep the tip clean: {tip}.`,
      },
      {
        p: `The panel also notes: {warnings}. For storage, the label says: {storage}. A pickup parked in the sun on an August afternoon can climb past the top of that range inside the cab, so keep the bottle with you or in the house. The complete panel is on our [Drug Facts page](/drug-facts).`,
      },
      { h: 'Ordering Quell in Duncan' },
      {
        p: `We ship from Brentwood, Tennessee, to Duncan, Marlow, Comanche and every other US address. Checkout works as a guest, standard shipping is {shipping}, and orders of {freeThreshold} or more ship free. No delivery date is promised, so it pays to reorder a little early. If you change your mind, unopened bottles can be refunded within {returnDays} days of delivery with nothing to send back. See the [Duncan page](/eye-drops/duncan-ok) and the [Oklahoma page](/eye-drops/state/oklahoma).`,
      },
      { h: 'When an eye doctor should take a look' },
      {
        p: `Everyday steps can make dry, windy days more comfortable, but they don’t replace an exam. The label’s stop-use advice: {stopUse} If vision blurs and doesn’t clear when you blink, or one eye hurts, see an eye doctor in Duncan or nearby. Our page on [eye symptoms that need a doctor](/guides/eye-symptoms-that-need-a-doctor) covers which signs mean sooner rather than later.`,
      },
    ],
    faq: [
      {
        q: 'How hot does Duncan, Oklahoma get in the summer?',
        a: 'NOAA’s 1991–2020 normals for the Duncan station put the normal July high at 93.5°F and the August high at 93.2°F, with summer nights near 71°F.',
      },
      {
        q: 'How much rain does Duncan, OK get a year?',
        a: 'About 37.14 inches in a normal year, according to NOAA’s normals for the Duncan station. May is the wettest month at 5.58 inches, and January the driest at 1.52.',
      },
      {
        q: 'Why do my eyes get dry in Duncan in the spring?',
        a: 'Spring is the windiest season in the nearest NOAA wind record, at Wichita Falls, and its afternoons there are among the driest of the year. Wind carries moisture off the eye, so wraparound glasses help.',
      },
      {
        q: 'Can I get Quell eye drops shipped to Duncan, Oklahoma?',
        a: 'Yes. Quell ships from Brentwood, Tennessee, to Duncan and the rest of the United States, with guest checkout. No delivery date is promised, so reorder before you run out.',
      },
    ],
  },
  {
    slug: 'ordering-eye-drops-on-a-library-computer',
    title: 'Ordering eye drops on a library computer',
    description:
      'You can buy Quell as a guest on a library computer. What checkout asks for, what to skip saving, and how to check the order later from your own device.',
    category: 'ordering',
    addedOn: '2026-12-02',
    body: [
      {
        p: `Yes, you can order Quell on a library computer as a guest, with no account. Checkout asks for your email, name, shipping address and phone, then sends you to the payment provider’s secure page for your card. Decline every browser offer to save anything, write down your order number from the thank-you page, clear your details from the cart page, and close the browser before you leave.`,
      },
      { h: 'Before you sit down at the library' },
      {
        p: `A library session goes smoother when you bring what checkout needs instead of looking it up on a public screen. Have these ready, on paper or on your phone:`,
      },
      {
        list: [
          `An email address you can open later from home, since the receipt and tracking go there.`,
          `The full shipping address, including any apartment or unit number and the ZIP code.`,
          `A phone number for delivery updates; checkout requires one because the carrier asks for it.`,
          `Your card, which you’ll type on the payment provider’s page, not on a form inside the store.`,
          `Something to write on, for the order number.`,
        ],
      },
      {
        p: `If your library limits how long a session lasts, check the clock before you start. Checkout takes only a few minutes, but it’s easier to finish without a countdown in the corner.`,
      },
      { h: 'What the Quell checkout asks for' },
      {
        p: `After you add bottles and open the [cart](/cart), the form has two parts. Under Contact, it asks for your email, with a note that your receipt and tracking go there and that no account is needed. Under Ship to, it asks for first name, last name, street address, an optional apartment or suite line, city, a two-letter state, ZIP and phone. Quell ships within the United States only. The button at the bottom reads “Continue to payment” and shows the order total, including shipping, before you pay. [What checkout asks for, and why](/guides/what-checkout-asks-for) explains each field.`,
      },
      { h: 'Entering your card on a public computer' },
      {
        p: `The card number isn’t typed into Quell’s own form. The cart page notes that card details are entered on the payment provider’s secure page, and the site’s [privacy policy](/privacy) says card details are never saved anywhere on the site. The browser itself is the part to watch on a library machine: if it offers to save the card, a password or an address, choose “Never” or close the prompt. If someone is close behind you or at the next screen, angle the monitor or wait a moment before typing the number and security code.`,
      },
      { h: 'Write down the order number' },
      {
        p: `When payment is done you land on a thank-you page that shows your order number in large type, with a line asking you to keep it. Copy it onto paper before you do anything else. The same page explains that the payment is being confirmed and that a receipt will follow by email once it clears, with another message when the order ships. If you use the library’s printer, collect the page right away so it doesn’t sit in the output tray with your name and address on it.`,
      },
      {
        p: `The thank-you page may also offer to create an account. You can skip that on a public computer; guest orders don’t need one, and you can register later from your own device if you want one.`,
      },
      { h: 'Clearing your details before you leave' },
      {
        p: `As a guest, checkout saves your name, address, email and phone in that browser so the form can fill itself next time. That’s handy at home and unwelcome at the library. The cart page shows a “Not you? Clear details” link whenever the form was filled from saved details, and it removes them. Then close every browser window. Many library computers reset between sessions, but you can’t know that for sure, so do it anyway.`,
      },
      {
        list: [
          `Go back to the [cart page](/cart) and look for “Not you? Clear details” above the email box.`,
          `Click it if it appears.`,
          `If you opened your email to check the receipt, sign out of the email account too.`,
          `Close the browser completely, not just the tab.`,
          `If the computer has a log-off button for library sessions, use it.`,
        ],
      },
      { h: 'Checking your order later from home' },
      {
        p: `You don’t need to return to the library to follow the order. The [order lookup page](/orders) asks for the order number and the email used at checkout, and it works from any phone or computer. The confirmation email shows the order number and the items, so if you lose the paper, search your inbox for it. No delivery date is promised, so check the order status there rather than counting days.`,
      },
      { h: 'Library Wi-Fi on your own phone instead' },
      {
        p: `If you carry a phone, ordering on it over the library’s Wi-Fi keeps your details off a shared machine entirely. Check that the address bar shows the store’s real address before typing anything. [Is it safe to order eye drops on public Wi-Fi?](/guides/is-it-safe-to-order-eye-drops-on-public-wifi) walks through that choice, and [ordering eye drops on a shared computer](/guides/ordering-eye-drops-on-a-shared-computer) covers family and work machines.`,
      },
      { h: 'A few more details people ask about' },
      {
        list: [
          `There are no promo codes, so there’s no box to hunt for.`,
          `Shipping is {shipping}, and orders of {freeThreshold} or more ship free.`,
          `Quell isn’t a subscription; each order is a single purchase.`,
          `Buyers must be 18 or older.`,
          `Questions about an order go to {phone} ({hours}).`,
        ],
      },
    ],
    faq: [
      {
        q: 'Do I need an account to order eye drops at the library?',
        a: 'No. Quell’s checkout works as a guest, so you only enter an email, a shipping address and a phone number, then pay on the payment provider’s secure page.',
      },
      {
        q: 'How do I check on an order I placed from a library computer?',
        a: 'Use the order lookup page from any device, with the order number from the thank-you page and the email you entered at checkout. The confirmation email also carries the order number.',
      },
      {
        q: 'Should I print my eye drop order confirmation at the library?',
        a: 'You can, but writing the order number down works just as well, and the receipt also arrives by email. If you print it, collect the page right away so your address isn’t left in the tray.',
      },
      {
        q: 'Does Quell checkout save my address on a public computer?',
        a: 'Guest checkout saves your name, address, email and phone in that browser for next time. Use the cart page’s “Not you? Clear details” link and close the browser before you leave.',
      },
    ],
  },

  {
    slug: 'helping-someone-order-eye-drops-over-the-phone',
    title: 'Helping someone order eye drops over the phone',
    description:
      'Walking a parent or friend through a Quell order by phone? The steps in order, what to spell out loud, and why they should type the card number themselves.',
    category: 'ordering',
    addedOn: '2026-12-02',
    body: [
      {
        p: `To help someone order Quell over the phone, have them open the site on their own device while you talk them through it: add bottles, open the cart, fill in email and shipping details, then press “Continue to payment” and type the card on the payment provider’s page themselves. Have them read the email back letter by letter, and ask them to read you the order number at the end.`,
      },
      { h: 'Why they should place the order on their own device' },
      {
        p: `When the person who needs the drops places the order, the receipt, shipping email and later reorder reminder go to their inbox, and their card details never pass through you. You stay on the line as a guide. If they don’t use email, or you’d rather buy it for them, [ordering eye drops for a parent without email](/guides/ordering-eye-drops-for-a-parent-without-email) covers placing the order yourself instead.`,
      },
      { h: 'Get set up before you start' },
      {
        list: [
          `Put the call on speaker, or use earbuds, so both of their hands are free.`,
          `Have them open a web browser and type the store’s address into the address bar instead of tapping a link from a text or social media post.`,
          `Open the same site on your own screen so you can see what they see.`,
          `Ask them to keep their card and their shipping address handy, and to wait until the payment page before getting the card out.`,
        ],
      },
      { h: 'The steps, in order' },
      {
        list: [
          `On the home page, find the buy section and choose how many bottles. A single order can hold up to 10.`,
          `Add them to the cart, then open the cart. The page shows the subtotal, the shipping line and the total.`,
          `Under Contact, type the email address. Have them read it back to you one letter at a time.`,
          `Under Ship to, fill in first and last name, street address, the optional apartment or suite line, city, the two-letter state, ZIP and phone.`,
          `Press the button that reads “Continue to payment,” which also shows the total.`,
          `On the payment provider’s secure page, they type the card details. You don’t need to hear them.`,
          `After paying, a thank-you page shows the order number. Ask them to read it to you, and you both write it down.`,
        ],
      },
      { h: 'Spelling the email out loud' },
      {
        p: `The email box is where a phone walkthrough most often goes wrong, because “gmail” and “gmal” sound alike when someone is reading off a screen. Ask them to say each letter and spell out the dot and the at sign. Checkout helps too: if the domain looks like a common misspelling, a “Did you mean” line appears under the box with a suggested correction they can tap. And if the domain can’t receive mail at all, checkout refuses it with a message rather than taking the order. [What if I mistype my email at checkout?](/guides/mistyped-email-at-checkout) explains what to do if a typo gets through anyway.`,
      },
      { h: 'Keep card numbers off the call' },
      {
        p: `There’s no step in the Quell checkout that needs the card number read aloud. The cart page itself says card details are entered on the payment provider’s secure page, and the [privacy policy](/privacy) says they’re never saved anywhere on the site. So if they ask, “Should I read you my card?”, the answer is no: they type it, and you wait. That habit also protects them from callers who ask for card numbers while claiming to help.`,
      },
      { h: 'When a screen doesn’t match what you expect' },
      {
        p: `Different phones and browsers lay out the same page a little differently. If they can’t find a field, ask them to describe what’s at the top of the screen and scroll slowly. A red message above the checkout form names what checkout didn’t accept, such as a missing street address or an email it couldn’t use. [Checkout error messages and how to fix them](/guides/checkout-error-messages-explained) lists the common ones. If they leave the payment page partway through, [what happens if you don’t finish checkout?](/guides/what-happens-if-you-dont-finish-checkout) explains where that leaves things.`,
      },
      { h: 'What happens after they pay' },
      {
        p: `The thank-you page says the payment is being confirmed and that a receipt will arrive by email when it clears, followed by another message when the order ships. The confirmation email shows the order number and the items. Either of you can check status on the [order lookup page](/orders) with the order number and the checkout email. No delivery date is promised, so there’s no date to note down.`,
      },
      { h: 'Things they may ask while you’re on the line' },
      {
        list: [
          `“Do I need an account?” No. Guest checkout works, and the thank-you page’s offer to create an account is optional.`,
          `“Is there a coupon box?” No. Quell doesn’t use promo codes.`,
          `“What does shipping cost?” {shipping}, or free on orders of {freeThreshold} or more.`,
          `“Will it keep sending more?” No. Quell isn’t a subscription; there’s one reorder reminder email, and nothing ships unless they order again.`,
          `“What if I change my mind?” Unopened bottles can be refunded within {returnDays} days of delivery, without sending them back.`,
        ],
      },
      { h: 'After the call' },
      {
        p: `Once the bottle arrives, the label is the guide to using it. The directions read: {directions}. If you’re helping by phone again, [reading an eye drop label to someone over the phone](/guides/reading-an-eye-drop-label-to-someone-over-the-phone) covers that conversation. For questions about the order itself, the company’s number is {phone} ({hours}).`,
      },
    ],
    faq: [
      {
        q: 'How can I help my mom order eye drops online over the phone?',
        a: 'Have her open the store on her own phone or computer while you talk her through the cart, the email and shipping fields, and the payment page. Ask her to spell the email back to you and read you the order number at the end.',
      },
      {
        q: 'Should someone read me their card number to order for them?',
        a: 'Not for a Quell order. The card is typed on the payment provider’s secure page by the person paying, so there’s no reason to say it aloud on a call.',
      },
      {
        q: 'What if the email gets misspelled during a phone walkthrough?',
        a: 'Checkout shows a “Did you mean” suggestion for common misspellings and refuses domains that can’t receive mail. If a typo still gets through, call {phone} with the order number.',
      },
    ],
  },
  /*
   * Sources checked 2026-12-02 for dry-eyes-during-an-ice-storm:
   * - https://www.weather.gov/safety/winter-ww ("Ice Storm Warnings are usually
   *   issued for ice accumulation of around 1/4 inch or more"; travel dangerous
   *   or impossible; snapped power lines and falling tree branches; travel
   *   strongly discouraged)
   * - https://www.weather.gov/safety/winter-ice-frost (heavy ice can bring down
   *   trees and topple utility poles; can knock out power and communications
   *   for days)
   */
  {
    slug: 'dry-eyes-during-an-ice-storm',
    title: 'Dry eyes during an ice storm',
    description:
      'Stuck inside during an ice storm with heaters running and screens on? Why your eyes dry out, how to keep eye drops in their storage range, and what helps.',
    category: 'seasonal',
    addedOn: '2026-12-02',
    body: [
      {
        p: `An ice storm keeps people indoors, often for days, beside space heaters, fireplaces or a furnace running hard, and usually in front of a phone or TV. That dry, heated air and the slower blinking that comes with screens both thin the tear film. Sit back from the heat, blink fully, humidify the room you’re in if you can, and keep your eye drops in the temperature range the label gives.`,
      },
      { h: 'What an Ice Storm Warning means' },
      {
        p: `The National Weather Service says Ice Storm Warnings are usually issued for ice accumulation of around a quarter inch or more, an amount it says will make travel dangerous or impossible and will likely snap power lines and bring down tree branches. Its advice during a warning is that travel is strongly discouraged. The agency’s winter safety pages add that heavy ice can knock out power and communications for days. For your eyes, that means two things: a long stretch indoors, and a real chance that the heat source changes partway through.`,
      },
      { h: 'Why your eyes feel dry while the house is iced in' },
      {
        p: `Freezing rain makes the outdoors look wet, but the air inside a heated house is another story. Warming cold air without adding water lowers its relative humidity, and the harder the heat works, the drier the room gets. Meanwhile, an ice storm tends to mean hours of storm coverage, outage maps, texts to family and streaming to pass the time. Looking at a screen cuts the number of full blinks, so the tear film has longer to evaporate between them.`,
      },
      {
        list: [
          `The furnace runs longer cycles to keep up with the cold.`,
          `Space heaters come out, and people sit close to them.`,
          `A fireplace or stove gets used more than usual.`,
          `Everyone gathers in one or two rooms, near whatever heat is on.`,
          `Screens fill the hours that would have gone to errands or work.`,
        ],
      },
      { h: 'Space heaters, fireplaces and backup heat' },
      {
        p: `Every kind of heat that keeps you comfortable during an ice storm dries the air near it. A space heater blowing at face height is the most direct, since it moves warm air straight across your eyes. Angle it toward your legs, keep a few feet of distance, and don’t sit in its stream to read. A fireplace or wood stove dries the room in a wider circle and adds a little smoke when the door opens; our guide to [dry eyes from a wood stove](/guides/dry-eyes-from-a-wood-stove) covers placement and loading in detail. If you run a generator, follow its manufacturer’s safety instructions for where it goes, and place whatever heater it powers the same way as any other.`,
      },
      {
        p: `If the power goes out altogether, the questions change: no humidifier, a dark house, and a cooling bottle of drops. [Dry eyes during a winter power outage](/guides/dry-eyes-during-a-winter-power-outage) is written for that situation.`,
      },
      { h: 'Keeping eye drops in range as the house cools' },
      {
        p: `Quell’s label gives its storage range as: {storage}. During an ice storm, a house can drift below the low end of that if the heat is off or rationed, especially in an unheated back bedroom, a mudroom or a garage. A few habits keep the bottle where it belongs:`,
      },
      {
        list: [
          `Keep it in the warmest room you’re using, not on a cold windowsill or an exterior wall shelf.`,
          `Carry it in an inside pocket if you move between rooms.`,
          `Keep it away from the front of a space heater, a stove top or the hearth, which can push it above the top of the range.`,
          `Don’t leave it in a car that’s iced over in the driveway; [can eye drops freeze in a cold car?](/guides/can-eye-drops-freeze-in-a-cold-car) explains why.`,
        ],
      },
      {
        p: `The label also says: {doNotUse}. That line is worth reading again before you use a bottle that has been through a cold night. The product’s normal look is described on the panel too: {milky}.`,
      },
      { h: 'Screens while you’re stuck inside' },
      {
        list: [
          `Every 20 minutes or so, look out a window at something across the yard for a few seconds.`,
          `Finish your blinks. A slow, complete blink spreads the tear film across the whole eye.`,
          `Hold the phone a little lower than eye level, which keeps your eyes from opening as wide.`,
          `On a laptop, raise the text size rather than leaning in.`,
          `If the power is on, swap some screen hours for a board game or a book by a lamp.`,
        ],
      },
      { h: 'Going outside after the ice' },
      {
        p: `When the storm ends, people head out to clear steps, check on trees and chip ice off the car. Cold wind and the glare off ice-coated surfaces make the eyes water and then sting. Wraparound sunglasses or goggles help with both, and a pause with your back to the wind gives your eyes a break. Our guide on [protecting your eyes from cold wind](/guides/how-to-protect-your-eyes-from-cold-wind) has more.`,
      },
      { h: 'Using Quell during the storm' },
      {
        p: `Quell is a lubricating eye drop designed to reinforce the tear film’s oil layer to help reduce moisture loss. Its Uses: {uses}. Directions: {directions}. With fewer chances to wash up when water or power is limited, this line matters: {tip}. The full panel is on the [Drug Facts page](/drug-facts).`,
      },
      { h: 'Ordering before or after an ice storm' },
      {
        p: `If a storm is in the forecast and your bottle is running low, order early; no delivery date is promised, and ice can slow everything down. Quell ships from Brentwood, Tennessee, to any US address, with guest checkout. Standard shipping is {shipping}, and orders of {freeThreshold} or more ship free. You can follow the order on the [order lookup page](/orders).`,
      },
      { h: 'When to call an eye doctor' },
      {
        p: `Dry, heated air explains most storm-week scratchiness, but not everything. The label says: {stopUse} If ice, a branch or debris hits your eye while you’re clearing up, have it looked at rather than waiting it out. See [eye symptoms that need a doctor](/guides/eye-symptoms-that-need-a-doctor).`,
      },
    ],
    faq: [
      {
        q: 'Why do my eyes get dry during an ice storm?',
        a: 'You spend long stretches indoors near heaters, which dry the air, and usually on screens, which reduce full blinks. Sitting back from the heat, humidifying the room and blinking fully all help.',
      },
      {
        q: 'How much ice does it take for an Ice Storm Warning?',
        a: 'The National Weather Service says Ice Storm Warnings are usually issued for ice accumulation of around a quarter inch or more, enough to make travel dangerous or impossible.',
      },
      {
        q: 'Where should I keep eye drops if my house gets cold in an ice storm?',
        a: 'In the warmest room you’re using, away from windowsills and away from the front of heaters. Quell’s label gives the range as {storage}.',
      },
      {
        q: 'Is a space heater bad for dry eyes?',
        a: 'A space heater blowing toward your face dries the air right at your eyes. Point it at your legs, keep a few feet back, and run a humidifier in the room if you have one.',
      },
    ],
  },

  /*
   * Sources checked 2026-12-02 for dry-eyes-at-a-kwanzaa-celebration:
   * - https://www.history.com/topics/holidays/kwanzaa-history (Kwanzaa 2026
   *   begins Saturday, December 26, 2026, through Friday, January 1, 2027;
   *   created in 1966 by Dr. Maulana Karenga; the kinara holds the seven
   *   candles, Mishumaa Saba, one lit each evening and that day's principle
   *   discussed; the Karamu feast is held on December 31)
   * - https://www.officialkwanzaawebsite.org/ (credits Dr. Maulana Karenga;
   *   celebrations include feasts (karamu), music, dance, poetry, narratives)
   */
  {
    slug: 'dry-eyes-at-a-kwanzaa-celebration',
    title: 'Dry eyes at a Kwanzaa celebration',
    description:
      'Candle lighting, a warm house full of family, and the karamu feast. How to keep your eyes comfortable through the seven nights of Kwanzaa, Dec. 26 to Jan. 1.',
    category: 'seasonal',
    addedOn: '2026-12-02',
    body: [
      {
        p: `Kwanzaa runs for seven nights, from December 26 through January 1, and its gatherings put your eyes in warm, crowded rooms, near candle flames and kitchen heat, and often on the road. For comfortable eyes, sit a little back from the kinara and the oven, keep heating vents off your face, blink fully during long conversations and screens, and pack your eye drops in your carry-on or bag if you travel.`,
      },
      { h: 'Kwanzaa’s dates and traditions' },
      {
        p: `History.com’s overview of the holiday says Kwanzaa was created in 1966 by Dr. Maulana Karenga, and that in 2026 it begins on Saturday, December 26, and continues through Friday, January 1, 2027. The kinara, the candleholder at the center of the Kwanzaa setting, holds seven candles, the Mishumaa Saba. One is lit each evening, and that day’s principle is discussed. The same overview places the karamu, the feast, on December 31. The official Kwanzaa website describes celebrations that also include music, dance, poetry and storytelling.`,
      },
      {
        p: `Families observe the week in their own ways, so the details below are general. They follow the parts of the season most likely to affect your eyes.`,
      },
      { h: 'Candle lighting and the kinara' },
      {
        p: `A single candle flame barely changes a room’s humidity. What bothers some eyes is sitting close for a while: warm air rises off the flame, a little smoke drifts when a candle is put out, and people tend to stare at the light without blinking much.`,
      },
      {
        list: [
          `Sit an arm’s length or more from the kinara during the lighting and the discussion that follows.`,
          `Keep the kinara away from a ceiling fan or heating vent, which can blow smoke toward the table.`,
          `Blink deliberately when you’ve been watching the flames for a while.`,
          `Step to another room if smoke from a snuffed candle catches you.`,
        ],
      },
      {
        p: `Our guide to [fireplaces, candles and dry eyes](/guides/fireplaces-candles-and-dry-eyes) explains how open flames and warm rooms work on the tear film.`,
      },
      { h: 'A warm house full of guests' },
      {
        p: `Late December means the furnace is running, and a house full of family pushes the host to keep it comfortable. Heating cold air lowers its relative humidity, and the more hours the heat runs, the drier the rooms. If you’re hosting, a humidifier in the main room, set going before guests arrive, helps everyone. If you’re a guest, choose a seat away from floor registers and space heaters, and take the occasional short break outside or in a cooler room.`,
      },
      { h: 'Cooking for the karamu' },
      {
        p: `Preparing a feast keeps cooks near hot ovens, steaming pots and stovetop heat for hours. Opening the oven sends a wave of hot, dry air at face height, which is right where your eyes are. Step back before you open the door and let the first rush of heat pass. Frying and roasting add smoke and spatter, so use the range hood fan if you have one. [Dry eyes when cooking holiday dinner](/guides/dry-eyes-when-cooking-holiday-dinner) has kitchen-specific tips.`,
      },
      { h: 'Traveling to family for the week' },
      {
        p: `If you travel to be with family for part of Kwanzaa, the trip brings its own strain on the eyes: dry cabin air on planes, heated air in the car, and long hours on a phone. If you fly, TSA allows carry-on liquids in containers of 3.4 ounces or less in a quart-size bag, and a bottle of Quell is {size}. [Traveling with eye drops](/guides/traveling-with-eye-drops) covers the rest. In the car, aim vents at your chest instead of your face, and keep the bottle in your bag rather than the glove box.`,
      },
      { h: 'Long conversations, photos and screens' },
      {
        p: `A Kwanzaa evening can include long talks, readings, performances and plenty of photos. Concentrating, whether on a speaker or on a phone screen while you film a child’s recitation, slows your blink rate. Partway through, look away and blink fully a few times. If you’re the one sharing photos with relatives who couldn’t come, take breaks between uploads and video calls.`,
      },
      { h: 'Using Quell during the holiday week' },
      {
        p: `Quell is a lubricating eye drop designed to reinforce the tear film’s oil layer to help reduce moisture loss. The label lists its Uses: {uses}. Directions: {directions}. It also says: {warnings}. When you pack, the storage line is worth knowing: {storage}. Every line is on the [Drug Facts page](/drug-facts).`,
      },
      {
        p: `If you plan to bring a bottle as a gift, keep in mind the label gives no directions for children or for use with other drops, so those questions go to an eye doctor or pharmacist.`,
      },
      { h: 'Ordering before December 26' },
      {
        p: `Quell ships from Brentwood, Tennessee, to any US address, with guest checkout. No delivery date is promised, so order well before the holiday week if you want a bottle in hand on the first night. Standard shipping is {shipping}, and orders of {freeThreshold} or more ship free. To send a bottle straight to a relative’s house, see [sending Quell as a gift](/guides/sending-quell-as-a-gift).`,
      },
      { h: 'When to see an eye doctor' },
      {
        p: `Dry rooms and candle smoke explain most holiday-week discomfort. The label’s stop-use line: {stopUse} Eye pain or a change in vision is a reason to call an eye doctor rather than wait for the week to end; [eye symptoms that need a doctor](/guides/eye-symptoms-that-need-a-doctor) lists others.`,
      },
    ],
    faq: [
      {
        q: 'What are the dates of Kwanzaa in 2026?',
        a: 'Kwanzaa runs from Saturday, December 26, 2026, through Friday, January 1, 2027, according to History.com’s overview of the holiday. A candle on the kinara is lit each evening.',
      },
      {
        q: 'Can kinara candles make your eyes dry?',
        a: 'Sitting close to lit candles for a long time can bother the eyes through rising warm air, a little smoke when they’re put out, and less blinking while you watch the flames. Sit back and blink fully.',
      },
      {
        q: 'How do I keep my eyes comfortable cooking a Kwanzaa feast?',
        a: 'Step back before opening the oven, run the range hood fan, and take breaks away from the stove. Long hours near kitchen heat and smoke dry the eyes.',
      },
    ],
  },

  /*
   * Sources checked 2026-12-02 for dry-eyes-during-an-arctic-cold-snap:
   * - https://www.weather.gov/safety/cold-wind-chill-chart (wind chill is "how
   *   cold people and animals feel when outside", "based on the rate of heat
   *   loss from exposed skin caused by wind and cold"; 0 F with 15 mph wind
   *   gives a wind chill of -19 F, at which exposed skin can freeze in 30
   *   minutes; frostbite requires the actual air temperature to be below
   *   freezing)
   */
  {
    slug: 'dry-eyes-during-an-arctic-cold-snap',
    title: 'Dry eyes during an arctic cold snap',
    description:
      'Bitter wind outside and a furnace running nonstop inside: why an arctic blast dries your eyes, how wind chill works, and how to keep eye drops from freezing.',
    category: 'seasonal',
    addedOn: '2026-12-02',
    body: [
      {
        p: `An arctic cold snap dries the eyes twice: bitter wind strips moisture from the eye’s surface outdoors, and the furnace, running almost without a break, dries the air indoors. Cover your eyes with wraparound glasses or goggles outside, keep heat vents off your face inside, blink fully at screens, and keep your eye drops indoors within the storage range on the label, never in a freezing car.`,
      },
      { h: 'What wind chill means for your face' },
      {
        p: `The National Weather Service defines wind chill as how cold people and animals feel when outside, based on the rate of heat loss from exposed skin caused by wind and cold. Its own example: an air temperature of 0°F with a 15 mph wind gives a wind chill of minus 19°F, and at that wind chill, exposed skin can freeze in 30 minutes. The agency also notes that frostbite depends on the actual air temperature, which must be below freezing.`,
      },
      {
        p: `Your eyes are among the few parts of the face you can’t cover with a scarf. The same wind that drives the wind chill down moves across the eye’s surface and carries off the water layer of the tear film. That’s why eyes often water hard in the first minutes outside and then feel dry and gritty once those reflex tears are gone.`,
      },
      { h: 'Inside: the furnace never stops' },
      {
        p: `Arctic air holds very little moisture. When the furnace pulls it in and heats it, the relative humidity indoors falls, and during a cold snap the heat cycles on more often and runs longer. Space heaters come out in the coldest rooms. You get a dry house and, because nobody wants to go out, more hours in front of screens.`,
      },
      {
        list: [
          `Run a humidifier in the bedroom and the room you spend evenings in, and clean it as its maker directs.`,
          `Close the vent nearest your bed or point it away from your pillow.`,
          `Keep space heaters aimed at your feet, a few feet away.`,
          `Lower the thermostat a little at night if the house can stay comfortable.`,
          `Our guide to [winter heating and dry eyes](/guides/winter-heating-and-dry-eyes) goes room by room.`,
        ],
      },
      { h: 'Outside: wraparound eyewear and short trips' },
      {
        list: [
          `Wear wraparound sunglasses or ski goggles for anything longer than a dash to the car. Side shields block wind from the side as well as the front.`,
          `Pull a neck gaiter up over your nose and mouth, but keep it from pushing warm breath up into your goggles, where it fogs the lens.`,
          `Walk with your back to the wind when you can, and turn away from gusts.`,
          `Keep outdoor chores short and plan them for the calmest part of the day in your local forecast.`,
          `Give your eyes a few slow blinks once you’re back inside, before you look at a screen.`,
        ],
      },
      {
        p: `Shoveling, scraping windshields and walking the dog are the usual culprits. [Dry eyes when shoveling snow](/guides/dry-eyes-when-shoveling-snow) covers driveway work, and [how to protect your eyes from cold wind](/guides/how-to-protect-your-eyes-from-cold-wind) explains eyewear choices.`,
      },
      { h: 'Keeping eye drops from freezing' },
      {
        p: `Quell’s label gives its storage range as: {storage}. In an arctic cold snap, a parked car can drop well below that range, and a bottle left in a cupholder or glove box can freeze. Keep the bottle indoors, and on the way out, carry it in an inside coat pocket where your body heat keeps it warmer. Bring it in from the car every evening. The guide [can eye drops freeze in a cold car?](/guides/can-eye-drops-freeze-in-a-cold-car) explains what happens to a bottle left out.`,
      },
      {
        p: `The do-not-use line reads: {doNotUse}. A bottle that has been through a hard freeze deserves a look before you use it. Its normal appearance is described on the label as: {milky}.`,
      },
      { h: 'Putting in drops with cold hands' },
      {
        p: `Cold fingers are clumsy, and gloves make it worse. Do your drops indoors, after your hands have warmed up and been washed. Stand at a mirror with good light, tilt your head back, and keep the tip clear of your lashes and fingers. The label’s line on that: {tip}. If you need to use drops while working outside, [putting in eye drops with gloves on in the cold](/guides/putting-in-eye-drops-with-gloves-on-in-the-cold) has a routine.`,
      },
      { h: 'What Quell’s label covers' },
      {
        p: `Quell is a lubricating eye drop designed to reinforce the tear film’s oil layer to help reduce moisture loss. Uses: {uses}. Directions: {directions}. It carries this note as well: {warnings}. The full panel is on the [Drug Facts page](/drug-facts).`,
      },
      { h: 'Ordering during a cold snap' },
      {
        p: `Quell ships from Brentwood, Tennessee, to any US address. Standard shipping is {shipping}, and orders of {freeThreshold} or more ship free. No delivery date is promised, and a package may sit outside on a porch in bitter cold, so check tracking and bring it in soon after it arrives. Damaged, incorrect or broken-seal orders are replaced; see the [terms](/terms).`,
      },
      { h: 'When cold-weather eyes need a doctor' },
      {
        p: `Stinging that settles once you’re inside is common in severe cold. The label says: {stopUse} Ongoing pain, light sensitivity, or blurry vision that doesn’t clear with blinking should be checked by an eye doctor; our page on [eye symptoms that need a doctor](/guides/eye-symptoms-that-need-a-doctor) can help.`,
      },
    ],
    faq: [
      {
        q: 'Why do my eyes hurt in extreme cold and wind?',
        a: 'Strong cold wind carries moisture off the surface of the eye, so eyes often water at first and then feel dry and gritty. Wraparound glasses or goggles block much of that wind.',
      },
      {
        q: 'What does wind chill mean?',
        a: 'The National Weather Service defines wind chill as how cold people and animals feel outside, based on how fast exposed skin loses heat to wind and cold. At 0°F with a 15 mph wind, the wind chill is minus 19°F.',
      },
      {
        q: 'Where should I keep eye drops during an arctic cold snap?',
        a: 'An inside coat pocket, close to your body, keeps a bottle warmer than a car or an outer pocket. Quell’s label gives its storage range as {storage}, so bring the bottle indoors when you are.',
      },
      {
        q: 'Should I run a humidifier during an arctic blast?',
        a: 'It can help. Heating frigid outdoor air lowers indoor relative humidity, and the furnace runs longer in a cold snap. A clean humidifier in the bedroom eases dry eyes at night.',
      },
    ],
  },
  {
    slug: 'dry-eyes-for-chimney-sweeps',
    title: 'Dry eyes for chimney sweeps',
    description:
      'Soot, ash, rooftop wind and cold: why chimney sweeping is hard on the eyes, which eyewear helps, and how to use eye drops cleanly with sooty hands.',
    category: 'using',
    addedOn: '2026-12-02',
    body: [
      {
        p: `Chimney sweeping is hard on the eyes because the work combines fine soot and ash at the firebox, cold wind on the roof, and long stretches of looking up into a dark flue. Sealed goggles or wraparound safety glasses keep most of the debris and wind out. Wash your hands before touching your eyes, use a lubricating drop only as its label directs, and see a doctor if something stays in your eye.`,
      },
      { h: 'Why sweeping dries and irritates the eyes' },
      {
        p: `A sweep’s day moves between two hard environments. Inside, brushing a flue and vacuuming the smoke shelf stirs up fine soot and ash that hang in the air around the hearth. Outside, the roof is usually the windiest, most exposed spot on the property, and in cold months that wind is cold as well. Dust on the eye’s surface makes it feel gritty, and wind carries away the water layer of the tear film faster than blinking can replace it.`,
      },
      {
        list: [
          `Soot and ash at face height when you open the damper or the firebox.`,
          `Dust from brushing that drifts out past the drop cloths.`,
          `Wind across the ridge and around the chimney crown.`,
          `Cold air that makes eyes water, then sting.`,
          `Heated, dry air inside the customer’s house between climbs.`,
          `Concentration on dim, detailed surfaces, which slows blinking.`,
        ],
      },
      { h: 'Eye protection on the roof and at the hearth' },
      {
        p: `The goal is to keep debris and wind off the eye, not just to shade it. Sealed goggles give the most coverage at the firebox, where soot falls when you work above it. Wraparound safety glasses with side shields are easier to wear on the roof, where you need a clear view of your footing. If you wear a respirator or a dust mask, check that the eyewear sits flush with it so warm breath doesn’t vent up into the lenses and fog them.`,
      },
      {
        list: [
          `Look up into a flue only with goggles on. Soot falls toward the face.`,
          `Keep a spare pair of lenses or goggles in the truck in case one gets scratched or coated.`,
          `Wipe lenses with a clean cloth from a sealed bag, not a sleeve covered in ash.`,
          `On windy roofs, face away from gusts while you work the brush.`,
        ],
      },
      { h: 'Busy season: cold days and short breaks' },
      {
        p: `If your calendar fills up in fall and early winter, when people start using their fireplaces and stoves again, your eyes spend more of those weeks in cold wind and in dry, heated homes. Back-to-back jobs leave little time for breaks. Build in a minute between roof and hearth to step out of the wind, close your eyes, and blink slowly a few times. In the truck, keep heater vents pointed at your chest and hands, not your face, so the drive between jobs isn’t one more dry stretch.`,
      },
      { h: 'If soot or ash gets in your eye' },
      {
        p: `Don’t rub. Rubbing presses grit against the surface of the eye. Gently flushing with clean water or the eyewash in your first aid kit is the usual first step for loose dust; a lubricating eye drop isn’t a substitute for an eyewash. [Eye drops vs. eye wash](/guides/eye-drops-vs-eye-wash) explains the difference.`,
      },
      {
        p: `If something still feels stuck after rinsing, if the eye hurts, or if your vision is blurred, see a doctor or go to urgent care rather than finishing the day. A fleck of hot ash or a sharp bit of masonry from a damaged crown is not something to wait out. [Dry eyes or something in your eye?](/guides/dry-eyes-or-something-in-your-eye) helps tell the two feelings apart.`,
      },
      { h: 'Using eye drops with sooty hands' },
      {
        p: `Soot gets everywhere, including your fingers, gloves and pockets. The label’s handling line applies with special force here: {tip}. A simple routine keeps the bottle and your eyes clean:`,
      },
      {
        list: [
          `Keep the bottle in a small zip bag in the cab, not in the tool bag with brushes and rods.`,
          `Take your gloves off and wash your hands with soap and water before you open the bottle. Hand wipes are a fallback.`,
          `Use drops in the truck or another clean spot, out of the wind.`,
          `Tilt your head back, pull down the lower lid, and keep the tip from touching your lashes or fingers.`,
          `Cap the bottle right away and put it back in its bag.`,
        ],
      },
      { h: 'What Quell’s label says' },
      {
        p: `Quell is a lubricating eye drop designed to reinforce the tear film’s oil layer to help reduce moisture loss. The Drug Facts panel lists its Uses: {uses}. Directions: {directions}. The label also notes: {warnings}.`,
      },
      {
        p: `On storage, it reads: {storage}. A truck cab on a cold morning can fall below that, and a dashboard in the sun can rise above it, so carry the bottle in an inside jacket pocket on cold days and bring it indoors at night. The label gives no directions for use with contact lenses; if you wear them on the job, ask your eye doctor. The whole panel is on the [Drug Facts page](/drug-facts).`,
      },
      { h: 'Other trades with similar conditions' },
      {
        p: `Roofers face much of the same wind and glare, and our guide for [roofers](/guides/dry-eyes-for-roofers) covers long hours on a pitch. For dust that hangs in the air around any job, see [eye drops for dust in the air](/guides/eye-drops-for-dust-in-the-air).`,
      },
      { h: 'Ordering for the crew or the truck' },
      {
        p: `Quell ships from Brentwood, Tennessee, to any US address, including a shop or office. Checkout works as a guest, standard shipping is {shipping}, and orders of {freeThreshold} or more ship free. No delivery date is promised, so order before the busy season. If you change your mind, unopened bottles can be refunded within {returnDays} days of delivery without sending them back.`,
      },
      { h: 'When to see an eye doctor' },
      {
        p: `Gritty, tired eyes after a dusty week should ease with rest, and the label is clear about when to stop: {stopUse} Ongoing dryness, pain or changes in vision deserve an eye exam. Our page on [eye symptoms that need a doctor](/guides/eye-symptoms-that-need-a-doctor) lists the signs.`,
      },
    ],
    faq: [
      {
        q: 'Should chimney sweeps wear goggles?',
        a: 'Sealed goggles give the most coverage when you’re working at the firebox or looking up a flue, where soot falls toward the face. Wraparound safety glasses with side shields work well on the roof.',
      },
      {
        q: 'What should I do if chimney soot gets in my eye?',
        a: 'Don’t rub it. Flush gently with clean water or an eyewash, and see a doctor if it still feels stuck, hurts, or blurs your vision. A lubricating drop is not a substitute for an eyewash.',
      },
      {
        q: 'Why do my eyes feel dry after cleaning chimneys?',
        a: 'Fine soot and ash make the eye feel gritty, and cold rooftop wind carries moisture off its surface. Indoors, heated air in customers’ homes adds to it.',
      },
      {
        q: 'How do I use eye drops on the job with dirty hands?',
        a: 'Take your gloves off, wash with soap and water, and use the drops in a clean spot out of the wind. Keep the bottle in a clean bag and don’t let the tip touch anything.',
      },
    ],
  },

  /*
   * Source checked 2026-12-02 for dry-eyes-for-grain-elevator-workers:
   * - https://www.osha.gov/grain-handling (lists hazards of grain handling,
   *   including "fires and explosions from grain dust accumulation"; cites the
   *   grain handling standard, 29 CFR 1910.272)
   */
  {
    slug: 'dry-eyes-for-grain-elevator-workers',
    title: 'Dry eyes for grain elevator workers',
    description:
      'Grain dust, long harvest shifts, prairie wind and cold bins in winter: what dries elevator workers’ eyes, which eyewear helps, and how to use drops cleanly.',
    category: 'using',
    addedOn: '2026-12-02',
    body: [
      {
        p: `Grain elevator work dries and irritates the eyes through fine grain dust at the dump pit and conveyors, wind across open country, long harvest-season shifts, and cold, dry air in winter. Wear sealed goggles or wraparound safety glasses with side shields, step out of the dust for breaks, wash your hands before touching your eyes, and use a lubricating drop only as its label directs.`,
      },
      { h: 'Grain dust and the eyes' },
      {
        p: `Grain dust is a normal part of an elevator’s day. It rises when trucks dump at the pit, follows the legs and belts, and settles on every surface. OSHA’s grain handling page names grain dust accumulation among the main hazards of the work, in its case as a fire and explosion risk, and points to its grain handling standard, 29 CFR 1910.272. Your site’s safety program follows those rules. For the eyes, the issue is simpler: fine particles land on the surface of the eye, make it feel gritty, and set off watering that dries out again in moving air.`,
      },
      {
        list: [
          `The receiving pit, where dust rises with each load.`,
          `Belt transfers, spouts and the gallery above the bins.`,
          `Truck and rail loadout, where dust blows downwind.`,
          `Sweeping and cleanup, which put settled dust back in the air.`,
        ],
      },
      { h: 'Eye protection that fits the job' },
      {
        p: `Plain safety glasses stop flying chaff but leave gaps at the sides and top where fine dust drifts in. At the pit, during cleanup and anywhere dust hangs in the air, sealed goggles keep more of it out. In the scale house or on the drive, wraparound glasses with side shields are often enough. Follow your site’s rules for required protection, and keep a clean spare pair in your locker or truck.`,
      },
      {
        list: [
          `Choose anti-fog goggles if you also wear a dust mask or respirator.`,
          `Rinse lenses with water before wiping, so dust doesn’t scratch them.`,
          `Replace goggles with scratched or clouded lenses; squinting through haze strains the eyes.`,
          `Stand upwind of the pit when you can, and turn your face away when a load drops.`,
        ],
      },
      { h: 'Long shifts at harvest' },
      {
        p: `Harvest shifts can run long when trucks keep coming. Long hours mean less blinking and more time in dust, and tired eyes feel drier. Short breaks matter more than their length suggests: step into the scale house or a vehicle, close your eyes for a few seconds, and give them several full, slow blinks. If you’re at a screen logging weights and moisture readings, look away from it every so often too.`,
      },
      {
        p: `Farmers bringing in the loads face many of the same conditions from the cab; our guides for [farmers](/guides/dry-eyes-for-farmers) and [combine and tractor operators](/guides/dry-eyes-for-combine-and-tractor-operators) cover the field side.`,
      },
      { h: 'Wind on the prairie' },
      {
        p: `An elevator on open ground has little to slow the wind across the driveway and up on the catwalks. Wind carries the water layer of the tear film off the eye and pushes dust into it at the same time. Wraparound eyewear does double duty there. When you can, position yourself so the wind is at your back, and take breaks out of it rather than in the lee of a dusty pile.`,
      },
      { h: 'Cold bins and winter work' },
      {
        p: `Winter brings loadout, bin checks and maintenance in cold, dry air. Cold wind makes the eyes water and sting, and the heated office or truck you warm up in dries them from the other side. Keep heater vents aimed at your hands and chest, not your face. Our guide on [protecting your eyes from cold wind](/guides/how-to-protect-your-eyes-from-cold-wind) has more on eyewear for winter work.`,
      },
      { h: 'If grain dust or chaff gets in your eye' },
      {
        p: `Don’t rub. Gently flush with clean water or the eyewash station at your site, as your safety training directs. A lubricating eye drop isn’t an eyewash; [eye drops vs. eye wash](/guides/eye-drops-vs-eye-wash) explains why. If something still feels stuck, if the eye hurts, or if your vision is blurry after rinsing, see a doctor.`,
      },
      { h: 'Using drops with dusty hands' },
      {
        p: `Hands that have been on rails, gates and augers through a shift aren’t clean enough to hold an eyelid. The label’s line: {tip}. Wash with soap and water, use drops in the scale house or cab rather than out in the dust, and keep the bottle in a clean bag or inside pocket so the cap doesn’t collect grit.`,
      },
      { h: 'What Quell’s label covers' },
      {
        p: `Quell is a lubricating eye drop designed to reinforce the tear film’s oil layer to help reduce moisture loss. Its Uses: {uses}. Directions: {directions}. It also reads: {warnings}. Storage: {storage}. A pickup left at the elevator on a winter night or in harvest sun can move outside that range, so keep the bottle with you. The full panel is on the [Drug Facts page](/drug-facts).`,
      },
      { h: 'Ordering Quell for the elevator or home' },
      {
        p: `Quell ships from Brentwood, Tennessee, to any US address, rural routes included. Checkout works as a guest, standard shipping is {shipping}, and orders of {freeThreshold} or more ship free. No delivery date is promised, so order before harvest starts. If you change your mind, unopened bottles can be refunded within {returnDays} days of delivery.`,
      },
      { h: 'When to see an eye doctor' },
      {
        p: `Grittiness after a dusty shift should settle once you’re out of the dust. The label says: {stopUse} Ongoing dryness, pain or vision changes call for an eye exam; [eye symptoms that need a doctor](/guides/eye-symptoms-that-need-a-doctor) can help you decide.`,
      },
    ],
    faq: [
      {
        q: 'Why do my eyes burn after working at a grain elevator?',
        a: 'Fine grain dust lands on the surface of the eye and makes it gritty, and wind carries moisture away. Sealed goggles, breaks out of the dust and full blinks help.',
      },
      {
        q: 'What eye protection do grain elevator workers need?',
        a: 'Follow your site’s rules. Sealed goggles keep out more fine dust than plain safety glasses at the pit and during cleanup, and wraparound glasses with side shields help in wind.',
      },
      {
        q: 'Can I use eye drops to wash grain dust out of my eyes?',
        a: 'A lubricating drop isn’t an eyewash. Flush with clean water or an eyewash station, and see a doctor if something still feels stuck or your vision is blurred.',
      },
    ],
  },
]
