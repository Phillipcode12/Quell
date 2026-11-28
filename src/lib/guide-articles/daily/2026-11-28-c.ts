import type { Guide } from '@/lib/guide-types'
export const DAILY_20261128_C: Guide[] = [
  /*
   * Sources fetched 2026-11-28 for dry-eye-relief-alvin-tx:
   * - NOAA Regional Climate Centers ACIS (data.rcc-acis.org), 1991–2020 monthly
   *   normals for ALVIN, TX (GHCN USC00410204, cooperative station in Alvin),
   *   elev 28 ft; raw JSON at .daily-job/acis1128/USC00410204.json
   *   (normal highs: Jan 63.3 F, Feb 66.7, Jun 89.0, Jul 90.9, Aug 91.1, Sep 88.5,
   *   Dec 64.7; normal lows: Jan 43.5, Feb 47.7, Jul 74.0, Aug 74.0, Dec 45.2;
   *   precipitation: Jun 5.98, Aug 5.60, Sep 5.37, Oct 5.34, Jan 4.87, Feb 2.98,
   *   Mar 3.08; twelve months sum to 55.07 in; Nov–May 28.58 in, Jun–Oct 26.49 in;
   *   snowfall normals 0.0, left out of the text)
   * No humidity or wind figures: the station is not in relhum23.txt or wndspd23.txt.
   */
  {
    slug: 'dry-eye-relief-alvin-tx',
    title: 'Dry eye relief in Alvin, Texas',
    description:
      'Alvin gets about 55 inches of rain a year, spread across every month. NOAA’s numbers for the town’s own station, and dry eye relief indoors and out.',
    category: 'local',
    addedOn: '2026-11-28',
    body: [
      {
        p: `Dry eye relief in Alvin starts indoors. NOAA’s normals for the Alvin station show rain in every month and summer highs near 91°F, so most dry, scratchy eyes here come from air conditioning, truck vents and screens rather than dry weather. Aim vents away from your face, blink fully at screens, and use a lubricating drop as its label directs. An eye doctor can find the cause and decide what to do.`,
      },
      { h: 'The Alvin station and its numbers' },
      {
        p: `Plenty of towns borrow their weather from an airport miles away. Alvin has a NOAA cooperative station of its own, at about 28 feet above sea level, and its 1991–2020 climate normals (the figures the National Weather Service publishes through NOWData) describe the town directly:`,
      },
      {
        list: [
          `The twelve monthly normals add up to about 55.1 inches of precipitation.`,
          `June is the wettest month at 5.98 inches, followed by August (5.60), September (5.37) and October (5.34).`,
          `February is the driest at 2.98 inches, with March close behind at 3.08.`,
          `Normal highs run from 63.3°F in January to 91.1°F in August.`,
          `Normal lows run from 43.5°F in January to 74.0°F in July and August.`,
        ],
      },
      {
        p: `NOAA’s published humidity and wind tables don’t include this station, so this guide gives no humidity percentage or wind figure for Alvin.`,
      },
      { h: 'Why are my eyes dry in Alvin when it’s so humid?' },
      {
        p: `Because your eyes spend most of the year in air that has been dried on purpose. Many Texas towns have an obvious wet half and dry half. Alvin’s numbers don’t: November through May brings about 28.6 inches, June through October about 26.5, and no month falls under about 3 inches. Outdoor air is rarely the thing that dries you out here. The air conditioner is.`,
      },
      {
        p: `An air conditioner cools air by pulling water out of it, and the room air it sends back is drier than the air outside. The tear film, the thin coat of oil, water and mucus that each blink spreads across the eye, loses its water layer faster in that air, especially when a vent or fan keeps it moving across your face. That is why eyes can feel gritty by late afternoon on a muggy day, after hours in an office, a classroom or a cab with the air on high.`,
      },
      { h: 'Warm nights and the bedroom fan' },
      {
        p: `The lows tell a second story. In July and August the normal low is 74.0°F, so the air conditioning rarely gets a night off from May into October. A bedroom that runs cold and dry for eight hours, with a ceiling fan spinning above the pillow, is a common reason people wake up with eyes that feel stuck or sandy. A few changes help:`,
      },
      {
        list: [
          `Turn the ceiling fan down a notch, or switch it off once the room is cool.`,
          `Close or redirect a supply vent that blows toward the bed.`,
          `Set the thermostat a degree or two warmer at night so the system cycles less.`,
          `Keep the phone out of bed; a bright screen in a dark room keeps you staring and blinking less.`,
        ],
      },
      {
        p: `Our guide to [dry eyes with a ceiling fan running](/guides/dry-eyes-with-a-ceiling-fan-in-winter) is written for winter, but the airflow advice works just as well in a Gulf Coast August.`,
      },
      { h: 'Yard work, mowing and the drive home' },
      {
        p: `With highs at or above 88°F from June through September, a lot of yard work here happens early in the morning or near dusk. Mowers and string trimmers throw grass, grit and dust, and wind across an open lot dries the eye’s surface even in humid air. Wraparound sunglasses cut sun and wind together. If something actually gets into your eye, such as a seed, a sliver of grass, or grit that won’t blink out, that is a job for an eye doctor or urgent care, not a lubricating drop.`,
      },
      {
        p: `Then comes the truck. After an hour outside, the first thing most people do is turn the air to maximum with the center vents pointed at their face. Point the vents at your chest or the ceiling instead, use recirculate once the cab cools, and drop the fan a step on the drive toward Pearland, League City or Houston. If you work up the road, our [Pearland guide](/guides/dry-eye-relief-pearland-tx) and [Houston guide](/guides/dry-eye-relief-houston-tx) look at those places’ own stations and routines.`,
      },
      { h: 'Winter’s short heating season' },
      {
        p: `December through February are the only months with normal lows in the 40s: 45.2°F in December, 43.5°F in January and 47.7°F in February. That is enough to run the heat on cold mornings and evenings. Heated air holds less moisture relative to its temperature, so the first chilly week can bring a burst of dry, tight-feeling eyes in a house that felt fine all summer. Keep a space heater aimed at your feet rather than your face, and don’t sit with a floor register blowing up at you. [Dry eyes from a space heater](/guides/dry-eyes-from-a-space-heater) covers the details.`,
      },
      { h: 'Screens on wet afternoons' },
      {
        p: `June’s rain, and the thunderstorms that tend to arrive in the afternoon heat, push a lot of life indoors: homework, gaming, streaming, work email. People blink less often while they look at a screen, and a half-finished blink doesn’t spread the tear film all the way. Every so often, look across the room and close your eyes fully for a second. Keep the monitor a little below eye level, so your lids cover more of the eye. [Screens and your tear film](/guides/screens-and-your-tear-film) explains why that helps.`,
      },
      { h: 'What Quell’s label says' },
      {
        p: `Quell is a lubricating eye drop designed to reinforce the tear film’s oil layer to help reduce moisture loss. The Uses line on its Drug Facts panel reads: {uses}. {directions}. It also says: {tip}.`,
      },
      {
        p: `The caution reads: {warnings}. Under “Do not use,” it says: {doNotUse}. For storage: {storage}. An August afternoon in a closed truck can climb well past that upper limit, so carry the bottle in a bag you bring inside rather than leaving it on the dash. Read the whole panel on our [Drug Facts page](/drug-facts).`,
      },
      { h: 'Ordering Quell to Alvin' },
      {
        p: `Orders ship from Brentwood, Tennessee, to Alvin and every other US address. You check out as a guest, shipping is {shipping}, and orders of {freeBottles} or more bottles ship free. A shipping email with tracking follows when the box leaves; no delivery date is promised. Refunds: {returns}, within {returnDays} days of delivery. The [Alvin page](/eye-drops/alvin-tx) and the [Texas page](/eye-drops/state/texas) have the local ordering details.`,
      },
      { h: 'When to see an eye doctor' },
      {
        p: `Drops and better vents help with ordinary dryness. They aren’t meant for everything. The label says: {stopUse} Pain, a change in how you see, or dryness that keeps coming back week after week deserves an exam; an eye doctor can find the cause and decide what to do. [Eye symptoms that need a doctor](/guides/eye-symptoms-that-need-a-doctor) lists the signs that shouldn’t wait.`,
      },
    ],
    faq: [
      {
        q: 'What is the wettest month in Alvin, Texas?',
        a: 'June, at 5.98 inches in NOAA’s 1991–2020 normals for the Alvin station. August, September and October each bring more than 5.3 inches, and February is the driest month at 2.98.',
      },
      {
        q: 'How cold does Alvin get in the winter?',
        a: 'Not very. The Alvin station’s normal low is 43.5°F in January, its coldest month, with a normal high of 63.3°F. Lows stay in the 40s from December through February.',
      },
      {
        q: 'Why do my eyes feel dry in Alvin when the air is humid?',
        a: 'Most of the dryness is indoors. Air conditioning pulls moisture out of the air it cools, and vents and fans push that drier air across your eyes, which speeds evaporation from the tear film.',
      },
      {
        q: 'Does Quell ship to Alvin, Texas?',
        a: 'Yes. Quell ships from Brentwood, Tennessee, to Alvin and every other US address, with guest checkout and a tracking email when the order leaves. No delivery date is promised.',
      },
    ],
  },
  /*
   * Sources fetched 2026-11-28 for dry-eye-relief-fort-pierce-fl:
   * - NOAA Regional Climate Centers ACIS (data.rcc-acis.org), 1991–2020 monthly
   *   normals for FORT PIERCE ST LUCIE COUNTY INTL AP, FL (GHCN USW00012895),
   *   elev 19 ft; raw JSON at .daily-job/acis1128/USW00012895.json
   *   (normal highs: Jan 73.4 F, Feb 75.7, Mar 78.3, Jul 90.3, Aug 90.2, Nov 79.2,
   *   Dec 75.4; normal lows: Jan 51.2, Feb 53.9, Jun 71.3, Jul 72.6, Aug 72.9,
   *   Sep 72.6, Nov 60.6, Dec 55.7; precipitation: Aug 6.94, Jun 6.69, Sep 6.27,
   *   Jul 5.85, Oct 5.25, Feb 2.17, Dec 2.33, Jan 2.82, Mar 2.88; twelve months sum
   *   to 51.17 in; Jun–Oct 31.00 in, Dec–Feb 7.32 in; snowfall missing)
   * - Same station as the Port St. Lucie guide (2026-11-12); this one is built on
   *   the day-night temperature gap and winter outdoor life instead of the dry
   *   season, sea breezes and drop technique.
   * No humidity or wind figures: the station is not in relhum23.txt or wndspd23.txt.
   */
  {
    slug: 'dry-eye-relief-fort-pierce-fl',
    title: 'Dry eye relief in Fort Pierce, Florida',
    description:
      'Fort Pierce’s winters bring 50s mornings, 70s afternoons and the year’s least rain. NOAA’s airport numbers and dry eye relief for each season.',
    category: 'local',
    addedOn: '2026-11-28',
    body: [
      {
        p: `Dry eye relief in Fort Pierce depends on the season. From December through February, NOAA’s airport normals show the year’s least rain and the widest gap between cool mornings and warm afternoons, the months people spend most time outdoors in sun and wind. From June through September, air conditioning does the drying. Shade your eyes, keep vents off your face, and use a lubricating drop as its label directs; an eye doctor can find the cause and decide what to do.`,
      },
      { h: 'Fort Pierce in NOAA’s numbers' },
      {
        p: `The figures below are NOAA’s 1991–2020 climate normals for St. Lucie County International Airport in Fort Pierce, about 19 feet above sea level, as published through the National Weather Service’s NOWData:`,
      },
      {
        list: [
          `About 51.2 inches of precipitation in a normal year.`,
          `June through October bring about 31.0 inches of it; December through February bring about 7.3.`,
          `August is the wettest month (6.94 inches) and February the driest (2.17).`,
          `Normal highs run from 73.4°F in January to 90.3°F in July.`,
          `Normal lows run from 51.2°F in January to 72.9°F in August.`,
        ],
      },
      {
        p: `NOAA’s published humidity and wind tables don’t include this airport, so this guide leaves those numbers out. Our [Port St. Lucie guide](/guides/dry-eye-relief-port-st-lucie-fl) uses the same station and goes into the dry season and the sea breeze; this one looks at the daily temperature swing and how life here moves between indoors and out.`,
      },
      { h: 'Cool mornings, warm afternoons' },
      {
        p: `In January the normal high and low sit about 22 degrees apart, the widest gap of the year. In September they are about 15 apart. That January spread is what makes winter feel so different here: a morning in the low 50s, a sweater by the door, then an afternoon in the 70s with the sun high and bright.`,
      },
      {
        p: `Your eyes notice the switching. A house with the windows open in the morning, the car heater on for the first errand, the air conditioning back on by two o’clock: each change brings different air across the eye’s surface, and cool, dry winter air plus a fan or a vent speeds evaporation from the tear film. A few habits make the swings easier:`,
      },
      {
        list: [
          `On cool mornings, run the car heater at the floor and windshield rather than the dash vents.`,
          `When the afternoon air conditioning comes on, aim the vents away from where you sit.`,
          `Keep sunglasses in the car and by the door; winter sun is low enough to shine straight into the eyes on a morning drive.`,
        ],
      },
      { h: 'Winter is outdoor season' },
      {
        p: `The dry, mild months are when Fort Pierce lives outside. Fishing from a bridge or a boat, a long walk on the beach, a round of golf, a morning at the farmers market: all of them mean hours of bright sky, reflected glare off water and sand, and steady wind. Wind and sun are two of the plainest reasons eyes feel dry and gritty by evening, even in Florida.`,
      },
      {
        list: [
          `Wraparound sunglasses block wind from the sides as well as glare from the front.`,
          `A brimmed hat helps with the overhead sun at midday.`,
          `On a boat, sit behind the windshield or out of the spray when you can.`,
          `Take a few slow, complete blinks every so often; people squint and half-blink in bright light.`,
        ],
      },
      {
        p: `Sand, salt spray or a fish scale that gets into the eye and won’t blink out is a different matter from dryness. Don’t reach for a lubricating drop; see an eye doctor or urgent care.`,
      },
      { h: 'Coming down for the winter' },
      {
        p: `Plenty of winter residents arrive from places where the furnace has been running since October. Swapping a heated house up north for a breezy Florida condo changes the air your eyes live in from one week to the next, and a long drive or flight down adds its own dryness. Pack your drops where you can reach them rather than in a trunk or checked bag, and keep the bottle within its storage range on the way. [Snowbird travel with eye drops](/guides/snowbird-travel-with-eye-drops) covers the trip itself.`,
      },
      { h: 'June to September: air-conditioning months' },
      {
        p: `Once normal lows settle above 71°F in June, most homes, offices and cars here run cooled air day and night until fall. The rain is outside; the dry air is inside. Cooled air leaves rooms drier than the muggy air outdoors, and a supply vent over a desk or a ceiling fan over a bed keeps it moving across your face for hours. Redirect the vents, slow the fan, and give your eyes a break from the screen every so often. If you spend long shifts in a cold store, clinic or office, a small bottle in a bag means you don’t have to wait until you get home.`,
      },
      { h: 'Quell’s label, in its own words' },
      {
        p: `Quell is a lubricating eye drop designed to reinforce the tear film’s oil layer to help reduce moisture loss. What the panel says it is for: {uses}. How to use it: {directions}. And one rule for the bottle: {tip}.`,
      },
      {
        p: `The panel’s caution reads: {warnings}. Its storage line: {storage}. A car parked in a Fort Pierce lot in July or August gets far hotter than the 90°F air outside, so keep the bottle with you rather than in the glove box. The rest of the panel is on our [Drug Facts page](/drug-facts).`,
      },
      { h: 'Getting Quell in Fort Pierce' },
      {
        p: `We ship from Brentwood, Tennessee, to Fort Pierce, Port St. Lucie, Vero Beach and every other US address. Checkout is as a guest; shipping is {shipping}, and orders of {freeBottles} or more bottles ship free. You get a tracking email when the box leaves, and no delivery date is promised. Unopened bottles: {returns}. See the [Fort Pierce page](/eye-drops/fort-pierce-fl) and the [Florida page](/eye-drops/state/florida).`,
      },
      { h: 'When to call an eye doctor' },
      {
        p: `If your eyes stay uncomfortable after you’ve dealt with the sun, the wind and the vents, book an exam. The label is specific about when to stop: {stopUse} [Eye symptoms that need a doctor](/guides/eye-symptoms-that-need-a-doctor) describes which signs shouldn’t wait for a routine appointment.`,
      },
    ],
    faq: [
      {
        q: 'What is the driest month in Fort Pierce, Florida?',
        a: 'February, at 2.17 inches in NOAA’s 1991–2020 normals for St. Lucie County International Airport. December (2.33) and January (2.82) are close behind, and August is the wettest month at 6.94 inches.',
      },
      {
        q: 'How cold does Fort Pierce get in January?',
        a: 'The airport’s normal January low is 51.2°F and its normal high is 73.4°F. That roughly 22-degree gap is the widest of the year, so cool mornings often turn into warm afternoons.',
      },
      {
        q: 'Why do my eyes feel dry in Fort Pierce in the winter?',
        a: 'Winter brings the year’s least rain, plenty of sun and wind on the water and beach, and quick switches between open windows, car heaters and air conditioning. Wind, glare and moving air all speed evaporation from the tear film.',
      },
      {
        q: 'Does Quell deliver to Fort Pierce, Florida?',
        a: 'Yes. Quell ships from Brentwood, Tennessee, to Fort Pierce and every other US address. Checkout is as a guest, a tracking email follows when the order ships, and no delivery date is promised.',
      },
    ],
  },
  /*
   * Sources fetched 2026-11-28 for dry-eye-relief-oceanside-ca:
   * - NOAA Regional Climate Centers ACIS (data.rcc-acis.org), 1991–2020 monthly
   *   normals for OCEANSIDE MUNICIPAL AP, CA (GHCN USW00053121), elev 30 ft; raw
   *   JSON at .daily-job/acis1128/USW00053121.json
   *   (normal highs: Jan 66.7 F, Feb 66.0, Mar 66.3, Jul 76.5, Aug 78.3, Sep 77.8,
   *   Nov 70.9, Dec 66.1; normal lows: Jan 40.5, Feb 42.1, Jul 62.1, Aug 62.1,
   *   Nov 43.8, Dec 39.8; precipitation: Feb 2.90, Jan 2.37, Dec 1.98, Jun 0.11,
   *   Jul 0.05, Aug 0.04, Sep 0.13; twelve months sum to 11.86 in; Dec–Feb 7.25 in;
   *   Jun–Sep 0.33 in; high-low gap Nov 27.1, Dec 26.3, Jan 26.2, Jul 14.4;
   *   snowfall missing)
   * - Neighbors with guides: Carlsbad (McClellan-Palomar station, built on the
   *   long dry season and glare), Escondido. This one is built on cold winter
   *   nights and the late-fall temperature swing.
   * No humidity or wind figures: the station is not in relhum23.txt or wndspd23.txt.
   */
  {
    slug: 'dry-eye-relief-oceanside-ca',
    title: 'Dry eye relief in Oceanside, California',
    description:
      'Oceanside’s winter nights drop near 40°F, and summer brings almost no rain. NOAA’s airport normals and dry eye relief for a beach town’s year.',
    category: 'local',
    addedOn: '2026-11-28',
    body: [
      {
        p: `Dry eye relief in Oceanside means planning for cold nights as much as sunny days. NOAA’s normals for the city’s airport show December lows near 40°F, so heaters run more than people expect, and June through September add up to about a third of an inch of rain. Keep heat and fans off your face, shade your eyes at the beach, and use a lubricating drop as its label directs. Finding the cause and deciding what to do belong to an eye doctor.`,
      },
      { h: 'Oceanside Municipal Airport, by the numbers' },
      {
        p: `NOAA’s 1991–2020 climate normals for Oceanside Municipal Airport, about 30 feet above sea level, are the same figures the National Weather Service publishes through NOWData. They describe a mild year with two sharp edges:`,
      },
      {
        list: [
          `About 11.9 inches of precipitation in a normal year, roughly 7.3 of it from December through February.`,
          `February is the wettest month at 2.90 inches; August is the driest at 0.04.`,
          `June, July, August and September together bring about 0.33 inches.`,
          `Normal highs stay between 66.0°F (February) and 78.3°F (August).`,
          `Normal lows fall to 39.8°F in December and 40.5°F in January, and peak at 62.1°F in July and August.`,
        ],
      },
      {
        p: `The airport isn’t in NOAA’s published humidity and wind tables, so this guide gives neither number.`,
      },
      { h: 'Why do my eyes feel dry on winter mornings?' },
      {
        p: `Because the house has been heated against a night near 40°F. Oceanside’s winter days are pleasant, but the normal December low of 39.8°F is colder than many visitors would guess, and plenty of homes near the coast were built for mild weather, with wall heaters, older furnaces or a space heater carried from room to room. Warming cold air without adding moisture leaves it drier, and a heater blowing across the bed or the couch dries the eye’s surface faster.`,
      },
      {
        list: [
          `Aim a space heater at your feet and legs, never at your face.`,
          `Shut the heater off once the room is warm rather than running it until morning.`,
          `Keep bedroom doors and vents arranged so warm air doesn’t blow straight at the pillow.`,
          `A clean humidifier in the bedroom can help; our guide on [whether a humidifier helps dry eyes](/guides/does-a-humidifier-help-dry-eyes) covers setup.`,
        ],
      },
      { h: 'November’s wide swings' },
      {
        p: `Late fall is when Oceanside’s temperature swings are widest. November’s normal high is 70.9°F and its normal low 43.8°F, a gap of about 27 degrees; in July the gap is about 14. Right now, that means a cold car in the morning with the heater on, a warm afternoon with the windows down or the air on, and a chilly evening again. Each switch sends a different stream of air across your eyes. Set the car’s airflow to the floor and windshield, keep the dash vents angled away, and use recirculate once the cabin is comfortable.`,
      },
      { h: 'A summer with almost no rain' },
      {
        p: `From June through September the airport averages about a third of an inch of rain across four months. Lawns depend on sprinklers and hillsides turn brown. Summer here also means more time outside, in sun that bounces off sand, water and pale pavement, and that tends to make people squint and blink only partway. Wraparound sunglasses, a hat with a brim and a few slow, full blinks every so often all help. When you head inland for errands or work, our [Carlsbad guide](/guides/dry-eye-relief-carlsbad-ca) and [Escondido guide](/guides/dry-eye-relief-escondido-ca) look at their own stations’ numbers.`,
      },
      { h: 'Surf, sand and salt water' },
      {
        p: `A morning in the water or on the beach brings two different things to your eyes. Wind and sun dry the surface. Salt water and blowing sand are something else: they can sting or leave grit behind, and a lubricating drop isn’t the tool for something stuck in the eye. If grit won’t blink out, or your eye hurts or your vision changes after a day at the beach, see an eye doctor or urgent care. Our guide to [dry eyes after swimming](/guides/dry-eyes-after-swimming) explains why eyes can feel dry after time in the water.`,
      },
      { h: 'Screens and the drive to work' },
      {
        p: `Many Oceanside workdays involve a commute up or down the coast and a long stretch in front of a monitor. In the car, the same vent rules apply in every season. At a desk, people blink far less often while they read a screen, and a monitor set high keeps the eyes open wider. Lower the screen a little, look across the room every so often, and close your eyes fully for a second when you do. [Screens and your tear film](/guides/screens-and-your-tear-film) explains the reasons.`,
      },
      { h: 'Using Quell, by its label' },
      {
        p: `Quell is a lubricating eye drop designed to reinforce the tear film’s oil layer to help reduce moisture loss. Its Uses line reads: {uses}. The Directions line reads: {directions}. The panel also says: {tip}.`,
      },
      {
        p: `There’s a caution as well: {warnings}. For storage the label gives {storage}, which Oceanside air rarely leaves; a car in an August parking lot is the exception, so keep the bottle with you. You can read every line on our [Drug Facts page](/drug-facts).`,
      },
      { h: 'Ordering Quell to Oceanside' },
      {
        p: `Quell ships from Brentwood, Tennessee, to Oceanside and every other US address. There’s no account required; shipping is {shipping}, and {freeBottles} or more bottles ship free. A tracking email follows when the order leaves, and no delivery date is promised. Unopened bottles can be refunded within {returnDays} days of delivery without being sent back. See the [Oceanside page](/eye-drops/oceanside-ca) and the [California page](/eye-drops/state/california).`,
      },
      { h: 'When to book an eye doctor' },
      {
        p: `Heaters, sun and screens are ordinary reasons for dry eyes. Some symptoms aren’t ordinary, and the label lists them: {stopUse} [Eye symptoms that need a doctor](/guides/eye-symptoms-that-need-a-doctor) sets out when not to wait.`,
      },
    ],
    faq: [
      {
        q: 'How much rain does Oceanside, California get?',
        a: 'About 11.9 inches in a normal year, according to NOAA’s 1991–2020 normals for Oceanside Municipal Airport. Roughly 7.3 inches of it falls from December through February.',
      },
      {
        q: 'How cold does Oceanside get at night in winter?',
        a: 'The airport’s normal low is 39.8°F in December and 40.5°F in January. Days stay mild, with normal highs in the mid-60s, so nights are when heaters run.',
      },
      {
        q: 'Why do my eyes feel dry in my Oceanside house in winter?',
        a: 'Winter nights near 40°F mean wall heaters, furnaces or space heaters running for hours. Heating cold air leaves it drier, and warm air blowing across your face speeds evaporation from the tear film.',
      },
      {
        q: 'Can I get Quell delivered to Oceanside, CA?',
        a: 'Yes. Quell ships from Brentwood, Tennessee, to Oceanside and every other US address, with guest checkout and a tracking email when the order ships. No delivery date is promised.',
      },
    ],
  },
  /*
   * Sources fetched 2026-11-28 for dry-eye-relief-loveland-co:
   * - NOAA Regional Climate Centers ACIS (data.rcc-acis.org), 1991–2020 monthly
   *   normals for LOVELAND 2N, CO (GHCN USC00055236, cooperative station about two
   *   miles north of Loveland), elev 5,033 ft; raw JSON at
   *   .daily-job/acis1128/USC00055236.json
   *   (normal highs: Jan 43.9 F, Jul 88.6, Aug 86.7, Sep 78.9, Dec 43.6; normal
   *   lows: Jan 12.9, Feb 15.4, Jul 55.1, Sep 44.2, Dec 13.4; precipitation: May
   *   2.68, Apr 2.18, Jan 0.52, Dec 0.58, Feb 0.62; twelve months sum to 15.60 in;
   *   Dec–Feb 1.72 in; snowfall Oct 3.5, Nov 7.0, Dec 7.6, Jan 6.0, Feb 8.2,
   *   Mar 7.9, Apr 5.7, May 1.1, Jun–Sep 0.0, summing to 47.0 in; high-low gap
   *   Sep 34.7, Dec 30.2)
   * - Neighbors with guides: Fort Collins (heating season, March snow peak,
   *   students), Longmont (daily swing, Front Range commute), Greeley. This one is
   *   built on the driest winter months at night, February snow and September.
   * No humidity or wind figures: the station is not in relhum23.txt or wndspd23.txt.
   */
  {
    slug: 'dry-eye-relief-loveland-co',
    title: 'Dry eye relief in Loveland, Colorado',
    description:
      'Loveland sits about 5,000 feet up and gets about 15.6 inches of precipitation a year. NOAA’s nearby numbers and dry eye relief for its long winters.',
    category: 'local',
    addedOn: '2026-11-28',
    body: [
      {
        p: `Dry eye relief in Loveland means getting through winter nights indoors. NOAA’s normals for the station just north of town, at about 5,000 feet, show only about 1.7 inches of precipitation from December through February and lows near 13°F, so the heat runs hard in very dry air. Keep heat off your face, add moisture to the bedroom, and use a lubricating drop as its label directs. An eye doctor can find the cause and decide what to do.`,
      },
      { h: 'The Loveland 2N station' },
      {
        p: `NOAA’s 1991–2020 climate normals for the Loveland 2N cooperative station, about two miles north of town at roughly 5,030 feet, are published through the National Weather Service’s NOWData. Here is what they show:`,
      },
      {
        list: [
          `About 15.6 inches of precipitation in a normal year, and about 47 inches of snowfall.`,
          `January is the driest month at 0.52 inches; December (0.58) and February (0.62) are close behind.`,
          `May is the wettest at 2.68 inches, followed by April at 2.18.`,
          `Normal highs run from 43.6°F in December to 88.6°F in July.`,
          `Normal lows fall to 12.9°F in January and 13.4°F in December, and reach 55.1°F in July.`,
        ],
      },
      {
        p: `NOAA’s humidity and wind tables don’t cover this station, so no humidity or wind number appears here.`,
      },
      { h: 'Why are my eyes so dry at night in a Loveland winter?' },
      {
        p: `Because the three driest months of the year are also the three coldest. With normal lows near 13°F from December through January, a furnace or heat pump runs most of the night, warming outdoor air that held very little water to begin with. Warming air that dry leaves it drier still relative to its temperature, and a register under the bed or a vent above it keeps that air moving across your face for hours. Eyes that feel scratchy or stuck on waking are a common result.`,
      },
      {
        list: [
          `Run a clean humidifier in the bedroom and empty it daily.`,
          `Close or redirect a register that blows toward the bed.`,
          `Turn the thermostat down a few degrees at night; a cooler room keeps the relative humidity a little higher.`,
          `Keep a ceiling fan off in winter, or set it low and reversed.`,
        ],
      },
      {
        p: `Our guide to [winter heating and dry eyes](/guides/winter-heating-and-dry-eyes) goes further into furnaces, filters and room-by-room fixes.`,
      },
      { h: 'February, the snowiest month' },
      {
        p: `At the Loveland station, February brings the most snow, about 8.2 inches, with March (7.9) and December (7.6) close behind. Snowfall normals run from October (3.5 inches) through May (1.1), but even February’s snow adds up to only about six-tenths of an inch of water. Snow days bring their own eye habits: scraping a windshield in a cold wind, shoveling with the sun bouncing off fresh snow, then a car heater on high for the drive. Sunglasses on bright snow mornings and vents aimed at the windshield rather than your eyes go a long way.`,
      },
      { h: 'A 35-degree September' },
      {
        p: `Every month here has a wide gap between the normal high and low, about 30 to 35 degrees, but September’s is the widest: a normal high of 78.9°F and a low of 44.2°F. That makes it a favorite month for hiking and biking in the foothills west of town, starting in a jacket and finishing in short sleeves. Wind and sun on a trail dry the eyes, and so does the trip up to higher, drier ground on a weekend. Wraparound sunglasses help, and a bottle in your pack saves waiting until you’re home. [Dry air, wind and altitude](/guides/dry-air-wind-and-altitude) explains how they affect the tear film.`,
      },
      { h: 'April and May: the wet stretch' },
      {
        p: `Spring is when Loveland gets most of its moisture, about 4.9 inches across April and May, sometimes as heavy wet snow and sometimes as rain. It’s also when windows open again and yards and gardens come back to life, which brings blowing dust and grit on breezy days. If something gets into your eye and won’t blink out, see an eye doctor or urgent care rather than relying on a lubricating drop.`,
      },
      { h: 'Neighbors up and down the Front Range' },
      {
        p: `If your week takes you north or south, our [Fort Collins guide](/guides/dry-eye-relief-fort-collins-co) and [Longmont guide](/guides/dry-eye-relief-longmont-co) use those cities’ own stations and cover a student year and a Front Range commute.`,
      },
      { h: 'What the Quell label says' },
      {
        p: `Quell is a lubricating eye drop designed to reinforce the tear film’s oil layer to help reduce moisture loss. The Uses line: {uses}. The Directions: {directions}. And a reminder about the tip: {tip}.`,
      },
      {
        p: `The caution reads: {warnings}. The storage line reads: {storage}. That lower limit matters in Loveland: a bottle left in a car on a January night near 13°F will fall far below it, so bring it inside with you. If the solution ever looks different from how it arrived, the “Do not use” line applies: {doNotUse}. The full panel is on our [Drug Facts page](/drug-facts).`,
      },
      { h: 'Getting Quell to Loveland' },
      {
        p: `Orders ship from Brentwood, Tennessee, to Loveland, Berthoud, Johnstown and every other US address. You check out as a guest; shipping is {shipping}, and orders of {freeBottles} or more bottles ship free. A tracking email follows when the box leaves; no delivery date is promised. See the [Loveland page](/eye-drops/loveland-co) or the [Colorado page](/eye-drops/state/colorado).`,
      },
      { h: 'When dryness needs an exam' },
      {
        p: `If your eyes keep bothering you after you’ve dealt with the heat and the bedroom air, it’s time to see an eye doctor; they can find the cause and decide what to do. The label’s own limits: {stopUse} [Eye symptoms that need a doctor](/guides/eye-symptoms-that-need-a-doctor) lists the signs to take seriously.`,
      },
    ],
    faq: [
      {
        q: 'How much snow does Loveland, Colorado get?',
        a: 'About 47 inches in a normal year at NOAA’s Loveland 2N station, using its 1991–2020 normals. February is the snowiest month at about 8.2 inches, and snow is normal from October through May.',
      },
      {
        q: 'What is the driest month in Loveland, Colorado?',
        a: 'January, with 0.52 inches of precipitation at the Loveland 2N station. December and February are nearly as dry, which is why winter indoor air here can feel so harsh on the eyes.',
      },
      {
        q: 'How cold does it get at night in Loveland?',
        a: 'The station’s normal low is 12.9°F in January and 13.4°F in December. Even in July, nights cool to about 55°F, because the gap between highs and lows runs 30 to 35 degrees all year.',
      },
      {
        q: 'Does Quell ship to Loveland, Colorado?',
        a: 'Yes. Quell ships from Brentwood, Tennessee, to Loveland and every other US address. You can check out as a guest, and a tracking email follows when the order ships.',
      },
    ],
  },
  {
    slug: 'dry-eyes-in-a-hospital-waiting-room',
    title: 'Dry eyes in a hospital waiting room',
    description:
      'Hours in a surgery or ER waiting room can leave your eyes dry and gritty. Why it happens, what to pack, and what to do while you wait for news.',
    category: 'using',
    addedOn: '2026-11-28',
    body: [
      {
        p: `Eyes dry out in a hospital waiting room because you sit for hours in cool, constantly moving air under bright lights, staring at a phone or a status screen and blinking less than usual. Sit away from vents, look up and around every so often, close your eyes fully for a few seconds at a time, and if you use a lubricating drop, follow its label and wash your hands first.`,
      },
      { h: 'Why do my eyes burn in a hospital waiting room?' },
      {
        p: `Large public rooms in a hospital are built to move a lot of air. Supply vents in the ceiling run steadily, the temperature is often set on the cool side, and doors to hallways, elevators and entrances open every few minutes. Moving, conditioned air speeds evaporation from the tear film, the thin coat of oil, water and mucus that each blink spreads over the eye. Add hours of sitting still and you have the same conditions that dry eyes in an airport gate or an office, only with more worry attached.`,
      },
      {
        p: `The other half is what you’re doing. Most people in a waiting room spend the time on a phone: texting family, reading updates, searching for answers. People blink less often while they read a screen, and the blinks they do make are often incomplete. A status board on the wall, a television in the corner and fluorescent light overhead keep your eyes busy and open wide for long stretches.`,
      },
      { h: 'Surgery waiting rooms and long updates' },
      {
        p: `A family waiting during an operation can sit in one spot for three, five or eight hours, watching a board for a patient number to change color, taking calls and waiting for the surgeon to come out. The emotional strain is real, and it often comes with crying, which can leave eyes puffy and sore afterward. None of that is something to fix with a drop. What helps most is taking breaks from the screen and the room:`,
      },
      {
        list: [
          `Pick a chair away from ceiling vents and the main doors, where air moves less.`,
          `Set your phone down every so often and look at something across the room or out a window for a minute.`,
          `Close your eyes fully for a few seconds; it rests them and spreads a fresh layer of tears.`,
          `Walk to the cafeteria or the hallway once an hour if staff say you have time; a change of air and light helps.`,
          `Ask the desk how you’ll be contacted, so you can step away without missing news.`,
        ],
      },
      { h: 'The emergency department waiting room' },
      {
        p: `An emergency waiting room is harder to plan for, because you rarely know how long you’ll be there. It’s usually busier and brighter, with more door traffic and less control over where you sit. If you came with someone else, the same habits apply: look away from the phone, keep blinking, and move seats if you’re under a vent. If you are the one with an eye problem, such as pain, a change in your vision, or something in the eye, tell the triage staff about it plainly rather than waiting quietly; that isn’t a dryness question.`,
      },
      { h: 'What to pack for a long wait' },
      {
        p: `If you know a wait is coming, a small bag makes the hours easier on your eyes:`,
      },
      {
        list: [
          `Your glasses and their case, if you wear them, plus a cleaning cloth.`,
          `A phone charger, so a dying battery doesn’t keep you squinting at a dim screen.`,
          `A paperback, a puzzle book or something on paper, for a break from bright screens.`,
          `A light sweater or scarf, since waiting rooms are often kept cool.`,
          `Hand sanitizer and a few tissues.`,
          `Your own eye drops, if you use them, in their original box or with the label visible.`,
        ],
      },
      {
        p: `Our guide to [dry eyes in a hospital room](/guides/why-do-my-eyes-feel-dry-in-a-hospital-room) covers the different situation of sitting at a patient’s bedside, including sleeping in a recliner.`,
      },
      { h: 'Can I put in eye drops while I wait?' },
      {
        p: `Nothing on a lubricating drop’s label rules out a waiting room, and putting one in takes a few seconds. Do it with clean hands, because you’ve likely been touching door handles, elevator buttons and armrests. Quell’s Drug Facts panel gives the directions as: {directions}. It also says: {tip}. In a public room, that means uncapping the bottle in your lap, not setting the cap on a side table, and recapping right away.`,
      },
      {
        p: `If you wear contact lenses, the label doesn’t cover using drops with them; ask your eye doctor or a pharmacist. The same goes for anyone who uses other eye drops: the label doesn’t say how to combine them, so check before you do.`,
      },
      { h: 'Using Quell, by its label' },
      {
        p: `Quell is a lubricating eye drop designed to reinforce the tear film’s oil layer to help reduce moisture loss. Its Uses line reads: {uses}. The caution reads: {warnings}. For storage: {storage}, which a bag kept beside you will stay within easily. The complete panel is on our [Drug Facts page](/drug-facts).`,
      },
      { h: 'The drive home' },
      {
        p: `After a long wait, the drive home is often the most tiring part of the day. Your eyes have been open and dry for hours, and it may be dark. Set the car’s vents toward the windshield and floor rather than your face, and keep the fan lower once the windows clear. If your eyes feel heavy or blurry after the long day, it’s worth asking someone else to drive or taking a break before you go.`,
      },
      { h: 'When to see an eye doctor' },
      {
        p: `Dry, gritty eyes after a long wait usually settle with sleep and normal blinking. If they don’t, the label is clear about when to stop and ask: {stopUse} [Eye symptoms that need a doctor](/guides/eye-symptoms-that-need-a-doctor) lists the signs that need prompt attention. An eye doctor can find the cause and decide what to do.`,
      },
    ],
    faq: [
      {
        q: 'Why do my eyes burn in a hospital waiting room?',
        a: 'Waiting rooms run cool, constantly moving air, and most people spend the time staring at a phone or a status screen. Moving air speeds evaporation from the tear film, and screens cut down how often you blink.',
      },
      {
        q: 'What should I bring to a long wait at the hospital?',
        a: 'Glasses and their case, a phone charger, something to read on paper, a light layer for a cool room, hand sanitizer, and your own eye drops with their label visible if you use them.',
      },
      {
        q: 'Can I use eye drops in a surgery waiting room?',
        a: 'Nothing on a lubricating drop’s label rules it out. Wash or sanitize your hands first, keep the bottle tip from touching anything, and follow the label’s directions. Contact lens wearers should ask their eye doctor first.',
      },
    ],
  },
  {
    slug: 'dry-eyes-for-poll-workers',
    title: 'Dry eyes for poll workers on Election Day',
    description:
      'A long Election Day in a school gym or church hall can leave poll workers with dry, tired eyes. What causes it and what to pack for the shift.',
    category: 'using',
    addedOn: '2026-11-28',
    body: [
      {
        p: `Poll workers get dry eyes from a long day in borrowed buildings: gyms, church halls and libraries with heating or air conditioning running hard, doors opening constantly, bright overhead lights, and hours of reading names, IDs and screens up close. Pick a seat away from vents and doors, look up between voters, and pack a small kit, including a lubricating drop used as its label directs.`,
      },
      { h: 'Why do my eyes get dry working the polls?' },
      {
        p: `A polling place is rarely built for the job. It’s a school gym, a fellowship hall, a fire station bay or a library meeting room, set up before dawn and broken down after dark. In cold months, the heat may be turned up for the day in a room that usually sits empty, and dry, warm air from a big blower or a floor register moves across the check-in tables for hours. In warm months, the air conditioning does the same. Every time the outside door opens, a draft sweeps through.`,
      },
      {
        p: `Moving air speeds evaporation from the tear film. Long stretches of close work slow blinking. A check-in table puts both together: a laptop or tablet poll book, paper lists in small type, IDs held up for a few seconds each, and ballots to count and match. By late afternoon, many workers feel their eyes burn or blur when they look up.`,
      },
      { h: 'Setting up your station' },
      {
        p: `You may not choose your seat, but you can often adjust what’s around it:`,
      },
      {
        list: [
          `Ask to sit away from the main door and out of the path of a heater or floor fan if the chief judge allows.`,
          `Tilt a poll book screen so you look slightly down at it, not straight across or up.`,
          `Turn the screen brightness to match the room so it isn’t glaring.`,
          `Keep the voter list flat on the table where your eyes don’t have to strain.`,
          `If the room is cold and someone brings a space heater, point it at legs and feet, not faces.`,
        ],
      },
      { h: 'Rest breaks for your eyes between voters' },
      {
        p: `Polling places have busy rushes and slow lulls. Use the lulls. Look across the room or out a window for twenty or thirty seconds, then close your eyes fully once or twice before the next voter steps up. During the morning and after-work rushes, try to make each blink a full one, especially after reading an ID or a long name. These small breaks matter more than any single trick, because a poll worker’s day often starts before sunrise and ends after the last ballot is accounted for.`,
      },
      {
        p: `If your county runs early voting, the same days repeat for a week or more in the same room. The habits that work on day one help even more by day eight.`,
      },
      { h: 'What to pack for Election Day' },
      {
        p: `Election offices give their own lists of what workers may bring and what has to stay out of sight, so check yours. For your eyes, a few small things go a long way:`,
      },
      {
        list: [
          `Glasses, including reading glasses for small print, plus a cleaning cloth.`,
          `A light layer for a drafty door and a lighter one for a warm gym.`,
          `A water bottle and snacks, so breaks don’t require leaving the room.`,
          `Hand sanitizer, since you’ll handle pens, IDs and papers from opening to close.`,
          `Your eye drops, if you use them, in their box or with the label visible.`,
        ],
      },
      { h: 'Using eye drops at a polling place' },
      {
        p: `A lubricating drop is quick to use at a break or between voters. Clean your hands first, because pens and IDs pass through dozens of hands. Quell’s label gives the directions as: {directions}. It also says: {tip}. In a busy room that means recapping right away and never setting the cap down on a table.`,
      },
      {
        p: `Quell is a lubricating eye drop designed to reinforce the tear film’s oil layer to help reduce moisture loss. Its Uses line reads: {uses}. The caution on the panel reads: {warnings}. If you wear contact lenses or use other eye drops, the label doesn’t cover combining them; ask your eye doctor or pharmacist. The rest of the panel is on our [Drug Facts page](/drug-facts).`,
      },
      { h: 'Training sessions and screen time before the day' },
      {
        p: `Poll worker training often means a long evening class or an online course with videos and quizzes. Handle it like any long screen session: sit a little farther back, keep the screen below eye level, and stop every twenty minutes or so to look away. Our guide to [screens and your tear film](/guides/screens-and-your-tear-film) explains why blinking slows at a screen. If you also do data work or office jobs the rest of the year, [eye drops for computer users](/guides/eye-drops-for-computer-users) covers the workday version.`,
      },
      { h: 'The drive home after the polls close' },
      {
        p: `After a long day, closing duties and a drive home in the dark can be the hardest part for dry eyes. Keep the car’s vents off your face, and set the airflow to the windshield and floor. If your eyes feel too strained to drive comfortably, rest for a few minutes before you set off, or catch a ride with another worker.`,
      },
      { h: 'When dry eyes need more than rest' },
      {
        p: `Tired, dry eyes after a shift that runs from before dawn to after dark are common, and most settle after a night’s sleep. If they don’t, or if you notice anything the label lists, stop and ask: {stopUse} [Eye symptoms that need a doctor](/guides/eye-symptoms-that-need-a-doctor) describes the signs that shouldn’t wait. An eye doctor can find the cause and decide what to do.`,
      },
    ],
    faq: [
      {
        q: 'Why do my eyes get dry working the polls?',
        a: 'Polling places are often gyms and halls with heating or air conditioning blowing hard and doors opening all the time, and check-in work means hours of reading screens, lists and IDs up close, which slows blinking.',
      },
      {
        q: 'Can poll workers bring eye drops on Election Day?',
        a: 'Election offices set their own rules for what workers bring, so check your training materials. Eye drops are a small personal item; keep them in their box or with the label visible, and clean your hands before using them.',
      },
      {
        q: 'What should poll workers pack for a long Election Day?',
        a: 'Glasses and a cleaning cloth, layers for a drafty or warm room, water and snacks, hand sanitizer, and any eye drops you use. Check your election office’s list for anything that isn’t allowed.',
      },
    ],
  },
  {
    slug: 'dry-eyes-during-a-year-end-inventory-count',
    title: 'Dry eyes during a year-end inventory count',
    description:
      'Scanning shelves, reading tiny labels and counting into the night can leave your eyes dry and sore. Why inventory counts do it, and what helps.',
    category: 'using',
    addedOn: '2026-11-28',
    body: [
      {
        p: `A year-end inventory count dries the eyes because it packs hours of close reading into one long shift: tiny SKU numbers and lot codes, a handheld scanner screen, top shelves under bright overhead lights, and stockrooms that are either heated, chilled or dusty. Take short breaks to look across the room, keep vents and heaters off your face, and use a lubricating drop as its label directs.`,
      },
      { h: 'Why do my eyes hurt after counting inventory?' },
      {
        p: `Counting is concentrated looking. You read a label, find the matching line on a sheet or a scanner, count, confirm, and move on, hundreds of times. People blink less often when they focus on something close, and many of those blinks are only partway closed. The tear film, the thin coat of oil, water and mucus that covers the eye, thins between blinks, and after a few hours the eyes feel gritty, hot or tired.`,
      },
      {
        p: `The setting adds to it. Counts usually happen after closing, early on a holiday, or across a weekend when the store or warehouse is quiet. That means long hours, often late into the evening, under bright fluorescent or LED fixtures, with the heating or air conditioning running for a building that’s nearly empty.`,
      },
      { h: 'The scanner, the sheet and the tiny print' },
      {
        list: [
          `Hold the scanner screen a little below eye level, so you look down at it rather than straight ahead.`,
          `Turn the screen brightness to match the room; a glaring screen in a dim aisle makes you squint.`,
          `Bring the glasses you use for reading, if you have them, so you aren’t straining at small type.`,
          `After each bay or each shelf, look down the aisle for a few seconds and blink fully twice.`,
          `Count in pairs when the procedure allows; switching between reading and writing gives each person’s eyes a rest.`,
        ],
      },
      { h: 'Dust on the top shelves' },
      {
        p: `Inventory is often the only time of year anyone reaches the back of the top shelf. Cartons that haven’t moved in months carry dust, and pulling them forward sends it down toward your face. Move slowly, let the dust settle before you look up into the shelf, and wear the safety glasses your workplace provides if it does. If dust, a fiber or a fleck of cardboard gets into your eye and won’t blink out, don’t try to rinse it away with a lubricating drop. Report it to your supervisor and get it looked at by an eye doctor or urgent care.`,
      },
      { h: 'Cold stockrooms, warm offices' },
      {
        p: `Many counts move between very different air. A back stockroom or loading dock in late December can be cold and drafty, while the office where counts are reconciled may be warm with a space heater running under a desk. Grocery and restaurant counts can include walk-in coolers and freezers. Each switch changes how fast the eye’s surface dries. Keep a heater pointed at legs and feet, not faces, and when you come out of a cold room, give your eyes a minute before going straight back to a screen. Our guide on [dry eyes in cold storage and freezer work](/guides/dry-eyes-in-cold-storage-and-freezer-work) covers long cold-room shifts in more detail.`,
      },
      { h: 'Reconciling counts on a screen' },
      {
        p: `When the counting is done, someone sits down to match numbers in a spreadsheet, chase variances and recount the problem items. That part is pure screen work, usually at the end of an already long day. Sit a little farther from the monitor, enlarge the spreadsheet so you aren’t leaning in, and stop every twenty minutes or so to look away. [Screens and your tear film](/guides/screens-and-your-tear-film) explains why blinking slows at a monitor.`,
      },
      { h: 'Planning the night' },
      {
        list: [
          `Eat before the count starts, so you aren’t pushing through on an empty stomach.`,
          `Take the scheduled breaks away from the shelves and screens, and close your eyes for a minute during them.`,
          `Keep your own supplies in a small bag: reading glasses, a cloth for the lenses, hand sanitizer and any eye drops you use.`,
          `Plan the drive home; after a late count, set the car vents toward the windshield and floor, not your face.`,
        ],
      },
      { h: 'Using eye drops during a count' },
      {
        p: `A lubricating drop can be used on a break. Your hands will be dusty from cartons, so wash them first. Quell is a lubricating eye drop designed to reinforce the tear film’s oil layer to help reduce moisture loss. The Uses section of its label reads: {uses}. The directions read: {directions}. And a rule that matters in a stockroom: {tip}.`,
      },
      {
        p: `The panel’s caution reads: {warnings}. For storage it gives {storage}, so don’t leave a bottle in a freezer aisle, a cold dock or a car parked through a winter night. If you wear contact lenses or use other eye drops, the label doesn’t cover that; ask your eye doctor or pharmacist. The full panel is on our [Drug Facts page](/drug-facts), and [eye drops for computer users](/guides/eye-drops-for-computer-users) covers the office side of the job.`,
      },
      { h: 'When to see an eye doctor' },
      {
        p: `Sore, dry eyes after a long count usually ease with a night’s sleep. If they don’t, or if you notice any of the warning signs on the label, stop and ask: {stopUse} [Eye symptoms that need a doctor](/guides/eye-symptoms-that-need-a-doctor) lists the ones that shouldn’t wait. An eye doctor can find the cause and decide what to do.`,
      },
    ],
    faq: [
      {
        q: 'Why do my eyes hurt after counting inventory?',
        a: 'Counting means hours of close reading of small labels and scanner screens, which slows blinking. Long late shifts, bright overhead lights and dry, heated or chilled stockroom air make the tear film thin out faster.',
      },
      {
        q: 'What should I do if dust gets in my eye during an inventory count?',
        a: 'Don’t rub it, and don’t rely on a lubricating drop to wash it out. Tell your supervisor and have it checked by an eye doctor or urgent care, especially if it hurts or your vision changes.',
      },
      {
        q: 'How can I rest my eyes during a long inventory shift?',
        a: 'After each shelf or bay, look down the aisle for a few seconds and blink fully. Hold the scanner a little below eye level, and close your eyes for a minute during each scheduled break.',
      },
    ],
  },
  {
    slug: 'dry-eyes-for-mall-santas-and-holiday-helpers',
    title: 'Dry eyes for mall Santas and holiday helpers',
    description:
      'Photo lights, flashes, a heavy beard and hours in a heated mall can dry a Santa’s eyes. What helps through a long December season of photo sets.',
    category: 'seasonal',
    addedOn: '2026-11-28',
    body: [
      {
        p: `Mall Santas and their helpers get dry eyes from long photo sets under bright lights and flashes, heated mall air, and a wig, beard and glasses sitting close to the eyes for hours. Keep blinking between photos, ask for a few seconds with eyes closed after each flash series, keep adhesives well away from the eyes, and use a lubricating drop on breaks as its label directs.`,
      },
      { h: 'Why does playing Santa dry out my eyes?' },
      {
        p: `A photo set is a long stretch of holding still and looking toward a camera, often with bright continuous lights aimed at the chair and a flash going off for every picture. People blink less when they hold a gaze, and many Santas consciously avoid blinking so the photos come out with eyes open. Meanwhile, the mall’s heating runs for a building full of shoppers, and the air around a set is often warm and dry. The tear film thins between blinks, and by the end of a four-hour set, eyes can feel gritty and tired.`,
      },
      { h: 'Lights, flashes and the camera' },
      {
        list: [
          `Ask the photographer to place lights a little higher and to the side, rather than straight at your face, if the setup allows.`,
          `Between families, close your eyes fully for two or three seconds.`,
          `Blink on purpose right before the photographer counts down, so your eyes are fresh for the shot.`,
          `Look away from the lights and toward the line or the background during pauses.`,
        ],
      },
      { h: 'Beards, wigs and adhesives' },
      {
        p: `A full beard, wig and eyebrows put loose fibers close to the eyes, and stray hairs can land on the lashes or the eye itself. Brush the beard and brows before each set, trim any long stray fibers near the eyes, and keep the moustache and brow pieces from drooping into your line of sight. If you use spirit gum or another adhesive for a beard or brows, apply it carefully away from the eyelids and follow that product’s own directions. Adhesive, remover or makeup in the eye is not a dryness problem: follow the product’s label, call Poison Control at 1-800-222-1222, or get to urgent care or an eye doctor.`,
      },
      {
        p: `Santa’s glasses are part of the costume, but plain-glass frames sitting on a warm, sweaty face can fog and smudge. Keep a lens cloth in your pocket so you aren’t squinting through a haze.`,
      },
      { h: 'Heat inside the suit, dry air outside it' },
      {
        p: `The suit is hot, especially under lights, and sweat can run toward the eyes. Keep a soft cloth to dab your forehead. The air around you is the opposite problem: heated and often moved by fans near the set. If a fan or heater is part of the setup, ask for it to point at your body rather than your face.`,
      },
      { h: 'Photographers, elves and line helpers' },
      {
        p: `The helpers work the same hours under the same lights. Photographers stare at a camera screen and a laptop for hours, reading each shot, which slows blinking just as much as office screen work does. Elves and line helpers spend the day in warm, moving mall air, often near the entrance doors. Rotating jobs during a shift, looking away from screens between families, and stepping outside on breaks all help. Our guide to [dry eyes during holiday retail shifts](/guides/dry-eyes-during-holiday-retail-shifts) covers more of the store side of the season.`,
      },
      { h: 'Using eye drops between sets' },
      {
        p: `Breaks are the time for drops, not the photo chair. Take off the gloves, wash your hands, and lift the glasses before you put a drop in. Quell is a lubricating eye drop designed to reinforce the tear film’s oil layer to help reduce moisture loss. Its label gives the use as: {uses}. The directions: {directions}. The panel adds: {tip}.`,
      },
      {
        p: `The caution reads: {warnings}. For storage the label says: {storage}, so keep the bottle in a bag in the break room, not in a car in a cold parking deck. If you wear contact lenses under the costume or use other eye drops, the label doesn’t cover that; ask your eye doctor or a pharmacist. The full panel is on our [Drug Facts page](/drug-facts).`,
      },
      { h: 'A long season, day after day' },
      {
        p: `Many Santas work most days from late November to Christmas Eve, and the dryness builds across the season. A few habits help between shifts: rest your eyes away from screens when you get home, keep the bedroom cool and out of the heater’s stream, and give the beard a good cleaning so fibers and residue don’t travel toward your eyes at the following shift.`,
      },
      { h: 'When to see an eye doctor' },
      {
        p: `Dry, tired eyes after long sets usually ease with rest. If they don’t, or if anything on the label’s list shows up, step away and ask: {stopUse} [Eye symptoms that need a doctor](/guides/eye-symptoms-that-need-a-doctor) lists the signs that shouldn’t wait until after the season. For gifts for others who work hard in December, see the [holidays guides](/guides/topic/seasonal).`,
      },
    ],
    faq: [
      {
        q: 'Why do Santas’ eyes get dry during photo sets?',
        a: 'Holding still toward a camera, often trying not to blink, under bright lights and flashes in warm, heated mall air. The tear film thins between blinks, so eyes feel gritty after a long set.',
      },
      {
        q: 'What should I do if spirit gum gets in my eye?',
        a: 'Follow the adhesive’s own label, call Poison Control at 1-800-222-1222, or get to urgent care or an eye doctor. A lubricating eye drop is not meant for adhesive or makeup in the eye.',
      },
      {
        q: 'Can a mall Santa use eye drops during the season?',
        a: 'Yes, on breaks with clean hands and the costume glasses lifted. Follow the directions on the drop’s label, and ask an eye doctor or pharmacist about contact lenses or other drops.',
      },
    ],
  },
  {
    slug: 'dry-eyes-at-a-lighted-holiday-boat-parade',
    title: 'Dry eyes at a lighted holiday boat parade',
    description:
      'Cold wind off the water, an hour staring at bright lights, and a phone held up for video: why a holiday boat parade dries the eyes, and what helps.',
    category: 'seasonal',
    addedOn: '2026-11-28',
    body: [
      {
        p: `A lighted holiday boat parade dries the eyes because you stand at the water’s edge on a cold December night, in wind that comes straight off the water, staring at bright, moving lights and often filming them on a phone. Stand out of the wind, wear glasses or sunglasses with wraparound sides, put the phone down for part of the show, and use a lubricating drop as its label directs.`,
      },
      { h: 'Why do my eyes water and sting at a boat parade?' },
      {
        p: `Open water gives wind nothing to slow it down, and on a December evening that wind is cold and dry. Moving air speeds evaporation from the tear film, the thin layer of oil, water and mucus that each blink spreads over the eye, and when the surface dries quickly the eyes can sting, then water heavily. Watery eyes in cold wind are often a sign of dryness, not the opposite. Add the hour or more people spend waiting for a good spot before the first boat rounds the point, and your eyes have been in that wind a long time.`,
      },
      {
        p: `Then the parade arrives, and you stare. Strings of lights on dark water, reflections, music, a boat decorated as a sleigh: people hold their gaze on bright things and forget to blink fully.`,
      },
      { h: 'Picking a spot on the shore' },
      {
        list: [
          `Stand behind something that breaks the wind, such as a building, a wall or a parked vehicle, if you can still see the water.`,
          `Choose a spot with the wind at your back or side rather than in your face.`,
          `A seat a few rows back from the railing is often less windy than the front.`,
          `Wear a hat with a brim and a scarf you can pull up; both cut the wind across your face.`,
          `Glasses, or clear or lightly tinted wraparound sunglasses, shield the eyes from wind at night without making the lights hard to see.`,
        ],
      },
      { h: 'Filming the boats on your phone' },
      {
        p: `Recording the whole parade means an hour of staring at a small bright screen in the dark, which slows blinking even more than watching the boats does. Film one or two favorite boats and watch the rest with your own eyes. Turn the screen brightness down so it doesn’t glare against the night. Between boats, close your eyes for a few seconds and let them recover.`,
      },
      { h: 'Watching from a boat' },
      {
        p: `If you’re on a boat in the parade or following it, the wind is stronger still: the boat’s speed adds to whatever is blowing across the water, and spray can carry salt or grit. Sit behind the windshield or in a cabin when you can, and keep glasses on. If spray, a bit of debris, or anything else gets into your eye and it keeps hurting or your vision changes, don’t rely on a lubricating drop; see an eye doctor or urgent care. Our guide on [how to protect your eyes from cold wind](/guides/how-to-protect-your-eyes-from-cold-wind) has more ideas for open-water cold.`,
      },
      { h: 'Decorating and running the boat' },
      {
        p: `Boat owners often spend days stringing lights, testing them after dark and adjusting them up close. That’s long stretches of close work with bright bulbs near your face, so look away and blink now and then. On parade night, captains watch the water, the boat ahead and the shoreline for an hour or more, often with lights shining back toward the helm. Ask a crew member to take a turn so you can rest your eyes, and keep the cabin heater, if there is one, aimed away from your face.`,
      },
      { h: 'Keeping the bottle warm enough' },
      {
        p: `On a cold night by the water, an eye drop bottle in an outside coat pocket or a cooler bag can get colder than its label allows. Quell’s storage line reads: {storage}. Keep the bottle in an inside pocket, close to your body, and don’t leave it in a parked car for the evening. Our guide to whether [eye drops can freeze in a cold car](/guides/can-eye-drops-freeze-in-a-cold-car) explains what to do if it does.`,
      },
      { h: 'Using Quell at the waterfront' },
      {
        p: `Quell is a lubricating eye drop designed to reinforce the tear film’s oil layer to help reduce moisture loss. Its label gives the use as: {uses}. The directions read: {directions}. It also says: {tip}. Turn your back to the wind and step away from the crowd before putting a drop in, and clean your hands first if you’ve been holding railings or snacks.`,
      },
      {
        p: `The caution reads: {warnings}. If you wear contact lenses or use other eye drops, the label doesn’t cover combining them; ask your eye doctor or pharmacist. The full panel is on our [Drug Facts page](/drug-facts).`,
      },
      { h: 'The walk and drive home' },
      {
        p: `When the last boat passes, everyone leaves at once. Walking to the car in the dark and cold, then sitting in traffic with the heater on high, keeps the dry air going. Set the heat to the floor and windshield, lower the fan once the glass clears, and blink fully at each stop. More holiday-season ideas are in our [holidays guides](/guides/topic/seasonal), including [dry eyes at a holiday light show](/guides/dry-eyes-at-a-holiday-light-show).`,
      },
      { h: 'When to see an eye doctor' },
      {
        p: `Stinging and watering from cold wind usually settle once you’re warm and indoors. If they don’t, or if the label’s warning signs appear, stop and ask: {stopUse} [Eye symptoms that need a doctor](/guides/eye-symptoms-that-need-a-doctor) lists the signs that shouldn’t wait. An eye doctor can find the cause and decide what to do.`,
      },
    ],
    faq: [
      {
        q: 'Why do my eyes water at a boat parade?',
        a: 'Cold, dry wind off open water speeds evaporation from the tear film. When the eye’s surface dries quickly it can sting and then water heavily, so watery eyes in cold wind are often a sign of dryness.',
      },
      {
        q: 'Where should I stand to watch a lighted boat parade?',
        a: 'Behind something that breaks the wind, with the wind at your back or side, and a few rows back from the railing if you can still see. A brimmed hat and wraparound glasses cut the wind further.',
      },
      {
        q: 'Should I wear glasses to a boat parade at night?',
        a: 'Clear or lightly tinted wraparound glasses shield your eyes from cold wind without making the lights hard to see. Dark sunglasses aren’t needed after sunset and can make it harder to see your footing.',
      },
    ],
  },
  {
    slug: 'dry-eyes-at-a-holiday-wreath-making-workshop',
    title: 'Dry eyes at a holiday wreath-making workshop',
    description:
      'Close work with wire and greenery in a warm, crowded room can dry your eyes. Why a wreath workshop does it, and how to keep needles and glitter out.',
    category: 'seasonal',
    addedOn: '2026-11-28',
    body: [
      {
        p: `A holiday wreath-making workshop dries the eyes because it’s two or three hours of close work, wiring greenery, trimming stems and placing small decorations, in a warm, crowded room, often under bright lights. Look up from the frame every few minutes, sit away from heaters, keep needles, wire ends and glitter away from your face, and use a lubricating drop as its label directs.`,
      },
      { h: 'Why do my eyes feel dry after making a wreath?' },
      {
        p: `Wreath-making asks your eyes to focus close and stay there. You bundle sprigs, wrap paddle wire, check that each bundle covers the last stem, then add pinecones, berries and a bow. People blink less often when they concentrate on close detail, and the blinks they make are often partial. Between blinks, the tear film thins and the eye’s surface dries.`,
      },
      {
        p: `Workshops are usually held somewhere warm in December: a garden center greenhouse, a community hall, a brewery or a church fellowship room. Heat runs for a room full of people, doors open as guests arrive, and the air moves across the tables for hours.`,
      },
      { h: 'Setting up your spot at the table' },
      {
        list: [
          `Choose a seat away from heaters, floor vents and the door.`,
          `Raise the wreath frame on a stand or an upturned bin, so you look slightly down at it rather than hunching over it.`,
          `Keep the light behind or beside you, not shining up from the table into your eyes.`,
          `Every few bundles, look across the room or out a window for a few seconds and blink fully.`,
        ],
      },
      { h: 'Needles, wire ends and cut stems' },
      {
        p: `Fresh evergreen sprigs have stiff needles and springy stems, and paddle wire and floral picks have sharp ends. Hold greenery away from your face while you trim it, point cut ends down and away, and don’t lean in close to check your work while holding a bundle at eye level. Safety glasses aren’t usual at a craft night, but your own glasses add a layer between your eyes and a stray stem.`,
      },
      {
        p: `A poke in the eye from a needle, a wire end or a stem is an injury, not dryness. Don’t rub it, and don’t try to rinse it with eye drops. See an eye doctor or urgent care promptly, especially if it hurts, waters heavily or your vision changes.`,
      },
      { h: 'Glitter, sprays and dried decorations' },
      {
        p: `Many wreaths finish with glitter-dusted picks, faux snow, spray paint or dried flowers and seed pods. Glitter and dry bits drift easily, and rubbing your eyes with glittery fingers carries them right in. Wash your hands before touching your face, use sprays outside or in a ventilated spot if the workshop allows, and keep the spray’s own label directions in mind. Glitter or a spray in the eye that won’t blink out needs an eye doctor or urgent care.`,
      },
      { h: 'Hot glue guns' },
      {
        p: `Glue guns come out for attaching ornaments and ribbon. Keep the nozzle pointed down and away from your face, and set the gun in its stand between uses. Strings of hot glue can whip around when you pull the gun away. If hot glue touches your eye or eyelid, get urgent care right away.`,
      },
      { h: 'Making one at home after the workshop' },
      {
        p: `If the workshop inspires a second wreath at home, the kitchen table late at night brings its own dryness: a furnace running, a ceiling fan overhead, and a tutorial video on a phone propped against a jar. Turn the fan off while you work, keep the phone at arm’s length and a little low, and take short breaks. Our guide to [dry eyes while decorating for Christmas](/guides/dry-eyes-while-decorating-for-christmas) covers the rest of the house.`,
      },
      { h: 'Using Quell at a workshop' },
      {
        p: `If you put in a lubricating drop during a break, wash off sap and glitter first. Quell is a lubricating eye drop designed to reinforce the tear film’s oil layer to help reduce moisture loss. The Uses section of its label reads: {uses}. The directions: {directions}. And, especially with a table full of greenery: {tip}.`,
      },
      {
        p: `The caution reads: {warnings}. If you wear contact lenses or use other eye drops, the label doesn’t cover combining them; ask your eye doctor or pharmacist. The full panel is on our [Drug Facts page](/drug-facts). For more holiday-season situations, browse the [holidays guides](/guides/topic/seasonal).`,
      },
      { h: 'When to see an eye doctor' },
      {
        p: `Dryness after a long workshop usually eases once you’re away from the warm room and the close work. If it doesn’t, or if anything the label lists appears, stop and ask: {stopUse} [Eye symptoms that need a doctor](/guides/eye-symptoms-that-need-a-doctor) explains which signs need prompt care.`,
      },
    ],
    faq: [
      {
        q: 'Why do my eyes feel dry after a wreath-making class?',
        a: 'Hours of close work with wire and greenery slow your blinking, and workshops are usually warm, crowded rooms with heat running and air moving across the tables, which dries the tear film faster.',
      },
      {
        q: 'What should I do if a wire or stem pokes my eye while crafting?',
        a: 'Handle it as an injury, not dryness: don’t rub it and don’t rinse it with eye drops. See an eye doctor or urgent care promptly, especially if it hurts, waters heavily or your vision changes.',
      },
      {
        q: 'How do I keep glitter out of my eyes when crafting?',
        a: 'Wash your hands before touching your face, keep glittery picks and sprays below eye level and away from you, and don’t rub your eyes during the workshop. Glitter that won’t blink out needs an eye doctor.',
      },
    ],
  },
  {
    slug: 'eye-dryness-vs-irritation-whats-the-difference',
    title: 'Eye dryness vs. irritation: what’s the difference?',
    description:
      'Dryness and irritation feel alike but aren’t the same thing. How they differ, how a lubricating drop’s label uses each word, and when to see a doctor.',
    category: 'choosing',
    addedOn: '2026-11-28',
    body: [
      {
        p: `Eye dryness means the surface of the eye isn’t staying wet enough between blinks, so it feels gritty, tight or tired. Irritation is broader: anything that bothers the eye, from dry air to smoke, wind or a stray eyelash. Dryness is one cause of irritation, but not the only one. Lubricating drop labels name both, and the difference matters for what you do next.`,
      },
      { h: 'What eye dryness is' },
      {
        p: `Your eye is covered by the tear film, a thin layer of oil, water and mucus that each blink spreads across the surface. The water layer keeps the eye moist; the oil on top slows evaporation; the mucus helps the tears stick. When the tear film thins too quickly between blinks, the surface dries out. That happens more in dry, windy, heated or air-conditioned air, and during long screen sessions when people blink less.`,
      },
      {
        p: `Dryness tends to feel like grit or sand, a tight or tired sensation, or eyes that want to close. It often builds through the day and gets worse in specific places: the office, the car, a heated bedroom. Our guide to [why eyes feel gritty](/guides/why-do-my-eyes-feel-gritty) covers that sensation in more detail.`,
      },
      { h: 'What eye irritation is' },
      {
        p: `Irritation is a wider word. It describes the eye reacting to something that bothers it. Dryness is one source, but so are smoke, chlorine, wind, dust, makeup, a lash, fumes or a splash of something. Irritation can feel like burning, stinging, watering, an urge to rub, or a sense that something is in the eye.`,
      },
      {
        list: [
          `Dryness usually builds slowly and depends on your surroundings.`,
          `Irritation from a trigger can start suddenly, the moment smoke drifts your way or a splash hits.`,
          `Dryness often eases when you leave the dry setting and blink normally.`,
          `Irritation from a foreign object or chemical doesn’t ease until the cause is dealt with, often by a doctor.`,
        ],
      },
      { h: 'How the label uses both words' },
      {
        p: `Lubricating eye drop labels often mention both. Quell’s Drug Facts panel gives its Uses as: {uses}. Read closely, that line does two different jobs. “Relieve dryness” is about eyes that already feel dry. “A protectant against further irritation” is about guarding eyes that are already irritated from more of it. It doesn’t say the drop removes whatever caused the irritation. Our guides to [what “protectant” means](/guides/what-does-protectant-mean-on-eye-drops) and [what “relieve dryness of the eye” means](/guides/what-does-relieve-dryness-of-the-eye-mean) look at each phrase on its own.`,
      },
      { h: 'Why the difference matters' },
      {
        p: `If your eyes are dry, a lubricating drop used as the label directs, plus changes to the air and your screen habits, is a reasonable place to start. The directions read: {directions}.`,
      },
      {
        p: `If your eyes are irritated by something specific, the first step is getting away from the cause: stepping out of smoke, leaving a chlorinated pool, turning a fan or vent away. If the cause is something in the eye, such as grit, a chemical, a splash or an injury, a lubricating drop isn’t the tool. See an eye doctor or urgent care, or call Poison Control for a chemical.`,
      },
      { h: 'When irritation keeps going' },
      {
        p: `The label draws a clear line around irritation that doesn’t settle. Its stop-use section reads: {stopUse} Notice that “continued irritation” is on that list. A drop can protect against further irritation, but irritation that persists is a reason to stop and see a doctor, not to keep adding drops. [What “continued irritation” means](/guides/what-does-continued-irritation-mean-on-eye-drops) explains how to read that phrase.`,
      },
      { h: 'Itching is a third thing' },
      {
        p: `People sometimes group itching with dryness and irritation, and dry eyes can feel itchy. But persistent itching, especially with swelling or a pattern tied to seasons or pets, can mean something a lubricating drop’s label doesn’t cover. That’s a question for a doctor or pharmacist. Our guide to [eye drops for itchy eyes](/guides/eye-drops-for-itchy-eyes) has more.`,
      },
      { h: 'Simple ways to tell them apart' },
      {
        list: [
          `Ask where you were when it started: a heated room or a screen points to dryness; a campfire or a pool points to irritation from a trigger.`,
          `Notice whether it builds slowly or hits all at once.`,
          `Check whether it eases after an hour away from the setting.`,
          `If one eye suddenly feels like something is in it, assume it might be, and get it checked.`,
          `Pain, changes in your vision, or symptoms that keep coming back belong with an eye doctor whatever the cause.`,
        ],
      },
      { h: 'What Quell is and isn’t' },
      {
        p: `Quell is a lubricating eye drop designed to reinforce the tear film’s oil layer to help reduce moisture loss. It isn’t made to remove something from the eye or to address a reaction to a chemical. The caution on its panel reads: {warnings}. The full label is on our [Drug Facts page](/drug-facts).`,
      },
    ],
    faq: [
      {
        q: 'Is eye irritation the same as dry eyes?',
        a: 'Not quite. Dryness means the eye’s surface isn’t staying wet between blinks. Irritation is broader and covers anything that bothers the eye, including dryness, smoke, wind, chlorine or something in the eye.',
      },
      {
        q: 'Can dry eyes cause eye irritation?',
        a: 'Yes. Dryness is one of the common sources of irritation, but not the only one. Smoke, wind, chlorine, dust and things in the eye irritate it too, and irritation that continues is on the label’s list of reasons to stop and ask a doctor.',
      },
      {
        q: 'How can I tell if my eyes are dry or irritated by something?',
        a: 'Dryness usually builds slowly in dry or heated air and at screens, and eases when you leave. Irritation from a trigger often starts suddenly. If it feels like something is in the eye, get it checked.',
      },
    ],
  },
  {
    slug: 'dry-eyes-or-something-in-your-eye',
    title: 'Dry eyes or something in your eye? How to tell',
    description:
      'Both can feel gritty, but dryness and a speck in the eye need different responses. The signs that separate them, and when to stop and get help.',
    category: 'choosing',
    addedOn: '2026-11-28',
    body: [
      {
        p: `Dry eyes usually feel gritty in both eyes, build slowly, and ease when you leave dry or heated air or step away from a screen. Something in the eye usually starts suddenly, in one eye, often after wind, sawdust, grit or a lash, and keeps bothering you in one spot. If you think something is in your eye and it doesn’t clear quickly, don’t rub it or dig at it; see an eye doctor or urgent care.`,
      },
      { h: 'Why they feel so similar' },
      {
        p: `The front of the eye is very sensitive, and it reports many different problems with the same few sensations: grit, scratchiness, burning and watering. A dry patch on the surface, where the tear film has thinned between blinks, can feel exactly like a grain of sand. So can a real grain of sand. The feeling alone often can’t tell you which one you have, but the circumstances usually can.`,
      },
      { h: 'Signs that point to dryness' },
      {
        list: [
          `Both eyes feel it, even if one is a little worse.`,
          `It built over hours: through a workday, a drive or an evening of screens.`,
          `It’s worse in particular places, such as a heated house, an air-conditioned office, a car with vents on your face, or a windy day.`,
          `It eases after you close your eyes for a while, blink fully a few times, or move to more comfortable air.`,
          `It comes back on similar days in similar places.`,
        ],
      },
      {
        p: `Those patterns fit the way the tear film works. Its oil, water and mucus layers are spread by each blink, and dry, windy, heated or air-conditioned air speeds evaporation. Screens slow the blink rate. Our guide on [why eyes feel gritty](/guides/why-do-my-eyes-feel-gritty) explains more.`,
      },
      { h: 'Signs that point to something in the eye' },
      {
        list: [
          `It started suddenly, often at a moment you can name: a gust of wind, sanding, sweeping, cutting branches, grinding, a splash.`,
          `It’s in one eye.`,
          `You can point to a spot, or it’s worse when you blink or look in one direction.`,
          `The eye waters heavily and keeps watering.`,
          `Light bothers that eye more than usual.`,
          `It doesn’t ease with rest or a change of air.`,
        ],
      },
      { h: 'What to do if you think something is in your eye' },
      {
        p: `Don’t rub it. Rubbing can scratch the surface with whatever is trapped there. Don’t use your fingertip, a cotton swab or the tip of an eye drop bottle to try to fish it out. A lubricating drop isn’t made for removing objects, and putting a bottle tip near an irritated eye risks contaminating it, which the label itself warns about: {tip}.`,
      },
      {
        list: [
          `If it’s a chemical or cleaning product, follow that product’s label and call Poison Control at 1-800-222-1222 right away.`,
          `If it came from grinding, hammering, drilling or anything moving fast, get urgent care or an eye doctor promptly, even if it feels small.`,
          `If it’s a lash or a speck and it doesn’t clear on its own within a short time, see an eye doctor or urgent care.`,
          `If you wear contact lenses and suddenly feel something under one, the label doesn’t cover lenses; call your eye doctor.`,
        ],
      },
      {
        p: `Eye wash products and workplace eye wash stations have their own labels and instructions, and those are what to follow when one is on hand. [Eye drops vs. eye wash](/guides/eye-drops-vs-eye-wash) explains how the two kinds of product differ.`,
      },
      { h: 'When dryness and a speck happen together' },
      {
        p: `Sometimes both are true. Dry eyes may feel a speck of dust more sharply, and an eye that has had something in it can feel dry and sore for a while afterward. If the sudden, one-spot feeling has gone but a general gritty feeling remains, the remaining discomfort may be dryness. If you aren’t sure the object is gone, get it checked before reaching for a lubricating drop.`,
      },
      { h: 'Where a lubricating drop fits' },
      {
        p: `A lubricating drop is for ordinary dryness. Quell is a lubricating eye drop designed to reinforce the tear film’s oil layer to help reduce moisture loss. Its Drug Facts panel gives its Uses as: {uses}. The Directions line reads: {directions}. The caution reads: {warnings}.`,
      },
      {
        p: `Nothing in that label covers removing an object, rinsing out a chemical or soothing an injury. Those need care from a doctor. The whole panel is on our [Drug Facts page](/drug-facts).`,
      },
      { h: 'Signs that need prompt care' },
      {
        p: `Whatever the cause, some signs shouldn’t wait. The label’s stop-use section reads: {stopUse} Eye pain, a change in how you see, an eye injury, or a feeling that something is stuck that won’t go away all belong with an eye doctor or urgent care. [Eye symptoms that need a doctor](/guides/eye-symptoms-that-need-a-doctor) sets out the lines.`,
      },
      { h: 'Habits that cut down on both' },
      {
        list: [
          `Wear wraparound sunglasses on windy days and safety glasses when sawing, sanding, grinding or mowing.`,
          `Point car vents, heaters and fans away from your face.`,
          `Take breaks from screens and blink fully.`,
          `Wash your hands before touching your eyes.`,
          `Keep the area around your eyes clean of makeup flakes and loose lashes before bed.`,
        ],
      },
    ],
    faq: [
      {
        q: 'How do I know if something is in my eye or if it is just dry?',
        a: 'Dryness tends to affect both eyes, build slowly and ease when you leave the dry air or the screen. Something in the eye usually starts suddenly in one eye, often after wind or work, and stays in one spot.',
      },
      {
        q: 'Can dry eyes feel like something is in your eye?',
        a: 'Yes. A dry patch where the tear film has thinned can feel just like grit or sand. If it came on suddenly in one eye or won’t ease, assume something may be there and have it checked.',
      },
      {
        q: 'Should I use eye drops to get something out of my eye?',
        a: 'A lubricating drop isn’t made for removing objects, and bringing a bottle tip near the eye risks contaminating it. If something won’t clear on its own, see an eye doctor or urgent care.',
      },
    ],
  },
  {
    slug: 'dry-eyes-from-screens-vs-dry-air',
    title: 'Dry eyes from screens vs. dry air: what’s different?',
    description:
      'Screens dry the eyes by slowing your blinks; dry air does it by speeding evaporation. How to tell which is behind yours, and what helps each one.',
    category: 'choosing',
    addedOn: '2026-11-28',
    body: [
      {
        p: `Screens and dry air dry the eyes in different ways. A screen makes you blink less often and less completely, so the tear film isn’t refreshed. Dry, windy, heated or air-conditioned air makes the tear film evaporate faster between blinks. Screen dryness eases when you look away and blink; air dryness eases when you change the air. Many people get both at once, at a desk under a vent.`,
      },
      { h: 'How the tear film stays put' },
      {
        p: `Your eye is coated by the tear film, a thin layer with three parts: mucus close to the eye, water in the middle, and oil on top that slows evaporation. Each blink spreads a fresh coat. Between blinks, the film slowly thins. Two things decide how dry the eye’s surface gets: how often and how fully you blink, and how fast the film evaporates in the air around you.`,
      },
      { h: 'What screens do' },
      {
        p: `Looking at a screen changes blinking. People blink less often while they read or concentrate on a screen, and many of the blinks they make are partial, with the lids not fully closing. A monitor set high makes you open your eyes wider, exposing more of the surface. The air may be perfectly fine; the problem is that the tear film isn’t being renewed as often. Our guide to [screens and your tear film](/guides/screens-and-your-tear-film) explains the mechanics.`,
      },
      {
        list: [
          `It shows up during reading, gaming, coding, video editing or scrolling, and eases soon after you stop.`,
          `It’s worse with small text and close screens, like a phone held near your face.`,
          `It can happen anywhere, even in humid weather or outdoors.`,
          `A few full, deliberate blinks bring quick, short-lived comfort.`,
        ],
      },
      { h: 'What dry air does' },
      {
        p: `Dry air works on evaporation instead. Heated winter air, air-conditioned rooms, car vents, ceiling fans, wind and high altitude all speed the loss of water from the tear film between blinks, even if you blink normally. [Dry air, wind and altitude](/guides/dry-air-wind-and-altitude) covers the conditions.`,
      },
      {
        list: [
          `It shows up in particular places: a heated bedroom, an office under a vent, a windy beach, a car with the air on high.`,
          `It’s often seasonal, worse when the heat comes on in fall or the air conditioning in summer.`,
          `It happens even when you’re not looking at anything in particular, like waking up dry after a night with the heat running.`,
          `It eases when you move to different air or redirect the flow.`,
        ],
      },
      { h: 'A simple way to tell which one it is' },
      {
        list: [
          `Try a screen in good air: read on a tablet in a comfortable room with no vent on you. Dry eyes after an hour point toward screen habits.`,
          `Try good habits in dry air: sit by the heater or under the vent with a paper book and take regular breaks. Dry eyes anyway point toward the air.`,
          `Compare the weekend with the workweek. Office air and work screens often stack together.`,
          `Notice the season. If it’s much worse when the furnace runs, the air plays a big part.`,
        ],
      },
      { h: 'Fixes for screen dryness' },
      {
        list: [
          `Every twenty minutes or so, look at something across the room for about twenty seconds.`,
          `Make a few full, slow blinks, with the lids touching, whenever you look away.`,
          `Lower the monitor so you look slightly down at it.`,
          `Make text larger so you don’t lean in and stare.`,
          `Hold a phone at chest height instead of near your face.`,
        ],
      },
      {
        p: `Our guide on [why eyes feel dry at the computer but not the TV](/guides/dry-eyes-at-the-computer-but-not-the-tv) looks at why distance and task matter.`,
      },
      { h: 'Fixes for dry-air dryness' },
      {
        list: [
          `Point vents, heaters and fans away from your face.`,
          `Use a clean humidifier in the room where you spend the most time.`,
          `Set the car’s airflow to the floor and windshield, not the dash vents.`,
          `Wear wraparound glasses outside on windy days.`,
          `Turn the heat or air conditioning down a little where you can.`,
        ],
      },
      {
        p: `Our guide on [what humidity is good for dry eyes](/guides/what-humidity-is-good-for-dry-eyes) helps you read an indoor humidity monitor.`,
      },
      { h: 'Where a lubricating drop fits in' },
      {
        p: `A lubricating drop works alongside these changes, whichever cause you have. Quell is a lubricating eye drop designed to reinforce the tear film’s oil layer to help reduce moisture loss. Its label gives the use as: {uses}. How to use it: {directions}. It isn’t a substitute for blinking or for fixing the air; it adds to them.`,
      },
      {
        p: `The caution reads: {warnings}. If you wear contact lenses, the label doesn’t cover using it with them; that’s a question for your eye doctor. The panel is on our [Drug Facts page](/drug-facts).`,
      },
      { h: 'When it isn’t either one' },
      {
        p: `If your eyes stay dry after you’ve changed both the screen habits and the air, or if they hurt or your vision changes, it’s time for an eye doctor, who can find the cause and decide what to do. The label lists when to stop: {stopUse}`,
      },
    ],
    faq: [
      {
        q: 'Are dry eyes from screens different from dry eyes from dry air?',
        a: 'Yes. Screens make you blink less often and less fully, so the tear film isn’t renewed. Dry air makes the tear film evaporate faster between blinks. Many people have both at a desk under a vent.',
      },
      {
        q: 'Can you get dry eyes from a screen in humid weather?',
        a: 'You can. Screen dryness comes from slower, partial blinking rather than the air, so it can happen anywhere. Breaks, full blinks and a lower screen help more than changing the room.',
      },
      {
        q: 'How do I know if my dry eyes are caused by the air in my house?',
        a: 'Notice whether they’re worse in particular rooms or seasons, such as when the heat runs, and whether they ease when you change rooms or redirect vents. Waking up dry after a heated night also points to the air.',
      },
    ],
  },
  {
    slug: 'eye-drops-without-chemicals-what-that-means',
    title: 'Eye drops without chemicals: what that really means',
    description:
      'Every eye drop is made of chemicals, water included. What people usually mean by “no chemicals,” and how to check a label for the things they want to skip.',
    category: 'formula',
    addedOn: '2026-11-28',
    body: [
      {
        p: `No eye drop is truly free of chemicals, because water, salt and oils are chemicals too. When people search for eye drops without chemicals, they usually mean drops without preservatives, dyes, fragrance or ingredients they can’t pronounce. The way to check is the Drug Facts panel, which lists every active and inactive ingredient. Quell contains no preservatives, and its panel names each of its {inactiveCount} inactive ingredients.`,
      },
      { h: 'Why “chemical-free” can’t be literal' },
      {
        p: `Everything in a bottle of eye drops is a chemical substance, the same way everything in a glass of water is. Sterile water is a chemical. So is sodium chloride, the salt that appears on many eye drop labels. A word that sounds technical isn’t a sign of something harsh, and a word that sounds natural isn’t a sign of something gentle. What matters is what the ingredient is, why it’s there, and whether you personally react to it.`,
      },
      {
        p: `That’s why “chemical-free” doesn’t appear on Quell’s label, and why the Drug Facts panel, not a slogan, is where to look.`,
      },
      { h: 'What people usually want to avoid' },
      {
        p: `In practice, people who ask for drops without chemicals tend to have a short list in mind:`,
      },
      {
        list: [
          `Preservatives, especially for drops used several times a day. Our guide to [benzalkonium chloride in eye drops](/guides/benzalkonium-chloride-in-eye-drops) explains the most familiar one.`,
          `Dyes and added fragrance; see [are there dyes or fragrance in Quell?](/guides/are-there-dyes-or-fragrance-in-quell-eye-drops)`,
          `Parabens; see [does Quell contain parabens?](/guides/does-quell-contain-parabens)`,
          `Ingredients they’ve reacted to before, which differ from person to person.`,
        ],
      },
      {
        p: `Each of those can be checked on a label in a minute, which is more useful than any general promise on the front of a box.`,
      },
      { h: 'How to read an ingredient list for this' },
      {
        list: [
          `Start with the active ingredients. They’re listed with their strength and a Purpose, which tells you what job each one does.`,
          `Then read the inactive ingredients. Everything else in the bottle is here.`,
          `Look for a preservative. If the product is preservative-free, the label or carton usually says so plainly, and no preservative appears in the list.`,
          `Check the Warnings for any ingredient-related caution, such as an allergy note.`,
          `If a name is unfamiliar, look it up or ask a pharmacist rather than guessing from how it sounds.`,
        ],
      },
      {
        p: `Our guide on [active vs. inactive ingredients](/guides/active-vs-inactive-ingredients-in-eye-drops) explains why labels split the list in two.`,
      },
      { h: 'What Quell’s label lists' },
      {
        p: `Quell’s active ingredients are {actives}. On the panel, the first two are listed as lubricants and the third as an emollient. Its inactive ingredients are {inactives}. That is the full list the panel gives.`,
      },
      {
        p: `Quell contains no preservatives. There’s no dye or fragrance on the inactive list. And the panel’s caution, which is about one of those inactive ingredients, reads: {warnings}. The emu oil it refers to is described on the carton this way: {emuOil}`,
      },
      { h: 'The names that sound technical' },
      {
        p: `A few of Quell’s inactive ingredients have names that sound like lab chemicals to many shoppers. Each has its own guide on this site, explaining what it is and why a formula might include it:`,
      },
      {
        list: [
          `[Caprylyl glycol](/guides/caprylyl-glycol-in-eye-drops)`,
          `[Glyceryl laurate](/guides/glyceryl-laurate-in-eye-drops) and [glyceryl undecylenate](/guides/glyceryl-undecylenate-in-eye-drops)`,
          `[Poloxamer 188 and tromethamine](/guides/poloxamer-188-and-tromethamine-in-eye-drops)`,
          `[Dead Sea salt](/guides/dead-sea-salt-in-eye-drops), which the panel lists with its chemical name, sodium chloride`,
          `[Terminalia chebula](/guides/terminalia-chebula-in-eye-drops), a plant ingredient with a Latin name`,
        ],
      },
      {
        p: `Notice that the plant ingredient has the most scientific-sounding name on the list, and table salt is written as sodium chloride. How a name sounds says little about where an ingredient comes from.`,
      },
      { h: 'Natural doesn’t mean right for everyone' },
      {
        p: `Some people look for drops without chemicals because they’d rather use natural ingredients. Quell includes several that come from animals, plants and the sea, and our guide to [the natural ingredients in Quell](/guides/natural-ingredients-in-quell) goes through them. But a natural ingredient can still be one you react to. That’s exactly why the egg and bird caution is printed on the panel. If you have allergies or sensitivities, read every ingredient, not just the ones that sound unfamiliar, and ask a pharmacist about any you aren’t sure of.`,
      },
      { h: 'Sterile isn’t the same as chemical-free' },
      {
        p: `Eye drops are made as sterile products, and the bottle comes sealed. Sterility is about the absence of germs, not the absence of ingredients. Even a preservative-free drop needs care once it’s open, which is why the label says: {tip}. Our guide on [sterile water in eye drops](/guides/sterile-water-in-eye-drops) covers the water that makes up most of a drop.`,
      },
      { h: 'Questions to take to a pharmacist' },
      {
        list: [
          `Is any ingredient on this list one I’ve reacted to in another product?`,
          `Does this drop contain a preservative, and does that matter for how often I use it?`,
          `Is it right to use with my contact lenses or my other eye drops? (Quell’s label doesn’t cover either.)`,
        ],
      },
      { h: 'Reading the whole panel' },
      {
        p: `Ingredients are only part of the label. Quell’s Uses line reads: {uses}. The directions read: {directions}. And the stop-use section reads: {stopUse} You can read every section, ingredients included, on our [Drug Facts page](/drug-facts).`,
      },
    ],
    faq: [
      {
        q: 'Are there eye drops without chemicals?',
        a: 'Not literally, because water, salt and oils are chemicals too. What most people mean is drops without preservatives, dyes or fragrance, and the Drug Facts panel lists every ingredient so you can check.',
      },
      {
        q: 'Does Quell have chemicals in it?',
        a: 'Like every eye drop, it’s made of chemical substances, starting with sterile water. It contains no preservatives, and its Drug Facts panel names all three active ingredients and all of its inactive ingredients.',
      },
      {
        q: 'Why do natural ingredients have chemical-sounding names on labels?',
        a: 'Labels use standard ingredient names. Salt appears as sodium chloride and a plant extract can appear under its Latin name, so a technical-sounding name says little about where an ingredient comes from.',
      },
    ],
  },
  {
    slug: 'eye-drops-dosage-on-the-label',
    title: 'Eye drops dosage: reading the Directions line',
    description:
      'Quell’s dosage is one drop, three times a day, in each eye. How to read that line, what it adds up to, and the questions it leaves to your doctor.',
    category: 'label',
    addedOn: '2026-11-28',
    body: [
      {
        p: `The dosage for an over-the-counter eye drop is printed in the Directions section of its Drug Facts panel. Quell’s reads: {directions}. That’s one drop per dose, three doses a day, given to each eye, which adds up to six drops a day across both eyes. The label doesn’t set clock times; questions it doesn’t answer belong with your eye doctor or pharmacist.`,
      },
      { h: 'Where the dosage is on the label' },
      {
        p: `A Drug Facts panel runs in a fixed order. On Quell’s carton, Directions comes after the Warnings and the line about keeping it out of reach of children, and before Other information and the Inactive ingredients. It’s one short line. Our guide to the [Directions section](/guides/directions-section-eye-drop-label) walks through the section as a whole; this page looks at the dosage inside it.`,
      },
      { h: 'Reading the line one part at a time' },
      {
        list: [
          `“Apply” is the instruction itself: put the drop in the eye.`,
          `“1 drop” is the amount for one dose.`,
          `“3 times per day” is how many doses in a day.`,
          `“In each eye” means each eye gets its own drop at each dose.`,
        ],
      },
      {
        p: `Put together, a full day on the label’s schedule is three moments when you put one drop in the right eye and one in the left. [Why does the label say 1 drop 3 times a day?](/guides/why-does-the-label-say-1-drop-3-times-a-day) looks at why the directions are written that way.`,
      },
      { h: 'Why dosage is counted in drops' },
      {
        p: `Eye drop doses are written in drops rather than milliliters because a drop is what the bottle delivers and what the eye can hold. Measuring a fraction of a milliliter at home isn’t practical. Our guide on [eye drop volume per drop](/guides/eye-drop-volume-per-drop) explains why one drop is the unit, and why a second drop right after the first mostly runs out.`,
      },
      { h: 'What the dosage line doesn’t say' },
      {
        p: `The Directions line is short on purpose, and it leaves several things out:`,
      },
      {
        list: [
          `No clock times. Morning, midday and evening is a common way to spread three doses, but the label doesn’t require a particular schedule.`,
          `No minimum gap between doses.`,
          `No separate directions for children, contact lens wearers or people using other eye drops.`,
          `No instruction for a missed dose.`,
          `No course length, apart from the stop-use section’s 72-hour line.`,
        ],
      },
      {
        p: `Each of those is a question for a pharmacist or eye doctor rather than a gap to fill with a guess. If you miss a dose, our guide to [what to do if you miss a dose](/guides/what-if-i-miss-a-dose-of-eye-drops) explains why doubling up isn’t the answer.`,
      },
      { h: 'Using more or less than the label says' },
      {
        p: `If you want to use more drops a day than the label directs, ask your eye doctor or pharmacist first. Our guide on whether you [can use more than three drops a day](/guides/can-i-use-more-than-three-drops-a-day) covers that question. If a doctor has given you different directions, that’s their call to make for your eyes, and our guide on [when a doctor’s directions differ from the label](/guides/what-if-a-doctor-gives-different-eye-drop-directions) explains how the two fit together.`,
      },
      { h: 'Fitting the dosage into a real day' },
      {
        list: [
          `Link each dose to something you already do: breakfast, lunch and getting ready for bed.`,
          `Keep the bottle where you’ll see it at those times, within its storage range: {storage}.`,
          `If you work nights, count “per day” across your waking hours; our guide on [what 3 times per day means if you work nights](/guides/what-3-times-per-day-means-if-you-work-nights) covers shift schedules.`,
          `Wash your hands first, and remember the line about the tip: {tip}.`,
        ],
      },
      { h: 'How long a bottle lasts at this dosage' },
      {
        p: `Quell comes in a {size} bottle. The label doesn’t say how many drops a bottle holds, and drop size varies with how the bottle is held and squeezed, so we don’t give a count of days. If you use it every day on the label’s schedule, plan to reorder before you run low. [What size is a bottle of Quell?](/guides/what-size-is-a-bottle-of-quell) has more on the bottle itself.`,
      },
      { h: 'When to stop, whatever the dosage' },
      {
        p: `The dosage line never overrides the warnings. The label’s stop-use section reads: {stopUse} The caution reads: {warnings}. And under “Do not use”: {doNotUse}. The full panel is on our [Drug Facts page](/drug-facts).`,
      },
    ],
    faq: [
      {
        q: 'What is the dosage for Quell eye drops?',
        a: 'The Directions line on Quell’s label reads: {directions}. That is one drop per dose, three doses a day, with each eye getting its own drop.',
      },
      {
        q: 'How many eye drops should I use in a day?',
        a: 'For Quell, the label directs one drop in each eye three times a day, which comes to six drops across both eyes. For any other drop, follow its own Directions line, and ask a pharmacist before using more.',
      },
      {
        q: 'Do eye drop directions say what time of day to use them?',
        a: 'Quell’s label gives a number of doses per day, not clock times. Many people spread them across morning, midday and evening; a pharmacist can help if you have a schedule question.',
      },
    ],
  },
  {
    slug: 'can-i-change-my-eye-drop-order-after-paying',
    title: 'Can I change my eye drop order after paying?',
    description:
      'There’s no edit button on a paid Quell order. What can still change, what can’t, and the fastest way to ask before your order ships.',
    category: 'ordering',
    addedOn: '2026-11-28',
    body: [
      {
        p: `A paid Quell order can’t be edited online. There’s no edit button, and our terms don’t promise that a placed order can be changed. If you need to fix something, call {phone} ({hours}) with your order number as soon as you can, before the order ships. The email address on an order can be corrected; other changes usually mean canceling before shipment and ordering again, which we can’t promise in advance.`,
      },
      { h: 'What happens after you pay' },
      {
        p: `When you submit payment on the secure payment page, the order is charged, and you get a confirmation email with your order number. From there, orders are packed by hand in Brentwood, Tennessee. Once a box is packed and handed off, the contents and the address on the label are fixed. That’s why speed matters more than anything else when you want something changed.`,
      },
      {
        p: `The [order lookup page](/orders) shows where your order is. Enter your order number and the email you checked out with, and you’ll see one of these statuses:`,
      },
      {
        list: [
          `Awaiting payment: payment hasn’t gone through, so nothing has been charged.`,
          `Paid, with a note that we’re getting it ready to ship: payment is in, and this is the window for a change request.`,
          `Shipped: the box is on its way, and the shipping email has the details.`,
          `Canceled: the order won’t ship, and you weren’t charged or you were refunded.`,
        ],
      },
      { h: 'Changes we can make' },
      {
        p: `The order’s email address can be corrected. If you mistyped it or want the receipt and tracking at a different inbox, call and give us the order number and the right address; the confirmation is sent again to the corrected one. After that, use the new address with your order number on the lookup page. Our guide on [changing the email on an eye drop order](/guides/can-i-change-the-email-on-my-eye-drop-order) covers this in detail.`,
      },
      { h: 'Changes that usually mean a new order' },
      {
        p: `Quantity and address changes aren’t edits we can make inside a paid order. What we can talk about on the phone, if the order hasn’t shipped, is whether it can be canceled so you can place a fresh one with the right details. Whether that’s still possible depends on how far along the order is, so it can’t be promised ahead of time.`,
      },
      {
        list: [
          `Wrong quantity: if you’d like more bottles, a second order is the simplest route; see [adding a bottle to an eye drop order](/guides/can-i-add-a-bottle-to-my-eye-drop-order).`,
          `Too many bottles: if it ships anyway, unopened bottles can be refunded within {returnDays} days of delivery without sending them back.`,
          `Wrong address: call right away; our guide on [entering the wrong shipping address](/guides/wrong-shipping-address) explains what happens if it ships.`,
          `Wrong recipient for a gift: the same as an address change; call before it ships.`,
        ],
      },
      { h: 'If the order has already shipped' },
      {
        p: `Once the shipping email arrives, the box is out of our hands. Our [terms](/terms) say that risk of loss passes on delivery to the address you provided, and that we aren’t responsible for delays caused by the carrier or an incorrect address. What still applies after shipment:`,
      },
      {
        list: [
          `Refunds on unopened bottles within {returnDays} days of delivery; nothing needs to be mailed back.`,
          `A replacement if the order arrives damaged, incorrect or with a broken tamper seal, also within {returnDays} days.`,
          `Original shipping isn’t refunded.`,
        ],
      },
      { h: 'Before you call' },
      {
        list: [
          `Have your order number from the confirmation email ready.`,
          `Know the email address you checked out with.`,
          `Know exactly what you want changed: the new email, the right quantity, or the correct address.`,
          `Call during {hours}; outside those hours, use the [contact page](/about#contact) and call when the line opens.`,
        ],
      },
      { h: 'Things that never need changing' },
      {
        p: `There’s no subscription on this site, so a paid order doesn’t set up any future charge. The one reorder reminder email some customers get later is only a reminder; nothing is charged unless you check out again. There are no promo codes to add after the fact either, so you aren’t missing a discount by not reordering.`,
      },
      { h: 'Avoiding changes next time' },
      {
        list: [
          `Check the cart’s quantity before paying; [how to change the quantity in your cart](/guides/editing-your-cart) shows where.`,
          `Read the shipping address and email on the checkout form once more, especially if your browser filled them in.`,
          `If you order for someone else, confirm their apartment or unit number before you start.`,
          `Use the email you check most, since that’s where the confirmation and tracking go.`,
        ],
      },
      { h: 'If you just want to cancel' },
      {
        p: `If the real goal is to stop the order entirely, the steps are the same: call quickly, before it ships. Our guide to [canceling an eye drop order](/guides/can-i-cancel-an-eye-drop-order) explains what happens in each status. And if the bottles have already arrived, leave them sealed; an unopened bottle qualifies for the refund on the terms page.`,
      },
    ],
    faq: [
      {
        q: 'Can I edit my Quell order after I pay?',
        a: 'Not online. A paid order has no edit button. Call {phone} ({hours}) with your order number before it ships; the email on an order can be corrected, and other changes usually mean canceling before shipment and ordering again.',
      },
      {
        q: 'How long do I have to change an eye drop order?',
        a: 'Only until it ships, and orders are packed by hand, so there’s no fixed window. Check the order lookup page; while it shows paid and being prepared, call right away.',
      },
      {
        q: 'What if my order shipped before I could change it?',
        a: 'Unopened bottles can be refunded within the refund window without being sent back, and damaged, incorrect or broken-seal orders are replaced. Original shipping isn’t refunded.',
      },
    ],
  },
  {
    slug: 'can-i-add-a-bottle-to-my-eye-drop-order',
    title: 'Can I add a bottle to my eye drop order?',
    description:
      'A paid Quell order can’t have bottles added to it. Your options: a second order, or calling before it ships. How shipping works out each way.',
    category: 'ordering',
    addedOn: '2026-11-28',
    body: [
      {
        p: `You can’t add bottles to a Quell order after paying for it. The simplest way to get more is a second order, which is charged and shipped on its own. If the first order hasn’t shipped and you’d rather have everything in one box, call {phone} ({hours}) quickly and ask whether it can be canceled so you can reorder the full amount; that can’t be promised in advance.`,
      },
      { h: 'Why a paid order can’t grow' },
      {
        p: `The total you approve on the secure payment page is the total that’s charged. Our checkout doesn’t reopen a paid order to add items to it, and adding a bottle would mean a new amount to charge. So once you’ve paid, the bottles in that order are the bottles that ship.`,
      },
      { h: 'Option 1: place a second order' },
      {
        p: `Most people who want one more bottle simply order again. It takes a couple of minutes and needs no call.`,
      },
      {
        list: [
          `Add the extra bottles to your cart and check out as usual.`,
          `Use the same email if you want both confirmations in one inbox.`,
          `Double-check the shipping address, especially if you want both boxes at the same place.`,
          `Each order gets its own order number, confirmation and tracking.`,
        ],
      },
      {
        p: `Two orders aren’t merged after payment, and they may not arrive together. Our guide to [placing two separate eye drop orders](/guides/can-i-place-two-separate-eye-drop-orders) covers how they’re handled.`,
      },
      { h: 'How shipping adds up' },
      {
        p: `Shipping is charged once per order. Orders below {freeBottles} bottles pay {shipping}; orders of {freeBottles} or more ship free. That makes the math worth a look before you decide how to add a bottle:`,
      },
      {
        list: [
          `If your first order was already {freeBottles} bottles or more, a small second order is charged shipping on its own.`,
          `If your first order was one or two bottles, a second order of one bottle is also charged shipping on its own.`,
          `If both orders together would reach {freeBottles} bottles, one combined order would have shipped free; that’s the case for calling about the first order before it ships.`,
        ],
      },
      {
        p: `Your cart shows the shipping line before you pay, so you can see the exact difference. [Why shipping is charged once per order](/guides/why-shipping-is-charged-once-per-order) explains the rule.`,
      },
      { h: 'Option 2: call before the first order ships' },
      {
        p: `If you’d rather have everything in one box, call while the order lookup page still shows the order as paid and being prepared. Ask whether it can be canceled so you can place one order for the full number of bottles. Orders are packed by hand, so how far along yours is decides what’s possible, and we can’t promise it. Have your order number and checkout email ready.`,
      },
      { h: 'When you meant to order more from the start' },
      {
        p: `The buy panel starts at two bottles, and you can choose a different number before adding to the cart. It’s easy to change that number in the cart and then forget to check it before paying. If you ended up with fewer bottles than you meant to buy, a second order is the fastest fix. If you ended up with more than you wanted, keep the extras sealed: unopened bottles can be refunded within {returnDays} days of delivery without being sent back, as our guide on [ordering too many bottles](/guides/ordered-too-many-bottles-of-eye-drops) explains.`,
      },
      { h: 'Adding a bottle for someone else' },
      {
        p: `If the extra bottle is a gift or for a family member at another address, a second order is the right tool anyway, because each order ships to one address. Put their name and address on the second order, and use your own email so you get the tracking. Our guide on [ordering eye drops for someone else](/guides/ordering-eye-drops-for-someone-else) has more.`,
      },
      { h: 'Adding a bottle because you’re running low' },
      {
        p: `Sometimes the reason for wanting one more bottle is that the first ones are going faster than expected. That’s a reorder rather than an addition, and it works the same way: a new order, its own confirmation and its own tracking. Some customers get a single reminder email after an order suggesting it may be time to reorder; it never charges anything on its own. Our guide on [how to reorder Quell](/guides/how-to-reorder-quell) walks through it, and [keeping spare bottles](/guides/keeping-spare-bottles) covers where to store a backup so it stays within the label’s range.`,
      },
      { h: 'HSA and FSA receipts' },
      {
        p: `Each order produces its own confirmation email. If you’re paying with an HSA or FSA card or filing a claim, you’ll have two receipts instead of one; keep both. Your plan administrator can tell you what they need.`,
      },
      { h: 'Before you check out again' },
      {
        list: [
          `Look at the quantity in the cart one more time.`,
          `Check that the address matches the one you want.`,
          `See the shipping line and the total before you continue to payment.`,
          `Remember the label’s storage line if you’ll be keeping extras: {storage}.`,
        ],
      },
    ],
    faq: [
      {
        q: 'Can I add an item to my order after paying?',
        a: 'Not to a Quell order. A paid order can’t have bottles added. Place a second order, or call {phone} before the first one ships to ask whether it can be canceled so you can reorder the full amount.',
      },
      {
        q: 'Will a second eye drop order be charged shipping?',
        a: 'Shipping is charged once per order. A second order below the free-shipping quantity pays {shipping} on its own; an order of {freeBottles} or more bottles ships free.',
      },
      {
        q: 'Will my two eye drop orders ship in one box?',
        a: 'No. Each paid order is packed and shipped on its own, with its own tracking, and they may not arrive together.',
      },
    ],
  },
  {
    slug: 'can-i-change-the-email-on-my-eye-drop-order',
    title: 'Can I change the email on my eye drop order?',
    description:
      'Yes. Call with your order number and we can correct the email on a Quell order and resend the confirmation. What changes after that, and why.',
    category: 'ordering',
    addedOn: '2026-11-28',
    body: [
      {
        p: `Yes. If the email on your Quell order is wrong or you’d like it to go to a different inbox, call {phone} ({hours}) with your order number. We can correct the email address on the order and send the confirmation again to the new one. After that, use the new address with your order number on the order lookup page.`,
      },
      { h: 'What the order email is used for' },
      {
        p: `The email you enter at checkout does three jobs. It receives the confirmation email with your order number. It receives the shipping email, with tracking when there’s a number to share. And together with the order number, it’s how the [order lookup page](/orders) finds your order. A wrong email means missing all three.`,
      },
      { h: 'Common reasons to change it' },
      {
        list: [
          `A typo, such as a missing letter or a misspelled provider.`,
          `A work email you won’t check over the weekend or the holidays.`,
          `An old address you’ve stopped using.`,
          `A gift order where you’d like the shipping email to go to you instead of the recipient, or the other way round.`,
          `A shared family inbox you’d rather not use for this order.`,
        ],
      },
      { h: 'How to ask for the change' },
      {
        list: [
          `Find your order number. If the confirmation went to the wrong inbox, check that inbox if you can, or have the name and address you ordered under ready.`,
          `Call {phone} during {hours}, or use the [contact page](/about#contact) outside those hours.`,
          `Give the new email address and spell it out.`,
          `Watch for the confirmation email at the new address once it’s been changed.`,
        ],
      },
      {
        p: `Before it’s saved, the new address is checked the same way checkout checks addresses, so a second typo is less likely to slip through. It also helps to read the address back slowly on the call, letter by letter, and to say whether it uses a dot, a dash or an underscore, since those are the characters most often misheard over the phone.`,
      },
      { h: 'If the order has already shipped' },
      {
        p: `An email correction doesn’t change anything about the package itself. If the order shipped before the email was fixed, the shipping notice may have gone to the old address. Ask when you call whether the shipping notice can be sent again to the corrected address, so you have the tracking link.`,
      },
      { h: 'After the change' },
      {
        p: `Order lookup needs the order number plus the email on the order, so once the email is corrected, the old address no longer works there. Use the new one. Any later emails about that order, such as a resent shipping notice, go to the address on the order at that time.`,
      },
      { h: 'Mistyped it at checkout? What checkout does first' },
      {
        p: `Checkout tries to catch common slips before you pay, such as a misspelled email provider, and suggests a correction. If you didn’t see a suggestion and your confirmation never arrived, check spam and junk folders first. Our guide on [mistyping your email at checkout](/guides/mistyped-email-at-checkout) walks through what to look for.`,
      },
      { h: 'Changing other details at the same time' },
      {
        p: `An email correction is a change we can make to a paid order. Quantity and address aren’t. If you’re calling about the email and also realize the address or the number of bottles is wrong, mention it on the same call, before the order ships. Our guide on [changing an eye drop order after paying](/guides/can-i-change-my-eye-drop-order-after-paying) explains what’s possible for each.`,
      },
      { h: 'Sharing the tracking instead of changing the email' },
      {
        p: `If the only reason for a change is that someone else wants to follow the package, such as a gift recipient or a family member at home, you may not need to change anything. Forward them the shipping email when it arrives. The order stays under your email, so the confirmation, the lookup page and any call about the order still run through you, and the person waiting for the box can watch for it too.`,
      },
      { h: 'Picking the right email next time' },
      {
        list: [
          `Use the inbox you check most often, on your phone if possible.`,
          `For gifts, use your own email if you want to watch the tracking yourself.`,
          `If you use a work email, make sure you’ll see it during the days the order is on its way.`,
          `If your browser fills in an old address, clear the field and type the current one.`,
        ],
      },
      {
        p: `Our guide on [which email to use to order eye drops](/guides/which-email-to-use-when-ordering-eye-drops) has more on choosing between personal, work and shared inboxes.`,
      },
      { h: 'Is an email about my order real?' },
      {
        p: `Order emails from us contain your order number and the details of what you bought. We won’t ask for your card number by email. If you’re unsure about a message, don’t click its links; go to the order lookup page yourself, or call the number on our [contact page](/about#contact).`,
      },
    ],
    faq: [
      {
        q: 'How do I update the email address on an eye drop order?',
        a: 'Call {phone} ({hours}) with your order number and the correct address. We can update the email on the order and send the confirmation again to the new inbox.',
      },
      {
        q: 'Will I get the shipping email if I change my email after the order ships?',
        a: 'The original shipping notice may have gone to the old address. When you call to correct the email, ask whether the shipping notice can be sent again so you have the tracking details.',
      },
      {
        q: 'Which email do I use for order lookup after changing it?',
        a: 'The new one. Order lookup matches the order number with the email currently on the order, so the old address stops working there once it has been corrected.',
      },
    ],
  },
  {
    slug: 'shipping-eye-drops-to-a-temporary-work-assignment',
    title: 'Shipping eye drops to a temporary work assignment',
    description:
      'Travel nurses, contract crews and seasonal workers move often. How to ship eye drops to short-term housing so the box finds you there.',
    category: 'shipping',
    addedOn: '2026-11-28',
    body: [
      {
        p: `To ship eye drops to a temporary work assignment, use the full street address where you’re staying, with the apartment, room or unit number on checkout’s second address line, and your own name exactly as the building or host knows it. Order early in the assignment, not in its last week, and watch the tracking email so you know when the box arrives.`,
      },
      { h: 'Who this is for' },
      {
        p: `Travel nurses and therapists on short contracts, traveling technicians, contract construction and utility crews, seasonal resort and farm workers, and anyone else who lives somewhere for a few weeks or months at a time. Short-term housing varies: furnished apartments, extended-stay hotels, a room in someone’s house, an RV at a campground, or company housing near a job site.`,
      },
      { h: 'Getting the address right' },
      {
        list: [
          `Use the street address of the place you’re living, not the hospital, office or job site, unless you’ve confirmed packages are accepted there.`,
          `Put the apartment, suite, room or site number on the second address line every time.`,
          `Use your own full name as it appears on the lease, booking or host’s records.`,
          `If you’re staying with a host or in company housing where mail goes to someone else, add “c/o” and their name; our guide to [shipping in care of someone else](/guides/shipping-eye-drops-in-care-of-someone-else) shows the format.`,
          `Use a phone number you’ll actually answer on the road.`,
        ],
      },
      { h: 'Extended-stay hotels and furnished rentals' },
      {
        p: `Many extended-stay hotels accept packages for guests at the front desk, but practices differ. Ask before you order, and ask for the exact way to address a package to a guest. For a furnished rental, ask the host or property manager where packages go and whether anyone else will see them first. Our guides to [shipping to a hotel](/guides/shipping-eye-drops-to-a-hotel) and [shipping to a vacation rental](/guides/shipping-eye-drops-to-a-vacation-rental) cover both in more detail.`,
      },
      { h: 'Timing the order' },
      {
        p: `No delivery date is promised, so give the box time. Order soon after you arrive and know your address, rather than in the last week of a contract. If your assignment might end early or be extended, it’s safer to order to your home address before you leave and pack the bottle with you. The tracking email tells you when the box is on its way, and the [order lookup page](/orders) shows its status.`,
      },
      { h: 'If your assignment ends before the box arrives' },
      {
        p: `Once an order ships, the address on it can’t be changed by us, and our [terms](/terms) say we aren’t responsible for delays caused by an incorrect address. If you’re leaving before it arrives, ask the building, host or front desk whether they can hold it for pickup or pass it to a coworker who’s staying on. If it’s returned to us, our guide on [packages returned to sender](/guides/eye-drop-package-returned-to-sender) explains what happens next.`,
      },
      { h: 'Shipping to the job site instead' },
      {
        p: `Some crews have a trailer or office that takes deliveries. If yours does, ask the site manager how to address a package and who signs for it. [Shipping eye drops to a job site](/guides/shipping-eye-drops-to-a-job-site) covers that route.`,
      },
      { h: 'Heat, cold and a box left outside' },
      {
        p: `Short-term housing often has no secure package room, and a box can sit on a doorstep or in a lobby for a while. The label’s storage line reads: {storage}. If you’re working a long shift in summer heat or a northern winter, ask a neighbor or the front desk to bring it in. When it arrives, check the box and the bottle before first use. {appearance}`,
      },
      { h: 'What to tell the host or front desk' },
      {
        list: [
          `Your full name, exactly as it will appear on the box.`,
          `The day you ordered, so they know to expect a package.`,
          `Whether it’s fine to leave it in your room or unit, or whether you’ll pick it up.`,
          `That it’s a small box with eye drops inside that should be kept indoors at room temperature.`,
        ],
      },
      { h: 'What it costs to ship' },
      {
        p: `Quell ships from Brentwood, Tennessee, to US addresses only. Shipping is {shipping} on smaller orders, and orders of {freeBottles} or more bottles ship free. If you’re on assignment for several months, ordering enough for the whole contract in one box may save a second shipping charge, and it means one delivery to watch for instead of two.`,
      },
      { h: 'Using your drops on long shifts' },
      {
        p: `Many temporary assignments involve long shifts in dry hospital, office or industrial air. Quell is a lubricating eye drop designed to reinforce the tear film’s oil layer to help reduce moisture loss. Its Uses line reads: {uses}. Keep the bottle in your bag rather than a car parked through a hot or freezing shift. Our guide on [dry eyes during long nursing shifts](/guides/dry-eyes-on-long-nursing-shifts) covers hospital work.`,
      },
    ],
    faq: [
      {
        q: 'Can I ship eye drops to my travel nurse housing?',
        a: 'Yes, to any US street address. Put your unit or room number on the second address line, use your own name as the housing knows it, and ask the host or front desk how packages are handled before you order.',
      },
      {
        q: 'What if I leave my temporary address before my eye drops arrive?',
        a: 'Once an order ships, its address can’t be changed. Ask the host, building or front desk to hold the box or pass it on, and call us if it comes back to us.',
      },
      {
        q: 'Should I order eye drops before a travel assignment or after I arrive?',
        a: 'If you know your address and have weeks left, ordering after you arrive works. If the dates may change, order to your home address before you leave and pack the bottle with you.',
      },
    ],
  },
  {
    slug: 'what-counts-as-an-unopened-bottle-for-a-refund',
    title: 'What counts as an unopened bottle for a refund?',
    description:
      'Quell refunds unopened bottles within 30 days of delivery. What “unopened” means in practice, what happens if you opened the box, and how to ask.',
    category: 'returns',
    addedOn: '2026-11-28',
    body: [
      {
        p: `For a Quell refund, an unopened bottle is one whose tamper seal is still intact and that hasn’t been used. Our terms refund unopened bottles within {returnDays} days of delivery, and you don’t send them back. Opening the shipping box, or the carton to read the label, doesn’t break the bottle’s seal; mention it when you call. Opened bottles can’t be refunded.`,
      },
      { h: 'What our terms say' },
      {
        p: `Section 7 of our [terms](/terms) sets out three cases. Unopened bottles: contact us within {returnDays} days of delivery and we’ll refund the product price, and you don’t need to send the bottle back. Opened bottles: for health and safety reasons, they can’t be refunded, returned or resold. Damaged or incorrect orders, or a broken tamper seal on arrival: contact us within {returnDays} days and we’ll replace the order at no charge. Original shipping isn’t refunded.`,
      },
      { h: 'Why the bottle is what counts' },
      {
        p: `The terms speak about the bottle. The shipping box is packaging, and the carton holds the bottle and the Drug Facts panel. Many people open the carton to read the label or check the color before deciding, and that doesn’t break the bottle’s seal. What makes a bottle opened is breaking the tamper seal, removing the cap, or putting a drop in.`,
      },
      {
        list: [
          `Opened the shipping box: the bottles inside are still unopened.`,
          `Opened the carton to read the panel: tell us when you call; the bottle inside hasn’t been opened.`,
          `Broke the seal but didn’t use it: the bottle has been opened.`,
          `Used even one drop: the bottle has been opened.`,
        ],
      },
      { h: 'Why opened bottles can’t be refunded' },
      {
        p: `Once an eye drop bottle has been opened, nobody can confirm what has touched the tip or how it was stored. That’s why the terms rule out refunds, returns and resale for opened bottles. It’s also why unopened bottles aren’t collected: a bottle that has left our control can’t be confirmed to have been stored as its label requires, so it couldn’t be resold either. Our guide on [why opened eye drops can’t be returned](/guides/why-opened-eye-drops-cannot-be-returned) goes further.`,
      },
      { h: 'If the seal was broken when it arrived' },
      {
        p: `That’s a different case. A bottle that arrives with a broken tamper seal is covered by the replacement policy, not the refund one, and the bottle shouldn’t be used. Call within {returnDays} days of delivery. Our guide on [a broken tamper seal](/guides/broken-tamper-seal) explains what to do and what to look for.`,
      },
      { h: 'Partly used orders' },
      {
        p: `If you ordered several bottles and opened one, the others can still be refunded if they’re unopened and you’re within {returnDays} days of delivery. Count what’s sealed before you call. [Opened one bottle: can I return the rest?](/guides/opened-one-bottle-can-i-return-the-rest) covers this situation.`,
      },
      { h: 'How to ask for the refund' },
      {
        list: [
          `Check the delivery date in your shipping email or tracking, and count forward {returnDays} days.`,
          `Count the unopened bottles.`,
          `Call {phone} ({hours}) with your order number.`,
          `Tell us how many bottles are unopened, and mention it if you opened a carton to read the label.`,
          `Keep the unopened bottles; you don’t need to mail them anywhere.`,
        ],
      },
      { h: 'What the refund covers' },
      {
        p: `The refund is the product price for each unopened bottle. Original shipping isn’t refunded. The refund goes back to the card you paid with. Our guide on [what is refunded on a Quell order](/guides/what-is-refunded-on-a-return) breaks it down, and [when an eye drop refund shows up](/guides/when-will-my-eye-drop-refund-show-up) covers timing on your statement.`,
      },
      { h: 'Gifts and refunds' },
      {
        p: `If the bottles were a gift, the refund goes back to the person who paid, so they’re the one to call with the order number. The same unopened rule applies: sealed bottles, within {returnDays} days of delivery. If you received Quell and won’t use it, let the giver know before you open anything. Our guide on [returning a Quell gift after Christmas](/guides/returning-a-quell-gift-after-christmas) covers holiday timing, when the {returnDays}-day window can run out sooner than people expect.`,
      },
      { h: 'Keeping the unopened bottles' },
      {
        p: `Since you don’t send them back, you can keep, give away or set aside the unopened bottles. If you keep them, store them as the label says: {storage}. If you give one to someone, they should read the panel first; the caution reads: {warnings}.`,
      },
      { h: 'What doesn’t count as a reason to refuse a refund' },
      {
        p: `The terms don’t ask why you changed your mind about an unopened bottle. Too many bottles, a gift that wasn’t needed, a trip that was canceled or a change of plans all qualify, as long as the bottles are unopened and you’re within {returnDays} days of delivery.`,
      },
    ],
    faq: [
      {
        q: 'Is a bottle still unopened if I opened the box?',
        a: 'Our terms speak about the bottle, and opening the shipping box or the carton doesn’t break the bottle’s seal. Mention the opened carton when you call, along with how many bottles are still sealed.',
      },
      {
        q: 'Can I get a refund if I broke the seal but didn’t use the eye drops?',
        a: 'No. Breaking the tamper seal opens the bottle, and our terms say opened eye drops can’t be refunded, returned or resold. Other sealed bottles in the same order can still be refunded within the window.',
      },
      {
        q: 'Do I have to send unopened bottles back for a refund?',
        a: 'No. Unopened bottles are refunded within {returnDays} days of delivery without being sent back. Call {phone} with your order number and the number of unopened bottles.',
      },
    ],
  },
]
