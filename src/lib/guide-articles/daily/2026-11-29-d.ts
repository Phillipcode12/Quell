import type { Guide } from '@/lib/guide-types'

export const DAILY_20261129_D: Guide[] = [
  /*
   * Sources fetched 2026-11-29 for dry-eye-relief-vacaville-ca:
   * - NOAA Regional Climate Centers ACIS (data.rcc-acis.org), 1991-2020 monthly normals,
   *   raw JSON saved at .daily-job/acis1129/USW00093241.json
   *   (VACAVILLE/NUT TREE AP ASOS, elev 104 ft: Jul high 95.0 / low 59.0 F; Aug high 93.8;
   *   Sep high 90.6; Jun high 89.5; Jan high 57.6 / low 37.7; Dec high 57.8 / low 37.1;
   *   precip Jan 5.26, Feb 5.06, Dec 5.08, Mar 3.69, Nov 2.31, Apr 1.29, Oct 1.08, May 0.81,
   *   Jun 0.17, Jul 0.01, Aug 0.02, Sep 0.06 in; sum of months 24.84 in; Jun-Sep 0.26 in;
   *   Dec-Feb 15.40 in. Snowfall "M" for every month: left out.)
   * Neighbors read first: Sacramento (2026-11-14-b), Napa (2026-11-19-c). Fairfield and
   * Vallejo are written today by other writers; this one is built on the Nut Tree station.
   */
  {
    slug: 'dry-eye-relief-vacaville-ca',
    title: 'Dry eye relief in Vacaville, California',
    description:
      'Vacaville’s Nut Tree station logs 0.26 inches of rain from June to September and 95°F July highs. What that does to your eyes, and what helps.',
    category: 'local',
    addedOn: '2026-11-29',
    body: [
      {
        p: `Dry eye relief in Vacaville means planning for a summer that barely sees rain. NOAA’s normals for the Nut Tree Airport station add up to about a quarter inch from June through September, with July highs near 95°F, so air conditioning runs for months. Keep vents off your face, rest your eyes during screen work, use a lubricating drop as its label directs, and see an eye doctor if dryness keeps coming back.`,
      },
      { h: 'Vacaville’s year in NOAA’s figures' },
      {
        p: `The weather station that speaks for Vacaville sits at the Nut Tree Airport, at about 100 feet above sea level on the north side of town. NOAA’s 1991–2020 climate normals for that station, as published through the National Weather Service’s NOWData, sketch a two-season year:`,
      },
      {
        list: [
          `About 24.8 inches of precipitation across a normal year, when you add up the twelve monthly figures.`,
          `December, January and February together bring roughly 15.4 inches, or about three-fifths of the total.`,
          `June through September combined average only 0.26 inches. July’s normal is 0.01 inches and August’s is 0.02.`,
          `Normal highs reach 89.5°F in June, 95.0°F in July, 93.8°F in August and 90.6°F in September.`,
          `Winter highs sit in the high 50s, with normal lows near 37°F in December and January.`,
        ],
      },
      {
        p: `So the town spends roughly a third of the year with essentially no rain and hot afternoons, then turns cool and wet for the winter. Your eyes notice both halves, for different reasons.`,
      },
      { h: 'A 36-degree swing on a July day' },
      {
        p: `A normal July day at Nut Tree runs from a low of 59.0°F to a high of 95.0°F. That spread shapes how a summer day feels on the surface of your eyes. Early mornings are mild enough for a walk or a yard chore with the windows open. By mid-afternoon the air is hot and dry, and almost every building and car has switched to cooling, which pulls more moisture out of the air it blows.`,
      },
      {
        list: [
          `Do outdoor errands, yard work and dog walks in the first cool hours after sunrise.`,
          `Close the blinds on west-facing rooms before the afternoon heat, so the AC cycles less hard.`,
          `In the car, aim the center vents at your chest or the ceiling rather than your face.`,
          `Wear wraparound sunglasses on hot, breezy afternoons; they cut moving air as well as glare.`,
          `When your eyes feel gritty, close them for a few seconds, then blink slowly and completely.`,
        ],
      },
      { h: 'Long drives and a day in the car' },
      {
        p: `Plenty of people in Vacaville spend real time behind the wheel, whether it’s a commute toward Sacramento or the Bay Area, errands across Solano County, or a weekend run up to the foothills. A car cabin is a small space with a strong fan, and on a 95-degree afternoon that fan is pushing chilled, dry air for the entire trip. Set the air to recirculate once the cabin cools, keep the airflow low, and plan a stop on long drives to rest your eyes. Use drops before you set off or after you park, never while you’re driving.`,
      },
      { h: 'Rainy winters and the furnace' },
      {
        p: `The wet season changes the problem rather than ending it. January’s normal precipitation of 5.26 inches makes it the wettest month at the station, and the air outdoors is often damp. Indoors, a furnace warms that cool air, and warming air without adding moisture lowers its relative humidity. Eyes can feel drier on a rainy January evening by the heater than they do on the drive home.`,
      },
      {
        list: [
          `Keep chairs and the bed out of the direct path of floor registers and wall heaters.`,
          `Set the thermostat a little lower at night; cooler rooms dry the eyes less.`,
          `A clean bedroom humidifier helps some people through the heating months.`,
          `Turn off the ceiling fan in winter if it moves warm air across your face while you sleep.`,
        ],
      },
      { h: 'Screens at home and at work' },
      {
        p: `Whatever the season, screens are the other half of the picture. Concentrating on a monitor or phone slows your blink rate, and each pause gives the tear film more time to thin. Look away every so often at something across the room or out a window, finish every blink, and lower the monitor so you look slightly down. Our guide to [screens and your tear film](/guides/screens-and-your-tear-film) explains the blinking side in more detail.`,
      },
      { h: 'Using Quell in Vacaville' },
      {
        p: `Quell is an over-the-counter lubricating eye drop, designed to reinforce the tear film’s oil layer to help reduce moisture loss. Its Uses line on the Drug Facts panel reads: {uses}. The directions are short: {directions}. The panel also says: {tip}.`,
      },
      {
        p: `Storage matters in a town where July highs average 95°F. The label says: {storage}. A car parked in an open lot on a summer afternoon can run far hotter than that, so carry the bottle in a bag you bring inside. The full panel is on our [Drug Facts page](/drug-facts), including this caution: {warnings}.`,
      },
      { h: 'Ordering Quell to Vacaville' },
      {
        p: `Quell ships from Brentwood, Tennessee, to Vacaville and every other US address. You can check out as a guest, shipping is {shipping}, and orders of {freeBottles} or more bottles ship free. Tracking comes by email, though no delivery date is promised, so reorder before you’re down to the last few drops. Unopened bottles can be refunded within {returnDays} days of delivery, and you don’t send them back. See the [Vacaville page](/eye-drops/vacaville-ca) and the [California page](/eye-drops/state/california) for local details, or the [Sacramento guide](/guides/dry-eye-relief-sacramento-ca) if you work in the capital.`,
      },
      { h: 'Finding an eye doctor in Vacaville' },
      {
        p: `A drop is for everyday dryness. When dryness keeps returning after you’ve fixed the vents and the screen habits, an optometrist or ophthalmologist can find the cause and decide what to do; [this guide](/guides/optometrist-or-ophthalmologist) explains the difference. The label draws the line: {stopUse} Pain, a sudden change in how you see, or one eye far worse than the other belong on [this list of symptoms that need a doctor](/guides/eye-symptoms-that-need-a-doctor), not in another bottle.`,
      },
    ],
    faq: [
      {
        q: 'How much rain does Vacaville get in the summer?',
        a: `Very little. NOAA’s 1991–2020 normals for the Nut Tree Airport station add up to about 0.26 inches from June through September, with July at 0.01 inches and August at 0.02.`,
      },
      {
        q: 'What is the hottest month in Vacaville?',
        a: `July, with a normal high of 95.0°F at the Nut Tree Airport station, according to NOAA. August follows at 93.8°F, and September still averages a little over 90°F.`,
      },
      {
        q: 'Why do my eyes feel dry in Vacaville in the winter if it rains so much?',
        a: `The rain is outside. Indoors, the furnace warms cool, damp air without adding moisture, which drops its relative humidity, so a heated living room can dry your eyes even in the wettest month.`,
      },
      {
        q: 'Can I get Quell delivered to Vacaville, California?',
        a: `Yes. Orders ship from Brentwood, Tennessee, to Vacaville with guest checkout and tracking by email. No arrival date is promised, so order before your current bottle runs low.`,
      },
    ],
  },
  /*
   * Sources fetched 2026-11-29 for dry-eye-relief-el-cajon-ca:
   * - NOAA Regional Climate Centers ACIS (data.rcc-acis.org), 1991-2020 monthly normals,
   *   raw JSON saved at .daily-job/acis1129/USC00042706.json
   *   (EL CAJON, elev 495 ft: highs Jan 69.3, Feb 69.2, Jul 86.1, Aug 88.6, Sep 87.3,
   *   Oct 81.0, Dec 68.5 F; lows Jan 42.5, Dec 41.7, Aug 64.7 F; precip Jan 2.32,
   *   Feb 2.61, Mar 1.92, Apr 0.75, May 0.30, Jun 0.06, Jul 0.16, Aug 0.02, Sep 0.11,
   *   Oct 0.54, Nov 1.01, Dec 1.83 in; sum of months 11.63 in; May-Sep 0.65 in.
   *   Snowfall 0.0 at a California station: left out per the brief.)
   * Neighbors read first: San Diego (2026-11-14-b), Chula Vista (2026-11-22-d). This one
   * stays inland: the El Cajon station, the day-night swing and the late-summer peak.
   */
  {
    slug: 'dry-eye-relief-el-cajon-ca',
    title: 'Dry eye relief in El Cajon, California',
    description:
      'El Cajon averages about 11.6 inches of rain a year, and August highs near 89°F. NOAA’s numbers for the inland valley, and how to keep your eyes comfortable.',
    category: 'local',
    addedOn: '2026-11-29',
    body: [
      {
        p: `Dry eye relief in El Cajon starts with knowing how little rain the valley gets. NOAA’s normals for the El Cajon station add up to about 11.6 inches a year, almost all of it from November to March, and August highs average 88.6°F. Keep air conditioning and heater vents off your face, take regular screen breaks, use a lubricating drop exactly as labeled, and see an eye doctor if the dryness won’t settle.`,
      },
      { h: 'How dry is El Cajon?' },
      {
        p: `The cooperative weather station named El Cajon sits at about 500 feet. NOAA’s 1991–2020 climate normals for it, the same figures the National Weather Service’s NOWData pages show, describe a valley that is warmer and drier than the coastline a few miles west:`,
      },
      {
        list: [
          `About 11.6 inches of precipitation in a normal year, if you add the twelve months together.`,
          `February is the wettest month at 2.61 inches, followed by January at 2.32.`,
          `May through September add up to only 0.65 inches, and August’s normal is 0.02.`,
          `Normal highs climb from 69.3°F in January to 88.6°F in August, with September close behind at 87.3°F.`,
          `October still averages a high of 81.0°F, well into the fall.`,
        ],
      },
      { h: 'Late summer is the peak, not July' },
      {
        p: `Many people assume July is the hardest month. At the El Cajon station, August and September are hotter on average than July, and October is still warm. That pushes the stretch of hot, rainless weather deep into the fall, long after kids are back in school. Air conditioning in homes, stores, offices and cars runs right through it, and cooled air carries away moisture from your eyes as it circulates.`,
      },
      {
        list: [
          `Don’t pack away the summer habits on Labor Day; September normally runs nearly as hot as August.`,
          `Point AC vents and desk fans away from your face and toward your body.`,
          `Take a short break outdoors in the shade in the morning instead of the afternoon.`,
          `Wear sunglasses that wrap around the sides when you’re out in the afternoon breeze.`,
        ],
      },
      { h: 'Cool nights in a warm valley' },
      {
        p: `El Cajon’s winters have a wide spread between day and night. A normal January runs from a low of 42.5°F to a high of 69.3°F, a gap of almost 27 degrees, and December’s is about the same. That means a comfortable afternoon can turn into an evening cold enough to switch on the heat. Space heaters, wall heaters and forced air all warm the room without adding water to it, so eyes that felt fine at lunch can feel dry and scratchy by bedtime.`,
      },
      {
        p: `Keep a space heater aimed at your feet, not your face, and turn it off before you fall asleep. If you sleep with the heat on, a small humidifier in the bedroom can make the air feel softer. The [space heater guide](/guides/dry-eyes-from-a-space-heater) has more on placement.`,
      },
      { h: 'Errands, freeway miles and the car' },
      {
        p: `Daily life in East County involves a lot of driving: to work, to school, to shopping centers and out to the backcountry on weekends. On a hot September afternoon, the car’s air conditioning is on for the whole trip. Use the lowest fan speed that keeps you comfortable, switch to recirculate after the cabin cools, and don’t let a vent blow straight across your eyes. Put drops in before you start the car or after you’ve parked, not at a red light.`,
      },
      { h: 'Screens and long workdays' },
      {
        p: `Phones, laptops and monitors slow the natural blink rate, and that matters more when the room air is already dry. Try a reminder every 20 minutes to look away at something distant for a few seconds and blink slowly. Keep the top of your screen at or slightly below eye level, so your lids cover more of each eye. Our [guide for computer users](/guides/eye-drops-for-computer-users) walks through a workstation setup.`,
      },
      { h: 'What the Quell label says' },
      {
        p: `Quell is a lubricating eye drop sold over the counter. It’s designed to reinforce the tear film’s oil layer to help reduce moisture loss. The Drug Facts panel lists its Uses: {uses}. For directions it says: {directions}.`,
      },
      {
        p: `The panel’s storage line reads: {storage}. A car parked in a sunny El Cajon lot in August will exceed that range, so keep the bottle in your bag and bring it inside. Two more lines to know before your first drop: {tip}. And: {warnings}. The whole panel is on the [Drug Facts page](/drug-facts).`,
      },
      { h: 'Ordering Quell in El Cajon' },
      {
        p: `We ship from Brentwood, Tennessee, to El Cajon and the rest of the US. Guest checkout works, shipping is {shipping}, and orders of {freeBottles} or more bottles ship free. You’ll get tracking by email, but no delivery date is promised, so don’t wait until the bottle is empty. Unopened bottles can be refunded within {returnDays} days of delivery without sending them back. The [El Cajon page](/eye-drops/el-cajon-ca) and the [California page](/eye-drops/state/california) have more, and the [San Diego guide](/guides/dry-eye-relief-san-diego-ca) covers the coast.`,
      },
      { h: 'When to see an eye doctor in East County' },
      {
        p: `If your eyes stay dry after you’ve changed the vents and the screen habits, make an appointment with an optometrist or ophthalmologist. They can find the cause and decide what to do. The label is specific about when to stop: {stopUse} Bring a list of when the dryness happens and what you’ve already tried; the [self-check](/self-check) can help you put it into words, though it’s not a diagnosis.`,
      },
    ],
    faq: [
      {
        q: 'How much rain does El Cajon get a year?',
        a: `About 11.6 inches, adding up NOAA’s 1991–2020 monthly normals for the El Cajon station. February is the wettest month at 2.61 inches, and May through September total only 0.65 inches.`,
      },
      {
        q: 'What is the hottest month in El Cajon?',
        a: `August, with a normal high of 88.6°F at the El Cajon station. September is close at 87.3°F, and both are warmer on average than July’s 86.1°F.`,
      },
      {
        q: 'Why do my eyes feel dry at night in El Cajon in winter?',
        a: `Winter evenings cool off quickly, and January’s normal low is about 27 degrees below its high. Once the heater comes on, warm indoor air with no added moisture dries the surface of the eye faster.`,
      },
      {
        q: 'Does Quell ship to El Cajon and East County?',
        a: `Yes. Quell ships from Brentwood, Tennessee, to El Cajon and other East County addresses, with guest checkout and email tracking. No delivery date is promised.`,
      },
    ],
  },
  /*
   * Sources fetched 2026-11-29 for dry-eye-relief-saratoga-springs-ny:
   * - NOAA Regional Climate Centers ACIS (data.rcc-acis.org), 1991-2020 monthly normals,
   *   raw JSON saved at .daily-job/acis1129/USC00307484.json
   *   (SARATOGA SPRINGS 4 SW, elev 326 ft: highs Jan 32.0, Feb 35.4, Mar 45.3, Jul 83.8,
   *   Nov 48.7, Dec 37.0 F; lows Jan 14.3, Feb 16.0, Mar 24.8, Nov 30.8, Dec 21.6, Jul 60.9 F;
   *   precip Feb 2.65 lowest, Jul 4.98 highest; sum of months 46.38 in; snowfall Jan 16.5,
   *   Feb 15.7, Mar 11.4, Apr 1.8, Oct 0.1, Nov 2.9, Dec 15.1 in; sum 63.5 in)
   * Neighbor read first: Albany (2026-11-16-c). No landmarks named: built on the station.
   */
  {
    slug: 'dry-eye-relief-saratoga-springs-ny',
    title: 'Dry eye relief in Saratoga Springs, New York',
    description:
      'About 63 inches of snow, January highs of 32°F and five months of freezing nights near Saratoga Springs. What that means for dry eyes, and what helps.',
    category: 'local',
    addedOn: '2026-11-29',
    body: [
      {
        p: `Dry eye relief in Saratoga Springs is mostly a winter job. NOAA’s normals for the station just southwest of the city show January highs of 32°F, lows below freezing from November through March, and about 63 inches of snow, so the heat runs for months. Keep heated air off your face, add moisture to the bedroom, cover your eyes in cold wind, and use a lubricating drop as labeled. See an eye doctor if it keeps coming back.`,
      },
      { h: 'Saratoga Springs weather by the numbers' },
      {
        p: `The closest long-running NOAA station is Saratoga Springs 4 SW, about four miles southwest of the city at roughly 330 feet. Its 1991–2020 climate normals, as published through the National Weather Service’s NOWData, show a place that is wet all year and cold for a long stretch of it:`,
      },
      {
        list: [
          `About 46.4 inches of precipitation in a normal year, adding the monthly figures, with no month below 2.65 inches.`,
          `July is the wettest month at 4.98 inches; February is the driest at 2.65.`,
          `About 63.5 inches of snow a year, led by January at 16.5 inches, February at 15.7 and December at 15.1.`,
          `A normal January high of 32.0°F and low of 14.3°F.`,
          `Normal lows sit below freezing in five months: November (30.8°F), December, January, February and March (24.8°F).`,
          `July highs average 83.8°F, with lows near 61°F.`,
        ],
      },
      { h: 'Why a wet climate still gives you dry eyes' },
      {
        p: `Saratoga Springs never has a true dry season on paper, so dry eyes here can feel puzzling. The explanation is temperature. Cold air holds very little water. When the furnace pulls in January air at 14°F and warms it to 68°F, the amount of water stays the same while the air’s capacity rises enormously, so the relative humidity indoors drops. That’s why a house can feel parched while snow piles up outside. The tear film loses water faster in that air, especially when a register or baseboard is blowing or radiating heat toward you.`,
      },
      { h: 'Making a heated house easier on your eyes' },
      {
        list: [
          `Find where the heat comes from in each room you use for hours, and move your chair or bed so it isn’t aimed at you.`,
          `Run a clean humidifier in the bedroom from November until the heat goes off in spring.`,
          `Keep the thermostat a few degrees lower at night.`,
          `If you burn wood, sit to the side of the stove rather than facing it.`,
          `Close the vent nearest your desk partway if you work from home.`,
        ],
      },
      {
        p: `The [winter heating guide](/guides/winter-heating-and-dry-eyes) covers forced air, radiators and stoves room by room.`,
      },
      { h: 'Shoveling, scraping and cold wind' },
      {
        p: `With more than 15 inches of snow in each of December, January and February, winter mornings often start with a shovel and an ice scraper. Cold, moving air dries the eye surface, and squinting into blowing snow makes it worse. Wear wraparound sunglasses or ski goggles when you clear the driveway, take breaks to blink with your back to the wind, and come inside to warm up before your eyes start to sting. Snow glare on a bright February morning is another reason to keep sunglasses by the door.`,
      },
      { h: 'Short days and long evenings on screens' },
      {
        p: `Winter afternoons get dark early in upstate New York, and a lot of evenings move indoors to the couch, the laptop and the phone. Screen focus slows blinking, and the furnace keeps running the whole time. Set a timer to look away every 20 minutes or so, turn on a lamp so the screen isn’t the brightest thing in the room, and finish each blink. Students and remote workers who spend the winter at a desk can adapt the routine in [dry eyes in a heated office](/guides/dry-eyes-in-a-heated-office).`,
      },
      { h: 'Summer is easier, but not effortless' },
      {
        p: `July and August are the wettest stretch of the year at the station, with highs in the low 80s. Eyes usually feel better then. Air conditioning in offices, cars and stores is the main thing to watch, along with long afternoons outside in the sun and wind. Keep vents angled away from your face and wear sunglasses outdoors.`,
      },
      { h: 'Quell and its label' },
      {
        p: `Quell is an over-the-counter lubricating eye drop, designed to reinforce the tear film’s oil layer to help reduce moisture loss. On the Drug Facts panel, its Uses read: {uses}. Directions: {directions}. Before the first drop, read this line too: {tip}.`,
      },
      {
        p: `In a Saratoga winter, storage is about cold. The panel says: {storage}. A car left in a driveway on a January night sits far below that range, so keep the bottle in a pocket or bag and bring it inside. The panel also says: {doNotUse}. Everything else is on the [Drug Facts page](/drug-facts).`,
      },
      { h: 'Ordering Quell to Saratoga Springs' },
      {
        p: `Orders ship from Brentwood, Tennessee, to Saratoga Springs and anywhere else in the US. Checkout is as a guest, shipping is {shipping}, and {freeBottles} or more bottles ship free. Tracking arrives by email, but there’s no promised delivery date, and winter storms can slow things down, so order before you run low. Unopened bottles can be refunded within {returnDays} days of delivery, with nothing to mail back. Local details are on the [Saratoga Springs page](/eye-drops/saratoga-springs-ny) and the [New York page](/eye-drops/state/new-york); the [Albany guide](/guides/dry-eye-relief-albany-ny) covers the capital to the south.`,
      },
      { h: 'Finding a dry eye doctor in Saratoga County' },
      {
        p: `If dryness keeps returning through the heating season, see an optometrist or ophthalmologist, who can find the cause and decide what to do. Bring the names of any drops you use and a note of when your eyes feel worst. The label’s own limit is: {stopUse} Eye pain or a change in vision means an appointment, not more drops.`,
      },
    ],
    faq: [
      {
        q: 'How much snow does Saratoga Springs get?',
        a: `About 63.5 inches in a normal year at the Saratoga Springs 4 SW station, adding up NOAA’s 1991–2020 monthly normals. January leads with 16.5 inches, then February and December at just over 15 each.`,
      },
      {
        q: 'How cold does it get in Saratoga Springs in January?',
        a: `NOAA’s normals for the station southwest of the city give January a high of 32.0°F and a low of 14.3°F, the coldest month of the year.`,
      },
      {
        q: 'Why are my eyes so dry in the winter in upstate New York?',
        a: `Heated air is the usual reason. Cold outdoor air holds little water, and warming it indoors lowers its relative humidity, so the tear film evaporates faster in a heated house even when snow is falling outside.`,
      },
      {
        q: 'Does Quell ship to Saratoga Springs, NY?',
        a: `Yes. Orders ship from Brentwood, Tennessee, to Saratoga Springs and the rest of Saratoga County, with guest checkout and tracking by email. No delivery date is promised, and winter weather can slow packages.`,
      },
    ],
  },
  /*
   * Sources fetched 2026-11-29 for dry-eye-relief-enid-ok:
   * - NOAA Regional Climate Centers ACIS (data.rcc-acis.org), 1991-2020 monthly normals,
   *   raw JSON saved at .daily-job/acis1129/USC00342912.json
   *   (ENID, elev 1245 ft: highs Jan 46.7, Jun 89.3, Jul 94.8, Aug 93.2, Dec 48.3 F;
   *   lows Jan 24.7, Feb 28.1, Dec 27.8, Jul 71.8 F; precip Jan 1.04 lowest, Feb 1.28,
   *   Dec 1.50, May 4.36, Jun 4.83 highest; sum of months 33.29 in; Dec-Feb 3.82 in;
   *   snowfall Jan 2.4, Feb 2.0, Mar 1.5, Nov 0.4, Dec 3.1 in; sum 9.4 in)
   * Neighbors read first: Oklahoma City (2026-11-14-e), Stillwater (2026-11-20-d), Edmond
   * (2026-11-22-d). Norman and Muskogee are written today by other writers. No landmarks.
   */
  {
    slug: 'dry-eye-relief-enid-ok',
    title: 'Dry eye relief in Enid, Oklahoma',
    description:
      'Enid’s winters bring only 3.8 inches of precipitation from December to February, and July highs near 95°F. NOAA’s numbers and day-to-day dry eye relief.',
    category: 'local',
    addedOn: '2026-11-29',
    body: [
      {
        p: `Dry eye relief in Enid has two seasons to plan for. NOAA’s normals for the Enid station show a dry winter, with only about 3.8 inches of precipitation from December through February while the heat runs, and July highs near 95°F that keep the air conditioning on. Block the wind outdoors, steer vents away from your face, rest your eyes at screens, use a lubricating drop as labeled, and see an eye doctor for dryness that lingers.`,
      },
      { h: 'Enid’s climate in NOAA’s normals' },
      {
        p: `The Enid cooperative station sits at about 1,250 feet on the plains of north-central Oklahoma. NOAA’s 1991–2020 normals for it, as published through the National Weather Service’s NOWData, show:`,
      },
      {
        list: [
          `About 33.3 inches of precipitation in a normal year, adding up the monthly figures.`,
          `January is the driest month at 1.04 inches, and February adds 1.28.`,
          `June is the wettest at 4.83 inches, after May at 4.36.`,
          `About 9.4 inches of snow a year, most of it in December (3.1 inches), January (2.4) and February (2.0).`,
          `A July normal high of 94.8°F and an August high of 93.2°F.`,
          `A January normal high of 46.7°F and low of 24.7°F.`,
        ],
      },
      { h: 'The dry heart of winter' },
      {
        p: `Enid’s wet season is late spring, when storms build over the plains. Winter is the opposite. December, January and February together average about 3.8 inches of precipitation, roughly what June alone brings. Add normal lows in the mid-to-high 20s from December through February, and you have cold, dry air outside and a furnace working hard inside. Warming that air lowers its relative humidity even further, which is why eyes often feel worst on a calm, sunny January evening at home.`,
      },
      {
        list: [
          `Run a humidifier in the bedroom and the room where you spend your evenings.`,
          `Don’t sit with a floor vent or space heater blowing up toward your face.`,
          `Lower the thermostat a couple of degrees at night.`,
          `Turn the car heater’s fan down once the windshield clears.`,
        ],
      },
      { h: 'Open plains and moving air' },
      {
        p: `Enid sits in wide, open country, and anyone who works or plays outdoors knows how far the wind travels across it. Moving air pulls moisture from the eye surface, and dust or chaff in that air adds grit. If you work in fields, on a job site, around grain or in a yard, wraparound safety glasses or sunglasses block a lot of the airflow. Turn your back to gusts when you can and take short breaks to blink fully. If something gets into your eye, such as dust, grain or a splash, that’s for an eye doctor or urgent care, not a lubricating drop.`,
      },
      { h: 'Hot summers and the air conditioner' },
      {
        p: `By June, normal highs reach 89.3°F at the station, and July and August average nearly 95. Nights stay warm too, with July lows around 72°F, so cooling runs around the clock in many homes. Air conditioning dries air as it cools it. Set vents to blow away from where you sit and sleep, close the blinds on the hottest side of the house, and keep the car fan on a lower setting once the cabin cools. The [hot workplace guide](/guides/dry-eyes-in-a-hot-workplace) is useful if your shifts are in a shop or a warehouse.`,
      },
      { h: 'Screen time and long shifts' },
      {
        p: `Whether it’s office work, school, a long drive across Garfield County or an evening on the phone, steady focus slows blinking. Every 20 minutes, look at something far away for a few seconds and blink slowly. Keep screens slightly below eye level so your upper lids cover more of each eye. These habits cost nothing and help no matter what the weather is doing.`,
      },
      { h: 'Using Quell as directed' },
      {
        p: `Quell is an over-the-counter lubricating eye drop, designed to reinforce the tear film’s oil layer to help reduce moisture loss. The Drug Facts panel lists its Uses as: {uses}. Directions: {directions}. And to keep the dropper clean: {tip}.`,
      },
      {
        p: `Storage is worth planning around in both seasons. The label says: {storage}. A truck cab in a July parking lot runs well above that range, and one left outside on a January night falls below it, so keep the bottle in a pocket or bag that comes indoors with you. Read the caution line too: {warnings}. The full panel is on our [Drug Facts page](/drug-facts).`,
      },
      { h: 'Ordering Quell to Enid' },
      {
        p: `We ship from Brentwood, Tennessee, to Enid and every other US address. You can check out as a guest, shipping is {shipping}, and orders of {freeBottles} or more bottles ship free. Tracking comes by email, but no delivery date is promised, so reorder while you still have some left. Unopened bottles can be refunded within {returnDays} days of delivery without sending them back. See the [Enid page](/eye-drops/enid-ok) and the [Oklahoma page](/eye-drops/state/oklahoma), or the [Stillwater guide](/guides/dry-eye-relief-stillwater-ok) for another north-central Oklahoma town.`,
      },
      { h: 'When to call an eye doctor' },
      {
        p: `If dryness keeps coming back once you’ve changed your vents and screen habits, an optometrist or ophthalmologist can find the cause and decide what to do. The label is clear about stopping: {stopUse} Eye pain, blurred vision that doesn’t clear, or sensitivity to light belong on our [list of symptoms that need a doctor](/guides/eye-symptoms-that-need-a-doctor).`,
      },
    ],
    faq: [
      {
        q: 'What is the driest month in Enid, Oklahoma?',
        a: `January, with a normal of 1.04 inches of precipitation at the Enid station in NOAA’s 1991–2020 normals. December, January and February together total about 3.8 inches.`,
      },
      {
        q: 'How much snow does Enid get?',
        a: `About 9.4 inches in a normal year, adding NOAA’s monthly normals for the Enid station. December averages the most at 3.1 inches.`,
      },
      {
        q: 'Why do my eyes feel dry in Enid in the winter?',
        a: `Enid’s winters are the driest part of the year, and the furnace lowers indoor humidity further as it warms cold air. Dry indoor air and outdoor wind both speed up evaporation from the tear film.`,
      },
      {
        q: 'Can I order Quell eye drops to Enid?',
        a: `Yes. Quell ships from Brentwood, Tennessee, to Enid and the rest of Oklahoma, with guest checkout and tracking by email. No delivery date is promised, so order ahead.`,
      },
    ],
  },
  {
    slug: 'dry-eyes-for-airline-gate-agents',
    title: 'Dry eyes for airline gate agents',
    description:
      'Terminal air, podium screens, jet bridge drafts and early shifts: why gate agents get dry eyes, and small habits that help between flights.',
    category: 'using',
    addedOn: '2026-11-29',
    body: [
      {
        p: `Airline gate agents get dry eyes from a mix of things the job can’t avoid: climate-controlled terminal air, hours reading a podium screen and boarding passes, drafts from the jet bridge door, and shifts that start before dawn. Small habits help: rest your eyes between flights, angle away from vents, blink fully during announcements, and use a lubricating drop as its label directs on a break.`,
      },
      { h: 'Why the gate is hard on your eyes' },
      {
        p: `A gate is a strange place to spend a shift. The building is large, sealed and heated or cooled for thousands of people at once. Air moves constantly from overhead diffusers. You stand or sit at a podium with a monitor at close range, glance down at scanners and documents, then look up at a crowd under bright lights. Each of those things on its own is ordinary. Together, for eight or ten hours, they leave a lot of agents rubbing their eyes by the last departure.`,
      },
      { h: 'The podium screen and the boarding rush' },
      {
        p: `The busiest part of the job is also the most screen-heavy. Seat changes, standby lists, upgrades and rebookings all happen on the monitor while a line forms in front of you. People blink less while they concentrate on a screen, and during a full boarding the concentration rarely breaks. A few ways to give your eyes a pause without slowing the line:`,
      },
      {
        list: [
          `Raise your eyes to the jet bridge door or the far windows each time a passenger steps up, even for a second.`,
          `Make a habit of one slow, complete blink every time you scan a boarding pass.`,
          `Tilt the monitor so the top sits at or slightly below eye level, if your podium allows it.`,
          `Turn the screen brightness to match the terminal lighting rather than leaving it at maximum.`,
        ],
      },
      { h: 'Jet bridge drafts and door air' },
      {
        p: `When the jet bridge door opens, outside air finds its way toward the podium. In December that can mean a cold gust; in July, a wave of hot ramp air, sometimes with a whiff of exhaust. Moving air of either kind speeds evaporation from the tear film. If your podium faces the door, angle your body slightly so the draft hits your shoulder rather than your face. On cold days, a short walk into the warmer concourse after the door closes lets your eyes settle.`,
      },
      { h: 'Early shifts, late delays' },
      {
        p: `First departures mean alarms at 3 or 4 a.m., and irregular operations can stretch an evening shift well past its end. Eyes often feel drier when you’re short on sleep and working against your body’s clock. You can’t fix the schedule, but you can plan for it:`,
      },
      {
        list: [
          `Keep a humidifier in the bedroom if you sleep during the day or in a heated apartment.`,
          `Avoid scrolling your phone in the dark right before an early alarm.`,
          `On long delays, use quiet stretches between announcements to close your eyes for a few seconds.`,
          `Keep sunglasses for the drive home after an early shift, when the low sun is in your eyes.`,
        ],
      },
      { h: 'Using a drop on the job' },
      {
        p: `The middle of boarding is not the time for eye drops. Use your break, a quiet moment between flights, or the time before you open the gate. Wash or sanitize your hands first, since you’ve been handling documents, scanners and phones. Tilt your head back, pull down the lower lid and let the drop fall without the bottle touching anything. Our [guide to using drops as directed](/guides/how-to-use-eye-drops-as-directed) goes through each step.`,
      },
      {
        p: `If something gets into your eye on the ramp side of the door, such as grit, a fluid splash or exhaust, that’s not a job for a lubricating drop. Rinse as your station’s procedures say and get it checked by a doctor or urgent care.`,
      },
      { h: 'What Quell’s label says' },
      {
        p: `Quell is an over-the-counter lubricating eye drop, designed to reinforce the tear film’s oil layer to help reduce moisture loss. Its Uses line reads: {uses}. The directions say: {directions}. One more line from the panel, worth following in a busy workplace: {tip}.`,
      },
      {
        p: `For storage, the label says: {storage}. A bag in the break room is fine; a car in a remote employee lot in midsummer or midwinter may not be. Read the caution line too: {warnings}. The full panel is on the [Drug Facts page](/drug-facts).`,
      },
      { h: 'Keeping a bottle at work' },
      {
        list: [
          `Keep your own bottle in a uniform pocket, a zip pouch or your locker, not loose on the podium where it can be knocked off or picked up.`,
          `Cap it right after each use.`,
          `Don’t share it with coworkers; one bottle per person keeps the tip clean.`,
          `Note when you opened it, so you know how far into the bottle you are.`,
        ],
      },
      {
        p: `Each bottle holds {size}. Agents who split time between home and a crash pad near the airport sometimes keep a second bottle in each place. [Keeping spare bottles](/guides/keeping-spare-bottles) covers how to rotate them.`,
      },
      { h: 'When to see an eye doctor' },
      {
        p: `A drop is for everyday dryness. If your eyes stay dry on your days off, or the dryness gets worse over weeks, an optometrist or ophthalmologist can find the cause and decide what to do. The label is specific about when to stop: {stopUse} Pain, light sensitivity or blurred vision that doesn’t clear after blinking are on our [list of symptoms that need a doctor](/guides/eye-symptoms-that-need-a-doctor). Flight crews deal with a different set of conditions in the cabin; [the flight attendant guide](/guides/dry-eyes-for-flight-attendants) covers that side of the job.`,
      },
    ],
    faq: [
      {
        q: 'Why do my eyes get dry working at an airport gate?',
        a: `Terminal air is heated or cooled constantly, the podium screen slows your blinking, and drafts from the jet bridge door blow across your face. Together they speed up evaporation from the tear film over a long shift.`,
      },
      {
        q: 'Can gate agents use eye drops during boarding?',
        a: `It’s easier and cleaner to wait for a break or a quiet stretch between flights. Wash or sanitize your hands first, and keep the bottle tip from touching anything.`,
      },
      {
        q: 'Where should airline workers keep eye drops on shift?',
        a: `In a pocket, pouch or locker, capped and away from the podium where it could be knocked off. Keep it out of a hot or freezing car, since the label gives a storage range.`,
      },
    ],
  },
  {
    slug: 'dry-eyes-for-ski-lift-operators',
    title: 'Dry eyes for ski lift operators',
    description:
      'Hours at the lift terminal in wind, cold and snow glare, then a heated operator hut: why lifties get dry eyes, and what helps through a season.',
    category: 'using',
    addedOn: '2026-11-29',
    body: [
      {
        p: `Ski lift operators get dry eyes because the job keeps them standing in cold, moving air for hours, watching every chair, with sunlight bouncing off the snow, and then stepping into a small heated hut to warm up. Goggles or wraparound glasses in the wind, a heater aimed away from your face, regular slow blinks, and a lubricating drop used as labeled on breaks all help.`,
      },
      { h: 'What a shift at the lift does to your eyes' },
      {
        p: `A liftie’s day runs from shoveling the maze and wiping chairs before opening to loading skiers and riders until the last chair. You stand in one spot at the base or the top terminal for long stretches. Cold air holds little moisture, and wind across the loading area or the ridge keeps it moving past your face. Unlike skiers, you’re not moving with the wind. You’re standing in it, often facing the same direction for an hour or more.`,
      },
      { h: 'Watching every chair' },
      {
        p: `Loading and unloading take attention. You watch each chair come around the bullwheel, check that riders are ready, and keep an eye on the line. Steady watching tends to slow blinking, the same way a screen does. Since you can’t look away from the chairs while you’re loading, use the gaps instead:`,
      },
      {
        list: [
          `Blink slowly and completely a few times each time the line thins out.`,
          `When you rotate to the maze or the hut, look at something far down the mountain for a few seconds.`,
          `Trade positions with your partner on a schedule if your crew does that, so neither of you faces the wind the entire shift.`,
          `Turn your back to a gust when no chairs are loading.`,
        ],
      },
      { h: 'Glare off the snow' },
      {
        p: `A sunny morning after a storm is beautiful and hard on the eyes. Snow reflects a lot of sunlight back up toward your face, and squinting against it for hours leaves your eyes tired and dry. Tinted goggles or wraparound sunglasses cut both the glare and the wind. Choose a lens for the light you work in most, and keep a clear or low-light lens for flat-light days and late afternoons. Your resort’s uniform and equipment rules come first, so check with your supervisor about what you can wear on the lift.`,
      },
      { h: 'The operator hut heater' },
      {
        p: `Most operator huts have a small heater, and on a cold day it’s where everyone crowds between rotations. Heated air in a tiny room dries out quickly, and a heater pointed at your face at close range dries your eyes faster than the wind outside. Aim it at your legs and hands. Step back from it once you’ve warmed up. If your eyes sting when you walk back out into the cold, give them a few slow blinks before you look up at the chairs.`,
      },
      { h: 'Goggles, fog and the end of the day' },
      {
        list: [
          `Fogged goggles tempt you to push them up, which leaves your eyes bare in the wind. Wipe them with a lens cloth instead and keep a spare pair in the hut.`,
          `Let goggles dry fully at home after each shift rather than in a cold car.`,
          `After a shift, give your eyes a break from your phone for a while once you’re back in the warm.`,
          `A humidifier in a heated employee housing room can make the next morning easier.`,
        ],
      },
      { h: 'Using a drop on a break' },
      {
        p: `Use drops in the hut or the break room, not while loading. Take off your gloves and clean your hands first, since you’ve been brushing snow off chairs and handling a shovel. Keep the bottle in an inside jacket pocket, where body heat keeps it from getting too cold. If snow, ice crystals, grit or a splash of something gets into your eye, a lubricating drop isn’t the answer; tell your supervisor and have it checked by ski patrol, a clinic or urgent care. For drops in the cold, see [putting in eye drops with gloves on](/guides/putting-in-eye-drops-with-gloves-on-in-the-cold).`,
      },
      { h: 'What the Quell label says' },
      {
        p: `Quell is a lubricating eye drop sold over the counter, designed to reinforce the tear film’s oil layer to help reduce moisture loss. The Drug Facts panel gives its Uses as: {uses}. Its directions: {directions}. And to keep the tip clean: {tip}.`,
      },
      {
        p: `Cold is the storage issue on a mountain. The label says: {storage}. A bottle left in an unheated locker or a car at the employee lot can fall below that, so keep it on you or in a warm room. If you ever see a change in the liquid, the label says: {doNotUse}. The whole panel is on the [Drug Facts page](/drug-facts).`,
      },
      { h: 'Ordering for the season' },
      {
        p: `If you’re working a season away from home, you can have Quell shipped to wherever you’re living, anywhere in the US. Checkout is as a guest, shipping is {shipping}, and {freeBottles} or more bottles ship free. No delivery date is promised, and mountain roads in winter can slow packages, so order before you run low. Unopened bottles can be refunded within {returnDays} days of delivery without sending them back. Our guide to [shipping to a ski resort](/guides/can-i-ship-eye-drops-to-a-ski-resort) covers addresses and mailrooms.`,
      },
      { h: 'When to see an eye doctor' },
      {
        p: `If dryness lingers on your days off, or keeps getting worse through the season, an optometrist or ophthalmologist can find the cause and decide what to do. The label’s limit is: {stopUse} Eye pain after a bright day on snow, or a change in your vision, needs a doctor rather than another drop. [Ski patrol has its own guide](/guides/dry-eyes-for-ski-patrol) if you’re moving up the mountain.`,
      },
    ],
    faq: [
      {
        q: 'Why do my eyes get so dry working a ski lift?',
        a: `You stand in cold, moving air for hours while watching each chair, which slows blinking, and snow glare makes you squint. Then the heated operator hut dries the air even more between rotations.`,
      },
      {
        q: 'Should lift operators wear goggles or sunglasses?',
        a: `Either can cut wind and snow glare, and goggles cover more of the eye. Your resort’s uniform and equipment rules decide what you can wear on the lift, so check with your supervisor.`,
      },
      {
        q: 'Where should I keep eye drops when working outside in the cold?',
        a: `In an inside jacket pocket, where body heat keeps the bottle within range. The label gives a storage range, and an unheated locker or car can drop below it.`,
      },
      {
        q: 'Can I use eye drops in the lift operator hut?',
        a: `Yes, the hut or the break room is a good place, as long as you take off your gloves and clean your hands first. Don’t stop to use drops while you’re loading chairs.`,
      },
    ],
  },
  {
    slug: 'dry-eyes-playing-bingo',
    title: 'Dry eyes playing bingo',
    description:
      'Watching several cards at once under bright hall lights, often in cool or heated air: why bingo leaves your eyes dry, and how to play more comfortably.',
    category: 'using',
    addedOn: '2026-11-29',
    body: [
      {
        p: `Bingo can leave your eyes dry because you stare hard at several cards at once, waiting for each number, and you blink less while you concentrate. Bright overhead lights, a cool or heated hall and an electronic tablet add to it. Play fewer cards, look up between calls, sit away from vents, and use a lubricating drop as its label directs during the intermission.`,
      },
      { h: 'Why bingo is surprisingly hard on your eyes' },
      {
        p: `A bingo session looks relaxed, but your eyes are working the entire time. Every time a number is called, you sweep across each card searching for it, then wait, eyes still on the paper, for the next. People naturally blink less when they’re searching and concentrating, and a session can last two or three hours with only a short break. Each time a blink is skipped, the tear film has longer to thin, and the eyes start to feel gritty or tired.`,
      },
      { h: 'How many cards is too many?' },
      {
        p: `There’s no rule, but the number of cards you play changes how hard you have to look. Two or three paper cards let you glance and relax. Nine or twelve on a sheet mean constant scanning. If your eyes feel dry by the second game, try:`,
      },
      {
        list: [
          `Playing fewer cards for a session and seeing if your eyes feel better at the end.`,
          `Choosing sheets with larger print, if the hall offers them.`,
          `Holding the sheet at a comfortable reading distance instead of hunched close over the table.`,
          `Using the reading glasses you already wear for close work, if you have them.`,
        ],
      },
      { h: 'Paper cards versus electronic tablets' },
      {
        p: `Many halls offer electronic bingo units that mark the numbers for you. They can save a lot of scanning, which may help. The trade-off is a bright screen at close range for the whole session. Turn the brightness down to match the room if the device lets you, hold it a little below eye level, and look up at the caller’s board between numbers. Phone and app bingo at home works the same way; our guide on [screens and your tear film](/guides/screens-and-your-tear-film) explains why screens slow blinking.`,
      },
      { h: 'The hall itself: lights, air and seating' },
      {
        p: `Bingo halls, church basements, fire halls and community centers are often large rooms heated or cooled for a crowd. Where you sit makes a difference:`,
      },
      {
        list: [
          `Look up at the ceiling before you choose a seat, and avoid tables directly under a vent.`,
          `Stay away from doorways that open to cold or hot outside air every few minutes.`,
          `Keep a space heater, if the hall uses them, pointed at your feet and not your face.`,
          `If the lights glare off a glossy sheet, tilt it slightly until the reflection disappears.`,
        ],
      },
      {
        p: `If a hall is smoky, step outside during breaks. Smoke in the eyes is an irritation a lubricating drop isn’t meant for, and if your eyes stay sore after leaving, see a doctor.`,
      },
      { h: 'Simple habits between calls' },
      {
        list: [
          `After you mark a number, blink slowly two or three times before the next call.`,
          `Look up at the number board or across the room for a moment between games.`,
          `During the intermission, close your eyes for a minute instead of reading your phone.`,
          `Bring a light sweater rather than sitting closer to the heater.`,
        ],
      },
      { h: 'Using a drop at the hall' },
      {
        p: `The intermission is the natural time for a drop. Wash your hands, or at least clean them, because daubers, cards, money and shared tables pass through them all evening. Tilt your head back, pull down the lower lid and let one drop fall in without letting the bottle touch your eye or fingers. If the label on your drop gives a number of uses per day, keep track so a long session doesn’t lead to more than it says.`,
      },
      { h: 'What the Quell label says' },
      {
        p: `Quell is an over-the-counter lubricating eye drop, designed to reinforce the tear film’s oil layer to help reduce moisture loss. Its Uses line reads: {uses}. The directions are: {directions}. The panel also says: {tip}.`,
      },
      {
        p: `Each bottle holds {size}, which fits easily in a purse or a dauber bag. The label’s storage line is {storage}, so don’t leave it in a car in July or January. The caution line says: {warnings}. You can read the whole panel on the [Drug Facts page](/drug-facts), or [order Quell](/#buy) with guest checkout.`,
      },
      { h: 'When dry eyes aren’t just from bingo night' },
      {
        p: `If your eyes feel dry on days you don’t play, or the dryness is getting worse, an optometrist or ophthalmologist can find the cause and decide what to do. The label sets the limit: {stopUse} Blurry vision that doesn’t clear when you blink, or eye pain, belongs with a doctor. Many bingo regulars are older adults, and [this guide on eye drops for older adults](/guides/eye-drops-for-older-adults) covers what to check on a label.`,
      },
    ],
    faq: [
      {
        q: 'Why do my eyes get dry playing bingo?',
        a: `You scan several cards for each number and wait with your eyes on the paper, and people blink less while they concentrate. Over a two- or three-hour session in a heated or cooled hall, the tear film thins between blinks.`,
      },
      {
        q: 'Is electronic bingo easier on the eyes than paper cards?',
        a: `It can save you a lot of scanning, but it puts a bright screen in front of you for the whole session. Lower the brightness, hold it slightly below eye level and look up between numbers.`,
      },
      {
        q: 'Can I use eye drops during a bingo game?',
        a: `The intermission is a better time, when you can clean your hands first. Daubers, cards and shared tables pass a lot through your fingers in an evening.`,
      },
    ],
  },
  {
    slug: 'dry-eyes-researching-family-history',
    title: 'Dry eyes researching family history',
    description:
      'Zooming into scanned records, reading old handwriting and following DNA matches late into the night: why genealogy dries your eyes, and how to keep going.',
    category: 'using',
    addedOn: '2026-11-29',
    body: [
      {
        p: `Family history research dries your eyes because it means long hours staring at a screen, zooming into faded scans and squinting at old handwriting, often late at night and in a heated room. Set a timer to look away, enlarge records instead of leaning in, finish each blink, and use a lubricating drop as its label directs. See an eye doctor if your eyes stay dry away from the computer.`,
      },
      { h: 'Why genealogy is so hard on your eyes' },
      {
        p: `A genealogy session rarely ends when you planned. One record leads to a second, a census page leads to a neighbor, and a DNA match sends you into someone else’s tree. You spend that time looking hard at small, low-contrast details: a smudged surname, a date in faded ink, a place name in a clerk’s handwriting. Searching for a detail like that is the kind of focus that slows blinking. Do it for three hours in a room with the furnace running, and your eyes feel sandy by midnight.`,
      },
      { h: 'Reading old handwriting on a screen' },
      {
        p: `Old records are scanned images, not typed text, so you can’t just make the font bigger. The usual reflex is to lean closer and stare. Try these instead:`,
      },
      {
        list: [
          `Use the viewer’s zoom so the word fills a good part of the screen, then sit back.`,
          `Adjust the contrast or switch to a negative view if the viewer offers one; faded ink sometimes reads more easily.`,
          `Write down what you can read and come back to the hard word after a break.`,
          `Compare the letter shapes with the same clerk’s writing elsewhere on the page, rather than staring at one word.`,
        ],
      },
      {
        p: `Each time you finish a transcription, look away from the screen across the room for a few seconds and blink slowly.`,
      },
      { h: 'Spreadsheets, trees and DNA match lists' },
      {
        p: `Much modern family research happens in long lists: shared centimorgans, match names, surnames and locations, often in a spreadsheet alongside a tree program. Scanning rows of small numbers is tiring in its own way. Make the text larger than you think you need, use color to group matches so you aren’t rereading every row, and give yourself breaks between clusters. A second monitor helps some people, but it also means more screen time; [dry eyes with multiple monitors](/guides/dry-eyes-with-multiple-monitors) has setup tips.`,
      },
      { h: 'Libraries, archives and courthouse visits' },
      {
        p: `When research takes you to a library or a county records office, you may end up at a microfilm reader or a shared computer in a quiet room. These rooms are often kept cool or warm for the collection, and you’re there for a fixed number of hours, so it’s tempting to work straight through. Plan breaks into the visit, bring the reading glasses you use for close work, and keep a drop in your bag for lunch. Handle old books and boxes as the staff ask, and wash your hands before you touch your eyes. Dust that gets into an eye is for a doctor if it doesn’t clear on its own, not a lubricating drop.`,
      },
      { h: 'Cemeteries and outdoor research trips' },
      {
        p: `Hunting for a headstone is a different kind of strain: open ground, sun, wind and squinting at worn engravings. Wear sunglasses that wrap around the sides, take a photo of the stone and read it later on a screen at a comfortable size, and walk with your back to the wind between rows. In winter, cold air and bright low sun make this harder, so a mild, overcast day can be the easier choice.`,
      },
      { h: 'Late-night research habits' },
      {
        list: [
          `Set a timer for 20 or 30 minutes; when it goes off, look away and blink for a few seconds.`,
          `Keep a lamp on so the screen isn’t the only light in the room.`,
          `Point the heater or the vent away from your desk chair.`,
          `Stop at a natural break, such as a finished family group, instead of “one more record.”`,
          `Stay off the phone in bed after a long session.`,
        ],
      },
      { h: 'What the Quell label says' },
      {
        p: `Quell is an over-the-counter lubricating eye drop, designed to reinforce the tear film’s oil layer to help reduce moisture loss. The Uses line on its Drug Facts panel reads: {uses}. The directions say: {directions}. Before using it, note this line too: {tip}.`,
      },
      {
        p: `The panel’s caution says: {warnings}. Store it as the label says: {storage}. If you research for hours most evenings, planning when to use your drops around a session is easier than trying to remember in the middle of a record. See the whole panel on our [Drug Facts page](/drug-facts), or [order Quell](/#buy) as a guest.`,
      },
      { h: 'When to see an eye doctor' },
      {
        p: `If your eyes feel dry even on days you’re not researching, or if reading is getting harder, an optometrist or ophthalmologist can find the cause and decide what to do. Needing to lean in closer than you used to may simply mean it’s time for an eye exam. The label says: {stopUse} [Questions to ask your eye doctor](/guides/questions-to-ask-your-eye-doctor) can help you prepare.`,
      },
    ],
    faq: [
      {
        q: 'Why do my eyes hurt after hours of genealogy research?',
        a: `Reading faded scans and old handwriting on a screen takes the kind of close focus that slows blinking, and long sessions in a heated room dry the eyes further. If the soreness doesn’t ease after rest, see an eye doctor.`,
      },
      {
        q: 'How can I read old handwritten records without straining my eyes?',
        a: `Use the viewer’s zoom and contrast tools and sit back from the screen rather than leaning in. Take short breaks between transcriptions and come back to hard words later.`,
      },
      {
        q: 'How do I read a worn headstone without squinting?',
        a: `Take a clear photo of the stone and read it later on a screen at a comfortable size, rather than staring at it in the wind and sun. Wraparound sunglasses help while you search the rows.`,
      },
    ],
  },
  {
    slug: 'dry-eyes-in-holiday-family-photos',
    title: 'Dry eyes in holiday family photos',
    description:
      'Holding your eyes open for the camera, squinting into winter sun and posing in cold wind: why holiday photos leave eyes dry and watery, and what helps.',
    category: 'seasonal',
    addedOn: '2026-11-29',
    body: [
      {
        p: `Holiday family photos can leave your eyes dry and watery because you hold them open to avoid blinking, often outdoors in cold wind or facing low winter sun, and sometimes for take after take. Blink freely between shots and close your eyes until the count, stand with the sun behind you or in open shade, keep sessions short in the cold, and use any eye drop well before the photos, as its label directs.`,
      },
      { h: 'Why posing dries your eyes' },
      {
        p: `“Don’t blink” is the worst instruction for comfortable eyes. When you try not to blink, the tear film starts to break up, and your eyes respond by stinging and then watering. That’s why so many people end up with glassy eyes or a tear running down their cheek by the tenth frame. Add a cold breeze or a heated living room with the fireplace going, and it happens faster.`,
      },
      { h: 'The close-your-eyes trick' },
      {
        p: `Photographers often use a simple method that also happens to be kind to your eyes:`,
      },
      {
        list: [
          `Close your eyes gently while everyone gets into position.`,
          `Open them on “three,” or when the photographer says “now.”`,
          `Let yourself blink normally between shots instead of staring.`,
          `If you feel a sting, look down for a second and blink a few times before the next frame.`,
        ],
      },
      {
        p: `This gives the tear film a fresh start right before each photo, so your eyes look clearer and you’re less likely to squint.`,
      },
      { h: 'Outdoor photos in winter light' },
      {
        p: `Low December sun sits close to the horizon much of the day, which means it shines straight into faces. Facing it makes everyone squint. Cold wind adds watering. A few ways to plan around both:`,
      },
      {
        list: [
          `Put the sun behind the group or to one side, or move into open shade by a building.`,
          `Choose a calm part of the day, and stand with your backs to the wind if it’s gusty.`,
          `Keep everyone indoors until the photographer is ready, then shoot quickly.`,
          `Wear sunglasses between shots and take them off just for the frame.`,
          `If there’s snow, the glare is stronger; overcast days are easier on the eyes.`,
        ],
      },
      { h: 'Indoor photos by the tree and the fire' },
      {
        p: `Indoors, the usual problem is warm, dry air. A fireplace, a wood stove or a space heater near the tree all dry the room, and people often stand right in front of them for the warm glow. Move the group a few feet back from the heat source, turn off the ceiling fan if it’s blowing warm air down, and give people a break between setups. Phone flashes and ring lights are bright at close range; look at the lens rather than into the light. Our guide to [fireplaces, candles and dry eyes](/guides/fireplaces-candles-and-dry-eyes) has more on a warm living room.`,
      },
      { h: 'Makeup, glasses and watery eyes' },
      {
        list: [
          `If your eyes tend to water, use waterproof mascara for the photos and keep liner away from the lash line.`,
          `Keep a clean tissue to blot tears from the corner instead of rubbing.`,
          `If you wear glasses, tilt them slightly downward to reduce glare off the lenses rather than taking them off and squinting.`,
          `Don’t share eye makeup or eye drops while getting ready together.`,
        ],
      },
      { h: 'Using eye drops before photos' },
      {
        p: `If you use a lubricating drop, put it in well before the photos rather than seconds before the camera comes out. Give it time to spread across the eye, and blot any extra from the lid with a tissue. Our guide on [whether vision can blur after eye drops](/guides/is-it-normal-for-vision-to-blur-after-eye-drops) explains what to expect right after a drop goes in.`,
      },
      { h: 'What the Quell label says' },
      {
        p: `Quell is an over-the-counter lubricating eye drop, designed to reinforce the tear film’s oil layer to help reduce moisture loss. The Uses on its Drug Facts panel read: {uses}. The directions are: {directions}. To keep the tip clean, the panel says: {tip}.`,
      },
      {
        p: `Quell has a milky-brown look in the bottle; the label says: {milky}. Store it as the label directs: {storage}. The caution line says: {warnings}. The full panel is on our [Drug Facts page](/drug-facts).`,
      },
      { h: 'Photo day for older relatives' },
      {
        p: `Grandparents often wait longest while everyone else gets organized, sometimes outdoors in the cold. Give them a seat inside until the last moment, and keep the session short. If an older relative has eyes that water a lot or look sore, encourage them to mention it to their eye doctor. [Eye drops for older adults](/guides/eye-drops-for-older-adults) covers what to look for on a label.`,
      },
      { h: 'When to see an eye doctor' },
      {
        p: `Watery eyes during a photo shoot are common. If your eyes water or feel dry most days, though, an optometrist or ophthalmologist can find the cause and decide what to do. The label says: {stopUse} Ordering for the household? Quell ships anywhere in the US with guest checkout; see [how to order](/#buy).`,
      },
    ],
    faq: [
      {
        q: 'Why do my eyes water when taking pictures?',
        a: `Trying not to blink lets the tear film break up, and the eyes respond by stinging and then watering. Cold wind and bright light make it happen faster.`,
      },
      {
        q: 'How do you keep your eyes open in photos without them watering?',
        a: `Close your eyes gently while the group gets set, open them on the count, and blink normally between shots. Standing with the sun behind you helps too.`,
      },
      {
        q: 'Can I use eye drops right before family photos?',
        a: `It’s better to use them well before, so the drop has time to spread and you can blot any extra from the lid. Follow the directions on your drop’s label.`,
      },
    ],
  },
  {
    slug: 'what-kind-of-eye-drops-for-occasional-dry-eyes',
    title: 'What kind of eye drops for occasional dry eyes?',
    description:
      'Dry eyes only now and then, after a long screen day or in winter heat? What kind of over-the-counter drop to look for, and how to read its directions.',
    category: 'choosing',
    addedOn: '2026-11-29',
    body: [
      {
        p: `For occasional dry eyes, most people start with an over-the-counter lubricating eye drop whose Uses line covers relief of dryness. Read its directions before you buy, because some labels say to use it as needed and others give a set number of drops per day. Fix the cause too: vents, screens and dry rooms. If dryness becomes frequent or comes with pain or vision changes, see an eye doctor.`,
      },
      { h: 'What “occasional” dryness usually looks like' },
      {
        p: `Occasional dry eyes tend to follow a pattern you can name: a long day at the computer, a flight, a weekend in a heated cabin, a windy hike, or a few nights of poor sleep. Your eyes feel gritty or tired for a while and then settle once the situation ends. That pattern is useful, because it tells you two things. First, the cause is probably around you, not something that needs a drop every day. Second, a drop can help with the moments, while the bigger fix is changing the situation.`,
      },
      { h: 'The kind of drop to look for' },
      {
        p: `In the eye-care aisle, the products for dryness are usually labeled as lubricant eye drops, lubricating eye drops or artificial tears. Our guide on [artificial tears vs. lubricating drops](/guides/artificial-tears-vs-lubricating-eye-drops) explains how those names overlap. What matters more than the name is what the Drug Facts panel says:`,
      },
      {
        list: [
          `Uses: does it say it relieves dryness? That’s the job you’re buying it for.`,
          `Active ingredients and Purpose: a lubricant or emollient is what you’d expect on a drop for dryness.`,
          `Directions: how many drops, how often, and whether “as needed” appears.`,
          `Warnings: anything that applies to you, such as an allergy caution.`,
          `Container: a multi-dose bottle or single-use vials, and whether it’s preservative-free.`,
        ],
      },
      {
        p: `A drop sold for itching or for a different eye problem is a different product, even if it sits on the same shelf. Stick to the one whose Uses line matches dryness.`,
      },
      { h: 'Read the directions for occasional use' },
      {
        p: `This is the part people skip. Some lubricating drops say they can be used as needed; others give a fixed count per day. If you only feel dry now and then, a label with a schedule can still work, but follow what it says rather than inventing your own timing. Quell’s directions read: {directions}. If you aren’t sure how a scheduled drop fits occasional dryness, a pharmacist can talk it through with you. Our guide on [whether you can use eye drops as needed](/guides/can-you-use-eye-drops-as-needed) goes into the wording.`,
      },
      { h: 'Bottle or single-use vials?' },
      {
        p: `If you only reach for drops a few times a month, think about how long a bottle will sit around. Single-use vials are opened and used once. A multi-dose bottle is used over time, so the label’s storage line and tip-care line matter more. Neither is right for everyone; [single-use vials vs. multi-dose bottles](/guides/single-use-vials-vs-multi-dose-bottles) compares them. Check the expiration date when you buy, and again when you pull an old bottle out of a drawer.`,
      },
      { h: 'Fix the moments that cause it' },
      {
        list: [
          `On screen-heavy days, look away from the monitor every 20 minutes or so and blink fully.`,
          `In the car or at a desk, aim vents and fans away from your face.`,
          `In winter, a humidifier in the bedroom can help with dry morning eyes.`,
          `Outdoors in wind, wraparound sunglasses cut the airflow across your eyes.`,
          `On flights, close your eyes for a few minutes now and then, and keep the overhead air pointed away.`,
        ],
      },
      { h: 'Where Quell fits' },
      {
        p: `Quell is an over-the-counter lubricating eye drop with three active ingredients: {actives}. It’s designed to reinforce the tear film’s oil layer to help reduce moisture loss. The panel gives its Uses as: {uses}. It comes in a {size} multi-dose bottle and is preservative-free. Before you buy, read the caution: {warnings}. The [Drug Facts page](/drug-facts) has the full panel, and the [self-check](/self-check) can help you describe what you’re noticing, though it’s not a diagnosis.`,
      },
      { h: 'When occasional stops being occasional' },
      {
        p: `Keep an eye on the pattern. If you’re reaching for drops most days, if dryness shows up without an obvious cause, or if it comes with pain, light sensitivity or blurred vision, that’s a reason to see an optometrist or ophthalmologist, who can find the cause and decide what to do. The label’s own rule is: {stopUse} Our [list of symptoms that need a doctor](/guides/eye-symptoms-that-need-a-doctor) covers the signs to watch for.`,
      },
    ],
    faq: [
      {
        q: 'What eye drops should I use if my eyes are only dry sometimes?',
        a: `An over-the-counter lubricating drop whose Uses line covers relief of dryness is the usual starting point. Read its directions, because some labels allow use as needed and others give a set number of drops per day.`,
      },
      {
        q: 'Is it okay to use lubricating eye drops only when my eyes feel dry?',
        a: `It depends on the label. Some say as needed, while others, including Quell’s, give a set number of drops per day. If you’re unsure how that fits occasional use, ask a pharmacist.`,
      },
      {
        q: 'When does occasional dry eye need a doctor?',
        a: `When it becomes frequent, has no obvious cause, or comes with pain, light sensitivity or vision changes. An optometrist or ophthalmologist can find the cause and decide what to do.`,
      },
    ],
  },
  {
    slug: 'how-to-choose-eye-drops-five-questions',
    title: 'How to choose eye drops: five questions to ask',
    description:
      'Standing in the eye-care aisle or shopping online? Five questions that narrow down which eye drop fits, using what the Drug Facts panel tells you.',
    category: 'choosing',
    addedOn: '2026-11-29',
    body: [
      {
        p: `To choose eye drops, answer five questions in order: what are you feeling, does the label’s Uses line match it, what are the active ingredients for, do the warnings apply to you, and do the directions and container fit your day. The Drug Facts panel answers four of them. If you can’t answer the first one, or it involves pain or vision changes, start with an eye doctor instead.`,
      },
      { h: 'Question 1: What are you actually feeling?' },
      {
        p: `Different eye drops are made for different problems, so the first step happens before you look at any box. Try to put your symptom into words:`,
      },
      {
        list: [
          `Dry, gritty, tired or scratchy eyes after screens, wind or heated air.`,
          `Itching, especially in certain seasons or around animals.`,
          `A feeling that something is stuck in your eye.`,
          `Pain, light sensitivity, discharge, or a change in how you see.`,
        ],
      },
      {
        p: `The first one is what lubricating drops are for. The second is a different product category. The third and fourth are not a shopping question at all: something in the eye, pain or a change in vision is for an eye doctor or urgent care. Our [list of symptoms that need a doctor](/guides/eye-symptoms-that-need-a-doctor) spells this out, and the [self-check](/self-check) can help you describe dryness, though it’s not a diagnosis.`,
      },
      { h: 'Question 2: Does the Uses line match?' },
      {
        p: `Every over-the-counter eye drop has a Uses section on its Drug Facts panel. It’s the shortest way to see what the product is meant to do. If you’re dealing with dryness, look for wording about relieving dryness. Quell’s Uses line, for example, reads: {uses}. If the Uses line describes something else, put the box back, however good the front looks.`,
      },
      { h: 'Question 3: What are the active ingredients for?' },
      {
        p: `Next to each active ingredient, the panel lists a Purpose. On drops for dryness you’ll usually see words like lubricant or emollient. That tells you how the drop works in general terms. Quell lists three actives: {actives}. The inactive ingredients are listed separately and matter mostly if you have a sensitivity. If you want to understand the terms, [eye drop label terms, explained](/guides/eye-drop-label-glossary) is a quick reference.`,
      },
      { h: 'Question 4: Do the warnings apply to you?' },
      {
        p: `The Warnings section is where a drop tells you who should be careful and when to stop. Read it before you buy, not after. Look for allergy cautions, “do not use” lines, and the stop-use rules. Quell’s caution reads: {warnings}. Its do-not-use line is: {doNotUse}. Some situations aren’t covered on many labels at all, such as contact lenses, children, or using a drop alongside other drops. If yours is one of them, ask your eye doctor or pharmacist before buying.`,
      },
      { h: 'Question 5: Do the directions and container fit your day?' },
      {
        p: `The last question is practical. A drop only helps if you can use it the way the label says.`,
      },
      {
        list: [
          `Directions: how many drops, how many times a day, and whether “as needed” appears. Quell’s say: {directions}.`,
          `Container: single-use vials you open each time, or a multi-dose bottle you carry around.`,
          `Preservatives: whether the drop is preservative-free, which some people prefer for frequent use.`,
          `Storage: the temperature range on the label, if your bottle will live in a car, a desk or a gym bag.`,
          `Size: how long one bottle will last at the label’s directions.`,
        ],
      },
      { h: 'If you’re shopping online' },
      {
        p: `Online, you can’t turn the box over, so look for a page that shows the whole Drug Facts panel, not just a photo of the front. Check who makes the product, where it ships from, and what happens if it arrives damaged or unopened and unwanted. Quell’s full panel is on the [Drug Facts page](/drug-facts). It ships from Brentwood, Tennessee, to US addresses, and unopened bottles can be refunded within {returnDays} days of delivery without sending them back. [How to compare eye drops when shopping online](/guides/comparing-eye-drops-online) goes further.`,
      },
      { h: 'After you choose' },
      {
        p: `Give the drop a fair try at the label’s directions, and pay attention to whether the situations that dry your eyes are changing too, like vents, screens and sleep. If the drop doesn’t seem to help, don’t keep adding more. The label sets the limit: {stopUse} An optometrist or ophthalmologist can find the cause and decide what to do.`,
      },
    ],
    faq: [
      {
        q: 'How do I pick the right eye drops?',
        a: `Start with what you’re feeling, then check that the Drug Facts panel’s Uses line matches it. After that, look at the active ingredients, the warnings and the directions to see whether the drop fits you and your day.`,
      },
      {
        q: 'What part of the eye drop label should I read first?',
        a: `The Uses section, because it says what the product is meant for. If it doesn’t match your symptom, the rest of the label doesn’t matter for you.`,
      },
      {
        q: 'When should I skip the eye drop aisle and see a doctor?',
        a: `When you have eye pain, a change in vision, discharge, light sensitivity, or something stuck in your eye. Those are for an eye doctor or urgent care, not a drop you choose yourself.`,
      },
    ],
  },
  {
    slug: 'ordering-eye-drops-in-a-multigenerational-home',
    title: 'Ordering eye drops in a multigenerational home',
    description:
      'Grandparents, parents and grown kids under one roof? How to order eye drops for the house: one order or several, whose email, and one bottle per person.',
    category: 'ordering',
    addedOn: '2026-11-29',
    body: [
      {
        p: `In a multigenerational home, one adult can place a single order for everyone who uses eye drops, shipped to the shared address, with each person getting their own bottle. Use the email of whoever will watch for the receipt and tracking, check the label’s caution with each adult, keep bottles labeled by name, and store them out of reach of the youngest members of the house.`,
      },
      { h: 'One order for the whole house, or several?' },
      {
        p: `If grandparents, parents and adult children all live at one address, a single order is usually the simplest choice. Shipping is charged once per order, and orders of {freeBottles} or more bottles ship free, so combining bottles for the household can make sense. Separate orders make more sense when people pay separately, want their own receipts, or keep different schedules for reordering. Neither is wrong; it depends on how your household handles money and errands.`,
      },
      {
        list: [
          `One order: one checkout, one shipping charge (or none at {freeBottles} or more bottles), one receipt, one set of tracking emails.`,
          `Separate orders: each buyer pays and gets their own receipt and emails, and each order is shipped and charged on its own.`,
        ],
      },
      { h: 'Who should place the order?' },
      {
        p: `Anyone buying from this site must be at least 18, under /terms. In practice, it’s often the person who handles the household’s online shopping. Quell has guest checkout, so nobody needs to create an account. The person checking out enters an email address, which is where the receipt and tracking go, and the name and address of whoever should receive the package.`,
      },
      {
        p: `If a grandparent doesn’t use email, a son or daughter can place the order with their own address and take care of the emails. Our guide on [ordering for a parent without email](/guides/ordering-eye-drops-for-a-parent-without-email) covers that case in more detail.`,
      },
      { h: 'Whose email gets the messages?' },
      {
        p: `Every message about an order goes to the email entered at checkout: the receipt, tracking, and the one reorder reminder the site sends. In a busy household, choose the address of the person most likely to notice. If the bottles are for several people, tell them the order is placed and when the tracking email arrives, so a package on the porch doesn’t sit unclaimed.`,
      },
      { h: 'Using a shared family computer' },
      {
        p: `If the household shares a laptop or tablet, the checkout form may remember the last person’s details. When it does, it shows a “Not you? Clear details” link so the next person can start fresh. Use it if you’re ordering for yourself on a computer someone else used. [Ordering on a shared computer](/guides/ordering-eye-drops-on-a-shared-computer) explains more.`,
      },
      { h: 'One bottle per person' },
      {
        p: `Even in a close family, each person should have their own bottle. The label says: {tip}. A bottle that passes between several people is harder to keep clean, and it’s hard to know whose dose came out of it. A few habits help in a full house:`,
      },
      {
        list: [
          `Write each person’s name or initials on their bottle with a permanent marker.`,
          `Keep each bottle with that person’s things, not in a shared basket.`,
          `Note the date each bottle was opened.`,
          `If two people use the same brand, store the bottles apart so they don’t get mixed up.`,
        ],
      },
      { h: 'Read the label with each adult' },
      {
        p: `Not every adult in the house will read the box, so it’s worth going over the panel together once. The caution reads: {warnings}. Anyone with an egg or bird allergy should talk to a doctor or pharmacist before using Quell. The directions are: {directions}. If someone already uses prescription drops or wears contact lenses, the label doesn’t cover combining them; their eye doctor or pharmacist should answer that. [Going over an eye drop label with an aging parent](/guides/going-over-an-eye-drop-label-with-an-aging-parent) has tips for the conversation.`,
      },
      { h: 'Children in the house' },
      {
        p: `In a home with grandchildren or young kids, store all eye drops where small hands can’t reach. The label says: {swallowed}. Quell’s label doesn’t give directions for children, so if a child seems to have dry eyes, ask their doctor rather than reaching for an adult’s bottle. A high cabinet or a closed drawer in a bedroom works better than an open bathroom counter. See [where to keep eye drops in the bathroom](/guides/should-you-keep-eye-drops-in-the-bathroom) for more on storage.`,
      },
      { h: 'Refunds and problems' },
      {
        p: `Unopened bottles can be refunded within {returnDays} days of delivery without being sent back, which helps if someone in the house decides not to use theirs. If the order arrives damaged, incorrect or with a broken seal, it’s replaced. Call {phone} ({hours}) with the order number, or use [the contact page](/about#contact). The person who placed the order has the order number in their receipt email, so it’s easiest if they make the call.`,
      },
      { h: 'Before you order' },
      {
        p: `Count how many people in the house actually use eye drops, and how quickly. Each bottle holds {size}. Order a little before anyone runs out, since no delivery date is promised. When you’re ready, [start an order](/#buy).`,
      },
    ],
    faq: [
      {
        q: 'Can one person order eye drops for everyone in a multigenerational household?',
        a: `Yes. One adult can place a single order shipped to the shared address, and the receipt and tracking go to the email entered at checkout. Give each person their own bottle.`,
      },
      {
        q: 'Should grandparents and grandkids use the same eye drops?',
        a: `No. Each adult should have their own bottle, and Quell’s label gives no directions for children, so ask a child’s doctor before using any eye drop on them.`,
      },
      {
        q: 'How do I keep family members’ eye drops from getting mixed up?',
        a: `Write a name or initials on each bottle, keep it with that person’s things rather than in a shared basket, and store bottles of the same brand apart.`,
      },
    ],
  },
  {
    slug: 'can-i-order-eye-drops-for-a-houseguest',
    title: 'Can I order eye drops for a houseguest?',
    description:
      'A guest staying through the holidays forgot their eye drops? How to order a bottle to your address in their name, and why it may arrive after they leave.',
    category: 'ordering',
    addedOn: '2026-11-29',
    body: [
      {
        p: `Yes. If a houseguest forgot their eye drops or is running low, you can order a bottle to your own address and put their name, or yours, in the Ship to fields. Since no delivery date is promised, it may arrive after a short visit ends. For a long stay that works; for a weekend, a local pharmacy or shipping to their home may suit better. Don’t lend your own opened bottle.`,
      },
      { h: 'When ordering for a guest makes sense' },
      {
        p: `Holiday visits can last a week or more. A parent who flies in for Christmas, a college student home for winter break, or a relative staying through the New Year might realize on the second day that their eye drops are still on the bathroom counter back home. If they use Quell, or want to try it, ordering a bottle to your house is a practical fix. It works well when:`,
      },
      {
        list: [
          `The guest is staying long enough for a package to arrive.`,
          `They’ve read the label, or can read it on the [Drug Facts page](/drug-facts) before you order.`,
          `You know who will pay, so there’s no awkwardness about the receipt.`,
        ],
      },
      { h: 'Whose name goes in Ship to?' },
      {
        p: `The checkout form asks for a first and last name under Ship to, then your street address, an optional apartment or suite line, city, state, ZIP and a phone number. You can use either name:`,
      },
      {
        list: [
          `Your guest’s name, if they’ll be the one opening the package. A different last name from yours is fine; the street address is what matters for delivery.`,
          `Your own name, if you want it to look like any other package to the house and hand it to them yourself.`,
        ],
      },
      {
        p: `For the phone number, use one that will answer during the visit, often yours. The email address at checkout gets the receipt and tracking; use the email of whoever is paying.`,
      },
      { h: 'Who pays?' },
      {
        p: `Whoever checks out pays with their own card and must be at least 18. If your guest wants to pay, they can do the checkout on their own phone, with their email and your address. If it’s your gift to them, check out yourself. Quell has guest checkout, so nobody needs an account. Shipping is {shipping}, and orders of {freeBottles} or more bottles ship free; there are no promo codes.`,
      },
      { h: 'Timing: when it may arrive after they leave' },
      {
        p: `Quell ships from Brentwood, Tennessee, and the site doesn’t promise a delivery date. The December rush and winter weather can slow things down. Think it through before you order:`,
      },
      {
        list: [
          `For a stay of a week or more, ordering early in the visit gives the package a fair chance.`,
          `For a weekend visit, it may be simpler to ship the bottle to the guest’s own home so it’s waiting when they get back.`,
          `If it arrives after they’ve gone, you can mail it on to them or keep it for their next visit, unopened.`,
        ],
      },
      {
        p: `If they need relief right away, a local pharmacy may have a lubricating drop that fits; our guide on [buying eye drops for the first time](/guides/buying-eye-drops-for-the-first-time) explains what to check on a box.`,
      },
      { h: 'Don’t hand over your own open bottle' },
      {
        p: `It’s tempting to offer your bottle for a few days. The label says: {tip}. A multi-dose bottle that two people use is harder to keep clean, and one person’s eyes aren’t another’s. [Can you share eye drops?](/guides/can-you-share-eye-drops) explains why one bottle per person is the rule. An unopened bottle from your supply is a different matter: you can give that to your guest.`,
      },
      { h: 'What your guest should read first' },
      {
        p: `Before they use a new drop, your guest should read the label. Quell’s caution reads: {warnings}. The directions are: {directions}. If they already use another eye drop, wear contact lenses, or have an eye problem their doctor is following, the label doesn’t cover those situations, and their own eye doctor or pharmacist should weigh in. If anything about their eyes seems more than dryness, such as pain or vision changes, they should see a doctor while they’re visiting rather than wait.`,
      },
      { h: 'If they don’t use it' },
      {
        p: `Plans change. Unopened bottles can be refunded within {returnDays} days of delivery, and you don’t send them back. Whoever paid should call {phone} ({hours}) with the order number. Opened bottles can’t be refunded. A damaged, incorrect or broken-seal order is replaced.`,
      },
      { h: 'Making a guest room easier on the eyes' },
      {
        p: `A guest room that’s rarely used can be dry and dusty once the heat comes on. Run a humidifier, keep the bed out of the path of a heating vent, and dust before they arrive. [Dry eyes in a relative’s guest room](/guides/dry-eyes-in-a-relatives-guest-room) is written from the guest’s side and has more ideas.`,
      },
    ],
    faq: [
      {
        q: 'Can I ship eye drops to my house for a guest who is visiting?',
        a: `Yes. Use your address and put either the guest’s name or yours in the Ship to fields. No delivery date is promised, so it works better for longer stays.`,
      },
      {
        q: 'Can my houseguest use my eye drops?',
        a: `Not your opened bottle. The label says not to let the tip touch any surface, and sharing a multi-dose bottle makes that harder. An unopened bottle from your supply can be given to them.`,
      },
      {
        q: 'What if eye drops I ordered for a guest arrive after they leave?',
        a: `Keep the bottle unopened and mail it on, or save it for their next visit. Unopened bottles can also be refunded within the refund window without being sent back.`,
      },
    ],
  },
  {
    slug: 'shipping-eye-drops-to-a-building-with-a-concierge',
    title: 'Shipping eye drops to a building with a concierge',
    description:
      'Live in a condo or apartment tower with a front desk? How to address an eye drop order so the concierge can match it to you, plus holiday desk hours.',
    category: 'shipping',
    addedOn: '2026-11-29',
    body: [
      {
        p: `You can ship Quell to a building with a concierge or front desk like any other US address. Put your name exactly as the desk knows it in the Ship to fields, the building’s street address, and your unit number in the Apt, suite line, with a phone number you answer. Watch for the tracking email so you can pick up the package soon after it’s logged in, especially around the holidays.`,
      },
      { h: 'How a concierge desk handles packages' },
      {
        p: `In many condo buildings and apartment towers, drivers don’t go up to your door. They hand packages to the front desk, which logs them and holds them in a back room or package area until residents collect them. That’s convenient, but it means the desk has to match a box to a person, usually by name and unit. The clearer your address, the faster that match happens.`,
      },
      { h: 'Filling in the checkout form' },
      {
        p: `Quell’s checkout asks for a first and last name under Ship to, a street address, an optional Apt, suite line, city, a two-letter state, ZIP code and a phone number. For a concierge building:`,
      },
      {
        list: [
          `First and last name: use the name on the building’s resident list. If you go by a nickname, use the legal name the desk has.`,
          `Street address: the building’s official address, not a nearby entrance or a marketing name.`,
          `Apt, suite: your unit number, for example “Unit 1204.” Don’t leave it blank, even if the desk knows you.`,
          `Phone: a number that answers, in case the driver or desk needs to reach you.`,
        ],
      },
      {
        p: `If you’re a guest staying in someone else’s unit, put the resident’s unit number and let the desk know a package is coming in your name. Our guide to [getting the shipping address right](/guides/getting-the-address-right) has more examples.`,
      },
      { h: 'The tracking email is your cue' },
      {
        p: `Your receipt and tracking go to the email you enter at checkout. Many concierge desks also send their own notice when a package is logged, through an app, a text or an email from the building. Quell can’t control those notices. If tracking shows delivered and the building hasn’t told you, ask at the desk before you assume anything went wrong; the package may still be on its way from the mailroom to the shelf. Quell doesn’t promise a delivery date, so check tracking rather than waiting on a particular day.`,
      },
      { h: 'Holiday hours and package rooms' },
      {
        p: `December is the busiest month for front desks. Package rooms fill up, staff may work shorter hours on Christmas Eve, Christmas Day, New Year’s Eve and New Year’s Day, and some buildings change their pickup times. A few tips:`,
      },
      {
        list: [
          `Check your building’s holiday desk schedule before you order.`,
          `Pick up the package soon after you get the tracking email, so it doesn’t sit for days.`,
          `If you’ll be away, ask a neighbor or the desk whether someone can collect it for you, following your building’s rules.`,
          `Don’t send a gift to a building where the recipient might be traveling for the holidays; ship it to wherever they’ll be.`,
        ],
      },
      { h: 'Temperature in the package room' },
      {
        p: `Most package rooms are indoors and heated, which is fine for a few days. Some buildings use an unheated loading area or a lobby by the doors. Quell’s label says: {storage}. If your building stores packages somewhere cold in January or hot in July, collect yours promptly. When you open it, check the bottle, the seal and the liquid; the label notes: {milky}. Our guide to [what to check when your order arrives](/guides/what-to-check-when-your-order-arrives) walks through it.`,
      },
      { h: 'If the desk can’t find it' },
      {
        list: [
          `Give the desk your name, unit number and the tracking number from your shipping email.`,
          `Ask whether it may have been logged under a different name or unit.`,
          `Check with neighbors on your floor, in case it was handed to the wrong resident.`,
          `If it still can’t be found, call us at {phone} ({hours}) with your order number.`,
        ],
      },
      {
        p: `[Tracking says delivered, but no package?](/guides/tracking-says-delivered-but-no-parcel) covers the next steps in more detail.`,
      },
      { h: 'Ordering for a neighbor or a relative in the building' },
      {
        p: `Concierge buildings often have older residents who don’t shop online, and a neighbor or adult child may order for them. Put the resident’s own name and unit in the Ship to fields so the desk logs it to the right person, and use your email if you want to follow the tracking yourself. Tell the resident it’s coming, since the desk may only notify the person named on the label. If several residents want bottles, one person can order for a single unit and hand them out, but each person should keep their own bottle once it’s opened.`,
      },
      { h: 'Shipping basics' },
      {
        p: `Quell ships from Brentwood, Tennessee, to US addresses only. Shipping is {shipping}, and orders of {freeBottles} or more bottles ship free, which can help if neighbors in your building want to combine an order to one unit. Checkout works as a guest. Unopened bottles can be refunded within {returnDays} days of delivery without sending them back, and damaged, incorrect or broken-seal orders are replaced. [Start an order](/#buy) when you’re ready.`,
      },
    ],
    faq: [
      {
        q: 'How do I address a package to a building with a front desk?',
        a: `Use your name as the building has it, the building’s official street address, and your unit number in the apartment or suite line. Add a phone number you answer.`,
      },
      {
        q: 'Can the concierge sign for my eye drop order?',
        a: `Buildings set their own rules for accepting packages, so ask your front desk how they handle deliveries. Quell sends tracking to your email so you know when to pick it up.`,
      },
      {
        q: 'Is it okay if my eye drops wait at the front desk over the holidays?',
        a: `A few days in a heated package room is usually fine, but collect it promptly. The label gives a storage range, and a cold lobby or loading area in winter can fall below it.`,
      },
    ],
  },
  {
    slug: 'eye-drops-arrived-frozen-what-you-can-do',
    title: 'Eye drops arrived frozen? What you can do',
    description:
      'A package sat in the cold and the bottle feels icy or slushy. What Quell’s label and refund policy say, and how to decide whether to use it.',
    category: 'returns',
    addedOn: '2026-11-29',
    body: [
      {
        p: `If your Quell order arrived frozen or very cold, don’t open it yet. Bring it inside and let it warm up on its own. An unopened bottle can be refunded within {returnDays} days of delivery without sending it back. If the bottle is cracked, leaking or the seal is broken, the order is replaced. If you’d like to use it, check it first and ask a pharmacist if anything looks different.`,
      },
      { h: 'Why a package can arrive frozen' },
      {
        p: `In winter, packages ride in unheated trucks and sit on porches, in mailboxes and in cold lobbies. A long, cold stretch can leave a bottle icy or slushy. The label gives a storage range: {storage}. The bottom of that range is well above freezing, so a bottle that froze has been outside it. Our guide on [whether eye drops can freeze in a cold car](/guides/can-eye-drops-freeze-in-a-cold-car) explains the temperatures.`,
      },
      { h: 'Step 1: Let it warm up on its own' },
      {
        list: [
          `Bring the package inside and leave the bottle sealed.`,
          `Let it come to room temperature by itself.`,
          `Don’t run it under hot water, put it on a heater or radiator, or microwave it.`,
          `Give it a few hours before you decide anything.`,
        ],
      },
      { h: 'Step 2: Look at the box and the bottle' },
      {
        p: `Once it’s warm, check everything in good light:`,
      },
      {
        list: [
          `Is the bottle cracked, bulging or leaking? Is there liquid in the box?`,
          `Is the tamper-evident seal intact?`,
          `Does the cap still sit properly?`,
          `How does the liquid look? The label says: {milky}. {appearance}`,
          `Has the color changed? The panel’s Do not use line reads: {doNotUse}.`,
        ],
      },
      { h: 'Your options under the policy' },
      {
        p: `What you can do depends on what you find. Quell’s terms, at [/terms](/terms), cover three situations, and a frozen package may fall into any of them:`,
      },
      {
        list: [
          `Damaged order: if the bottle cracked, leaked or the seal broke, contact us within 30 days and the order is replaced at no charge.`,
          `Unopened and unwanted: if the bottle looks fine but you’d rather not use it after the cold, contact us within {returnDays} days of delivery for a refund of the product price. You don’t send it back. The terms say original shipping isn’t refunded.`,
          `Opened: once a bottle is opened, it can’t be refunded or returned.`,
        ],
      },
      {
        p: `That’s why it’s worth deciding before you break the seal. Call {phone} ({hours}) with your order number, which is in your receipt email, or use [the contact page](/about#contact).`,
      },
      { h: 'Deciding whether to use it' },
      {
        p: `Quell’s label doesn’t say what to do with a bottle that froze, and this site won’t fill that gap with a yes or a no. If anything looks different, if the color has changed, or if you’re simply unsure, ask a pharmacist before putting it in your eyes. When the bottle is unopened and you’re uneasy about it, the refund is there for exactly that kind of doubt. If you do use a bottle and your eyes hurt or your vision changes, stop and see a doctor. The label says: {stopUse}`,
      },
      { h: 'Avoiding a frozen package next time' },
      {
        list: [
          `Watch the tracking email and bring the package in soon after it’s delivered.`,
          `If no one is home during the day, ship to a place with someone indoors, such as a heated office; see [shipping to your work address](/guides/shipping-eye-drops-to-your-work-address).`,
          `Ask a neighbor to grab it during a cold snap.`,
          `Order before you run low, since no delivery date is promised and winter storms add delays.`,
          `Don’t leave the new bottle in the mailbox or the car after you pick it up.`,
        ],
      },
      { h: 'If it arrived frozen as a gift' },
      {
        p: `When the frozen package was a gift, the person who placed the order has the order number in their receipt email, so it’s simplest for them to call. The recipient can describe what they see: whether the bottle is cracked, whether the seal is intact, and how the liquid looks once it warms up. If it’s unopened and they’d rather not use it, the person who ordered can ask about a refund. If it’s damaged, a replacement can be sent. Either way, ask the recipient not to open the bottle until you’ve sorted out which option fits.`,
      },
      { h: 'What we don’t promise' },
      {
        p: `Quell ships from Brentwood, Tennessee, and doesn’t promise a delivery date or a specific carrier. The terms also say risk of loss passes on delivery to the address you provide. That’s one more reason to collect cold-weather packages quickly. If a package was delivered, sat out in the cold and arrived damaged, call us anyway: damaged orders are replaced within 30 days. [What to check when your order arrives](/guides/what-to-check-when-your-order-arrives) is a good habit for every delivery.`,
      },
    ],
    faq: [
      {
        q: 'Can I get a refund if my eye drops arrived frozen?',
        a: `If the bottle is unopened, yes: unopened bottles can be refunded within the refund window, and you don’t send them back. If it arrived cracked or leaking, the order is replaced instead.`,
      },
      {
        q: 'Should I use eye drops that froze in the mail?',
        a: `The label doesn’t cover it. Let the bottle warm up on its own, look for any change, and ask a pharmacist before using it. If the color has changed, the label says not to use it.`,
      },
      {
        q: 'Does a frozen package count as a damaged eye drop order?',
        a: `Only if something is actually damaged: a cracked or leaking bottle, or a broken seal. Then the order is replaced. If the bottle is intact and unopened, the unopened refund applies instead.`,
      },
    ],
  },
  {
    slug: 'are-manuka-honey-eye-drops-preservative-free',
    title: 'Are manuka honey eye drops preservative-free?',
    description:
      'Some eye drops with manuka honey are preservative-free and some may not be. How to check the label, and what Quell’s ingredient list shows.',
    category: 'formula',
    addedOn: '2026-11-29',
    body: [
      {
        p: `Not automatically. Whether a manuka honey eye drop is preservative-free depends on the whole formula, not the honey. Check the box for a “preservative-free” statement and read the inactive ingredients for anything listed as a preservative. Quell is a preservative-free lubricating eye drop that lists manuka honey among its inactive ingredients.`,
      },
      { h: 'Honey doesn’t make a drop preservative-free' },
      {
        p: `It’s easy to assume that a drop with a natural ingredient like honey is free of everything else. That isn’t how labels work. “Preservative-free” describes the formula as a whole: it means no ingredient was added to the product to act as a preservative. A drop could include manuka honey and still contain a preservative elsewhere in its list, and a drop with no honey at all can be preservative-free. The only way to know is to read the label of the product in your hand.`,
      },
      { h: 'How to check any eye drop' },
      {
        list: [
          `Look at the front of the box for the words “preservative-free.” If it’s there, the maker is telling you that’s how the drop is formulated.`,
          `Turn to the Drug Facts panel and read the inactive ingredients. Preservatives, when present, are listed there.`,
          `If you see a name you don’t recognize, look it up or ask a pharmacist what it does.`,
          `Check the container. Single-use vials and multi-dose bottles are both sold as preservative-free in different products, so the container alone doesn’t tell you.`,
        ],
      },
      {
        p: `Our guide on [how to know if your eye drops are preservative-free](/guides/how-do-i-know-if-my-eye-drops-are-preservative-free) goes into the label wording in more depth.`,
      },
      { h: 'What Quell’s label shows' },
      {
        p: `Quell is sold as Preservative-Free Lubricating Eye Drops. Its Drug Facts panel lists three active ingredients: {actives}. The inactive ingredients are: {inactives}. Manuka honey is one of those inactives. The Uses line reads: {uses}. It’s designed to reinforce the tear film’s oil layer to help reduce moisture loss.`,
      },
      { h: 'Why people look for both' },
      {
        p: `People searching for manuka honey eye drops that are also preservative-free usually want two things: an ingredient they’ve heard good things about, and a formula without added preservatives, often because they use drops regularly. Those are separate choices, and a label can answer both. The [preservative-free guide](/guides/what-does-preservative-free-mean) explains what the term means and why some drops include preservatives in the first place.`,
      },
      { h: 'Preservative-free still needs care' },
      {
        p: `A preservative-free bottle depends more on how you handle it. Quell’s label says: {tip}. Practical habits:`,
      },
      {
        list: [
          `Wash your hands before each use.`,
          `Cap the bottle right after you use it.`,
          `Don’t share it, even with someone in your house.`,
          `Store it as the label says: {storage}.`,
          `Check before each use. The panel’s Do not use line reads: {doNotUse}.`,
        ],
      },
      {
        p: `Quell’s look in the bottle surprises some people: {milky}. That comes with the formula, oils included, and isn’t a sign of spoilage on its own.`,
      },
      { h: 'Honey and allergies' },
      {
        p: `If you’re allergic to honey or bee products, read the full ingredient list carefully before using any drop that lists manuka honey, and ask a doctor or pharmacist. Quell’s label carries a separate caution because of its emu oil: {warnings}. Our guide to [honey allergies and manuka honey eye drops](/guides/honey-allergy-and-manuka-honey-eye-drops) covers what the label does and doesn’t say.`,
      },
      { h: 'Reading the ingredient list in order' },
      {
        p: `Quell’s inactive ingredients are listed in alphabetical order, so where manuka honey sits in that list tells you nothing about how much is in the bottle. Its place comes from its spelling, not its amount. If you’re comparing two drops that both list honey, the position in the list isn’t a useful measure. Look instead at the parts of the label that are written for you: the Uses line, the directions, the warnings and the preservative-free statement on the box. Our guide on [why inactive ingredients are listed alphabetically](/guides/why-are-inactive-ingredients-listed-alphabetically) explains this further.`,
      },
      { h: 'Using a manuka honey drop' },
      {
        p: `Follow the directions on whichever drop you choose. Quell’s are: {directions}. Contact lenses, children and use alongside other drops aren’t covered on its label; ask your eye doctor or pharmacist about those. You can read the whole panel on the [Drug Facts page](/drug-facts) before you [order](/#buy).`,
      },
      { h: 'When to see an eye doctor' },
      {
        p: `Choosing between drops is a shopping question. Dryness that doesn’t settle is a medical one. If your eyes stay dry, hurt, or your vision changes, an optometrist or ophthalmologist can find the cause and decide what to do. The label says: {stopUse}`,
      },
    ],
    faq: [
      {
        q: 'Does manuka honey act as a preservative in eye drops?',
        a: `The label doesn’t say so. On Quell’s panel, manuka honey is listed as an inactive ingredient with no stated role, and preservative-free describes the formula as a whole.`,
      },
      {
        q: 'Is Quell a manuka honey eye drop?',
        a: `Quell lists manuka honey among its inactive ingredients, alongside emu oil and others. Its active ingredients are {actives}, and it’s sold as a preservative-free lubricating eye drop.`,
      },
      {
        q: 'How can I tell if an eye drop has preservatives?',
        a: `Look for a preservative-free statement on the box and read the inactive ingredients on the Drug Facts panel, where any preservative would be listed. A pharmacist can explain names you don’t recognize.`,
      },
    ],
  },
  {
    slug: 'reading-an-eye-drop-label-to-someone-over-the-phone',
    title: 'Reading an eye drop label to someone over the phone',
    description:
      'A relative calls and asks what the bottle says. Which parts of the Drug Facts panel to read aloud, in what order, and when to send them to a pharmacist.',
    category: 'label',
    addedOn: '2026-11-29',
    body: [
      {
        p: `When someone asks you to read an eye drop label over the phone, read the Drug Facts panel in order: the product name, active ingredients, Uses, Warnings, Directions and Other information. Read the words exactly, without summarizing, and have them repeat the directions back. If their question is about their own eyes rather than the label, send them to a pharmacist or eye doctor.`,
      },
      { h: 'Why this happens so often' },
      {
        p: `Small print on a small box is hard to read for many people, especially without their glasses or in poor light. So a parent calls a grown child, a spouse calls from the store, or a friend sends a photo and asks “what does it say?” Reading a label aloud sounds simple, but it’s easy to skip a line or paraphrase in a way that changes the meaning. A little structure helps.`,
      },
      { h: 'Read it in the label’s order' },
      {
        p: `Drug Facts panels follow the same order on every over-the-counter product, so you can move through them the same way each time:`,
      },
      {
        list: [
          `Active ingredients and Purpose: the ingredients that carry the product’s uses, and what each one is for.`,
          `Uses: what the product is meant to do.`,
          `Warnings: cautions, do-not-use lines, when to stop and ask a doctor, and keep-out-of-reach lines.`,
          `Directions: how much, how often, and where.`,
          `Other information: storage and appearance.`,
          `Inactive ingredients: everything else in the formula.`,
        ],
      },
      {
        p: `Our guide to [how to read an eye drop Drug Facts label](/guides/how-to-read-an-eye-drop-drug-facts-label) explains each section in more detail.`,
      },
      { h: 'Read the exact words' },
      {
        p: `Paraphrasing a label is where mistakes creep in. “Three times a day” and “up to three times a day” sound similar and aren’t the same. Read each line as printed, including numbers and units, and spell out any word the other person doesn’t catch. On Quell’s panel, for example, the directions read: {directions}. Read that whole line, not “a drop a few times a day.”`,
      },
      { h: 'Don’t skip the warnings' },
      {
        p: `When people are in a hurry, warnings are the section they skip. They matter most on the phone, because the other person can’t glance at them later. Quell’s caution reads: {warnings}. Its do-not-use line reads: {doNotUse}. And the stop-use rule says: {stopUse} If the person has an egg or bird allergy, stop there and suggest they talk to a doctor or pharmacist before using it.`,
      },
      { h: 'Have them repeat the directions back' },
      {
        p: `After you read the directions, ask the other person to say them back in their own words. It’s a quick way to catch a misunderstanding about how many drops, how often or which eye. If they say something different from the label, read it again. If they want to use the drop differently from the directions, that’s a question for a pharmacist, not something to decide on the call.`,
      },
      { h: 'Storage and appearance lines' },
      {
        p: `The Other information section is easy to overlook but useful on the phone, especially if the person is worried something is wrong with their bottle. Quell’s reads: {milky}. And: {storage}. A milky look is normal for this product; a change in color is covered by the do-not-use line.`,
      },
      { h: 'What not to answer on the call' },
      {
        p: `You’re reading the label, not giving medical advice. Some questions go beyond what the panel says:`,
      },
      {
        list: [
          `Can I use it with my contact lenses? The label doesn’t cover it; ask an eye doctor.`,
          `Can I use it with my other eye drops or medicines? Ask a pharmacist.`,
          `Can I put it in my grandchild’s eyes? The label gives no directions for children; ask the child’s doctor.`,
          `My eye hurts, or I can’t see well. That’s a reason to call a doctor, not to read more of the label.`,
        ],
      },
      { h: 'Easier ways than reading aloud' },
      {
        list: [
          `Ask them to send a photo of the panel, and read it on your larger screen.`,
          `Send them the link to the [Drug Facts page](/drug-facts), which shows Quell’s whole panel in a size they can zoom.`,
          `Write the directions on a card in large print for them to keep with the bottle.`,
          `Suggest a call to a pharmacist, who can read and explain the label at the same time.`,
        ],
      },
      {
        p: `If the label is too small for them to read at all, [eye drop label too small to read?](/guides/eye-drop-label-too-small-to-read) has more ideas. For questions about an order rather than the label, they can call {phone} ({hours}).`,
      },
    ],
    faq: [
      {
        q: 'What should I read first on an eye drop label?',
        a: `Start with the active ingredients and Uses, then the Warnings and Directions. Reading in the label’s own order makes it less likely you’ll skip a line.`,
      },
      {
        q: 'How do I explain eye drop directions to an elderly parent over the phone?',
        a: `Read the directions word for word, then ask them to repeat them back. Writing the directions on a large-print card to keep with the bottle helps after the call.`,
      },
      {
        q: 'Can I tell my mom if her eye drops are okay to use with her other drops?',
        a: `That’s beyond what the label covers. Read her the label, then suggest she ask her pharmacist or eye doctor about using it with other drops.`,
      },
    ],
  },
  {
    slug: 'dry-eyes-singing-in-a-holiday-choir',
    title: 'Dry eyes singing in a holiday choir',
    description:
      'Long December rehearsals, small print in the score, a heated sanctuary and bright lights on the risers: why choir singers get dry eyes, and what helps.',
    category: 'seasonal',
    addedOn: '2026-11-29',
    body: [
      {
        p: `Choir singers get dry eyes in December because holiday rehearsals run long and often, in heated churches, schools and halls, with eyes locked on small print in the score and then on the director. Concerts add bright lights on the risers. Hold the music at eye level, look up at the director between phrases, sit away from heat vents, and use a lubricating drop as labeled before rehearsal.`,
      },
      { h: 'Why December is the hardest month for singers’ eyes' },
      {
        p: `Most choirs have their busiest season in December. A community chorus may add extra rehearsals for a holiday concert, a church choir sings at more services than usual, and a school or college ensemble crams in dress rehearsals before break. All of that happens indoors in the heart of heating season. Rehearsal rooms and sanctuaries are often heated for a big group, then kept warm through a long evening, and warming winter air lowers its humidity. Add hours of reading music, and your eyes get little rest.`,
      },
      { h: 'Reading the score' },
      {
        p: `Choral music packs a lot onto the page: notes, words, dynamics and the director’s markings in pencil. Following your part means steady, close reading, and people blink less when they concentrate like that. Some habits that help:`,
      },
      {
        list: [
          `Hold your folder up at about chin height, so you can see the music and the director with a small shift of the eyes.`,
          `Blink deliberately at rests and page turns.`,
          `Make your pencil markings dark and clear, so you aren’t squinting to read them.`,
          `If you read music on a tablet, lower the brightness to match the room.`,
          `Bring the glasses you use for close reading if the print is small.`,
        ],
      },
      { h: 'Watching the director' },
      {
        p: `Good choir singers keep their eyes on the conductor, which is a different kind of focus: a steady gaze at one person for long stretches. Let your eyes move between the director and the music rather than staring at either, and take a full blink whenever the director stops to work on a section. During notes to other sections, look away toward the back of the room for a moment.`,
      },
      { h: 'The rehearsal room and the sanctuary' },
      {
        p: `Where you stand or sit makes a difference. Heating vents, radiators and space heaters are often near the edges of a choir loft or along the walls of a rehearsal room.`,
      },
      {
        list: [
          `Notice where the warm air comes from and ask to stand a row away from it if you can.`,
          `Keep a sweater handy rather than standing next to the heat to stay warm.`,
          `If a ceiling fan runs in winter to push warm air down, ask whether it can be turned off or slowed.`,
          `Step into a cooler hallway during the break.`,
        ],
      },
      { h: 'Concert lights on the risers' },
      {
        p: `On concert night, stage lights or bright sanctuary lighting shine on the choir from the front and above. Light that bright makes people squint, and lights also add warmth on the risers. Look at the director rather than into the lights, and don’t keep your eyes fixed on one bright spot during long sustained notes. If candles are part of the service, stand clear of the smoke; smoke in the eyes isn’t something a lubricating drop is meant for, and soreness that lasts after you leave is for a doctor.`,
      },
      { h: 'Makeup, watery eyes and concert dress' },
      {
        p: `Many choirs ask for a performance look on concert night. If you wear eye makeup, keep liner away from the waterline, choose waterproof mascara if your eyes tend to water under lights, and take it off fully before bed. Don’t share eye makeup in the dressing room. A clean tissue in your folder pocket lets you blot a watery eye without rubbing.`,
      },
      { h: 'Using a drop around rehearsals' },
      {
        p: `If you use a lubricating drop, put it in before rehearsal or during the break, not while you’re singing. Wash your hands first, since you’ve been handling music, folders and a shared pencil. Quell is an over-the-counter lubricating eye drop, designed to reinforce the tear film’s oil layer to help reduce moisture loss. Its Uses line reads: {uses}. The directions are: {directions}. The panel also says: {tip}.`,
      },
      {
        p: `Each bottle is {size}, small enough for a folder pocket or a concert bag. The storage line is: {storage}, so don’t leave it in a car through a long evening concert in December. Read the caution, too: {warnings}. The whole panel is on the [Drug Facts page](/drug-facts).`,
      },
      { h: 'A gift for a fellow singer' },
      {
        p: `A small, practical gift for a choir friend who complains about dry eyes after rehearsal can be welcome, but suggest they read the label first, particularly the egg and bird caution. Quell ships anywhere in the US with guest checkout; shipping is {shipping}, and {freeBottles} or more bottles ship free. No delivery date is promised, so don’t count on it arriving before a particular concert. More ideas are in [gifts and the holidays](/guides/topic/seasonal) and [Christmas gifts for a musician](/guides/christmas-gifts-for-a-musician).`,
      },
      { h: 'When to see an eye doctor' },
      {
        p: `If your eyes stay dry after the season ends, or reading music gets harder, an optometrist or ophthalmologist can find the cause and decide what to do. Trouble seeing the score clearly may simply mean it’s time for an eye exam. The label says: {stopUse} Accompanists have their own guide: [dry eyes for pianists and church musicians](/guides/dry-eyes-for-pianists-and-church-musicians).`,
      },
    ],
    faq: [
      {
        q: 'Why do my eyes get dry at choir rehearsal?',
        a: `You read small print in the score and watch the director for long stretches, which slows blinking, usually in a room heated for a crowd. December rehearsals run long and often, so it adds up.`,
      },
      {
        q: 'How should I hold my music so my eyes don’t get tired?',
        a: `Hold the folder at about chin height so you can see the music and the director with a small shift of your eyes. Blink at rests and page turns.`,
      },
      {
        q: 'Can I use eye drops before a choir concert?',
        a: `Yes, if your drop’s label allows it at that time of day. Put it in before you go on, with clean hands, rather than on the risers.`,
      },
    ],
  },
  {
    slug: 'dry-eyes-using-a-snowblower',
    title: 'Dry eyes using a snowblower',
    description:
      'Cold wind, snow blowing back into your face, engine exhaust and glare: why clearing the driveway with a snowblower dries your eyes, and what helps.',
    category: 'seasonal',
    addedOn: '2026-11-29',
    body: [
      {
        p: `A snowblower dries your eyes because you spend half an hour or more in cold, moving air, with fine snow often blowing back into your face, engine exhaust nearby and glare off fresh snow. Wear wraparound glasses or goggles, aim the chute so the wind carries snow away from you, take short breaks with your back to the wind, and use a lubricating drop as labeled once you’re back inside.`,
      },
      { h: 'What clearing snow does to your eyes' },
      {
        p: `Cold air holds very little moisture, and wind moves it across the surface of your eyes quickly. When you run a snowblower, you’re walking slowly behind a machine that throws snow into the air, often on the windiest mornings, after a storm. You squint to see the edge of the driveway, and you may be out there for a while if the snow is deep. When you come in, the furnace’s warm, dry air finishes the job.`,
      },
      { h: 'Snow blowing back at you' },
      {
        p: `Anyone who has cleared a driveway on a gusty day knows the moment when the wind catches the plume and throws it straight back into your face. Fine, powdery snow gets into your eyes, under your hood and down your collar. A few ways to keep it off:`,
      },
      {
        list: [
          `Check the wind direction before you start, and plan your passes so the chute throws downwind.`,
          `Adjust the chute and deflector as you turn, rather than walking into your own spray.`,
          `On very windy days, take narrower passes and shorter runs.`,
          `Wear wraparound sunglasses or ski goggles that cover the sides of your eyes.`,
        ],
      },
      {
        p: `Follow your machine’s manual for how to clear a clogged chute and anything else about running it. If ice chips, grit or debris thrown by the machine get into your eye, don’t rub it. Rinse with clean water if you can, and see an eye doctor or urgent care if it doesn’t clear quickly or your eye hurts.`,
      },
      { h: 'Exhaust and fumes' },
      {
        p: `Gas snowblowers put out exhaust close to where you’re standing, and on a still, cold morning it can hang in the air. Fumes can make eyes sting and water. Start and warm up the machine outside, not in a closed garage, keep moving so you aren’t standing in a cloud of exhaust, and step away into fresh air if your eyes start to burn. If irritation lasts after you’ve come inside, have it looked at.`,
      },
      { h: 'Glare after the storm' },
      {
        p: `The clear, sunny morning after a snowfall is often when everyone heads out to clear their driveways. Fresh snow reflects sunlight strongly, and squinting into it for half an hour leaves eyes tired. Tinted goggles or wraparound sunglasses help with glare and wind together. If you’re clearing in the dark before work, a headlamp or porch light helps you see the edge of the drive without straining.`,
      },
      { h: 'Coming back inside' },
      {
        list: [
          `Take off goggles or glasses and let them warm up before you wipe them, so they don’t fog and smear.`,
          `Don’t sit right in front of a heating vent or a fireplace to warm up your face.`,
          `Give your eyes a few slow, full blinks and a few minutes before reaching for a screen.`,
          `If you use a humidifier, the morning after a storm is a good time to run it.`,
        ],
      },
      {
        p: `For shoveling by hand, see [dry eyes when shoveling snow](/guides/dry-eyes-when-shoveling-snow); for cold wind in general, [how to protect your eyes from cold wind](/guides/how-to-protect-your-eyes-from-cold-wind).`,
      },
      { h: 'Snowblowing for a neighbor or a relative' },
      {
        p: `Many people clear more than their own driveway: an older parent’s, a neighbor’s, the sidewalk in front of a church or a shop. Those extra passes double the time your eyes spend in the cold wind. Take a warm-up break inside between driveways, and keep your goggles on for the whole job, not just the first stretch.`,
      },
      { h: 'Using Quell after a cold morning' },
      {
        p: `Quell is an over-the-counter lubricating eye drop, designed to reinforce the tear film’s oil layer to help reduce moisture loss. The Drug Facts panel gives its Uses as: {uses}. The directions are: {directions}. Wash your hands first, especially after handling a gas can or the machine’s controls; the panel also says: {tip}.`,
      },
      {
        p: `Don’t keep your eye drops in the garage with the snowblower. The label says: {storage}, and an unheated garage in January can be far colder. A drawer indoors is better. The caution line reads: {warnings}. The full panel is on the [Drug Facts page](/drug-facts), and you can [order Quell](/#buy) with guest checkout; no delivery date is promised, so order before a storm rather than after.`,
      },
      { h: 'When to see an eye doctor' },
      {
        p: `Eyes that sting for a few minutes after a cold morning outside usually settle. If they stay dry for days, hurt, or your vision changes, or if something got into your eye and it still feels like it’s there, see an optometrist, ophthalmologist or urgent care. The label is clear: {stopUse} Our [list of symptoms that need a doctor](/guides/eye-symptoms-that-need-a-doctor) covers the warning signs.`,
      },
    ],
    faq: [
      {
        q: 'Why do my eyes water when I use a snowblower?',
        a: `Cold wind and fine snow blowing back toward your face dry the surface of the eye, and eyes often water in response. Exhaust from a gas engine can make them sting too.`,
      },
      {
        q: 'How do I keep snow from blowing in my face with a snowblower?',
        a: `Check the wind before you start and plan your passes so the chute throws downwind. Adjust the chute as you turn, and wear wraparound glasses or goggles.`,
      },
      {
        q: 'Can I keep eye drops in the garage in winter?',
        a: `It’s better not to. The label gives a storage range, and an unheated garage in winter can fall well below it. Keep the bottle indoors.`,
      },
    ],
  },
  {
    slug: 'is-there-fish-oil-or-omega-3-in-quell',
    title: 'Is there fish oil or omega-3 in Quell eye drops?',
    description:
      'Quell’s label lists two oils, and neither is fish oil. Which oils are in the formula, what the label says about them, and where omega-3 questions belong.',
    category: 'formula',
    addedOn: '2026-11-29',
    body: [
      {
        p: `No. Quell’s Drug Facts panel doesn’t list fish oil or any ingredient named as omega-3. The formula has two oils: light mineral oil, one of its three active ingredients, and emu oil, one of its inactive ingredients. If you’re asking because you take fish oil capsules or want to avoid fish, read the full ingredient list, and take supplement questions to your doctor or pharmacist.`,
      },
      { h: 'The two oils on Quell’s label' },
      {
        p: `Quell is an oil-containing lubricating eye drop, which is why people wonder what kind of oil is in it. The label answers by name. The active ingredients are {actives}, so one of the three actives is {mineralOil}. The inactive ingredients are {inactives}. Emu oil is the only other oil in that list. There’s no fish oil, krill oil, flaxseed oil or castor oil among them, and no ingredient on the panel is described as omega-3.`,
      },
      {
        p: `Our guide to [emu oil and light mineral oil in Quell](/guides/emu-oil-and-light-mineral-oil-in-quell) explains how the two oils relate and why one is an active ingredient and the other isn’t.`,
      },
      { h: 'Why people expect fish oil in a dry eye product' },
      {
        p: `Fish oil and omega-3 capsules are sold widely, and their packaging often mentions the eyes. So when someone sees “oil” in the description of an eye drop, it’s natural to assume it’s the same thing. It isn’t. A capsule is swallowed; an eye drop goes on the surface of the eye and works where it lands. Quell is designed to reinforce the tear film’s oil layer to help reduce moisture loss, and it does that with the oils listed on its own label, not with anything you’d find in a supplement bottle.`,
      },
      { h: 'Where emu oil comes from' },
      {
        p: `Emu oil comes from the emu, a large bird. That makes it an animal-derived oil, but not a fish or seafood product. The side of the Quell carton carries an emu oil panel, which reads: {emuOil} You can see more of what the carton says in [what the emu oil panel on the Quell box says](/guides/what-the-emu-oil-panel-on-the-quell-box-says).`,
      },
      { h: 'What about fatty acids?' },
      {
        p: `Quell’s science copy talks about fatty acids, which can sound like omega-3 by another name. Fatty acids are a broad family of compounds found in many oils and fats, from plants and animals alike. The copy refers to the natural ingredients in the formula, such as emu oil, not to fish oil. The Drug Facts panel itself doesn’t name any fatty acid. [Fatty acids and antioxidants in Quell](/guides/fatty-acids-and-antioxidants-in-quell) covers that copy and what it refers to.`,
      },
      { h: 'If you avoid fish or seafood' },
      {
        list: [
          `Read the full inactive ingredient list on the [Drug Facts page](/drug-facts) before you buy; it’s the complete list.`,
          `No ingredient on Quell’s label is a fish or seafood product.`,
          `The label does carry a different caution, because of the emu oil: {warnings}.`,
          `If you have a serious allergy of any kind, show the full label to your doctor or pharmacist before using a new product.`,
        ],
      },
      { h: 'Fish oil capsules and eye drops' },
      {
        p: `Quell’s label doesn’t say anything about supplements, fish oil or otherwise, and this site won’t say whether a supplement helps your eyes. If you’re deciding whether to take one, or whether it fits with what you already take, that’s a question for your doctor or pharmacist. What the label does give you is how to use the drop itself: {directions}.`,
      },
      { h: 'Other oils people ask about' },
      {
        list: [
          `Castor oil: not on Quell’s label.`,
          `Flaxseed or other plant seed oils: not on the label either. [Are there plant oils in Quell?](/guides/are-there-plant-oils-in-quell) looks at the plant ingredients that are listed.`,
          `Lanolin: not listed; see [does Quell contain lanolin?](/guides/does-quell-contain-lanolin).`,
          `Light mineral oil: listed, as an active ingredient.`,
          `Emu oil: listed, as an inactive ingredient.`,
        ],
      },
      { h: 'Why the drop looks milky' },
      {
        p: `People sometimes notice the color and wonder whether it comes from fish oil. The label explains the look: {milky}. And the site adds: {appearance} The milky look comes from the formula as a whole, oils included; it isn’t a sign of fish oil or of a problem. The panel’s own color rule is: {doNotUse}.`,
      },
      { h: 'Using Quell' },
      {
        p: `Before your first drop, read this line from the panel: {tip}. Store the bottle as the label says: {storage}. Each bottle holds {size}, and you can [order with guest checkout](/#buy). If your eyes stay dry, hurt, or your vision changes, see an optometrist or ophthalmologist, who can find the cause and decide what to do. The label says: {stopUse}`,
      },
    ],
    faq: [
      {
        q: 'Does Quell contain fish oil?',
        a: `No. Fish oil isn’t on Quell’s Drug Facts panel. The two oils it lists are light mineral oil, an active ingredient, and emu oil, an inactive ingredient.`,
      },
      {
        q: 'Are there omega-3s in Quell eye drops?',
        a: `No ingredient on Quell’s label is named or described as omega-3. The science copy mentions fatty acids, which refers to its natural ingredients such as emu oil, not fish oil.`,
      },
      {
        q: 'Is emu oil a fish oil?',
        a: `No. Emu oil comes from the emu, a large bird, so it’s animal-derived but not from fish or seafood. Quell’s label carries a caution for people with egg or bird allergies because of it.`,
      },
      {
        q: 'Can I use Quell if I take fish oil supplements?',
        a: `Quell’s label doesn’t mention supplements. Ask your doctor or pharmacist about the supplements you take, and use the drop as its label directs.`,
      },
    ],
  },
]
