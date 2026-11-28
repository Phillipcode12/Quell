import type { Guide } from '@/lib/guide-types'
export const DAILY_20261128_A: Guide[] = [
  /*
   * Sources fetched 2026-11-28 for dry-eye-relief-grapevine-tx:
   * - NOAA Regional Climate Centers ACIS (data.rcc-acis.org), 1991-2020 monthly
   *   normals for USC00413691, saved at .daily-job/acis1128/USC00413691.json
   *   (GRAPEVINE DAM, TX, elev 585 ft: normal highs Jan 55.7, Jun 90.8, Jul 95.3,
   *   Aug 95.7, Sep 88.6, Dec 57.7 F; normal lows Jan 34.1, Feb 38.3, Jul 74.1,
   *   Aug 73.9, Dec 36.3 F; precip May 4.73, Oct 4.46, Mar 3.59, Apr 3.53,
   *   Jul 2.25, Aug 2.09 in; annual total of the 12 months 38.89 in)
   * Snowfall left out (Texas station, normals near 0.0). Station not in
   * relhum23.txt or wndspd23.txt, so no humidity or wind figures.
   * Neighbor guides read first: dallas-tx, fort-worth-tx, watauga-tx, richardson-tx.
   */
  {
    slug: 'dry-eye-relief-grapevine-tx',
    title: 'Dry eye relief in Grapevine, Texas',
    description:
      'Grapevine’s July nights stay near 74°F and August highs reach 95.7°F in NOAA’s normals. How that heat and the AC dry your eyes, and what helps.',
    category: 'local',
    addedOn: '2026-11-28',
    body: [
      {
        p: `Dry eye relief in Grapevine comes down to managing air conditioning and heat. NOAA’s normals for the Grapevine Dam station put August highs at 95.7°F with July nights that only fall to about 74°F, so cooled, drier indoor air runs around the clock for months. Keep vents off your face, blink fully at screens, store drops away from a hot car, and use a lubricating drop as labeled. An eye doctor should check dryness that keeps returning.`,
      },
      { h: 'The Grapevine Dam station, by the numbers' },
      {
        p: `NOAA’s 1991–2020 climate normals for the Grapevine Dam station, which sits at about 585 feet, are the closest long record to the city. Here is what the station’s months look like:`,
      },
      {
        list: [
          `Normal highs climb from 55.7°F in January to 95.3°F in July and 95.7°F in August.`,
          `June already averages a 90.8°F high, and September still reaches 88.6°F.`,
          `Normal lows bottom out at 34.1°F in January and peak at 74.1°F in July.`,
          `The twelve monthly precipitation normals add up to about 38.9 inches.`,
          `May is the wettest month at 4.73 inches, followed by October at 4.46.`,
          `August is the driest at 2.09 inches, with July close behind at 2.25.`,
        ],
      },
      {
        p: `Put those together and the hardest stretch for eyes is plain: four months, June through September, when highs sit near or above 90°F and the rain thins out in the middle of it. That is when the thermostat does the most work.`,
      },
      { h: 'Nights that stay in the mid-70s' },
      {
        p: `A Grapevine summer doesn’t give the house a break after sunset. With July and August lows near 74°F, the air conditioner keeps cycling through the night, and an AC unit pulls water out of the air as it cools it. You sleep in that drier air for seven or eight hours, often under a ceiling fan as well, and many people feel it first thing in the morning as eyes that are scratchy or slow to clear.`,
      },
      {
        list: [
          `Turn the ceiling fan down a notch, or off, once the room is cool.`,
          `Check that no supply vent points at the head of the bed; a simple deflector redirects it.`,
          `Set the thermostat a degree or two higher at night so the system cycles less.`,
          `Keep a bottle on the nightstand so you don’t go looking for it half awake.`,
        ],
      },
      {
        p: `If you wake with dry eyes even in the cooler months, the cause may not be the air at all. That pattern is worth describing to an eye doctor.`,
      },
      { h: 'May and October: the wet ends of the warm season' },
      {
        p: `Grapevine’s rain doesn’t spread evenly. The station’s two wettest months, May and October, bracket the summer, and both bring stormy, sticky spells when the air outside feels heavy. It’s tempting to assume your eyes will feel better then. Often they don’t, because the house is still sealed and cooled, the office is still chilled, and the drive between them runs on the dash vents. Outdoor humidity only helps the hours you spend outdoors.`,
      },
      {
        p: `Spring and fall are also when people get back outside: weekend soccer, yard work, patio dinners as the heat breaks. Wind off an open field or a mower’s exhaust can dry or irritate eyes quickly. Wraparound sunglasses block more of that than flat lenses do.`,
      },
      { h: 'Errands in the heat, and where the bottle rides' },
      {
        p: `Quell’s label gives a storage range: {storage}. A Grapevine afternoon in July or August is already warmer than the top of that range in the shade, and a closed car parked in the sun gets much hotter than the air around it. A bottle left in a cup holder or glove box from June to September is outside what the label asks for.`,
      },
      {
        list: [
          `Carry the bottle in a bag or pocket that comes inside with you.`,
          `Don’t leave it in a car during a long lunch, a ball game or a flight.`,
          `At home, keep it away from a sunny windowsill and the top of the refrigerator.`,
          `If a bottle looks different from usual, read the label’s line: {doNotUse}.`,
        ],
      },
      {
        p: `Our guide to [leaving eye drops in a hot car](/guides/eye-drops-in-a-hot-car) goes further into summer storage.`,
      },
      { h: 'Cold January mornings and the first heat' },
      {
        p: `Winter is short but real. January’s normal low of 34.1°F and December’s 36.3°F mean the furnace or heat pump comes on most mornings from late fall into February. Heating cold air lowers its relative humidity, so the same house that felt damp in October can feel parched by New Year’s. The car heater adds its own blast on the morning drive. Aim the vents at your feet or the windshield instead of your face, and consider a humidifier in the bedroom. [Winter heating and dry eyes](/guides/winter-heating-and-dry-eyes) has a fuller checklist.`,
      },
      { h: 'Quell’s Drug Facts, line by line' },
      {
        p: `Quell is a lubricating eye drop designed to reinforce the tear film’s oil layer to help reduce moisture loss. The Uses line on its Drug Facts panel reads: {uses}. The directions read: {directions}. The panel lists its active ingredients as {actives}.`,
      },
      {
        p: `A few more lines matter in daily use. The warning reads: {warnings}. While using it: {tip}. Keep it where children can’t reach it, and know the label’s instruction for an accident: {swallowed}. The whole panel is on our [Drug Facts page](/drug-facts). The label doesn’t cover contact lenses, children or use alongside other drops; ask your eye doctor or pharmacist about those.`,
      },
      { h: 'Getting Quell delivered in Grapevine' },
      {
        p: `Orders ship from Brentwood, Tennessee, to Grapevine and every other US address. Shipping is {shipping}, or free on orders of {freeBottles} or more bottles, and you can check out as a guest. Tracking comes by email, though no delivery date is promised, so reorder before the bottle runs out. Unopened bottles can be refunded within {returnDays} days of delivery without sending them back. Local details are on the [Grapevine page](/eye-drops/grapevine-tx) and the [Texas page](/eye-drops/state/texas). Our [Fort Worth guide](/guides/dry-eye-relief-fort-worth-tx) covers the city to the southwest from its own station.`,
      },
      { h: 'Signs it’s time for an eye doctor' },
      {
        p: `A lubricating drop is for everyday dryness. When dryness keeps coming back no matter the season, or you notice anything that worries you, an eye doctor can find the cause and decide what to do. The label is direct about when to stop: {stopUse} Our list of [eye symptoms that need a doctor](/guides/eye-symptoms-that-need-a-doctor) can help you decide how soon to call.`,
      },
    ],
    faq: [
      {
        q: 'How hot does Grapevine, Texas get in summer?',
        a: `NOAA’s 1991–2020 normals for the Grapevine Dam station put the normal high at 95.3°F in July and 95.7°F in August. Nights stay warm too, with July lows near 74°F.`,
      },
      {
        q: 'What is the rainiest month in Grapevine, TX?',
        a: `May, at 4.73 inches in NOAA’s normals for the Grapevine Dam station, with October close behind at 4.46. August is the driest month at 2.09 inches.`,
      },
      {
        q: 'Why are my eyes dry in the morning during a Grapevine summer?',
        a: `With summer nights near 74°F, the air conditioner runs while you sleep, and cooled air holds less moisture. A ceiling fan or a vent aimed at the bed speeds tear evaporation further.`,
      },
      {
        q: 'Can I have Quell shipped to Grapevine, Texas?',
        a: `Yes. Quell ships from Brentwood, Tennessee, to Grapevine with guest checkout and email tracking. Shipping is {shipping}, or free on {freeBottles} or more bottles, and no arrival date is promised.`,
      },
    ],
  },
  /*
   * Sources fetched 2026-11-28 for dry-eye-relief-miami-beach-fl:
   * - NOAA Regional Climate Centers ACIS (data.rcc-acis.org), 1991-2020 monthly
   *   normals for USW00092811, saved at .daily-job/acis1128/USW00092811.json
   *   (MIAMI BEACH, FL, elev 8 ft: normal highs Jan 73.6, Feb 74.8, Jul 87.8,
   *   Aug 88.1, Dec 76.1 F; normal lows Jan 61.2, Feb 63.3, Jul 78.0, Aug 78.1 F;
   *   precip Sep 8.45, Jun 7.76, Aug 7.51, Oct 6.49, Dec 2.25, Feb 2.27,
   *   Jan 2.33 in; annual total of the 12 months 57.18 in; Nov-Apr 16.05 in,
   *   May-Oct 41.13 in)
   * Snowfall left out (Florida station). Station not in relhum23.txt or
   * wndspd23.txt, so no humidity or wind figures. No landmarks named.
   * Neighbor guides read first: miami-fl, fort-lauderdale-fl, hollywood-fl.
   */
  {
    slug: 'dry-eye-relief-miami-beach-fl',
    title: 'Dry eye relief in Miami Beach, Florida',
    description:
      'Miami Beach’s weather station sits about 8 feet above sea level. NOAA’s normals, sand and sun, cold lobbies and late nights: dry eye relief that fits.',
    category: 'local',
    addedOn: '2026-11-28',
    body: [
      {
        p: `Dry eye relief in Miami Beach means planning for the air you walk into, not the ocean air outside. NOAA’s normals for the Miami Beach station show highs near 88°F in summer, so hotels, condos and shops run strong air conditioning, while sand, sun and wind work on your eyes at the beach. Wear wraparound sunglasses, keep vents off your face, blink fully, and use a lubricating drop as labeled. See an eye doctor for dryness that keeps coming back.`,
      },
      { h: 'Eight feet above the sea: the station’s record' },
      {
        p: `NOAA keeps 1991–2020 climate normals for a station named Miami Beach, listed at about 8 feet of elevation. Its monthly figures show a place that is warm in every season and wet for half the year:`,
      },
      {
        list: [
          `Normal highs run from 73.6°F in January to 88.1°F in August.`,
          `Winter nights are mild: January’s normal low is 61.2°F, and summer lows sit near 78°F.`,
          `The twelve monthly precipitation normals total about 57.2 inches.`,
          `September is the wettest month at 8.45 inches, followed by June at 7.76 and August at 7.51.`,
          `December (2.25 inches), February (2.27) and January (2.33) are the driest.`,
          `November through April adds up to about 16 inches; May through October brings about 41.`,
        ],
      },
      {
        p: `None of that sounds like a dry climate, and outdoors it isn’t. The dryness most people in Miami Beach feel comes from everything built to cope with the heat.`,
      },
      { h: 'From 88°F sidewalks into a chilled lobby' },
      {
        p: `A summer afternoon with a normal high near 88°F and a night that stays near 78°F means air conditioning almost never rests. Hotel lobbies, condo hallways, restaurants and gyms are often set far cooler than the street, and an AC system dries the air as it cools it. Walking in and out of those spaces through the day, your eyes swing between warm, damp air and cold, dry air dozens of times.`,
      },
      {
        list: [
          `In a high-rise unit, point the air handler’s louvers away from the couch and bed.`,
          `Ask for a table away from the vent when a restaurant feels arctic.`,
          `At the gym, skip the spot right under the big fan.`,
          `In a hotel room, set the thermostat a little higher at night instead of leaving it on its coldest setting.`,
        ],
      },
      { h: 'Sand, salt spray and a steady breeze' },
      {
        p: `A beach day brings a different set of problems. Wind lifts fine sand, spray dries on your lashes, and glare off pale sand and water has you squinting for hours. Squinting narrows the eye but cuts blinks short, so the tear film doesn’t get spread fully across the surface. Wraparound sunglasses with side coverage help with both wind and glare, and a hat with a brim shades your eyes when you lie back.`,
      },
      {
        p: `If sand gets in your eye, don’t rub it. Blinking and clean water are the first steps; a grain that won’t come out, or an eye that stays painful afterward, needs an eye doctor or urgent care. A lubricating drop isn’t the tool for removing something stuck under the lid.`,
      },
      { h: 'Late nights and bright screens' },
      {
        p: `Miami Beach keeps late hours. Dim rooms, loud music and phones held up to film the night all lead to long stretches of staring without full blinks, and the room is usually cold. If your eyes feel gritty the next morning, the late night is part of the reason. Give them a few slow, complete blinks every so often while you’re out, and plan a gentler screen day after. [Holiday screen time and dry eyes](/guides/holiday-screen-time-and-dry-eyes) has more on long stretches in front of a phone.`,
      },
      { h: 'December to February: the driest months' },
      {
        p: `The station’s three driest months come in a row, December through February, each with less than two and a half inches of rain. Afternoons stay in the mid-70s, so air conditioning still runs, but more people open windows, sit outside or walk the beach in the cooler evening. Cool fronts can bring breezy, clearer days. Those are good days for sunglasses on the boardwalk and a bottle in your bag.`,
      },
      { h: 'Keeping the bottle out of the sun' },
      {
        p: `Quell’s storage line reads: {storage}. Summer highs here reach 88.1°F in the shade, and a beach bag in full sun or a car at the curb gets hotter still. Keep the bottle in a shaded, insulated bag at the beach, bring it inside rather than leaving it in a parked car, and don’t store it on a balcony. The label also reminds you: {tip}. Sand on the tip is a good reason to cap it right away after each use.`,
      },
      { h: 'What the Quell label says' },
      {
        p: `Quell is a lubricating eye drop designed to reinforce the tear film’s oil layer to help reduce moisture loss. Its Uses: {uses}. Its directions: {directions}. It contains {actives} as active ingredients. The warnings section reads: {warnings}. The full panel, including what to do if it’s swallowed, is on the [Drug Facts page](/drug-facts). The label doesn’t give directions for contact lenses, children or use with other drops; an eye doctor or pharmacist can answer those.`,
      },
      { h: 'Ordering Quell to Miami Beach' },
      {
        p: `We ship from Brentwood, Tennessee, to Miami Beach and the rest of Miami-Dade County. Shipping is {shipping}, or free on {freeBottles} or more bottles, and checkout works as a guest. Tracking arrives by email; no delivery date is promised, so order before you run low, especially if you’re visiting for a set number of days. See the [Miami Beach page](/eye-drops/miami-beach-fl), the [Florida page](/eye-drops/state/florida), or our [Miami guide](/guides/dry-eye-relief-miami-fl) for the mainland city’s own station.`,
      },
      { h: 'When to see an eye doctor' },
      {
        p: `Everyday dryness from cold rooms and a windy beach is one thing. Dryness that lasts into the quiet months, pain, or anything that changes how you see is another, and an eye doctor can find the cause and decide what to do. The label sets the limit: {stopUse} The [self-check](/self-check) can help you put symptoms into words before a visit; it’s not a diagnosis.`,
      },
    ],
    faq: [
      {
        q: 'What is the rainiest month in Miami Beach?',
        a: `September, at 8.45 inches in NOAA’s 1991–2020 normals for the Miami Beach station. June and August follow at 7.76 and 7.51 inches.`,
      },
      {
        q: 'How warm are winter nights in Miami Beach?',
        a: `Mild. NOAA’s normals for the Miami Beach station put January’s normal low at 61.2°F and February’s at 63.3°F, with afternoons in the mid-70s.`,
      },
      {
        q: 'Why do my eyes feel dry on vacation in Miami Beach?',
        a: `Hotel rooms, lobbies and restaurants run cold air conditioning that dries the air, and beach wind, sand and glare add to it. Late nights with phones and few full blinks make it worse.`,
      },
      {
        q: 'Can I keep eye drops in a beach bag?',
        a: `Only if the bag keeps the bottle within the label’s storage range, {storage}. In Miami Beach sun, use a shaded or insulated bag and don’t leave it in a parked car.`,
      },
      {
        q: 'Does Quell deliver to Miami Beach, Florida?',
        a: `Yes. Orders ship from Brentwood, Tennessee, with guest checkout and email tracking. Shipping is {shipping}, or free on {freeBottles} or more bottles, and no delivery date is promised.`,
      },
    ],
  },
  /*
   * Sources fetched 2026-11-28 for dry-eye-relief-irvine-ca:
   * - NOAA Regional Climate Centers ACIS (data.rcc-acis.org), 1991-2020 monthly
   *   normals for USC00044303, saved at .daily-job/acis1128/USC00044303.json
   *   (IRVINE RANCH, CA, elev 540 ft: normal highs Jan 69.0, Jul 88.1,
   *   Aug 90.2, Sep 88.8, Oct 84.3, Dec 67.8 F; normal lows Aug 62.2, Feb 47.9,
   *   Dec 47.6 F; precip Feb 3.47, Jan 2.67, Dec 2.34, Mar 1.70, May 0.34,
   *   Jun 0.04, Jul 0.09, Aug 0.01, Sep 0.10, Oct 0.62 in; annual total of the
   *   12 months 13.06 in; May-Sep 0.58 in)
   * Snowfall is "M" (missing) for this station, so left out. Station not in
   * relhum23.txt or wndspd23.txt. No wind-event claims (no source today).
   * Neighbor guides read first: anaheim-ca. Santa Ana CA is being written today
   * by another writer; this one is built on the late-summer peak and the
   * day-night swing instead.
   */
  {
    slug: 'dry-eye-relief-irvine-ca',
    title: 'Dry eye relief in Irvine, California',
    description:
      'Irvine’s August highs average 90.2°F and May through September brings about half an inch of rain. NOAA’s normals and everyday dry eye relief.',
    category: 'local',
    addedOn: '2026-11-28',
    body: [
      {
        p: `Dry eye relief in Irvine starts with the long, rainless summer. NOAA’s normals for the Irvine Ranch station show only about 0.58 inches of rain from May through September and highs above 88°F from July into September, so air conditioning, screens and sun do most of the drying. Keep vents off your face, take real screen breaks, wear sunglasses, and use a lubricating drop as labeled. Dryness that keeps coming back needs an eye doctor.`,
      },
      { h: 'What the Irvine Ranch station records' },
      {
        p: `NOAA’s 1991–2020 climate normals for the Irvine Ranch station, listed at about 540 feet, give the city a long local record. The monthly numbers:`,
      },
      {
        list: [
          `The twelve months of precipitation total about 13.1 inches.`,
          `February is the wettest month at 3.47 inches, then January at 2.67 and December at 2.34.`,
          `June averages 0.04 inches, July 0.09, August 0.01 and September 0.10.`,
          `Normal highs run from 67.8°F in December to 90.2°F in August.`,
          `September’s 88.8°F normal high is warmer than July’s 88.1°F.`,
          `Winter lows settle near 48°F in December and February.`,
        ],
      },
      { h: 'September, warmer than July' },
      {
        p: `Many people expect July to be the peak. At the Irvine Ranch station, August is the hottest month and September is a close second, with October still averaging 84.3°F. That pushes the hot, dry part of the year deep into fall, when school, work and evening plans are back in full swing. The air conditioner that ran in July keeps running through Halloween in a normal year.`,
      },
      {
        p: `That late peak also means the stretch from June to October has almost no rain to break it up. Lawns get watered, but the air doesn’t. Eyes that felt fine in spring can start to sting by late August and stay that way until the first storms of winter.`,
      },
      { h: 'Open windows at night, AC by afternoon' },
      {
        p: `Summer nights at the station cool to about 62°F in August, well below the afternoon high. Many Irvine households run on that rhythm: windows open after dark and in the early morning, the house shut and cooled by mid-afternoon. It saves on cooling, but it means a breeze across the bed at night and a vent across the couch by day.`,
      },
      {
        list: [
          `Close the window nearest the bed if a night breeze blows across your pillow.`,
          `Once the AC comes on, check that no vent aims at your desk or reading chair.`,
          `In the car, send the air to the floor or windshield rather than straight at your eyes.`,
          `Morning is the easiest time for a walk or run, before the heat and glare build.`,
        ],
      },
      { h: 'Office parks, labs and study sessions' },
      {
        p: `A lot of Irvine’s daily life happens indoors in front of a screen: offices, labs, classrooms, libraries and home desks. Concentrating on a monitor slows blinking, and partial blinks leave more of the eye exposed to cool, dry office air. Set a timer to look across the room every so often, finish each blink, and lower the monitor slightly so your eyes aren’t opened as wide. Our guide to [dry eyes in a heated office](/guides/dry-eyes-in-a-heated-office) covers desk setup in more detail.`,
      },
      { h: 'February: the wet month, and the heater' },
      {
        p: `Irvine gets most of its rain in a few winter months, with February the wettest at 3.47 inches. Those weeks feel easier outside, but nights near 48°F bring the heater on, and forced-air heat dries a room just as AC does. If your eyes bother you in winter as much as in summer, the indoor air is the common thread.`,
      },
      { h: 'Storage in a sunny parking lot' },
      {
        p: `Quell’s label says: {storage}. On an August afternoon the shade alone is above that upper limit, and a car in an open parking lot gets much hotter. Carry the bottle in a bag that comes inside with you, and don’t leave it on a dashboard or in a beach bag in the sun. If it ever looks different from usual, the label says: {doNotUse}. Our note on its usual look: {appearance}`,
      },
      { h: 'What Quell’s panel says' },
      {
        p: `Quell is a lubricating eye drop designed to reinforce the tear film’s oil layer to help reduce moisture loss. The Uses line on its Drug Facts panel reads: {uses}. Directions: {directions}. Its warnings read: {warnings}. The panel adds: {tip}. Everything else, including the active and inactive ingredients, is on our [Drug Facts page](/drug-facts). The label doesn’t cover contact lenses, children or other drops, so take those questions to your eye doctor or pharmacist.`,
      },
      { h: 'Ordering Quell to Irvine' },
      {
        p: `Quell ships from Brentwood, Tennessee, to Irvine and anywhere else in Orange County. Shipping is {shipping}, or free on orders of {freeBottles} or more bottles, and you can check out as a guest. Tracking comes by email, and no delivery date is promised, so reorder before you run out. The [Irvine page](/eye-drops/irvine-ca) and the [California page](/eye-drops/state/california) have local details, and our [Anaheim guide](/guides/dry-eye-relief-anaheim-ca) looks at that city’s own station.`,
      },
      { h: 'When an eye doctor should take over' },
      {
        p: `A drop helps with everyday dryness; it doesn’t tell you why your eyes keep drying out. If symptoms follow you through the wet months, keep you from working, or come with pain or blurred vision, an eye doctor can find the cause and decide what to do. The label’s stop-use line: {stopUse} Our [eye symptoms that need a doctor](/guides/eye-symptoms-that-need-a-doctor) guide lists what to watch for.`,
      },
    ],
    faq: [
      {
        q: 'What is the hottest month in Irvine, CA?',
        a: `August, with a normal high of 90.2°F in NOAA’s 1991–2020 normals for the Irvine Ranch station. September is next at 88.8°F, slightly warmer than July.`,
      },
      {
        q: 'How much rain does Irvine get a year?',
        a: `About 13 inches, adding up the twelve monthly normals for the Irvine Ranch station. February is the wettest month at 3.47 inches, and August averages just 0.01.`,
      },
      {
        q: 'Does Irvine cool off at night in summer?',
        a: `Yes. August’s normal low at the Irvine Ranch station is 62.2°F, about 28 degrees below the afternoon high. Cool night air through an open window can still dry your eyes if it blows across the bed.`,
      },
      {
        q: 'Is Quell available in Irvine, California?',
        a: `Yes, by mail. Orders ship from Brentwood, Tennessee, to Irvine with guest checkout and tracking by email. Shipping is {shipping}, or free on {freeBottles} or more bottles, with no promised arrival date.`,
      },
    ],
  },
  /*
   * Sources fetched 2026-11-28 for dry-eye-relief-concord-nc:
   * - NOAA Regional Climate Centers ACIS (data.rcc-acis.org), 1991-2020 monthly
   *   normals for USC00311975, saved at .daily-job/acis1128/USC00311975.json
   *   (CONCORD, NC, elev 670 ft: normal highs Jan 52.8, Jul 91.8, Jun 88.4,
   *   Aug 89.8 F; normal lows Jan 28.9, Feb 31.4, Dec 31.6, Jul 68.7 F;
   *   precip Jul 5.31, Jun 4.67, Aug 4.53, Mar 4.10, Feb 3.12 in, every month
   *   above 3 in; annual total of the 12 months 47.87 in; snowfall Jan 1.1,
   *   Feb 1.3, Mar 0.4, Dec 0.5 in, total 3.3 in)
   * Station not in relhum23.txt or wndspd23.txt. No landmarks named.
   * Neighbor guides read first: charlotte-nc, gastonia-nc.
   */
  {
    slug: 'dry-eye-relief-concord-nc',
    title: 'Dry eye relief in Concord, North Carolina',
    description:
      'Concord’s January nights average 28.9°F, yet every month gets over 3 inches of rain. Why dry eyes here are an indoor problem, and what helps.',
    category: 'local',
    addedOn: '2026-11-28',
    body: [
      {
        p: `Dry eye relief in Concord, North Carolina, is mostly about indoor air. NOAA’s normals for the Concord station show more than three inches of rain in every month, but January nights average 28.9°F and July highs 91.8°F, so heat in winter and air conditioning in summer dry the rooms you live in. Redirect vents, run a bedroom humidifier in winter, blink fully at screens, and use a lubricating drop as labeled. See an eye doctor if dryness persists.`,
      },
      { h: 'Concord’s weather station, month by month' },
      {
        p: `NOAA’s 1991–2020 climate normals for the station named Concord, at about 670 feet, describe a Piedmont climate with real winters and long, hot summers:`,
      },
      {
        list: [
          `The twelve monthly precipitation normals total about 47.9 inches.`,
          `Even the driest month, February, averages 3.12 inches.`,
          `July is the wettest month at 5.31 inches, followed by June at 4.67.`,
          `Normal highs reach 91.8°F in July and 89.8°F in August.`,
          `Normal lows fall below freezing in January (28.9°F), and sit just above it in February and December.`,
          `Snowfall normals add up to about 3.3 inches, spread from December to March.`,
        ],
      },
      { h: 'Rain in every month, dryness indoors' },
      {
        p: `There’s no dry season in Concord’s numbers. That makes dry eyes here easy to misread: the weather outside is rarely the problem. The air that dries your tear film is the air a heat pump, furnace or AC unit has worked over, and that air surrounds you for most of the day, at home, at work and in the car. Fixing the indoor setup matters more than watching the forecast.`,
      },
      { h: 'Freezing January nights and the heat pump' },
      {
        p: `With January’s normal low at 28.9°F and December and February close to 32°F, heating runs every night for about three months. Warming cold outside air lowers its relative humidity sharply, and a heat pump’s steady, gentle airflow keeps that dry air moving across the room. Many people notice it as eyes that feel rough on waking or sting by the end of a winter evening.`,
      },
      {
        list: [
          `Run a cool-mist humidifier in the bedroom and clean it as its maker directs.`,
          `Close or redirect a register that blows toward a bed, couch or desk.`,
          `Lower the thermostat a few degrees at night; cooler air dries less.`,
          `Keep a space heater pointed at your legs, never your face.`,
        ],
      },
      {
        p: `Our guide to [dry eyes from forced-air heat](/guides/dry-eyes-from-forced-air-heat) goes deeper into vents and filters.`,
      },
      { h: 'A little snow and a lot of cold mornings' },
      {
        p: `About 3.3 inches of snow in a normal year isn’t much, but the cold mornings that come with it are frequent. Scraping a windshield, waiting for a car heater to warm up, then driving with the defrost on high puts warm, dry air straight at eye level. Set the defrost to the windshield only once it clears, and point the dash vents down. On the rare snow day, glare off a white yard can have you squinting; sunglasses help more than you’d expect.`,
      },
      { h: 'July: hottest and wettest at once' },
      {
        p: `July brings the station’s highest normal high, 91.8°F, and its most rain, 5.31 inches, much of it in afternoon storms. Outdoors feels heavy and damp. Indoors, the AC runs hard, pulling moisture out of the air as it cools. Going from a sticky yard to a cold kitchen and back again is a summer pattern people here know well, and your eyes feel the indoor half of it.`,
      },
      {
        p: `Summer is also when people spend the most time at outdoor events and ballfields. Wind, sun and dust from an infield or a gravel lot dry and irritate eyes; wraparound sunglasses and a brimmed hat help.`,
      },
      { h: 'Commutes and the car vent' },
      {
        p: `Plenty of Concord residents drive toward Charlotte and back each day. That’s an hour or more with the dash vents running, in summer for cold air and in winter for heat. Recirculate mode, vents aimed at your chest, and sunglasses on bright mornings all reduce the drying. If you keep a bottle in the car, remember the label’s storage line: {storage}. A July car gets far hotter than that, and a January one far colder, so a bag that comes inside is a better home for it.`,
      },
      { h: 'What the Quell label says' },
      {
        p: `Quell is a lubricating eye drop designed to reinforce the tear film’s oil layer to help reduce moisture loss. Its Drug Facts Uses: {uses}. Directions: {directions}. Its warnings: {warnings}. And for handling: {tip}. The [Drug Facts page](/drug-facts) carries the full panel, including ingredients. Questions about contact lenses, children or other drops aren’t covered by the label; an eye doctor or pharmacist can help.`,
      },
      { h: 'Getting Quell in Concord' },
      {
        p: `Orders ship from Brentwood, Tennessee, to Concord and the rest of Cabarrus County, with guest checkout. Shipping is {shipping}, or free on {freeBottles} or more bottles. Tracking comes by email; no delivery date is promised, so order before your bottle runs low. Find local details on the [Concord page](/eye-drops/concord-nc) and the [North Carolina page](/eye-drops/state/north-carolina). Our [Charlotte guide](/guides/dry-eye-relief-charlotte-nc) covers the neighboring city.`,
      },
      { h: 'When to call an eye doctor' },
      {
        p: `If redirecting vents and running a humidifier doesn’t change how your eyes feel, the air may not be the whole story, and an eye doctor can find the cause and decide what to do. The label tells you when to stop: {stopUse} Pain, vision changes, or one eye much worse than the other deserve an appointment soon. The [self-check](/self-check) helps you describe what you feel; it’s not a diagnosis.`,
      },
    ],
    faq: [
      {
        q: 'How much snow does Concord, NC get?',
        a: `About 3.3 inches in a normal year, by adding NOAA’s 1991–2020 monthly snowfall normals for the Concord station. February has the most, at 1.3 inches, and January follows at 1.1.`,
      },
      {
        q: 'How cold does Concord, North Carolina get in winter?',
        a: `January’s normal low at the Concord station is 28.9°F, and February and December lows sit just above freezing. Normal January highs reach 52.8°F.`,
      },
      {
        q: 'What is the wettest month in Concord, NC?',
        a: `July, at 5.31 inches in NOAA’s normals for the Concord station. Every month averages more than 3 inches, so there isn’t a true dry season.`,
      },
      {
        q: 'Will Quell ship to Concord, North Carolina?',
        a: `Yes. Quell ships from Brentwood, Tennessee, to Concord with guest checkout and email tracking. Shipping is {shipping}, or free on {freeBottles} or more bottles; no delivery date is promised.`,
      },
    ],
  },
  {
    slug: 'dry-eyes-for-stagehands-and-concert-crews',
    title: 'Dry eyes for stagehands and concert crews',
    description:
      'Load-ins on cold docks, haze in the air, hours under hot lights and late load-outs: why crew eyes dry out, and habits that help through a show day.',
    category: 'using',
    addedOn: '2026-11-28',
    body: [
      {
        p: `Stagehands and concert crews get dry eyes because a show day stacks nearly everything that speeds tear evaporation: wind on an open loading dock, hot lighting rigs, haze in the air, long focus on consoles and cues, and a load-out that ends late at night. Shield your eyes on the dock, blink fully between cues, carry a lubricating drop and use it as labeled. Anything that burns or gets into the eye is for a doctor, not drops.`,
      },
      { h: 'Why a show day is hard on crew eyes' },
      {
        p: `Crew work moves you through very different air in a single shift. You start at a dock door that stays open for hours, move into a cavernous room with big air handlers, climb toward rigging near hot fixtures, then spend the show in dim wings or at a console staring at small screens. Each setting pulls moisture off the eye in its own way, and you rarely spend long enough in one place to adjust.`,
      },
      {
        p: `Concentration matters too. When you’re watching a fly line, spotting a truss on its way up or waiting for a go, you blink less and less completely. The tear film thins between blinks, and by the end of a long call your eyes may feel scratchy or heavy.`,
      },
      { h: 'Load-in: trucks, docks and cold air' },
      {
        p: `In December, a dawn load-in means cold wind through a dock door and diesel exhaust from trucks waiting to back in. Cold, moving air dries the eye surface fast, and road cases rolling over a dusty dock kick up grit.`,
      },
      {
        list: [
          `Wear wraparound safety glasses or sunglasses at the dock, whichever your crew chief allows.`,
          `Stand to the side of the door opening, not in the draft, when you’re waiting on the next truck.`,
          `Keep your hands off your eyes while you’re handling cases, cable and deck pieces; grime transfers easily.`,
          `Put a bottle in a pocket that stays on you, not in a work box by the door, so it doesn’t freeze.`,
        ],
      },
      { h: 'Haze, fog and atmospherics' },
      {
        p: `Many concerts and touring shows run hazers or fog machines to make the lighting visible. Whether they bother your eyes depends on the fluid, the machine, the venue’s airflow and how close you work to the output. Haze can make eyes feel dry or gritty over a long shift, and the fix is mostly distance and airflow: set your position away from the nozzle where you can, and take breaks outside the cloud.`,
      },
      {
        p: `If haze, fog fluid, pyro smoke or a cleaning product leaves your eyes burning, watering heavily or hurting, that is not a dry-eye moment. Rinse with clean water and get seen by a doctor or urgent care. Poison Control can tell you what to do about a specific chemical. A lubricating drop isn’t meant for chemical exposure, and Quell’s label doesn’t cover it.`,
      },
      { h: 'Up in the rig, near the lights' },
      {
        p: `Working at height puts your face close to fixtures that throw off heat, especially older conventional units. Warm, dry air rising from a lighting rig dries the eyes quickly, and focusing a fixture means looking near a bright source. Look away from the beam between adjustments, and give yourself a few slow blinks before you climb down. Sawdust, metal shavings from drilling, glitter and confetti all fall from above at some point in a tour; protective eyewear while cutting or drilling, and a hat brim on the deck, keep more of it out.`,
      },
      {
        p: `If something lands in your eye and blinking and clean water don’t clear it, stop working and get it looked at. Don’t try to wash out a metal fleck with drops.`,
      },
      { h: 'Follow spots, consoles and the dark wings' },
      {
        p: `Spot operators stare at a single performer for an entire set, and console operators watch screens and the stage at once. Both jobs cut blinking. In the wings, low light makes you open your eyes wider to see, which exposes more of the surface. A few habits help:`,
      },
      {
        list: [
          `Use a gap between songs or a scene change to close your eyes for a slow count of two.`,
          `Turn console screens down to the dimmest level you can read.`,
          `Keep a personal fan from blowing at your face in a hot spot booth.`,
          `Put drops in before the house opens or at intermission, not in the middle of a cue.`,
        ],
      },
      {
        p: `Our guide to [how blinking spreads tears](/guides/how-blinking-spreads-tears) explains why those small pauses matter.`,
      },
      { h: 'Late load-outs and life on the bus' },
      {
        p: `Load-out often starts after the encore and runs well past midnight. Tired eyes that have been open since a morning call feel the end of the day most. On tour, sleeping in a bunk with the bus’s climate system blowing nearby can leave eyes dry by morning. Aim the bunk vent away from your face, and keep your drops in a pouch where you can reach them without climbing out.`,
      },
      { h: 'Using a lubricating drop on a show call' },
      {
        p: `Quell is designed to reinforce the tear film’s oil layer to help reduce moisture loss. Its Drug Facts Uses: {uses}. The directions are fixed regardless of call time: {directions}. With grimy hands, the handling line matters: {tip}. Wash or wipe your hands before using it.`,
      },
      {
        p: `Storage comes up on tour, because trucks and buses swing between heat and cold. The label reads: {storage}. Don’t leave the bottle in a truck through a winter night or on a hot dashboard in summer. The full label is on our [Drug Facts page](/drug-facts). It doesn’t give directions for contact lenses or for use with other drops; ask an eye doctor or pharmacist.`,
      },
      { h: 'When to see an eye doctor' },
      {
        p: `Dryness that keeps coming back between tours, pain, light sensitivity or blurred vision that doesn’t clear needs an eye exam. An eye doctor can find the cause and decide what to do. The label’s own limit: {stopUse} For crews who also work film sets, our [film and TV crew guide](/guides/dry-eyes-for-film-and-tv-crews) covers set-specific conditions, and [eye symptoms that need a doctor](/guides/eye-symptoms-that-need-a-doctor) lists the warning signs.`,
      },
    ],
    faq: [
      {
        q: 'Why do my eyes get dry working concerts?',
        a: `Crew days mix cold dock air, hot lights, haze, dusty decks and long stretches of focus that cut blinking. Late load-outs add hours of open eyes on top of that.`,
      },
      {
        q: 'Does stage haze dry out a stagehand’s eyes?',
        a: `They can make eyes feel dry or gritty over a long shift, depending on the fluid, the airflow and how close you work. Burning, pain or heavy watering after exposure needs a doctor or urgent care, not eye drops.`,
      },
      {
        q: 'What should a stagehand do if something gets in their eye?',
        a: `Stop work, avoid rubbing, and try blinking and clean water. If it won’t come out, or the eye hurts afterward, get it checked by a doctor or urgent care. Lubricating drops aren’t for removing debris.`,
      },
      {
        q: 'When should road crew use eye drops during a show day?',
        a: `Follow the label’s directions, {directions}, and fit them into natural breaks: before doors, at intermission or after load-out, with clean hands and the tip kept off every surface.`,
      },
    ],
  },
  {
    slug: 'dry-eyes-before-a-job-interview',
    title: 'Dry eyes before a job interview',
    description:
      'Late-night prep on a laptop, a heated lobby, nerves and a video call: how to keep your eyes comfortable before and during a job interview.',
    category: 'using',
    addedOn: '2026-11-28',
    body: [
      {
        p: `If your eyes get dry before a job interview, the usual reasons are a late night of research on a screen, a dry heated or air-conditioned lobby, and the long, focused eye contact of the interview itself. Get your screen prep done earlier, take breaks, sit away from vents, blink fully, and if you use a lubricating drop, use it as labeled well before you walk in. Ongoing dryness is a question for an eye doctor.`,
      },
      { h: 'Why your eyes feel dry on interview day' },
      {
        p: `Interview days tend to come after interview nights: reading the company’s site, rehearsing answers, rewriting a résumé at the kitchen table. Hours on a laptop slow your blink rate, and the tear film dries out between blinks. Then the day itself adds more. Many people stare harder and blink less when they’re concentrating or nervous, and an interview is an hour of both.`,
      },
      { h: 'The night before: prep without wearing out your eyes' },
      {
        p: `You can cut most of the screen strain by changing how you prepare, not how much.`,
      },
      {
        list: [
          `Do the heavy reading in the afternoon or early evening, not right before bed.`,
          `Print your notes and the job description, so the final review happens on paper.`,
          `Rehearse answers out loud while looking around the room, not at a screen.`,
          `Every so often, look across the room for a few seconds and finish a couple of slow blinks.`,
          `Turn off a fan or move away from a heating vent while you work.`,
          `Lay out clothes, directions and documents early so you can get real sleep.`,
        ],
      },
      { h: 'Waiting in the lobby' },
      {
        p: `Reception areas are built for looks, not humidity. In winter they’re often heated and dry; in summer they can be chilly. If you can choose a seat, pick one away from the door’s draft and the ceiling vent. Resist scrolling your phone for the whole wait. Glance through any printed material or simply look around, which keeps your blink rate closer to normal.`,
      },
      { h: 'In the room: eye contact and blinking' },
      {
        p: `Interview advice says to hold eye contact, and that can turn into a stare. Natural eye contact includes blinking and brief looks away, like glancing down at your notes or up while you think. Those small breaks are good for your eyes and look relaxed, not evasive. If your eyes start to feel dry mid-answer, a slow blink or two is unremarkable to anyone watching.`,
      },
      {
        p: `We can’t promise how your eyes will look in an interview, and no drop should be counted on for that. What you can control is comfort: less screen time beforehand, less moving air on your face, and a steady routine.`,
      },
      { h: 'Video interviews' },
      {
        p: `A video interview combines screen work with eye contact. You’ll be tempted to look at the camera lens without blinking so you appear engaged. A few adjustments help:`,
      },
      {
        list: [
          `Set the laptop at eye level or slightly below, so you aren’t opening your eyes wide to look up.`,
          `Turn off self-view after you check your framing, so you aren’t watching yourself.`,
          `Use a lamp in front of you rather than a bright window behind the screen.`,
          `Move any desk fan or space heater so it doesn’t blow across your face.`,
          `Keep water and your notes within reach, and log in a few minutes early so you aren’t rushing.`,
        ],
      },
      {
        p: `Our guide to [dry eyes from video calls](/guides/dry-eyes-from-video-calls) covers camera and lighting setup in more detail.`,
      },
      { h: 'What Quell’s label says about use' },
      {
        p: `Quell is a lubricating eye drop designed to reinforce the tear film’s oil layer to help reduce moisture loss. Its Uses: {uses}. Its directions: {directions}. There’s no special interview dose; the label’s directions are the same on any day.`,
      },
      {
        p: `Timing is practical, not clinical. If you plan to use a drop, do it at home or in the car before you go in, with clean hands, so you aren’t handling a bottle in the lobby. The label also says: {tip}. Quell has a milky brown look, which the panel describes: {milky}. If you’ve never used it before, try it on an ordinary day first, not the morning of an interview, so you know how it feels. Read the whole panel on our [Drug Facts page](/drug-facts), including the warning: {warnings}.`,
      },
      { h: 'If you wear contacts or take other drops' },
      {
        p: `Quell’s label doesn’t give directions for contact lenses or for use alongside other eye drops. If either applies, ask your eye doctor or pharmacist well before interview day.`,
      },
      { h: 'When it’s more than interview nerves' },
      {
        p: `If your eyes feel dry most days, not just before big meetings, an eye doctor can find the cause and decide what to do. The label lists when to stop and ask a doctor: {stopUse} For dryness that follows you through the workweek, our guide to [dry eyes in a heated office](/guides/dry-eyes-in-a-heated-office) has desk-level habits, and the [self-check](/self-check) can help you describe your symptoms before an appointment.`,
      },
    ],
    faq: [
      {
        q: 'Why do my eyes feel dry on the day of a job interview?',
        a: `When you concentrate or feel under pressure, you may stare and blink less, and fewer full blinks let the tear film dry. A dry lobby or a screen-heavy night before adds to it.`,
      },
      {
        q: 'Should I use eye drops right before a job interview?',
        a: `If you use them, follow the label’s directions and put them in at home or in the car beforehand with clean hands. Try a new drop on an ordinary day first, not interview morning.`,
      },
      {
        q: 'How do I keep my eyes from drying out during a video interview?',
        a: `Set the camera at or just below eye level, turn off self-view, light your face from the front, and keep fans and heaters from blowing at you. Let yourself blink and glance away naturally.`,
      },
      {
        q: 'Is it okay to blink a lot in an interview?',
        a: `Normal blinking and brief glances away are part of natural eye contact. A slow blink when your eyes feel dry won’t stand out, and it’s better than staring.`,
      },
    ],
  },
  {
    slug: 'dry-eyes-at-an-ugly-sweater-party',
    title: 'Dry eyes at an ugly sweater party',
    description:
      'Shedding yarn, glitter and tinsel near your face, a crowded heated room and flash photos: how to keep your eyes comfortable at an ugly sweater party.',
    category: 'seasonal',
    addedOn: '2026-11-28',
    body: [
      {
        p: `An ugly sweater party can dry and irritate your eyes because the sweaters themselves shed fibers, glitter and tinsel right under your face, the room is warm and crowded, and the night runs late with flash photos and phone screens. Pull sweaters on with your eyes closed, skip loose glitter near your collar, stay away from heat vents, and carry a lubricating drop to use as labeled. Anything stuck in your eye needs an eye doctor or urgent care.`,
      },
      { h: 'Why sweater parties are rough on eyes' },
      {
        p: `A regular holiday party has warm air and late hours. An ugly sweater party adds the costume. Bulky knits, especially fuzzy acrylics and mohair, shed fibers that drift upward toward your face. Glued-on tinsel, pom-poms, sequins and glitter flake off as the night goes on. And everyone is hugging, posing and leaning in close, which brings someone else’s sweater right up to your eyes.`,
      },
      { h: 'Putting on, and taking off, a fuzzy sweater' },
      {
        p: `The moment most fibers reach your eyes is when the sweater goes over your head. A few simple habits help:`,
      },
      {
        list: [
          `Close your eyes while you pull it on and off, and open them only after the neckline clears your face.`,
          `Shake the sweater out outdoors or over a trash can before the party, and go over it with a lint roller.`,
          `Wash a thrift-store find before wearing it; many come with dust and loose fluff.`,
          `If it has a high, scratchy collar, wear a smooth T-shirt underneath and fold the collar down.`,
        ],
      },
      { h: 'DIY sweaters: glitter, hot glue and felt' },
      {
        p: `Plenty of guests make their own sweater the night before. Loose glitter is the biggest eye hazard in that project, because it travels from your hands to your face without your noticing. Use glitter glue or pre-made patches instead of loose glitter, do the work at a table rather than on your lap, and wash your hands before touching your face. Keep hot glue guns low and away from your face, and set the gun down before you lean in to look closely.`,
      },
      {
        p: `If a piece of glitter, a fiber or a speck of glue gets into your eye, don’t rub. Blink, and rinse with clean water. If it won’t come out, the eye hurts, or your vision seems off, get to an eye doctor or urgent care. A lubricating drop isn’t for removing something stuck in the eye. A hot glue burn near the eye needs medical care right away.`,
      },
      { h: 'Light-up sweaters and staring at the screen' },
      {
        p: `Battery-powered light strings on a sweater sit just below your line of sight. They’re usually dim, but if they blink or flash, you may find yourself looking down at them more than you’d expect. Turn them to a steady setting if there’s a choice. The bigger screen issue is the phone: an ugly sweater party is built for photos, group shots and videos for the group chat, and that means a lot of staring at a small bright screen in a dim room.`,
      },
      { h: 'The contest, the flash and the group photo' },
      {
        p: `Bright camera flashes can leave you blinking spots away, and lining up for repeated shots means holding your eyes open on purpose. Close your eyes between takes and blink normally when someone says cheese. If you’re the photographer, turn the flash off and use the room’s light, which is kinder to everyone’s eyes and usually looks better anyway.`,
      },
      { h: 'A warm, crowded room' },
      {
        p: `Twenty people in wool sweaters heat a room fast, and hosts often keep the furnace running because it’s December. Candles and a fireplace add warmth and smoke. All of it speeds evaporation from the tear film, and since everyone is overdressed, someone will turn on a fan. Find a spot away from the fireplace and fan, step outside for a few minutes of cool air if you start to feel it, and keep a glass of something cold to hold instead of rubbing your eyes. [Dry eyes at a holiday party](/guides/dry-eyes-at-a-holiday-party) has more on where to stand at any December gathering.`,
      },
      { h: 'Carrying and using a drop at the party' },
      {
        p: `Quell is designed to reinforce the tear film’s oil layer to help reduce moisture loss. Its Drug Facts Uses: {uses}. Directions: {directions}. Use it in a bathroom with clean hands rather than in the middle of the living room, and keep the tip off every surface, including your fuzzy sleeve. The label says: {tip}. Leave the bottle in a coat pocket or bag, not in a hot car, since its storage line reads: {storage}.`,
      },
      {
        p: `The panel’s full text, including its caution about egg or bird allergies, is on our [Drug Facts page](/drug-facts). It doesn’t give directions for contact lenses or other drops; if you wear contacts to a party, ask your eye doctor what to carry.`,
      },
      { h: 'Ugly sweater gifts for someone with dry eyes' },
      {
        p: `If the party has a gift swap, a practical item for someone who complains about dry eyes might be a pair of good wraparound sunglasses, a humidifier for a bedroom, or a bottle of lubricating drops with the receipt tucked in. Our [holiday guides](/guides/topic/seasonal) include gift ideas for a coworker or friend.`,
      },
      { h: 'When it’s more than party air' },
      {
        p: `If your eyes are still irritated the morning after, or you’re not sure something is out of your eye, see an eye doctor. Dryness that keeps coming back after every party is also worth an exam, and an eye doctor can find the cause and decide what to do. The label’s limit: {stopUse}`,
      },
    ],
    faq: [
      {
        q: 'Why do my eyes itch after wearing a fuzzy sweater?',
        a: `Fuzzy knits shed fibers that drift up toward your face, especially when the sweater goes over your head. Close your eyes while dressing, lint-roll it first, and see an eye doctor if irritation continues.`,
      },
      {
        q: 'How do I get glitter out of my eye after a party?',
        a: `Don’t rub it. Blink and rinse with clean water. If it won’t come out or your eye hurts, see an eye doctor or urgent care; lubricating drops aren’t for removing debris.`,
      },
      {
        q: 'How can I make a DIY ugly sweater without glitter getting everywhere?',
        a: `Use glitter glue, sequin patches or felt cutouts instead of loose glitter, work at a table, and wash your hands before touching your face. Keep hot glue guns well away from your face.`,
      },
      {
        q: 'Is a crowded holiday party bad for dry eyes?',
        a: `A warm, packed room with candles, a fireplace and a fan running dries the eyes faster. Stand away from heat and moving air, and step outside for a few minutes if your eyes start to feel it.`,
      },
    ],
  },
  {
    slug: 'dry-eyes-decorating-gingerbread-houses',
    title: 'Dry eyes decorating gingerbread houses',
    description:
      'Piping icing up close, a warm kitchen, hot sugar glue and long build sessions: why gingerbread houses tire your eyes, and how to keep them comfortable.',
    category: 'seasonal',
    addedOn: '2026-11-28',
    body: [
      {
        p: `Decorating gingerbread houses dries your eyes mainly because you stare at tiny details for long stretches without blinking fully, usually in a warm, dry December kitchen. Piping icing lines, placing candy and holding walls while they set all cut your blink rate. Take short breaks, light the work well, keep heat and fans off your face, and use a lubricating drop as labeled. Hot sugar or anything stuck in the eye needs a doctor.`,
      },
      { h: 'Why a gingerbread build is hard on your eyes' },
      {
        p: `Gingerbread work is close-up work. Your eyes stay focused a short distance away for an hour or more, and that kind of concentration slows blinking and leaves partial blinks that don’t fully spread the tear film. Add a kitchen that has been warmed by the oven all afternoon and a furnace running outside, and the film dries out faster than usual between blinks.`,
      },
      {
        p: `If you’ve read our [holiday baking guide](/guides/dry-eyes-when-holiday-baking), you know the oven and flour side of the story. This one is about the build: assembling walls, piping, and the long finishing session.`,
      },
      { h: 'Setting up the table' },
      {
        list: [
          `Work at a table where you can sit up straight, not hunched over a low coffee table.`,
          `Put a bright lamp to one side so you aren’t squinting into shadows on the roof.`,
          `Move the build away from the oven and any heat register that blows across the table.`,
          `Raise the house on a cake stand or an upturned box so the details are closer to eye level.`,
          `Put a timer on for every twenty minutes or so as a reminder to look up.`,
        ],
      },
      { h: 'Piping royal icing: the long stare' },
      {
        p: `Piping is where most people stop blinking. You hold your breath and your gaze through a long icicle line or a row of shingles, then move straight to the next. Make it a habit to finish a line, then look across the room at something distant for a few seconds and blink slowly. It also gives your hand a rest, so the next line comes out steadier.`,
      },
      {
        p: `Royal icing starts with powdered sugar, and a mixer on high can puff a cloud of it into the air. Start the mixer on low and cover the bowl with a towel for the first few seconds, and your eyes won’t catch the fine dust.`,
      },
      { h: 'Hot sugar glue and melted candy windows' },
      {
        p: `Some builders glue walls with melted sugar instead of icing because it sets in seconds, and others melt crushed hard candy in the oven for stained-glass windows. Melted sugar is extremely hot and sticks to skin. Keep your face back from the pan, pour slowly, and keep it away from the edge of the table. A splash of hot sugar near the eye is a medical emergency: get urgent care or call 911, and don’t try drops.`,
      },
      { h: 'Candy, sprinkles and sticky fingers' },
      {
        p: `Sprinkles bounce, sanding sugar scatters, and sticky fingers end up near your eyes when you push your hair back. Keep a damp cloth on the table and wipe your hands before you touch your face. If a sprinkle or sugar crystal gets into your eye, blink and rinse with clean water. If it doesn’t clear, or the eye keeps hurting, see an eye doctor rather than trying to work it out yourself.`,
      },
      { h: 'Contests, kits and the late-night finish' },
      {
        p: `Gingerbread contests at schools, churches and offices usually come with a deadline, and the night before is when people stay up placing every last gumdrop. Long sessions under kitchen lights after a full day are when eyes feel dry, scratchy or heavy. If the project is running long, stop for ten minutes every hour, step outside or into a cooler room, and come back.`,
      },
      {
        p: `Kit houses help on a tight schedule: the walls are already baked and you spend less time near the oven. Decorating with family over a weekend afternoon is easier on eyes than one marathon evening.`,
      },
      { h: 'Photographing the finished house' },
      {
        p: `Close-up phone photos mean more staring at a bright screen, often at night with the house lit by a tea light. Take a few shots in daylight by a window instead, and you’ll need fewer retakes. Turning down the phone’s brightness indoors helps as well.`,
      },
      { h: 'Using a lubricating drop on a decorating day' },
      {
        p: `Quell is designed to reinforce the tear film’s oil layer to help reduce moisture loss. Its Uses: {uses}. Its directions: {directions}. Wash the icing and sugar off your hands first; the label’s handling line is especially relevant in a sticky kitchen: {tip}. Keep the bottle away from the oven and the stovetop, since it should be stored as follows: {storage}.`,
      },
      {
        p: `Children’s use isn’t covered here. If a child in the house has eye complaints after decorating, ask their pediatrician or eye doctor, and keep the bottle out of reach; the label says: {swallowed}. Read every line on the [Drug Facts page](/drug-facts).`,
      },
      { h: 'When to see an eye doctor' },
      {
        p: `If your eyes stay uncomfortable the day after a long build, or dryness shows up with every close-up hobby, an eye doctor can find the cause and decide what to do. The label’s own list: {stopUse} More December ideas are in our [holiday guides](/guides/topic/seasonal).`,
      },
    ],
    faq: [
      {
        q: 'Why do my eyes hurt after decorating a gingerbread house?',
        a: `Piping and placing small pieces keep your eyes focused up close for a long time, which slows blinking. A warm December kitchen dries the tear film faster on top of that.`,
      },
      {
        q: 'How do I keep powdered sugar out of my eyes when making royal icing?',
        a: `Start the mixer on low and drape a towel over the bowl for the first few seconds. Once the sugar is wet, the dust settles.`,
      },
      {
        q: 'What should I do if hot sugar splashes near my eye?',
        a: `It’s an emergency: get urgent care or call 911. Don’t put drops in or try to remove sugar from the eye yourself.`,
      },
      {
        q: 'How long should I decorate before taking a break?',
        a: `Look up from the work every twenty minutes or so, and step away for about ten minutes each hour. A timer on the table makes it easy to remember.`,
      },
    ],
  },
  {
    slug: 'what-happens-if-you-use-eye-drops-when-you-dont-need-them',
    title: 'What if you use eye drops when you don’t need them?',
    description:
      'Using a lubricating eye drop on a day your eyes feel fine: what the label says about uses and directions, and when frequent use is a sign to see a doctor.',
    category: 'choosing',
    addedOn: '2026-11-28',
    body: [
      {
        p: `If you use a lubricating eye drop like Quell when your eyes feel fine, the label doesn’t describe any special result. Its stated uses are to protect against further irritation or to relieve dryness, and its directions set the number of drops per day. If your eyes are comfortable, you may not need a drop that day. Drops with other active ingredients have their own labels and limits, so read each one before using it.`,
      },
      { h: 'Why the answer depends on the drop' },
      {
        p: `“Eye drops” covers very different products. Lubricating drops add moisture and support to the eye’s surface. Other over-the-counter drops contain different active ingredients for different purposes, and their labels carry their own warnings and limits. The only reliable answer for a given bottle is on its Drug Facts panel, in the Uses and Directions sections. For this question, start by reading those two lines.`,
      },
      { h: 'What Quell’s label says it’s for' },
      {
        p: `Quell’s Uses line reads: {uses}. That covers two situations: relieving dryness that’s already there, and protecting against further irritation. The word “further” implies some irritation exists. The label doesn’t say to use the drop on a day when your eyes feel completely comfortable, and it doesn’t say not to. If you’re unsure whether your situation fits, a pharmacist can read the label with you.`,
      },
      {
        p: `Quell is designed to reinforce the tear film’s oil layer to help reduce moisture loss. Its active ingredients are {actives}. You can read the full panel on our [Drug Facts page](/drug-facts).`,
      },
      { h: 'The directions still apply' },
      {
        p: `Whether your eyes feel dry or not, the directions don’t change: {directions}. That’s a count per day, not an invitation to use more when you feel nothing. If you’re thinking about using more than that, our guide to [using more than three drops a day](/guides/can-i-use-more-than-three-drops-a-day) explains what to ask a doctor.`,
      },
      { h: 'Using a drop before a dry situation' },
      {
        p: `Some people reach for a lubricating drop before something they know will dry their eyes: a flight, a long drive with the heater on, a day at a screen. That fits the label as long as you stay within its directions. Pair it with the habits that address the air itself:`,
      },
      {
        list: [
          `Aim car and plane vents away from your face.`,
          `Blink fully during screen work, and look across the room every so often.`,
          `Run a humidifier in the bedroom in heating season.`,
          `Wear wraparound sunglasses on windy days.`,
        ],
      },
      { h: 'What to watch for' },
      {
        p: `A lubricating drop shouldn’t cause discomfort. If it stings, or your eyes feel worse after using it, stop and follow the label: {stopUse} If the bottle looks different from usual, the label says: {doNotUse}.`,
      },
      {
        p: `The warning section applies even on days your eyes feel fine: {warnings}. And the handling line applies every time you open the bottle: {tip}.`,
      },
      { h: 'When “just in case” becomes every hour' },
      {
        p: `If you find you’re reaching for drops constantly because your eyes never feel right without them, that’s a sign worth bringing to an eye doctor. Frequent dryness can have causes a drop doesn’t address, and an eye doctor can find the cause and decide what to do. Our guide on [whether you can get addicted to eye drops](/guides/can-you-get-addicted-to-eye-drops) explains the difference between needing drops often and a drop causing that need.`,
      },
      { h: 'Comfortable eyes are useful information' },
      {
        p: `If your eyes feel fine most of the time and dry only in certain places, such as a plane, a heated office or a windy field, that pattern is worth noticing. It points to the air around you, and fixing the air often helps more than any drop.`,
      },
      { h: 'Contact lenses, children and other drops' },
      {
        p: `Quell’s label doesn’t give directions for contact lenses, children or use with other eye drops. If any of those apply, ask your eye doctor or pharmacist before using it, whether your eyes feel dry or not.`,
      },
      { h: 'A simple way to decide' },
      {
        list: [
          `Check the Uses line: does your situation match it?`,
          `Check the Directions: are you within the daily count?`,
          `Check how your eyes feel afterward: comfortable, or worse?`,
          `If you’re unsure, ask a pharmacist or eye doctor.`,
        ],
      },
      {
        p: `If you haven’t tried Quell, the [home page](/#buy) has the product, and our [self-check](/self-check) can help you think through your symptoms; it’s not a diagnosis.`,
      },
    ],
    faq: [
      {
        q: 'Is it bad to use eye drops when your eyes aren’t dry?',
        a: `For a lubricating drop, the label doesn’t describe harm from use within its directions, but it doesn’t tell you to use it on comfortable days either. Stay within the directions, and stop if your eyes feel worse.`,
      },
      {
        q: 'Can I use lubricating eye drops before a flight?',
        a: `Using one before a dry situation fits the label as long as you follow its directions. Aiming the air vent away from your face helps too.`,
      },
      {
        q: 'Why do I feel like I need eye drops all the time?',
        a: `Constant dryness can have causes a drop doesn’t address. An eye doctor can examine your eyes, find the cause and decide what to do.`,
      },
    ],
  },
  {
    slug: 'what-happens-if-you-dont-use-eye-drops-for-dry-eyes',
    title: 'What happens if you don’t use eye drops for dry eyes?',
    description:
      'Skipping eye drops for dry eyes: what the label can and can’t tell you, other ways to ease dryness, and the signs that mean you should see an eye doctor.',
    category: 'choosing',
    addedOn: '2026-11-28',
    body: [
      {
        p: `If you don’t use eye drops for dry eyes, the dryness may ease on its own when the air or your habits change, or it may keep coming back. A lubricating drop relieves dryness; it doesn’t fix what causes it, and its label says nothing about what happens without it. Changing the air around you and your screen habits matters either way. Dryness that lasts, worsens or comes with pain or vision changes needs an eye doctor.`,
      },
      { h: 'What a lubricating drop does and doesn’t do' },
      {
        p: `A lubricating drop is a relief product. Quell’s label lists its Uses as: {uses}. Quell is designed to reinforce the tear film’s oil layer to help reduce moisture loss. Nothing on the label claims to change the cause of dryness. What you give up by skipping it is the relief while you’re in dry conditions.`,
      },
      {
        p: `That also means a drop isn’t a test. Feeling better after one tells you the surface of your eye was dry; it doesn’t tell you why. Feeling no different tells you little too. The useful information comes from noticing when dryness shows up: which rooms, which months, which activities, and whether it follows you on days off.`,
      },
      { h: 'Dryness that comes from your surroundings' },
      {
        p: `A lot of everyday dryness comes from the air and from how we use our eyes. Heated rooms in winter, air conditioning in summer, wind, car vents and long screen sessions all speed evaporation from the tear film. When those change, dryness often changes with them. That’s why some people feel fine all summer and miserable from December on, and why a weekend away from a desk can feel different.`,
      },
      {
        list: [
          `Move away from vents, fans and space heaters, or point them elsewhere.`,
          `Run a humidifier in the bedroom during heating season.`,
          `Blink fully during screen work, and look away every so often.`,
          `Wear wraparound sunglasses outdoors on windy days.`,
          `Keep the car’s air off your face.`,
        ],
      },
      {
        p: `Our guide to [what to do for dry eyes besides eye drops](/guides/what-to-do-for-dry-eyes-besides-eye-drops) goes through these in more detail.`,
      },
      { h: 'If you skip a dose you usually take' },
      {
        p: `Quell’s directions are a daily count: {directions}. The label says nothing about missed doses, so don’t improvise extra drops; ask a pharmacist if you’re unsure. If you keep forgetting, tie the drop to something you do every day, like brushing your teeth or making coffee.`,
      },
      { h: 'Dryness that doesn’t go away on its own' },
      {
        p: `When dryness keeps returning even after you’ve changed the air and your habits, the cause may be something only an exam can identify. A web page can’t tell you what will happen in your case if you leave it alone. An eye doctor can find the cause and decide what to do, and that may or may not involve drops.`,
      },
      { h: 'Signs you shouldn’t wait it out' },
      {
        p: `Some symptoms aren’t a matter of comfort. The label’s stop-use list is a good guide to what needs a doctor: {stopUse} The same signs matter whether you’re using a drop or not.`,
      },
      {
        list: [
          `Eye pain, not just dryness or grittiness.`,
          `Blurred vision that doesn’t clear when you blink.`,
          `Sensitivity to light that’s new or getting worse.`,
          `One eye much worse than the other.`,
          `Something that feels stuck in the eye and won’t come out.`,
        ],
      },
      {
        p: `Our [eye symptoms that need a doctor](/guides/eye-symptoms-that-need-a-doctor) guide covers these signs.`,
      },
      { h: 'Keeping a short dryness diary' },
      {
        p: `If you’re deciding whether to start, stop or skip drops, a week of notes helps more than guessing. Write down the time your eyes felt dry, where you were, what the air was doing (heat on, fan running, windy walk) and how long you’d been at a screen. Bring it to an eye doctor if the pattern isn’t obvious. It turns a vague complaint into something an exam can work with.`,
      },
      { h: 'Choosing to try a drop, or not' },
      {
        p: `There’s no rule that you must use drops for dry eyes. Some people manage mild dryness with habits alone; others find a lubricating drop makes dry days easier. If you decide to try one, read its whole Drug Facts panel first, including the warning: {warnings}. The label doesn’t cover contact lenses, children or use with other drops; ask an eye doctor or pharmacist about those. Our [self-check](/self-check) can help you describe what you feel before you decide; it’s not a diagnosis.`,
      },
    ],
    faq: [
      {
        q: 'Will dry eyes go away without eye drops?',
        a: `Dryness caused by dry air, vents or screen habits often eases when those change. Dryness that keeps coming back needs an eye doctor to find the cause.`,
      },
      {
        q: 'Do I have to use eye drops for dry eyes?',
        a: `No. Some people manage mild dryness by changing the air around them and their screen habits. A lubricating drop is one option for relief, used as its label directs.`,
      },
      {
        q: 'When should I see a doctor instead of waiting out dry eyes?',
        a: `See an eye doctor for pain, blurred vision that doesn’t clear, new light sensitivity, or dryness that keeps returning after you’ve changed your surroundings.`,
      },
    ],
  },
  {
    slug: 'what-happens-if-you-look-at-a-screen-for-12-hours',
    title: 'What happens if you look at a screen for 12 hours?',
    description:
      'Twelve hours on screens slows blinking and dries the tear film, so eyes feel dry, scratchy or heavy. What happens, what helps, and when to see a doctor.',
    category: 'choosing',
    addedOn: '2026-11-28',
    body: [
      {
        p: `If you look at a screen for 12 hours, you blink less often and less completely, so the tear film dries out between blinks. By the end of the day your eyes may feel dry, scratchy, heavy or briefly blurry. Indoor air makes it worse. Short breaks to look away, full blinks, a screen set below eye level and less air on your face all help. Blurred vision that doesn’t clear, or pain, needs an eye doctor.`,
      },
      { h: 'What changes when you stare at a screen' },
      {
        p: `Blinking is how the eye spreads tears across its surface. When you concentrate on a screen, you blink less, and many blinks don’t close fully. The tear film has more time to evaporate between blinks, and part of the eye’s surface stays exposed. Over an hour that’s minor. Over twelve hours it adds up, and your eyes feel it.`,
      },
      {
        p: `Our guide to [how blinking spreads tears](/guides/how-blinking-spreads-tears) explains the tear film’s three layers and why a full blink matters.`,
      },
      { h: 'How a 12-hour screen day usually feels' },
      {
        list: [
          `Dryness or a gritty, sandy feeling, often worse late in the day.`,
          `Eyes that feel heavy or want to close.`,
          `Brief blur that clears when you blink.`,
          `Watering, which can happen when the eye’s surface is dry.`,
          `Discomfort when you finally look up at something far away.`,
        ],
      },
      {
        p: `These are common reports after long screen sessions, not a diagnosis. If they don’t settle after a night’s sleep, or they show up on days without screens, see an eye doctor.`,
      },
      { h: 'Who ends up with 12-hour screen days' },
      {
        p: `Shift workers on 12-hour schedules, remote workers who move from a work laptop to a phone to a TV, students during finals, and anyone gaming or streaming through a day off. The screen changes, but the eye’s behavior doesn’t: focused viewing means fewer full blinks. The room matters as much as the screen. Heated or air-conditioned air, a desk fan or a vent overhead all speed evaporation.`,
      },
      { h: 'How to break up a long screen day' },
      {
        list: [
          `Every 20 minutes or so, look at something across the room for a few seconds.`,
          `Make a point of finishing a few slow, complete blinks when you look away.`,
          `Stand up and leave the screen for a few minutes every hour or two.`,
          `Put the top of your monitor at or slightly below eye level, so your eyes aren’t opened wide.`,
          `Move fans and vents so the air doesn’t cross your face.`,
          `Match screen brightness to the room, and keep the room lit.`,
          `Make text large enough to read without leaning in.`,
        ],
      },
      { h: 'Does the kind of screen matter?' },
      {
        p: `A phone held close, a laptop on a low table, a monitor at a desk and a TV across the room all lead to fewer blinks when you concentrate. The difference is mostly in posture and distance. A phone in bed, held above your face, means you look up with your eyes wide open. A laptop on a low table can be easier, since you look down. Our guide on [whether dark mode helps dry eyes](/guides/does-dark-mode-help-dry-eyes) covers the display settings question.`,
      },
      { h: 'After a 12-hour day: winding down' },
      {
        p: `When the long day ends, the evening routine matters too. Moving straight from a work monitor to a phone on the couch keeps the same blink pattern going. Give your eyes some screen-free time before bed, dim the room lights gradually, and keep a bedroom fan or vent from blowing across your pillow.`,
      },
      { h: 'Where a lubricating drop fits' },
      {
        p: `A lubricating drop can relieve the dryness of a long screen day, but it doesn’t replace breaks and blinking. Quell’s label gives its Uses as: {uses}. Quell is designed to reinforce the tear film’s oil layer to help reduce moisture loss. The directions are a daily count, regardless of how long your screen day is: {directions}. If you feel you need more than that, talk to your eye doctor. The full label is on our [Drug Facts page](/drug-facts).`,
      },
      { h: 'When screen dryness needs an eye doctor' },
      {
        p: `If your eyes stay dry after you’ve cut screen time and changed your setup, or if you notice pain or vision changes, an eye doctor can find the cause and decide what to do. The label’s stop-use list: {stopUse} The label doesn’t give directions for contact lenses, which many people wear at a desk; ask your eye doctor about drops and lenses.`,
      },
    ],
    faq: [
      {
        q: 'Is 12 hours of screen time bad for your eyes?',
        a: `Twelve hours of focused screen use slows blinking, so eyes often feel dry, scratchy or heavy by evening. Regular breaks, full blinks and less air on your face help. See an eye doctor if symptoms persist.`,
      },
      {
        q: 'Why are my eyes blurry after a long day on the computer?',
        a: `A dry tear film can cause brief blur that clears when you blink. Blur that doesn’t clear, or comes with pain, needs an eye doctor.`,
      },
      {
        q: 'How do I rest my eyes during a 12-hour shift at a screen?',
        a: `Look across the room for a few seconds every 20 minutes or so, blink fully, and step away from the screen every hour or two. Keep fans and vents off your face.`,
      },
    ],
  },
  {
    slug: 'polysorbate-80-strength-in-eye-drops',
    title: 'Polysorbate 80 strength in eye drops, explained',
    description:
      'Why polysorbate 80 shows up at different strengths on eye drop labels, where to find the number on a Drug Facts panel, and what Quell’s label lists.',
    category: 'formula',
    addedOn: '2026-11-28',
    body: [
      {
        p: `Polysorbate 80 strength on an eye drop label is the amount of that ingredient in the formula, printed next to its name in the Active ingredients section. Different products list different strengths because each is a different formula. Quell’s label lists {polysorbate}, alongside glycerol and light mineral oil. A bigger number isn’t automatically better or worse; compare whole labels, and ask a pharmacist if you’re unsure.`,
      },
      { h: 'Where the strength is printed' },
      {
        p: `On a Drug Facts panel, the first section is Active ingredients. Each active is listed with its strength in parentheses and its purpose beside it. For Quell, the actives are {actives}. The strength sits right next to the name, so you don’t need to search the box or the bottle for it. Inactive ingredients are listed in their own section without strengths.`,
      },
      {
        p: `Our guide to [the active ingredients section](/guides/the-active-ingredients-section) walks through that part of the panel line by line.`,
      },
      { h: 'Why strengths differ between products' },
      {
        p: `Polysorbate 80 appears in a range of over-the-counter eye drops, sometimes as an active ingredient and sometimes as an inactive one. Its strength depends on what else is in the bottle and what the formula is meant to do. A drop that pairs polysorbate 80 with two other actives, as Quell does, is built differently from one with a single active, so comparing only the polysorbate number doesn’t tell you much.`,
      },
      { h: 'Active or inactive: why it changes the label' },
      {
        p: `When polysorbate 80 is an active ingredient, the label prints its strength and purpose. When it’s inactive, it appears only by name in the inactive list, with no strength printed. That’s why you might see polysorbate 80 with a number on one box and without a number on another. Both can be accurate. Quell lists it as active, with the purpose “Lubricant.”`,
      },
      { h: 'How to read the strength alongside the rest of the label' },
      {
        list: [
          `Read all the actives together, not one ingredient at a time.`,
          `Check the Purpose column to see what each active is listed for.`,
          `Read the Uses line to see what the whole product is for.`,
          `Read the Directions to see how much and how often.`,
          `Scan the inactive list for anything you know you react to.`,
          `Check the warnings, which can matter more than any one number.`,
        ],
      },
      {
        p: `For Quell, the Uses read: {uses}. The directions read: {directions}. The inactive ingredients are {inactives}. The warning reads: {warnings}.`,
      },
      { h: 'Is a higher strength better?' },
      {
        p: `Not by itself. A strength is part of a formula, not a score. The label doesn’t rank products, and neither should a single number. If you’re weighing two eye drops, our guide to [comparing two eye drop labels side by side](/guides/how-to-compare-two-eye-drop-labels) gives a checklist, and a pharmacist can help with the details.`,
      },
      { h: 'Polysorbate 80 in Quell, in context' },
      {
        p: `Quell is designed to reinforce the tear film’s oil layer to help reduce moisture loss. Its three actives work in one formula with natural inactive ingredients, including emu oil. The panel lists polysorbate 80 with the purpose Lubricant, glycerol as a Lubricant too, and light mineral oil as an Emollient. Our guide to [why Quell has three active ingredients](/guides/why-quell-has-three-active-ingredients) explains how they sit together on the label.`,
      },
      { h: 'Checking the strength on a bottle you already own' },
      {
        p: `The Drug Facts panel is printed on the carton. If you kept the box, the active ingredients and their strengths are in the first section. If you’ve thrown it away, the same panel is reproduced on our Drug Facts page, and our guide to [losing the box your eye drops came in](/guides/lost-the-box-your-eye-drops-came-in) covers what else to keep track of, such as the lot number and expiration date.`,
      },
      { h: 'Questions the label leaves to a pharmacist' },
      {
        p: `If you have a known reaction to polysorbates, or you use other eye drops and want to know about combining them, the label doesn’t answer that. Ask a pharmacist or eye doctor, and bring the box. The label also doesn’t give directions for contact lenses or children. If irritation continues after using any drop, the label’s stop-use line applies: {stopUse}`,
      },
      {
        p: `The full panel is on our [Drug Facts page](/drug-facts).`,
      },
    ],
    faq: [
      {
        q: 'Why do eye drops have different amounts of polysorbate 80?',
        a: `Each product is a different formula, and the strength of polysorbate 80 depends on what else is in the bottle and what the drop is for. Compare whole labels, not one number.`,
      },
      {
        q: 'Where do I find the polysorbate 80 strength on an eye drop box?',
        a: `In the Active ingredients section of the Drug Facts panel, in parentheses next to the name. If polysorbate 80 is inactive in that product, it’s listed by name only, without a strength.`,
      },
      {
        q: 'How much polysorbate 80 is in Quell?',
        a: `Quell’s Drug Facts panel lists it as {polysorbate}, an active ingredient with the purpose Lubricant.`,
      },
    ],
  },
  {
    slug: 'dry-eyes-for-ushers-and-ticket-takers',
    title: 'Dry eyes for ushers and ticket takers',
    description:
      'Drafty doors, dim aisles, flashlights and ticket scanners: why ushers and ticket takers get dry eyes during a long event, and what helps between shows.',
    category: 'using',
    addedOn: '2026-11-28',
    body: [
      {
        p: `Ushers and ticket takers get dry eyes because the job puts you in a draft at the doors, then in dim aisles where you open your eyes wide to see, with a ticket scanner or phone screen in hand and hours of watching the crowd. Stand out of the doorway draft when you can, dim your scanner, blink fully between rushes, and use a lubricating drop as labeled at breaks. Anything in your eye, or pain, needs a doctor.`,
      },
      { h: 'Why front-of-house work dries your eyes' },
      {
        p: `Front-of-house shifts swing between two kinds of air. Before the show, the lobby doors open and close hundreds of times, letting in cold winter wind or summer heat. Once the house is seated, you stand in a dark aisle or at the back of the room where the building’s air handlers move a lot of air to keep a full crowd comfortable. Neither is kind to the tear film. Add the concentration of scanning tickets quickly and watching for problems, and blinks get shorter and less complete.`,
      },
      { h: 'At the doors: drafts and the scan line' },
      {
        list: [
          `Stand to the side of the doorway instead of directly in the gap, so the gust passes you.`,
          `Wear a hat with a brim on outdoor gates in wind or low sun, where your venue allows it.`,
          `Turn the scanner or phone screen down to the dimmest level that still reads.`,
          `Between groups, look up and across the lobby, and finish a couple of slow blinks.`,
          `On winter nights, keep the bottle in an inside pocket so it isn’t left by a cold door.`,
        ],
      },
      { h: 'In the dark aisle' },
      {
        p: `Low light makes you open your eyes wider to see faces, seat numbers and steps. Wider eyes mean more of the surface exposed to the room’s air. A flashlight helps you see, but looking from its bright circle back into the dark makes you strain. Point it low at the floor or the seat numbers rather than at faces, and give your eyes a moment after a bright cue on stage before you scan the rows again.`,
      },
      {
        p: `If you stand under a supply vent, the moving air dries your eyes quickly over a three-hour show. Ask your house manager whether you can take a post a few feet away from it.`,
      },
      { h: 'Arenas, stadiums and outdoor venues' },
      {
        p: `In a big arena, the air is moved hard to cool thousands of people, and the brightest light is the stage or the scoreboard. At an outdoor stadium, wind and low sun do the drying, and grit blows across concourses. Wraparound sunglasses help at an outdoor post during the day; at night, a brimmed cap blocks some of the glare from field lights. Confetti cannons and streamers are common at concerts and championships. If a piece gets into your eye and blinking and clean water don’t clear it, step away and get first aid or a doctor.`,
      },
      {
        p: `Concerts often run haze machines too. Our guide for [stagehands and concert crews](/guides/dry-eyes-for-stagehands-and-concert-crews) covers haze and what to do if it burns, which is a doctor’s question, not a drop’s.`,
      },
      { h: 'December’s busy season' },
      {
        p: `Holiday shows pack the calendar: concerts, ballets, pageants, church services and bowl games. Ushers may work back-to-back performances on weekends, with a short break between them. Late nights and long shifts make eyes feel dry and heavy by the second show. Use the gap between performances to step outside for a few minutes of air, look into the distance, and put in a drop if you use one. Our guide to [dry eyes at a holiday concert or show](/guides/dry-eyes-at-a-holiday-concert-or-show) is written from the audience side.`,
      },
      { h: 'Church and volunteer ushers' },
      {
        p: `Many ushers are volunteers at a place of worship, often older, working a service or two each weekend. Candlelight services, a heated sanctuary in winter and long standing at the back all play a part. The same habits apply: stand away from heat registers and doors, rest your eyes during readings, and keep a drop in a pocket rather than in a cold car in the lot.`,
      },
      { h: 'Using a lubricating drop on a shift' },
      {
        p: `Quell is designed to reinforce the tear film’s oil layer to help reduce moisture loss. Its Uses: {uses}. Its directions: {directions}. You’ve likely handled tickets, rails, doors and programs, so wash your hands first, and follow the handling line: {tip}. Intermission or the break before doors is a good time, not mid-performance in the aisle.`,
      },
      {
        p: `Storage matters if you keep a bottle in a locker or car. The label says: {storage}. The full panel, including the warning about egg or bird allergies, is on our [Drug Facts page](/drug-facts). The label doesn’t give directions for contact lenses or for use with other drops; ask an eye doctor or pharmacist.`,
      },
      { h: 'When to see an eye doctor' },
      {
        p: `If dryness keeps coming back between shows, or you notice pain, light sensitivity or vision that stays blurry, an eye doctor can find the cause and decide what to do. The label’s stop-use list: {stopUse} Our [eye symptoms that need a doctor](/guides/eye-symptoms-that-need-a-doctor) list covers what shouldn’t wait.`,
      },
    ],
    faq: [
      {
        q: 'Why do my eyes get dry working as an usher?',
        a: `Doors that open and close let in drafts, dim aisles make you open your eyes wider, and vents keep air moving over a seated crowd. Watching the room for hours cuts blinking too.`,
      },
      {
        q: 'How can ticket takers keep their eyes from drying out?',
        a: `Stand beside the doorway instead of in the draft, dim your scanner or phone, and look up and blink fully between groups. Keep drops in an inside pocket for breaks.`,
      },
      {
        q: 'Can ushers use eye drops during a show?',
        a: `It’s easier at intermission or before doors, with clean hands and the bottle tip kept off every surface. Follow the label’s daily directions.`,
      },
    ],
  },
  {
    slug: 'dry-eyes-at-a-holiday-escape-room',
    title: 'Dry eyes at a holiday escape room',
    description:
      'Dim rooms, black-light clues, tiny print and a countdown clock: why a December escape room outing dries your eyes, and how to stay comfortable.',
    category: 'seasonal',
    addedOn: '2026-11-28',
    body: [
      {
        p: `A holiday escape room dries your eyes because you spend an hour hunting for clues in dim light, reading tiny print and staring at padlocks, puzzles and black-light messages with a countdown clock pushing you on. Low light widens your eyes, and concentration cuts your blinking. Take a few slow blinks between puzzles, bring reading glasses if you use them, and put in a lubricating drop as labeled before you go in. See a doctor if anything gets in your eye.`,
      },
      { h: 'Why escape rooms are hard on your eyes' },
      {
        p: `Escape rooms are designed to be hard to see. The lighting is low on purpose, clues hide in corners and under furniture, and some messages show up only under a flashlight or ultraviolet lamp. In that light you open your eyes wider, which exposes more of their surface. Searching for a code or matching symbols means long stretches of staring without full blinks. Most rooms are small, closed spaces with a group of people inside, and they can get warm.`,
      },
      { h: 'Holiday rooms and December outings' },
      {
        p: `Many escape venues run holiday-themed rooms in December, and they’re a popular choice for office outings, family visits and friend groups home for the holidays. That often means a game after a full workday, or after an afternoon of travel, when your eyes are already tired. If you have a choice of times, an earlier slot is easier on your eyes than a late one.`,
      },
      { h: 'Reading clues in low light' },
      {
        list: [
          `Bring reading glasses if you normally need them; small print in dim light is harder than it looks.`,
          `Hold a clue under the room’s brightest light instead of squinting where you found it.`,
          `Use the flashlight to light the page, not to shine in a teammate’s eyes.`,
          `Hand off a puzzle you’ve been staring at for a while and take the next one.`,
          `Look away and blink slowly a few times when you finish a lock or a code.`,
        ],
      },
      { h: 'Black lights, flashlights and the countdown clock' },
      {
        p: `Ultraviolet flashlights make hidden ink glow, and your eyes have to adjust between the glow and the dark room each time. Bright flashlights do the same. Avoid looking straight into either. The countdown clock or monitor on the wall is a screen you’ll keep checking; assign one person to watch it so everyone else can look elsewhere.`,
      },
      { h: 'Fog, dust and props' },
      {
        p: `Some rooms use fog or haze effects for atmosphere, and older props can collect dust. If an effect leaves your eyes stinging, step out and tell the staff. Burning, pain or heavy watering that doesn’t settle after you leave the room is a reason to see a doctor or urgent care, not a reason to reach for a drop. Glitter and fake snow are common in holiday rooms; if a speck gets into your eye, don’t rub it. Blink, rinse with clean water, and get help if it won’t come out.`,
      },
      { h: 'Before you go in' },
      {
        p: `Some venues have you leave bags, coats and phones outside the room, so plan ahead. If you use drops, put them in before the game rather than counting on getting to your bag halfway through. Ask the staff where belongings are kept, and keep the bottle in a coat pocket you’ll get back afterward. On a cold night, don’t leave it in the car for the whole outing.`,
      },
      { h: 'After the game' },
      {
        p: `Escape room outings often move to dinner or drinks in a warm, crowded restaurant. Your eyes have just spent an hour working hard, so give them a break: sit away from heaters and fans, and resist reviewing every photo of the team on your phone. Our guide to [dry eyes at a holiday party](/guides/dry-eyes-at-a-holiday-party) covers the rest of a December evening out.`,
      },
      { h: 'What Quell’s label says' },
      {
        p: `Quell is designed to reinforce the tear film’s oil layer to help reduce moisture loss. Its Uses: {uses}. Its directions: {directions}. The handling line matters when you’ve been touching props, locks and boxes: {tip}. Wash your hands before using it. The label’s storage line reads: {storage}.`,
      },
      {
        p: `Read the full panel, including its warnings, on our [Drug Facts page](/drug-facts). It doesn’t give directions for contact lenses or for children. If kids are on the team, ask their doctor about any eye complaints, and keep the bottle out of reach.`,
      },
      { h: 'When to see an eye doctor' },
      {
        p: `If your eyes still feel dry or irritated the morning after, or something seems stuck, see an eye doctor. If every dim, close-up activity leaves your eyes uncomfortable, an eye doctor can find the cause and decide what to do. The label’s stop-use line: {stopUse} More December ideas are in our [holiday guides](/guides/topic/seasonal).`,
      },
    ],
    faq: [
      {
        q: 'Why do my eyes hurt after an escape room?',
        a: `An hour of searching in dim light, reading tiny clues and staring at locks keeps your eyes wide open with fewer full blinks. Black lights and flashlights add glare.`,
      },
      {
        q: 'Should I bring reading glasses to an escape room?',
        a: `Yes, if you normally use them. Clues are often printed small, and dim lighting makes them harder to read.`,
      },
      {
        q: 'Can fog effects in an escape room irritate your eyes?',
        a: `They can. Step out and tell the staff if an effect makes your eyes sting. Burning or pain that doesn’t settle afterward needs a doctor or urgent care.`,
      },
    ],
  },
  {
    slug: 'what-payment-methods-does-quell-accept',
    title: 'What payment methods does Quell accept?',
    description:
      'Quell takes payment by card on Authorize.net’s secure page at checkout. What that page asks for, what checkout doesn’t offer, and where to get help.',
    category: 'ordering',
    addedOn: '2026-11-28',
    body: [
      {
        p: `Quell accepts payment by card. After you enter your shipping details in the cart, checkout sends you to a secure payment page run by Authorize.net, where you enter your card number, expiration date, security code and billing address, then press Pay. Quelldrop.com doesn’t offer PayPal, wallet buttons, pay-later plans, promo codes or a subscription. If you’re unsure whether your card will go through, call {phone}, {hours}.`,
      },
      { h: 'How payment works at checkout' },
      {
        list: [
          `Add bottles to the cart and enter the shipping address, email and phone number.`,
          `Continue to payment. You’ll be sent to Authorize.net’s hosted payment page.`,
          `Enter the card number, expiration date and security code.`,
          `Enter the billing address, which belongs to the card and may differ from the shipping address.`,
          `Review the order summary on that page, then press Pay.`,
          `You’re brought back to quelldrop.com, and a confirmation email follows.`,
        ],
      },
      {
        p: `The charge is made when you submit payment. The [terms](/terms) say that you authorize the charge when you submit an order, and that prices are in U.S. dollars.`,
      },
      { h: 'What the payment page asks for' },
      {
        p: `Quell’s checkout settings ask the payment page to show a card form, to require the card’s security code, and to require a billing address. Those requirements come from how the site is set up, so they’re the same for every order. The shipping address you entered in the cart is passed along separately and isn’t asked for again. Our guide to [why checkout asks for your card’s security code](/guides/why-checkout-asks-for-your-card-security-code) explains that field.`,
      },
      { h: 'What checkout doesn’t offer' },
      {
        p: `The site’s own pages have no PayPal button, no phone wallet button and no option to pay later or in installments. There are no promo codes to enter, and nothing is billed on a schedule: each order is a one-time purchase. If you want more bottles later, you place a new order. One reorder reminder email is sent, and that’s it.`,
      },
      { h: 'Prepaid, virtual and company cards' },
      {
        p: `People ask about these often, and each has its own guide. Whether a specific card is approved is decided by the bank or company that issued it, not by this site.`,
      },
      {
        list: [
          `[Prepaid cards](/guides/can-you-buy-eye-drops-with-a-prepaid-card): register the card with your name and address first, and check the balance covers the full total.`,
          `[Virtual card numbers](/guides/can-i-use-a-virtual-card-number-to-buy-eye-drops): enter them like any card, with the billing address on the account.`,
          `[Company cards](/guides/buying-eye-drops-with-a-company-card): use the billing address your employer has on file.`,
        ],
      },
      { h: 'Using HSA or FSA money' },
      {
        p: `Quell is an over-the-counter drug, and IRS rules allow health savings and flexible spending account money to be used for over-the-counter medicines. Whether a particular HSA or FSA card is approved on the payment page depends on the card and your plan, and plan rules vary. Ask your plan administrator. Our guide to [HSA and FSA funds for eye drops](/guides/hsa-fsa-and-eye-drops) explains the details.`,
      },
      { h: 'Is my card number stored?' },
      {
        p: `No. Card details are entered directly on the payment provider’s page. The [privacy policy](/privacy) says card details never pass through or rest on this site’s servers, and the shop keeps only a payment reference and the outcome of the charge. For guests, the browser remembers your name and address, never your card.`,
      },
      { h: 'If a card is declined' },
      {
        p: `A decline is decided by your card’s issuer. Check that the billing address matches what your bank has on file, that the expiration date and security code are right, and that the card allows online purchases. If it still won’t go through, call the number on the back of the card, or try a different card. Our guide to [why a card is declined buying eye drops](/guides/why-was-my-card-declined-buying-eye-drops) goes step by step.`,
      },
      { h: 'Paying for a gift order' },
      {
        p: `When you buy Quell for someone else, you pay with your own card and enter their address as the shipping address. The billing address on the payment page is yours, since it belongs to your card. The order confirmation comes to the email you entered at checkout, so the recipient doesn’t get a payment email from the order.`,
      },
      { h: 'What you’re paying for' },
      {
        p: `The total is the bottles plus shipping. Shipping is {shipping}, or free on orders of {freeBottles} or more bottles. Each bottle holds {size}. The cart shows the full total before you leave for the payment page, so there are no surprises on the next screen. Unopened bottles can be refunded within {returnDays} days of delivery without sending them back.`,
      },
      { h: 'Who to ask' },
      {
        p: `For a question about a payment on an order, call {phone}, {hours}, or use the [contact details](/about#contact). Have your order number ready if you have one. When you’re ready, you can [order from the home page](/#buy).`,
      },
    ],
    faq: [
      {
        q: 'Does Quell take PayPal?',
        a: `No. Quelldrop.com has no PayPal button. Payment is made by card on Authorize.net’s secure payment page at checkout.`,
      },
      {
        q: 'How do I pay for Quell eye drops?',
        a: `By card. After the cart, checkout sends you to Authorize.net’s hosted payment page, where you enter the card details and billing address and press Pay.`,
      },
      {
        q: 'Can I pay for Quell with my HSA card?',
        a: `IRS rules allow HSA money for over-the-counter medicines, but whether a particular card is approved depends on the card and your plan. Check with your plan administrator.`,
      },
      {
        q: 'Does Quell have promo codes or a subscription?',
        a: `No. There are no promo codes and no subscription. Each order is a one-time card payment, and one reorder reminder email is sent.`,
      },
    ],
  },
  {
    slug: 'can-you-buy-eye-drops-with-buy-now-pay-later',
    title: 'Can you buy eye drops with buy now, pay later?',
    description:
      'Quell’s checkout charges the full order total by card when you pay. There’s no pay-later or installment option on the site. What you can do instead.',
    category: 'ordering',
    addedOn: '2026-11-28',
    body: [
      {
        p: `Not on quelldrop.com. Quell’s checkout has no buy now, pay later or installment option: the full order total, bottles plus shipping, is charged to your card when you submit payment on Authorize.net’s secure page. If you want to spread the cost, you can order fewer bottles at a time, or ask your card issuer whether it offers its own plan for purchases after they post.`,
      },
      { h: 'How Quell charges for an order' },
      {
        p: `When you press Pay on the payment page, the card is charged for the whole order at once. The [terms](/terms) say you authorize the charge when you submit an order, and prices are in U.S. dollars. There’s no deposit, no later billing date and no split into payments. An order stays unpaid until that charge goes through, and only paid orders move on to shipping.`,
      },
      { h: 'Why there’s no pay-later button' },
      {
        p: `Pay-later services work through their own checkout buttons and accounts, which a store has to add to its site. Quell’s checkout doesn’t include one. The payment page is set up for card payment only. That keeps checkout simple: the cart shows the total, the payment page takes the card, and the order is done.`,
      },
      { h: 'Ways to keep a single order smaller' },
      {
        list: [
          `Order one bottle at a time instead of stocking up. Each bottle holds {size}.`,
          `Reorder when the current bottle is running low; Quell sends one reorder reminder email.`,
          `Keep in mind that shipping is {shipping} per order below {freeBottles} bottles, so several small orders cost more in shipping than one larger one.`,
          `Orders of {freeBottles} or more bottles ship free, which may be worth it if you share the bottles in your household.`,
        ],
      },
      {
        p: `Our guide on [how much shipping costs](/guides/how-much-is-shipping) explains the flat rate and the free-shipping threshold.`,
      },
      { h: 'Card plans from your own bank' },
      {
        p: `Some credit card issuers let you convert a purchase into monthly payments after it posts to your account. That’s a feature of your card, arranged between you and your bank, and it isn’t something Quell sets up or sees. Your issuer can explain the terms, including any fees or interest, before you decide.`,
      },
      { h: 'Using HSA or FSA money instead' },
      {
        p: `If cost is the concern, health account money may help. IRS rules allow HSA and FSA funds for over-the-counter medicines, and Quell is an over-the-counter drug. Plan rules vary, and whether a specific card is approved depends on the card and plan, so ask your plan administrator. Our [HSA and FSA guide](/guides/hsa-fsa-and-eye-drops) has the details.`,
      },
      { h: 'No promo codes or subscriptions either' },
      {
        p: `People looking for pay-later options often ask about discounts and subscriptions too. Quell has no promo codes and no subscription. Each order is a one-time purchase at the price shown, and nothing is billed automatically later. Our guide to [what payment methods Quell accepts](/guides/what-payment-methods-does-quell-accept) lists what checkout offers.`,
      },
      { h: 'What the payment page shows before you press Pay' },
      {
        p: `The hosted payment page lists the order before it asks for anything: the bottles, the shipping amount and the total. That’s the number that will be charged, all at once. If it isn’t what you expected, press Cancel and go back to the cart to change the quantity. Nothing is charged until you press Pay. Our guide to [what happens if you don’t finish checkout](/guides/what-happens-if-you-dont-finish-checkout) explains what happens to an order you leave unpaid.`,
      },
      { h: 'Questions to ask your card issuer' },
      {
        p: `If you’d like to pay off a purchase over time, your bank is the one to ask. Useful questions:`,
      },
      {
        list: [
          `Does my card let me turn a posted purchase into monthly payments?`,
          `Is there a minimum purchase amount for that plan?`,
          `What fee or interest applies, and when does the plan start?`,
          `Does the plan change how a refund is credited if I later return something unopened?`,
        ],
      },
      {
        p: `Quell can’t answer those for you, because the plan is between you and the issuer. From Quell’s side, the order is a single charge for the full total.`,
      },
      { h: 'Budgeting for eye drops in December' },
      {
        p: `December stretches a lot of budgets, and it’s also when heated rooms make eyes feel driest. If you’re watching spending, one bottle now and another when the reorder reminder arrives is a steady approach. No delivery date is promised, so don’t wait until the bottle is empty to order the next one. If you’re buying Quell as a gift, the same one-time charge applies, and you can ship it straight to the recipient.`,
      },
      { h: 'If you change your mind after paying' },
      {
        p: `Unopened bottles can be refunded within {returnDays} days of delivery, and you don’t send them back. Opened bottles can’t be refunded. Call {phone}, {hours}, with your order number. The [terms](/terms) cover the details, including that original shipping isn’t refunded.`,
      },
      { h: 'Before you order' },
      {
        p: `The cart shows the full total, including shipping, before you leave for the payment page, so you’ll know exactly what will be charged. If you have a question about paying, call {phone} during {hours}, or [start an order](/#buy) when you’re ready.`,
      },
    ],
    faq: [
      {
        q: 'Can I pay for Quell in installments?',
        a: `No. Checkout charges the full order total to your card when you submit payment. Some card issuers offer their own monthly plans after a purchase posts; ask yours.`,
      },
      {
        q: 'Are there pay-later apps at Quell checkout?',
        a: `No. Quelldrop.com has no pay-later buttons. Payment is by card on Authorize.net’s secure page, for the full total at once.`,
      },
      {
        q: 'When is the full amount charged for a Quell order?',
        a: `When you press Pay on the payment page. The charge covers the bottles plus shipping, in U.S. dollars, as the cart showed it.`,
      },
    ],
  },
  {
    slug: 'can-you-pay-cash-on-delivery-for-eye-drops',
    title: 'Can you pay cash on delivery for eye drops?',
    description:
      'Quell doesn’t offer cash on delivery. Orders are paid by card at checkout and ship only after payment goes through. Here’s how ordering and payment work.',
    category: 'ordering',
    addedOn: '2026-11-28',
    body: [
      {
        p: `No. Quell doesn’t offer cash on delivery, payment at the door, or payment by check. Every order is paid by card on Authorize.net’s secure payment page during checkout, and an order ships only after that payment goes through. If you don’t have a card you can use online, a prepaid card registered in your name is one option; call {phone}, {hours}, with any questions.`,
      },
      { h: 'Why payment comes first' },
      {
        p: `Quell’s orders follow a simple path. An order starts as pending when you head to the payment page, becomes paid when the payment processor confirms the charge, and only then moves on to shipping. There’s no step for collecting money at delivery. That keeps the process the same for every order sent from Brentwood, Tennessee.`,
      },
      { h: 'How to pay instead' },
      {
        list: [
          `Use a credit card on the payment page at checkout.`,
          `Use a [prepaid card](/guides/can-you-buy-eye-drops-with-a-prepaid-card) registered with your name and billing address and loaded with enough for the full total.`,
          `Use a [virtual card number](/guides/can-i-use-a-virtual-card-number-to-buy-eye-drops) from your bank, if it offers one.`,
          `If you have an HSA or FSA card, see whether your plan allows it for over-the-counter medicines.`,
        ],
      },
      {
        p: `Whether a particular card is approved is up to the bank or company that issued it.`,
      },
      { h: 'Can someone else pay for me?' },
      {
        p: `Yes, in the sense that anyone can place an order and ship it to you. A family member or friend can pay with their own card and enter your address as the shipping address. The billing address on the payment page belongs to their card. Our guide to [shipping to a different address than billing](/guides/can-i-ship-to-a-different-address-than-billing) explains how the two addresses work.`,
      },
      { h: 'If you’re worried about paying before you see it' },
      {
        p: `Paying ahead for something you haven’t held yet is a reasonable concern. A few facts from the [terms](/terms) may help:`,
      },
      {
        list: [
          `Unopened bottles can be refunded within {returnDays} days of delivery, and you don’t send them back.`,
          `Orders that arrive damaged, incorrect or with a broken seal are replaced within the same window.`,
          `If an order can’t be filled, the authorization is released or refunded in full.`,
          `Card details are entered on the payment provider’s page and are never stored on this site.`,
        ],
      },
      {
        p: `Before you buy, you can read the full label on our [Drug Facts page](/drug-facts) and see the product on the [home page](/#buy).`,
      },
      { h: 'If a payment doesn’t go through' },
      {
        p: `When a card is declined, the order stays unpaid and nothing ships. You can try again with the same card after checking the billing address, expiration date and security code, or use a different card. A decline is decided by the card’s issuer, and the number on the back of the card is the place to ask why. Our guide to [why a card is declined buying eye drops](/guides/why-was-my-card-declined-buying-eye-drops) walks through the common causes.`,
      },
      { h: 'Why the payment page is on a different website' },
      {
        p: `Some people who prefer cash on delivery are wary of typing card details online. Quell’s checkout sends you to Authorize.net’s own secure page for that step, so card details are entered with the payment provider rather than on quelldrop.com. You reach that page only from this site’s checkout button. If a payment link ever arrives by text or email instead, don’t use it. Our guide to [why checkout uses a secure payment page](/guides/why-checkout-uses-a-secure-payment-page) explains how to recognize it.`,
      },
      { h: 'A family member paying you back' },
      {
        p: `Another common setup: you place the order on your card, and the person you’re buying for pays you back in cash later. That works fine on Quell’s side, since the order is simply yours. Keep the confirmation email in case either of you needs the order number for a question or a refund on an unopened bottle.`,
      },
      { h: 'Can I mail a check or money order?' },
      {
        p: `There’s no mail-in order form, and checkout has no option for a check or money order. Payment happens online at checkout. If you have a question about an order, call {phone}, {hours}, or use the [contact details](/about#contact).`,
      },
      { h: 'Can I pay when I pick it up?' },
      {
        p: `Orders ship to US addresses; there’s no in-person counter for payment. Shipping is {shipping}, or free on {freeBottles} or more bottles, and tracking comes by email. No delivery date is promised, so order before your current bottle runs out.`,
      },
      { h: 'Buying for someone without a card' },
      {
        p: `Older relatives sometimes ask about cash on delivery because they don’t use cards online. A family member can place the order with their own card and ship it to the relative’s address, and the relative can call {phone} about the order. The label comes printed on the box, so they can read it when it arrives.`,
      },
    ],
    faq: [
      {
        q: 'Does Quell offer cash on delivery?',
        a: `No. Every Quell order is paid by card at checkout, and orders ship only after payment goes through..`,
      },
      {
        q: 'Can I pay for eye drops online with a check?',
        a: `Not on quelldrop.com. Checkout takes card payment on Authorize.net’s secure page, and there’s no check or money order option.`,
      },
      {
        q: 'Can a family member pay for my Quell order?',
        a: `Yes. They can place the order with their own card, using their billing address on the payment page and your address for shipping.`,
      },
    ],
  },
  {
    slug: 'mail-order-eye-drops',
    title: 'Mail-order eye drops: what to expect from Quell',
    description:
      'Quell is sold online and mailed from Brentwood, Tennessee, to US addresses. How mail-order eye drops work, from checkout to the box at your door.',
    category: 'shipping',
    addedOn: '2026-11-28',
    body: [
      {
        p: `Mail-order eye drops are drops you buy online and receive by mail instead of picking up in a store. Quell works that way: you order on quelldrop.com as a guest, pay by card, and the bottles ship from Brentwood, Tennessee, to any US address. Shipping is {shipping}, or free on {freeBottles} or more bottles, and tracking comes by email. No delivery date is promised, so order before you run out.`,
      },
      { h: 'How mail-order eye drops work' },
      {
        list: [
          `Choose a quantity on the [home page](/#buy) and add it to the cart.`,
          `Enter the shipping address, email and phone number. No account is needed.`,
          `Pay by card on Authorize.net’s secure payment page.`,
          `Get an order confirmation by email with your order number.`,
          `Your order is packed and shipped from Brentwood, Tennessee.`,
          `A shipping email arrives with tracking, so you can follow the package.`,
          `The box is delivered to the address you gave, the same as any other package.`,
        ],
      },
      {
        p: `Orders ship once payment goes through. Buyers must be 18 or older. Our guide to [what happens after you order](/guides/what-happens-after-you-order) follows the same steps in more detail.`,
      },
      { h: 'Where Quell can be mailed' },
      {
        p: `Quell ships within the United States only. That covers homes, apartments, offices and other US street addresses. If you’re sending to someone else, enter their name and address for shipping; your card’s billing address goes on the payment page. Our guide to [whether Quell ships to every state](/guides/does-quell-ship-to-every-state) answers state-by-state questions, and [shipping outside the US](/guides/does-quell-ship-outside-the-us) explains why international orders aren’t possible.`,
      },
      { h: 'What shipping costs' },
      {
        p: `Shipping is a flat {shipping} per order. Orders of {freeBottles} or more bottles ship free. The cart shows the shipping amount before you pay. Because the charge is per order, several small orders cost more in shipping than one larger one.`,
      },
      { h: 'How long mail-order delivery takes' },
      {
        p: `Quell doesn’t promise a delivery date. Transit time depends on where you are and on the carrier’s network that week, and December, storms and holidays can add time. The tracking link in your shipping email is the most current information. The practical rule for mail-order drops is to reorder while you still have some left. Quell sends one reorder reminder email, and you can [reorder Quell](/guides/how-to-reorder-quell) any time.`,
      },
      { h: 'Is mail-order the same product as a store bottle?' },
      {
        p: `A bottle that comes by mail is the same Quell product, with the same Drug Facts panel printed on the box. Each bottle holds {size}. The label lists the active ingredients as {actives}. Quell is designed to reinforce the tear film’s oil layer to help reduce moisture loss. Before using it, read the box, or the [Drug Facts page](/drug-facts), which reproduces the panel.`,
      },
      { h: 'When the package arrives' },
      {
        list: [
          `Bring it inside promptly, especially in summer heat or winter cold.`,
          `Check that the carton and tamper seal are intact.`,
          `Make sure the number of bottles matches your confirmation email.`,
          `Store the bottles as the label says: {storage}.`,
          `Know what the drop should look like: {milky}.`,
        ],
      },
      {
        p: `If anything is wrong, our guide to [what to check when your order arrives](/guides/what-to-check-when-your-order-arrives) explains the next steps.`,
      },
      { h: 'Weather and the mailbox' },
      {
        p: `Mail-order eye drops spend time in trucks, sorting centers and sometimes a mailbox or porch. A package that sits in July sun or a January freeze can move past the label’s storage range. If you know you won’t be home, ship to a work address or another place where someone can bring it in. Our guide to [leaving eye drops in a mailbox](/guides/can-eye-drops-be-left-in-a-mailbox) covers that question.`,
      },
      { h: 'Damaged, wrong or unwanted orders' },
      {
        p: `Orders that arrive damaged, incorrect or with a broken seal are replaced within {returnDays} days. Unopened bottles can be refunded within {returnDays} days of delivery, and you don’t mail them back. Opened bottles can’t be refunded. For any of these, call {phone}, {hours}, with your order number.`,
      },
      { h: 'Ordering by mail for someone else' },
      {
        p: `Mail-order makes it easy to send drops to a parent, a college student or a friend. Enter their name and street address as the shipping address and your own email at checkout, so the confirmation and tracking come to you. You can forward the tracking link if they want to watch for it. The box arrives with the Drug Facts panel printed on it, so they can read the label when it comes. If it’s a gift, our guide to [sending Quell as a gift](/guides/sending-quell-as-a-gift) has more tips.`,
      },
      { h: 'Questions before you order by mail' },
      {
        p: `If something about mail-order isn’t clear, call {phone} during {hours}, or use the [contact details](/about#contact). For questions about whether the drops suit you, such as contact lenses, children or other eye drops, the label doesn’t give directions; ask your eye doctor or pharmacist.`,
      },
    ],
    faq: [
      {
        q: 'Can you order eye drops by mail?',
        a: `Yes. Quell is ordered online and mailed from Brentwood, Tennessee, to US addresses, with guest checkout and tracking by email.`,
      },
      {
        q: 'Is mail-order Quell the same as a bottle from a store?',
        a: `It’s the same product with the same Drug Facts panel on the box. Each bottle holds {size}.`,
      },
      {
        q: 'How do I know when my mail-order eye drops will arrive?',
        a: `Follow the tracking link in your shipping email. Quell doesn’t promise a delivery date, so reorder while you still have some left.`,
      },
    ],
  },
  {
    slug: 'changed-your-mind-about-an-eye-drop-order',
    title: 'Changed your mind about an eye drop order?',
    description:
      'Decided you don’t want your Quell order after all? What the terms allow for unopened bottles, what isn’t refunded, and how to ask for a refund.',
    category: 'returns',
    addedOn: '2026-11-28',
    body: [
      {
        p: `If you change your mind about a Quell order, the terms let you get a refund on any unopened bottle if you contact us within {returnDays} days of delivery, and you don’t have to send it back. The refund covers the product price; original shipping isn’t refunded. Opened bottles can’t be refunded. To ask for a refund, call {phone}, {hours}, with your order number.`,
      },
      { h: 'What the terms say about changing your mind' },
      {
        p: `Section 7 of the [terms](/terms) covers this directly. For an unopened bottle, if you change your mind and contact us within {returnDays} days of delivery, the product price is refunded. You don’t need to return the bottle. The reason is practical: once a bottle has left the shop’s control, no one can confirm it was stored the way the label requires, so it couldn’t be resold.`,
      },
      { h: 'Common reasons people change their mind' },
      {
        list: [
          `Your eye doctor suggested a different product.`,
          `You ordered several bottles and realized you only need one or two.`,
          `You bought a gift and the recipient already has some.`,
          `You read the label and saw a warning that applies to you, such as the egg or bird caution.`,
          `Plans changed, and you won’t be where you shipped it.`,
        ],
      },
      {
        p: `Any of those works, as long as the bottle is unopened and you call within the window. You don’t need to give a reason.`,
      },
      { h: 'If the order hasn’t arrived yet' },
      {
        p: `The refund window counts from delivery, so it hasn’t started while the package is on its way. If you’ve changed your mind before it ships or while it’s in transit, call {phone} during {hours} and explain. Our guide to [canceling an eye drop order](/guides/can-i-cancel-an-eye-drop-order) has more on that situation. Otherwise, let it arrive, leave the bottles sealed, and call within {returnDays} days.`,
      },
      { h: 'What is and isn’t refunded' },
      {
        list: [
          `Unopened bottles: the product price is refunded.`,
          `Original shipping: not refunded.`,
          `Opened bottles: can’t be refunded, returned or resold, for health and safety reasons.`,
          `Damaged, incorrect or broken-seal orders: replaced at no charge within {returnDays} days.`,
        ],
      },
      {
        p: `If you opened one bottle and want to stop there, the sealed ones are still eligible. Our guide to [opening one bottle and returning the rest](/guides/opened-one-bottle-can-i-return-the-rest) covers that case.`,
      },
      { h: 'How to ask for a refund' },
      {
        list: [
          `Find your order number in the confirmation email.`,
          `Count the unopened bottles you want refunded.`,
          `Call {phone} during {hours}.`,
          `Give the order number and say how many sealed bottles you’re asking about.`,
        ],
      },
      {
        p: `If you can’t find the order number, the [order lookup page](/orders) may help, and our guide to [calling about an order](/guides/before-you-call-about-an-order) lists what to have ready.`,
      },
      { h: 'What to do with the bottles afterward' },
      {
        p: `Since you don’t send them back, the bottles stay with you. Keep them sealed and store them as the label says, {storage}, if you might want them later. If you won’t use them, keep them out of reach of children and pets; the label’s line on accidents reads: {swallowed}.`,
      },
      { h: 'If you changed your mind because of how the drops felt' },
      {
        p: `Opened bottles aren’t refundable, but how the drop felt is still worth paying attention to. If it caused discomfort, follow the label: {stopUse} Our guide to [what to do if you opened Quell and didn’t like it](/guides/opened-quell-and-didnt-like-it) covers your options, and your eye doctor can help you decide what to use instead.`,
      },
      { h: 'Before you order again' },
      {
        p: `If you changed your mind because you ordered too many, the cart is the place to get it right next time. It shows the quantity, the shipping charge and the full total before you reach the payment page, and nothing is charged until you press Pay. Shipping is {shipping} below {freeBottles} bottles and free at {freeBottles} or more, so a smaller order can cost more per bottle in shipping. Our guide to [ordering too many bottles](/guides/ordered-too-many-bottles-of-eye-drops) covers the most common version of this situation.`,
      },
      { h: 'A note on timing' },
      {
        p: `The {returnDays}-day window is counted from delivery, not from the order date. Tracking shows the delivery date, so it’s easy to check how much time you have. Calling sooner rather than later keeps it simple.`,
      },
      { h: 'Gifts and orders placed for someone else' },
      {
        p: `If you sent Quell as a gift and the recipient doesn’t want it, the refund still runs through the original order. The person who placed it calls with the order number. As with any order, the bottles must be unopened, and the {returnDays}-day window counts from delivery.`,
      },
    ],
    faq: [
      {
        q: 'Can I get a refund if I change my mind about eye drops?',
        a: `For Quell, yes, on unopened bottles, if you contact us within {returnDays} days of delivery. You don’t send them back, and original shipping isn’t refunded.`,
      },
      {
        q: 'Do I need a reason to return unopened Quell?',
        a: `No. The terms cover changing your mind. The bottle just needs to be unopened, and you need to call within {returnDays} days of delivery.`,
      },
      {
        q: 'What should I do with eye drops I no longer want?',
        a: `If you got a refund, the bottles stay with you. Keep them sealed and stored as the label says if you might use them later, and always out of reach of children.`,
      },
    ],
  },
  {
    slug: 'what-the-emu-oil-panel-on-the-quell-box-says',
    title: 'What the emu oil panel on the Quell box says',
    description:
      'Besides Drug Facts, the Quell carton has a panel about emu oil and a before-and-after picture of the tear film. What it says, and how it fits the label.',
    category: 'label',
    addedOn: '2026-11-28',
    body: [
      {
        p: `The Quell carton has a side panel about emu oil, separate from the Drug Facts panel. It describes emu oil’s traditional use in Australia and its role in artificial tears, and it shows a before-and-after picture of the tear film’s oil layer. The panel explains why emu oil is in the formula. The Drug Facts panel still governs uses, directions and warnings.`,
      },
      { h: 'Two different panels on one box' },
      {
        p: `A Quell carton carries more than one kind of information. The Drug Facts panel is the standard over-the-counter label: active ingredients, uses, warnings, directions, other information and inactive ingredients, in a fixed order. The emu oil panel is separate. It describes one ingredient and the idea behind the formula. It doesn’t replace or change anything in Drug Facts.`,
      },
      {
        p: `If you’re deciding whether and how to use the drop, start with Drug Facts. Read the emu oil panel to understand what one of the inactive ingredients is there for.`,
      },
      { h: 'What the panel says about emu oil' },
      {
        p: `The emu oil text, as printed: {emuOil}`,
      },
      {
        p: `Two ideas are in that text. One is history: emu oil’s long traditional use in Australia. The other is the role it plays in an artificial tear, supporting the tear film’s oil layer. The panel uses the word “natural,” which describes where the oil comes from; it isn’t a claim about safety.`,
      },
      { h: 'The before-and-after picture' },
      {
        p: `The panel’s comparison shows the tear film in two states. The caption for the first: {oilBefore}. The caption for the second: {oilAfter}.`,
      },
      {
        p: `The picture reflects how the tear film is built. A thin oil layer sits on top of a watery layer, with a mucus layer underneath against the eye. The oil layer slows evaporation from the water beneath it. When that oil layer is thin, the water evaporates faster. Quell is designed to reinforce the tear film’s oil layer to help reduce moisture loss, which is what the second caption describes.`,
      },
      { h: 'Where emu oil appears in Drug Facts' },
      {
        p: `Emu oil isn’t listed as an active ingredient. Quell’s actives are {actives}. Emu oil is one of {inactiveCount} inactive ingredients: {inactives}. Our guide to [active vs. inactive ingredients](/guides/active-vs-inactive-ingredients-in-eye-drops) explains why a featured ingredient can still sit in the inactive list.`,
      },
      { h: 'How the emu oil panel relates to the warnings' },
      {
        p: `The Drug Facts warning reads: {warnings}. If you have an egg or bird allergy, read that line before you use the drop and ask your doctor. The emu oil panel doesn’t add or change any warning; the warnings are only in Drug Facts.`,
      },
      { h: 'What the panel doesn’t tell you' },
      {
        list: [
          `How much emu oil is in each bottle; inactive ingredients are listed without amounts.`,
          `Directions for use, which are only in Drug Facts: {directions}.`,
          `Anything about contact lenses, children or other drops; ask an eye doctor or pharmacist.`,
          `Where the emu oil comes from beyond the panel’s own description.`,
        ],
      },
      {
        p: `For more on the ingredient itself, our guide to [emu oil in eye drops](/guides/emu-oil-in-eye-drops) and [what emu oil does in eye drops](/guides/what-does-emu-oil-do-in-eye-drops) go further.`,
      },
      { h: 'If you threw the box away' },
      {
        p: `The Drug Facts panel is reproduced on our [Drug Facts page](/drug-facts), and the emu oil panel text is the same wording quoted here. If you’ve kept the box, the lot number and expiration date are also printed on it, so it’s worth holding onto until the bottle is finished.`,
      },
      { h: 'Reading the box before first use' },
      {
        list: [
          `Read the Drug Facts panel top to bottom, especially the warnings.`,
          `Read the emu oil panel to understand the formula.`,
          `Check the appearance line: {milky}.`,
          `Check the storage line: {storage}.`,
          `Check the tamper seal and the expiration date.`,
        ],
      },
      {
        p: `If anything on the box raises a question, call {phone}, {hours}, or ask a pharmacist.`,
      },
    ],
    faq: [
      {
        q: 'What does the emu oil panel on Quell say?',
        a: `The panel reads: {emuOil} It also shows a before-and-after picture of the tear film.`,
      },
      {
        q: 'Is the emu oil panel part of the Drug Facts label?',
        a: `No. It’s a separate panel on the carton. Uses, directions and warnings are only in the Drug Facts panel.`,
      },
      {
        q: 'What does the before-and-after picture on the Quell box show?',
        a: `Before: {oilBefore}. After: {oilAfter}.`,
      },
    ],
  },
]
