import type { Guide } from '@/lib/guide-types'
export const DAILY_20261128_E: Guide[] = [
  /*
   * Sources fetched 2026-11-28 for dry-eye-relief-plant-city-fl:
   * - NOAA Regional Climate Centers ACIS (data.rcc-acis.org), 1991–2020 monthly
   *   normals for PLANT CITY, FL (GHCN USC00087205), elev 109 ft; raw JSON at
   *   .daily-job/acis1128/USC00087205.json
   *   (precipitation: Jun 9.71 in (wettest), Aug 8.85, Jul 8.65, Sep 6.99,
   *   May 4.04, Jan 3.00, Apr 2.88, Mar 2.78, Oct 2.58, Dec 2.54, Feb 2.33,
   *   Nov 1.76 (driest); Jun–Sep sum 34.20 in; Oct–Apr sum 17.87 in; twelve
   *   months sum to 56.11 in;
   *   normal highs: Jan 74.8 F, Feb 77.8, Nov 80.9, Dec 76.8, May 90.8,
   *   Jun 92.9, Jul 93.8 (highest), Aug 93.5, Sep 92.1;
   *   normal lows: Jan 50.0 F (lowest), Feb 52.8, Dec 53.3, Nov 57.9,
   *   Jul 73.4, Aug 73.7 (highest); Jan high-low gap 24.8 F;
   *   snowfall 0.0 at a Florida station, left out per the brief)
   * - No humidity or wind figures: the station is not in relhum23.txt or wndspd23.txt.
   * - Neighbor guides read first: dry-eye-relief-tampa-fl (Tampa station, boating,
   *   Gulf breezes, spring dry season) and dry-eye-relief-lakeland-fl (two-season
   *   year, brief heating season, long drives). This one is built on the wide
   *   winter gap between morning and afternoon, November as the driest month,
   *   early outdoor starts, and a house that switches between heat and air
   *   conditioning within one day.
   */
  {
    slug: 'dry-eye-relief-plant-city-fl',
    title: 'Dry eye relief in Plant City, Florida',
    description:
      'Plant City’s January mornings average 50°F and afternoons near 75°F, and November is its driest month. NOAA’s normals and everyday dry eye relief.',
    category: 'local',
    addedOn: '2026-11-28',
    body: [
      {
        p: `Dry eye relief in Plant City is mostly about the cool, dry half of the year. NOAA’s normals for the town’s station show November as the driest month at 1.76 inches, and January mornings near 50°F that warm to about 75°F by afternoon. Keep heater and car vents off your face, blink fully at screens, use a lubricating drop exactly as its label directs, and see an eye doctor for pain or vision changes.`,
      },
      { h: 'What the Plant City station records' },
      {
        p: `NOAA’s 1991–2020 climate normals for the Plant City station, which sits at about 109 feet above sea level, describe an inland town with a lopsided rainfall calendar:`,
      },
      {
        list: [
          `About 56 inches of precipitation in a normal year, if you add the twelve monthly figures.`,
          `June through September bring 34.2 inches of that, led by June at 9.71.`,
          `The seven months from October through April add up to about 17.9 inches, and November is the lowest at 1.76.`,
          `Normal July highs reach 93.8°F, and August nights hold near 74°F.`,
          `January has the coolest normals: a high of 74.8°F and a low of 50.0°F.`,
        ],
      },
      {
        p: `Those two halves of the year ask different things of your eyes. Summer’s problem is indoor cooling. Winter’s is a drier, cooler stretch when the windows open, the heater clicks on before dawn, and the rain that keeps summer air heavy mostly stops.`,
      },
      { h: 'A 25-degree swing on winter days' },
      {
        p: `The January normals put almost 25 degrees between the morning low and the afternoon high. In practice that means a house that runs the heat at 6 a.m. and opens a window, or even turns on the air conditioning, by 3 p.m. Each switch moves air across the room, and heated air in particular holds less moisture relative to its temperature, so it pulls water from the tear film quickly. A space heater aimed at a recliner, or a floor vent under the desk, puts that dry, moving air right at eye level.`,
      },
      {
        list: [
          `Point space heaters at your feet and legs rather than your face.`,
          `On cold mornings, let the car warm up with the vents aimed at the windshield and your chest.`,
          `If the bedroom heater runs before you wake, a small humidifier can soften the air; our guide on [whether a humidifier helps dry eyes](/guides/does-a-humidifier-help-dry-eyes) covers placement.`,
          `Once the afternoon warms up, turn the heater off rather than letting it fight an open window.`,
        ],
      },
      { h: 'Why November is the month to watch' },
      {
        p: `November is the low point of the Plant City rainfall year at 1.76 inches, and December follows at 2.54. That’s also when the first cool fronts reach central Florida and many people spend more time outside: yard work after the summer heat breaks, high school football, weekend markets, and the run-up to the holidays. Drier, cooler air outdoors and the first heater nights indoors arrive together, which is why eyes that felt fine in August can start to sting in late fall. The [Lakeland guide](/guides/dry-eye-relief-lakeland-fl) looks at the same season from its neighbor’s station just to the east.`,
      },
      { h: 'Summer: 34 inches of rain and a cold office' },
      {
        p: `From June through September the station records more than 8 inches a month on average in June, July and August, with highs in the low 90s. Outdoor air is heavy then. The dryness comes from the other side of the door, where air conditioners run long and hard to keep up with the heat. Cooling removes moisture from the air as it chills it, and an office, a truck cab or a big-box store can feel noticeably drier than the parking lot. Sitting directly under a ceiling diffuser for a full shift is enough to make eyes feel hot and gritty by mid-afternoon.`,
      },
      {
        p: `Moving your chair out of the direct stream, closing the louver that faces you, and looking away from your screen every so often all help. [Screens and your tear film](/guides/screens-and-your-tear-film) explains why focused work cuts your blink rate.`,
      },
      { h: 'Early starts outdoors' },
      {
        p: `Plenty of Plant City days start before sunrise: field and nursery work, construction, deliveries, or a long drive toward Tampa or Lakeland. Cool morning air on a moving truck bed, a mower or an open job site dries the eye surface faster than still air does. Wraparound sunglasses cut both breeze and glare once the sun is up, and a cap brim helps on the drive east into the morning light. If dust, soil, fertilizer or anything else gets into your eye, that’s not what a lubricating drop is for: rinse according to your workplace’s instructions and get it looked at by an eye doctor or urgent care.`,
      },
      { h: 'Putting a lubricating drop into the routine' },
      {
        p: `Quell is a lubricating eye drop designed to reinforce the tear film’s oil layer to help reduce moisture loss. Its Drug Facts panel gives the Uses as: {uses}. The directions read: {directions}. One habit matters every time: {tip}.`,
      },
      {
        p: `The label also says: {warnings}. Storage is printed as: {storage}. A Plant City truck in July can climb well past the top of that range, so keep the bottle in a lunch bag, a pocket or the house rather than the glove box. The whole panel is on the [Drug Facts page](/drug-facts).`,
      },
      { h: 'Getting Quell to a Plant City address' },
      {
        p: `Orders ship from Brentwood, Tennessee, to any US address, including homes and businesses in and around Plant City. You can check out as a guest. Shipping is {shipping}, and an order of {freeBottles} or more bottles ships free. Tracking comes by email, but there’s no promised delivery date, so reorder before you run low. Unopened bottles can be refunded within {returnDays} days of delivery, and you keep them rather than mailing them back. Local details are on the [Plant City page](/eye-drops/plant-city-fl) and the [Florida page](/eye-drops/state/florida).`,
      },
      { h: 'Signs it’s time for an eye doctor' },
      {
        p: `A drop eases ordinary dryness; it doesn’t explain why your eyes keep feeling this way. The label draws the line: {stopUse} Sudden blurry vision, light that hurts, or one eye much worse than the other should be seen soon. An eye doctor can find the cause and decide what to do. The [list of symptoms that need a doctor](/guides/eye-symptoms-that-need-a-doctor) can help you judge how soon.`,
      },
    ],
    faq: [
      {
        q: 'What is the driest month in Plant City, Florida?',
        a: `November, at 1.76 inches of precipitation in NOAA’s 1991–2020 normals for the Plant City station. December is next at 2.54 inches.`,
      },
      {
        q: 'How cold does it get in Plant City in January?',
        a: `The normal January low at the Plant City station is 50.0°F, with a normal high of 74.8°F, according to NOAA’s 1991–2020 climate normals. That gap is why many homes run the heat in the morning and cool air in the afternoon.`,
      },
      {
        q: 'Why do my eyes feel dry in Plant City in the fall?',
        a: `Rain drops off sharply after September, November is the driest month on the station’s record, and the first heater nights start around the same time. Drier air outdoors and warm, moving air indoors both speed evaporation from the tear film.`,
      },
      {
        q: 'Does Quell ship to Plant City, FL?',
        a: `Yes. Orders ship from Brentwood, Tennessee, to Plant City and every other US address, with guest checkout and tracking by email. No delivery date is promised, so order before your bottle runs out.`,
      },
    ],
  },
  /*
   * Sources fetched 2026-11-28 for dry-eye-relief-torrance-ca:
   * - NOAA Regional Climate Centers ACIS (data.rcc-acis.org), 1991–2020 monthly
   *   normals for TORRANCE AIRPORT, CA (GHCN USW00003122), elev 90 ft; raw JSON
   *   at .daily-job/acis1128/USW00003122.json
   *   (precipitation: Feb 3.66 in (wettest), Jan 3.36, Dec 2.24, Mar 1.98,
   *   Nov 0.80, Apr 0.63, Oct 0.49, May 0.26, Sep 0.09, Jun 0.07, Jul 0.06,
   *   Aug 0.00 (driest); Dec–Feb sum 9.26 in; May–Sep sum 0.48 in; twelve
   *   months sum to 13.64 in;
   *   normal highs: Dec 66.1 F (lowest), Feb 66.4, Jan 66.8, Jul 76.9,
   *   Aug 78.1 and Sep 78.1 (highest), Oct 75.7; spread of monthly highs 12.0 F;
   *   normal lows: Dec 46.3 F (lowest), Jan 47.0, Aug 62.4 (highest);
   *   snowfall 0.0 at a California station, left out per the brief)
   * - No humidity or wind figures: the station is not in relhum23.txt or wndspd23.txt.
   * - Neighbor guides read first: dry-eye-relief-los-angeles (Santa Ana season,
   *   June gloom, freeway commutes) and dry-eye-relief-long-beach-ca (onshore
   *   breeze, Santa Ana days, late-summer air conditioning). This one is built on
   *   the narrow temperature range, the near-rainless months, the fact that
   *   mild weather keeps people outdoors and on screens year round, and the
   *   winter months when the station gets most of its rain.
   */
  {
    slug: 'dry-eye-relief-torrance-ca',
    title: 'Dry eye relief in Torrance, California',
    description:
      'Torrance Airport records about 13.6 inches of rain a year and almost none from May to September. What NOAA’s normals mean for dry eyes in the South Bay.',
    category: 'local',
    addedOn: '2026-11-28',
    body: [
      {
        p: `Torrance’s weather is mild, but it is dry for months at a time. NOAA’s normals for Torrance Airport add up to about 13.6 inches of precipitation a year, and May through September together average less than half an inch. For relief, cut drafts and glare, take real screen breaks, use a lubricating drop as its label directs, and see an eye doctor if dryness keeps returning or comes with pain or vision changes.`,
      },
      { h: 'Torrance Airport’s year in NOAA’s numbers' },
      {
        p: `NOAA’s 1991–2020 climate normals for the Torrance Airport station, at about 90 feet above sea level, show how little the temperature moves and how much the rain does:`,
      },
      {
        list: [
          `Normal highs stay between 66.1°F in December and 78.1°F in August and September, a spread of just 12 degrees.`,
          `Normal lows run from 46.3°F in December to 62.4°F in August.`,
          `February is the wettest month at 3.66 inches, followed by January at 3.36 and December at 2.24.`,
          `Those three winter months hold about 9.3 of the station’s 13.6 yearly inches.`,
          `August’s normal precipitation is 0.00 inches, and June, July and September each come in under a tenth of an inch.`,
        ],
      },
      { h: 'Mild weather, dry months' },
      {
        p: `A place that rarely gets hot or cold can still be hard on the tear film. For roughly five months the station records almost no rain, and the air carries dust from yards, roads and construction that no shower rinses away. Because the temperature is pleasant, people spend more hours outside in it: walks along the coast, kids’ games on open fields, outdoor lunches, errands on foot. Steady exposure to moving air is what speeds evaporation from the eye’s surface, even when the thermometer reads 72.`,
      },
      {
        list: [
          `Sunglasses with a close fit block both breeze and glare on long walks.`,
          `A brimmed hat helps when you’re sitting on bleachers or a patio facing the afternoon sun.`,
          `Blink fully, all the way closed, every so often while you’re outside; a half-blink doesn’t spread tears across the whole eye.`,
        ],
      },
      { h: 'Glare along the coast' },
      {
        p: `Torrance reaches the Pacific on its western edge, and bright, low sun over water or pale sand makes most people squint. Squinting narrows the eye and changes how often and how fully you blink. Late afternoon is usually the worst of it in fall and winter, when the sun sits lower in the sky over the ocean on the drive or walk home. Polarized lenses cut reflected glare, and looking away from the brightest patch for a few seconds gives your eyes a reset.`,
      },
      { h: 'Workdays in offices, labs and cars' },
      {
        p: `A lot of South Bay work happens indoors under climate control, at desks, in labs and on production floors, and a good share of the day is spent in a car. Mild weather means many buildings run their systems steadily all year, so the air at your desk is filtered, moving and drier than you’d guess from the weather outside. Focused screen work cuts the blink rate on top of that.`,
      },
      {
        list: [
          `Lower your monitor so you look slightly down; the eye is less exposed that way.`,
          `Turn the dashboard vents toward your chest, not your eyes, on the commute.`,
          `Set a reminder to look up and across the room for a few seconds every 20 minutes or so.`,
          `Keep a bottle of drops at work in a drawer rather than in a car that sits in the sun.`,
        ],
      },
      {
        p: `Our guide to [screens and the tear film](/guides/screens-and-your-tear-film) explains why staring slows blinking. The [Long Beach guide](/guides/dry-eye-relief-long-beach-ca) covers the onshore breeze and the dry wind events that reach the wider South Bay.`,
      },
      { h: 'The winter rains, and the heater that follows' },
      {
        p: `December lows near 46°F are cool by local standards, and many Torrance homes run the heat on those nights for weeks. Wall and floor heaters warm the air without adding water, so a bedroom can feel dry even during the wettest stretch of the year. If you wake with eyes that feel stuck or scratchy in December and January, check where the warm air goes. A humidifier on the far side of the room, a lower thermostat and a closed vent near the pillow are all easy changes. Our [winter heating guide](/guides/winter-heating-and-dry-eyes) goes into more detail.`,
      },
      { h: 'What Quell is and what its label says' },
      {
        p: `Quell is a lubricating eye drop designed to reinforce the tear film’s oil layer to help reduce moisture loss. The Drug Facts panel lists its Uses as: {uses}. The directions say: {directions}. Before each use, remember this: {tip}.`,
      },
      {
        p: `The panel’s caution reads: {warnings}. For storage it says: {storage}. Torrance rarely tests either end of that range indoors, but a closed car in a sunny lot in September can. The full label is on our [Drug Facts page](/drug-facts).`,
      },
      { h: 'Ordering to Torrance' },
      {
        p: `We ship from Brentwood, Tennessee, to Torrance and the rest of the country. Checkout works as a guest, shipping is {shipping}, and {freeBottles} or more bottles ship free. You’ll get tracking by email, though no delivery date is promised. Unopened bottles can be refunded within {returnDays} days of delivery without sending them back. See the [Torrance page](/eye-drops/torrance-ca) or the [California page](/eye-drops/state/california) for local details.`,
      },
      { h: 'When to see an eye doctor instead' },
      {
        p: `If dryness is constant, gets worse, or comes with pain or a change in how you see, a bottle on the shelf isn’t the next step. The label is plain about it: {stopUse} An eye doctor can find the cause and decide what to do. Our [symptoms guide](/guides/eye-symptoms-that-need-a-doctor) lists what shouldn’t wait.`,
      },
    ],
    faq: [
      {
        q: 'How much rain does Torrance, California get?',
        a: `About 13.6 inches in a normal year at Torrance Airport, if you add NOAA’s 1991–2020 monthly normals. February is the wettest month at 3.66 inches, and August normally gets none.`,
      },
      {
        q: 'What is the weather like in Torrance in December?',
        a: `December is the coolest month at Torrance Airport, with a normal high of 66.1°F and a normal low of 46.3°F in NOAA’s normals. It averages 2.24 inches of precipitation.`,
      },
      {
        q: 'Why do my eyes feel dry in Torrance when the weather is so mild?',
        a: `For about five months the station records almost no rain, and mild weather keeps people outdoors in moving air and indoors under steady climate control. Both speed evaporation from the tear film.`,
      },
      {
        q: 'Does Quell ship to Torrance, CA?',
        a: `Yes. Quell ships from Brentwood, Tennessee, to Torrance and every other US address, with guest checkout and tracking by email. There’s no promised delivery date, so order before you run low.`,
      },
    ],
  },
  /*
   * Sources fetched 2026-11-28 for dry-eye-relief-pasadena-ca:
   * - NOAA Regional Climate Centers ACIS (data.rcc-acis.org), 1991–2020 monthly
   *   normals for PASADENA, CA (GHCN USC00046719), elev 864 ft; raw JSON at
   *   .daily-job/acis1128/USC00046719.json
   *   (precipitation: Feb 5.16 in (wettest), Jan 4.51, Dec 3.33, Mar 3.03,
   *   Apr 1.11, Nov 1.10, Oct 0.84, May 0.48, Sep 0.22, Jun 0.21, Jul 0.06,
   *   Aug 0.03 (driest); Jun–Sep sum 0.52 in; twelve months sum to 20.08 in;
   *   normal highs: Dec 67.2 F (lowest), Jan 68.1, Jun 83.7, Jul 89.1,
   *   Aug 91.3 (highest), Sep 89.9, Oct 83.0;
   *   normal lows: Dec 44.7 F (lowest), Jan 45.5, Aug 63.2 (highest);
   *   Aug high-low gap 28.1 F;
   *   snowfall 0.0 at a California station, left out per the brief)
   * - No humidity or wind figures: the station is not in relhum23.txt or wndspd23.txt.
   * - Comparison with Torrance uses only today's ACIS files (USW00003122:
   *   Aug high 78.1 F, annual sum 13.64 in).
   * - Neighbor guide read first: dry-eye-relief-los-angeles (Santa Ana season,
   *   June gloom, freeway commutes). This one is built on the inland heat of
   *   August and September, the wide summer day-night gap, the foothill
   *   setting at about 864 ft, and a wetter winter than the coast.
   * - Not Pasadena, Texas.
   */
  {
    slug: 'dry-eye-relief-pasadena-ca',
    title: 'Dry eye relief in Pasadena, California',
    description:
      'Pasadena’s August highs average 91°F and June to September brings about half an inch of rain. NOAA’s normals and practical dry eye relief.',
    category: 'local',
    addedOn: '2026-11-28',
    body: [
      {
        p: `Pasadena’s hardest stretch for dry eyes is late summer into fall. NOAA’s normals for the Pasadena station put the August high at 91.3°F, and June through September together average about half an inch of rain. Keep cooled or heated air off your face, wear sunglasses outdoors, blink fully at screens, and use a lubricating drop as its label directs. See an eye doctor if dryness keeps returning or your vision changes.`,
      },
      { h: 'This page is about Pasadena, California' },
      {
        p: `There’s also a Pasadena in Texas, with a very different, much wetter climate. Everything below comes from NOAA’s 1991–2020 climate normals for the Pasadena, California station, at about 864 feet, below the San Gabriel Mountains. That elevation and the inland position show up in the numbers.`,
      },
      { h: 'Pasadena by the numbers' },
      {
        list: [
          `August is the hottest month, with a normal high of 91.3°F; September follows at 89.9°F and July at 89.1°F.`,
          `December is the coolest, with a normal high of 67.2°F and a low of 44.7°F.`,
          `February is the wettest month at 5.16 inches, and January brings 4.51.`,
          `June, July, August and September add up to just 0.52 inches.`,
          `The twelve monthly normals add to about 20.1 inches a year.`,
        ],
      },
      {
        p: `For comparison within today’s NOAA files, the Torrance Airport station near the coast averages a 78.1°F August high and about 13.6 inches of precipitation a year. Pasadena runs hotter in summer and wetter in winter, which is what an inland, foothill location tends to do.`,
      },
      { h: 'Hot afternoons, cool nights' },
      {
        p: `August’s normals put 28 degrees between the morning low of 63.2°F and the afternoon high. That swing shapes a summer day. Mornings are comfortable enough for a walk or a run in the shade, and by mid-afternoon the sun on pavement and stucco makes the air feel parched. Long hours in that heat, then long hours under air conditioning to escape it, are a common pattern from July into October.`,
      },
      {
        list: [
          `Do outdoor errands, gardening or exercise early, when the air is coolest.`,
          `Wear sunglasses that wrap toward the temples; bright summer light makes most people squint.`,
          `In the car, send the cold air to the floor and chest instead of the face.`,
          `Indoors, step out of the direct stream of a wall unit or ceiling vent.`,
        ],
      },
      { h: 'Late summer heat and the cooling bill' },
      {
        p: `Air conditioning that runs from noon to bedtime pulls moisture out of the air as it cools it, and a blower aimed across a desk or couch speeds evaporation from the tear film even more. If your eyes feel worst on September evenings after a day indoors, the vent is a likely culprit. Moving the chair, closing the louver nearest your face and setting the fan to a lower speed are free fixes. Our page on [dry air, wind and altitude](/guides/dry-air-wind-and-altitude) explains why moving air matters as much as dry air.`,
      },
      { h: 'Dry wind days and smoky air' },
      {
        p: `On some fall and winter days, dry wind from the interior pushes toward the coast across Southern California. On those days the air can feel dry enough to crack your lips, and eyes notice it first. The [Los Angeles guide](/guides/dry-eye-relief-los-angeles) explains the Santa Ana pattern in more detail. Keep windows closed on the windiest days, wear glasses outside, and use drops on schedule rather than waiting until your eyes burn. If smoke or ash is in the air and your eyes sting or water heavily, follow local air quality advisories and stay inside where you can; anything that lands in the eye and won’t rinse out is for an eye doctor or urgent care.`,
      },
      { h: 'Winter in the foothills' },
      {
        p: `From December through February the station averages about 13 inches of precipitation, the wettest stretch of the year. December nights near 45°F also mean the heat comes on. Older homes with wall furnaces or floor grates put warm, dry air low in the room, right where you sit to read or watch TV. A humidifier and a chair moved a few feet from the vent help, and so does turning the thermostat down at night. The [winter heating guide](/guides/winter-heating-and-dry-eyes) has more ideas.`,
      },
      { h: 'Students, offices and long screen days' },
      {
        p: `Between its colleges, labs and offices, Pasadena has plenty of people who spend long hours reading on screens. Focused reading slows blinking, and the shorter, partial blinks that come with it don’t spread tears fully. A simple habit is to finish a full, slow blink at the end of each page or section, and to look across the room now and then. [Dry eyes while studying](/guides/dry-eyes-while-studying) lays out a routine for exam weeks.`,
      },
      { h: 'Quell’s label, briefly' },
      {
        p: `Quell is a lubricating eye drop designed to reinforce the tear film’s oil layer to help reduce moisture loss. The Drug Facts panel gives the Uses as: {uses}. Directions: {directions}. Hygiene matters: {tip}. The panel also carries this caution: {warnings}. For storage: {storage}. A parked car on an August afternoon in Pasadena can get far hotter than that, so carry the bottle with you. Read every line on the [Drug Facts page](/drug-facts).`,
      },
      { h: 'Ordering Quell to Pasadena' },
      {
        p: `Orders ship from Brentwood, Tennessee, to Pasadena and anywhere else in the US. There’s guest checkout, shipping is {shipping}, and orders of {freeBottles} or more bottles ship free. Tracking arrives by email, but no delivery date is promised. Unopened bottles can be refunded within {returnDays} days of delivery, and you don’t send them back. Local details are on the [Pasadena page](/eye-drops/pasadena-ca) and the [California page](/eye-drops/state/california).`,
      },
      { h: 'When dryness needs a professional' },
      {
        p: `Weather explains a lot of dry eye days, but not all of them. The label says when to stop: {stopUse} Pain, light sensitivity or vision that doesn’t clear after blinking calls for an appointment. An eye doctor can find the cause and decide what to do; our [guide to warning symptoms](/guides/eye-symptoms-that-need-a-doctor) can help you decide how soon.`,
      },
    ],
    faq: [
      {
        q: 'How hot does Pasadena, California get in the summer?',
        a: `NOAA’s 1991–2020 normals for the Pasadena station put the normal August high at 91.3°F, the hottest month of the year. September averages 89.9°F and July 89.1°F.`,
      },
      {
        q: 'When is the rainy season in Pasadena, CA?',
        a: `Winter. February is the wettest month at 5.16 inches and January brings 4.51, while June through September together average just 0.52 inches at the Pasadena station.`,
      },
      {
        q: 'Why are my eyes so dry in Pasadena in September?',
        a: `September is still near 90°F in the afternoon, the summer has been almost rainless, and many homes and offices run air conditioning for long hours. Hot outdoor air and cooled indoor air both pull moisture from the tear film.`,
      },
      {
        q: 'Can I get Quell delivered to Pasadena, California?',
        a: `Yes. Orders ship from Brentwood, Tennessee, to Pasadena and every other US address. Checkout is open to guests, and tracking comes by email, though no delivery date is promised.`,
      },
    ],
  },
  /*
   * Sources fetched 2026-11-28 for dry-eye-relief-berkeley-ca:
   * - NOAA Regional Climate Centers ACIS (data.rcc-acis.org), 1991–2020 monthly
   *   normals for BERKELEY, CA (GHCN USC00040693), elev 310 ft; raw JSON at
   *   .daily-job/acis1128/USC00040693.json
   *   (precipitation: Dec 5.32 in (wettest), Feb 5.12, Jan 4.84, Mar 3.84,
   *   Nov 2.74, Apr 1.83, Oct 1.19, May 0.80, Jun 0.26, Sep 0.12, Aug 0.05,
   *   Jul 0.01 (driest); Nov–Mar sum 21.86 in; Jun–Sep sum 0.44 in; twelve
   *   months sum to 26.12 in;
   *   normal highs: Dec 58.6 F (lowest), Jan 58.9, Jun 74.1, Jul 74.2,
   *   Aug 74.7, Sep 76.3 (highest), Oct 73.4;
   *   normal lows: Dec 43.2 F (lowest), Jan 43.3, Aug 54.2 (highest);
   *   snowfall 0.0 at a California station, left out per the brief)
   * - No humidity or wind figures: the station is not in relhum23.txt or wndspd23.txt.
   * - Comparison with Pasadena and Torrance uses only today's ACIS files
   *   (USC00046719 Dec–Feb 13.00 in; USW00003122 Dec–Feb 9.26 in; Berkeley
   *   Dec–Feb 15.28 in).
   * - Neighbor guides read first: dry-eye-relief-oakland-ca (rainy winter, long
   *   dry season, September warmth, wind and glare by the water, older homes)
   *   and dry-eye-relief-san-francisco-ca (fog, September, hills and
   *   waterfront wind). This one is built on Berkeley's cool summer highs,
   *   the five-month wet season, a heater that runs much of the year, and
   *   long reading days.
   */
  {
    slug: 'dry-eye-relief-berkeley-ca',
    title: 'Dry eye relief in Berkeley, California',
    description:
      'Berkeley’s summer highs stay near 74°F, yet July averages 0.01 inches of rain and winter heaters run for months. NOAA’s numbers and dry eye relief.',
    category: 'local',
    addedOn: '2026-11-28',
    body: [
      {
        p: `Dry eyes in Berkeley come from two directions: a rainless summer and a long heating season. NOAA’s normals for the Berkeley station show July averaging 0.01 inches of rain, and December highs of only 58.6°F, so heaters run for months. Aim vents away from your face, take breaks from reading, use a lubricating drop exactly as its label directs, and see an eye doctor if symptoms persist.`,
      },
      { h: 'The Berkeley station’s normals' },
      {
        p: `NOAA’s 1991–2020 climate normals for the Berkeley station, at about 310 feet on the East Bay side of the water, look like this month by month:`,
      },
      {
        list: [
          `Wettest month: December, at 5.32 inches, with February at 5.12 and January at 4.84.`,
          `November through March add up to about 21.9 inches, most of the year’s 26.1.`,
          `June through September total 0.44 inches; July’s normal is 0.01.`,
          `Summer highs barely change: 74.1°F in June, 74.2°F in July, 74.7°F in August, and a peak of 76.3°F in September.`,
          `December and January highs sit just under 59°F, with lows near 43°F.`,
        ],
      },
      {
        p: `Among today’s three California stations, Berkeley has the wettest winter: December through February come to about 15.3 inches, against about 13.0 at Pasadena and 9.3 at Torrance Airport. It also has the coolest summer of the three.`,
      },
      { h: 'A cool summer that is still dry' },
      {
        p: `Highs in the mid-70s don’t sound like weather that dries anything out, and that’s the trap. With almost no rain for four months, the air holds the same dust and pollen week after week, and breezy afternoons are common close to the bay. A hike in the hills, a bike commute or an afternoon on an open field means hours of moving air across the eyes, with no heat to remind you to put on sunglasses or take a break.`,
      },
      {
        list: [
          `Wear glasses or sunglasses on a bike or on exposed trails; they work as a windbreak.`,
          `Turn away from the wind for a few slow, full blinks now and then.`,
          `Rinse your hands before touching your eyes after time outdoors.`,
          `Use drops on the label’s schedule instead of waiting for the gritty feeling.`,
        ],
      },
      { h: 'September, the warm month' },
      {
        p: `The station’s warmest normal high comes in September, not July, at 76.3°F. Early fall is also the tail end of a long run with almost no rain, so the driest air of the year and the warmest afternoons tend to arrive together. That’s often when people notice their eyes for the first time in months. Dry, gusty days in the region can make it worse; on those days, keep windows closed and glasses on outdoors.`,
      },
      { h: 'Heat on for half the year' },
      {
        p: `Because winter highs stay below 60°F and summer evenings cool off, plenty of Berkeley homes run the heat far longer than people in warmer parts of California would expect. Many older houses and apartments rely on wall heaters, radiators or floor furnaces, which push warm, dry air near the floor where you sit. Warmed air without added water dries the tear film faster, and a heater that cycles on and off creates a draft every time it starts.`,
      },
      {
        list: [
          `Keep your chair, pillow and couch out of the path of the heater’s airflow.`,
          `Run a humidifier in the bedroom during the coldest months; clean it as its maker directs.`,
          `Lower the thermostat at night and add a blanket instead.`,
          `If a radiator sits under your desk, move the desk or put a shield in front of it.`,
        ],
      },
      {
        p: `Our [winter heating guide](/guides/winter-heating-and-dry-eyes) has more on rooms, vents and humidity.`,
      },
      { h: 'Long reading days' },
      {
        p: `Berkeley is a university town, and plenty of people here read for a living: students, researchers, writers and anyone in an office with long documents. Reading slows blinking, and many blinks become partial, so the tear film breaks up between them. In a heated library in January, that adds up quickly. A full, slow blink at the end of each page, a glance out the window every 20 minutes, and a screen set a little below eye level all help. [Dry eyes while studying](/guides/dry-eyes-while-studying) has a fuller routine, and the [Oakland guide](/guides/dry-eye-relief-oakland-ca) covers the commute and waterfront side of East Bay life.`,
      },
      { h: 'Using a lubricating drop' },
      {
        p: `Quell is a lubricating eye drop designed to reinforce the tear film’s oil layer to help reduce moisture loss. According to its Drug Facts panel, its Uses are: {uses}. The directions read: {directions}. Keep the tip clean: {tip}.`,
      },
      {
        p: `The panel also says: {warnings}. On storage: {storage}. A backpack left by a radiator, or a bike bag in a hot car, can move outside that range, so store the bottle somewhere ordinary. You can read the full panel on our [Drug Facts page](/drug-facts).`,
      },
      { h: 'Getting Quell in Berkeley' },
      {
        p: `Orders ship from Brentwood, Tennessee, to Berkeley and every other US address. Guest checkout is available, shipping is {shipping}, and {freeBottles} or more bottles ship free. You’ll get tracking by email, but there’s no promised delivery date, so order a little ahead. Unopened bottles can be refunded within {returnDays} days of delivery, and you keep them. The [Berkeley page](/eye-drops/berkeley-ca) and the [California page](/eye-drops/state/california) have more local information.`,
      },
      { h: 'Symptoms a drop shouldn’t cover up' },
      {
        p: `Dryness that keeps coming back deserves a look from an eye doctor, who can find the cause and decide what to do. The label sets the limit: {stopUse} Before an appointment, our [self-check](/self-check) can help you describe your symptoms; it’s not a diagnosis. The [symptoms guide](/guides/eye-symptoms-that-need-a-doctor) lists what needs attention soon.`,
      },
    ],
    faq: [
      {
        q: 'What is the rainiest month in Berkeley, California?',
        a: `December, at 5.32 inches in NOAA’s 1991–2020 normals for the Berkeley station. February is close behind at 5.12 inches and January at 4.84.`,
      },
      {
        q: 'How warm does Berkeley get in the summer?',
        a: `Not very. Normal highs at the Berkeley station run from 74.1°F in June to 74.7°F in August, and the warmest month is September at 76.3°F.`,
      },
      {
        q: 'Why do my eyes feel dry in Berkeley in the winter?',
        a: `Winter highs stay below 60°F, so heaters run for months, and many older homes use wall heaters or floor furnaces that blow warm, dry air near where you sit. Heated air speeds evaporation from the tear film even in the rainy season.`,
      },
      {
        q: 'Does Quell ship to Berkeley, CA?',
        a: `Yes. Orders ship from Brentwood, Tennessee, to Berkeley and all other US addresses, with guest checkout and email tracking. No delivery date is promised, so plan ahead.`,
      },
    ],
  },
  {
    slug: 'dry-eyes-volunteering-at-a-food-bank',
    title: 'Dry eyes volunteering at a food bank',
    description:
      'Cold loading docks, cardboard dust and hours of reading small dates on cans: why food bank shifts dry your eyes, and what helps during a volunteer shift.',
    category: 'using',
    addedOn: '2026-11-28',
    body: [
      {
        p: `Food bank shifts dry your eyes because of where the work happens: a warehouse with bay doors open to cold air, fans moving dust off cardboard, and hours spent reading small print on cans and boxes. Stand out of the draft, wear glasses, blink fully between cases, and use a lubricating drop on your break as its label directs. Anything that gets into your eye is for a doctor, not a drop.`,
      },
      { h: 'Why food bank work is hard on the eyes' },
      {
        p: `The tear film has three layers: an oily outer layer that slows evaporation, a watery middle and a mucus layer against the eye. Blinking spreads it evenly. A food bank warehouse works against that from several sides at once. The building is big and hard to heat, so doors, fans and heaters keep air moving. The donations are dusty. And sorting is close, careful work that makes people stare and blink less. None of that is a problem for an hour; a four-hour Saturday shift in December is another matter.`,
      },
      { h: 'Bay doors and the loading dock' },
      {
        p: `Trucks back up to open doors all morning, and the cold air rushes straight across the dock. If you’re unloading pallets or carrying boxes to a car in a drive-through distribution line, you spend the shift in that wind. Cold, moving air dries the eye surface and often makes eyes water as a reflex, which doesn’t help much because those reflex tears are mostly water and run off quickly.`,
      },
      {
        list: [
          `Ask for a station a few steps back from the open door if you can.`,
          `Wear your regular glasses or a pair of clear safety glasses if the site provides them; they block a lot of wind.`,
          `A knit hat and a scarf pulled up keep you warmer, so you’re less tempted to stand right next to a blowing heater.`,
          `If the dock has a space heater, stand so it warms your legs, not your face.`,
        ],
      },
      { h: 'Cardboard, shrink wrap and dust' },
      {
        p: `Breaking down boxes, slitting shrink wrap off pallets and sweeping between shifts all lift fine dust and paper fibers into the air. Rubbing your eyes with gloved or dusty hands moves that dust to exactly the wrong place. Keep a few clean tissues in a pocket, and wash your hands before touching your face or putting in drops.`,
      },
      {
        p: `If a speck, a fiber, a splash of cleaning solution or anything else lands in your eye, stop and tell the shift lead. A lubricating drop isn’t meant for that. Use the site’s eyewash if there is one and follow its posted instructions, and get it checked at urgent care or by an eye doctor if it still hurts, feels scratchy or blurs your vision. Our guide to [eye drops versus eye wash](/guides/eye-drops-vs-eye-wash) explains the difference.`,
      },
      { h: 'Checking dates and sorting under bright lights' },
      {
        p: `Much of a sorting shift is reading: expiration dates stamped in tiny type on can bottoms, ingredient lists, and labels that tell you which bin a jar belongs in. Warehouse lights are bright and often harsh, and you’re looking down at shiny cans that reflect them. Close focus slows your blink rate, and half-blinks don’t spread tears across the whole eye.`,
      },
      {
        list: [
          `Every few cases, look up and across the warehouse for a few seconds.`,
          `Finish a slow, full blink, eyelids all the way closed, before you reach for the next item.`,
          `Tilt cans away from the overhead lights to cut glare on the print.`,
          `Bring reading glasses if you normally use them; squinting at small print makes the job harder.`,
        ],
      },
      { h: 'Packing boxes for holiday distribution' },
      {
        p: `In November and December, many food banks pack holiday boxes in big assembly lines, often in a gym, a church hall or a rented space. Those rooms run hot when they’re full of people and cold near the doors. Standing in one spot for hours, eyes on the box in front of you, is a recipe for dry, tired eyes by the end. Trade jobs with someone halfway through if you can; a stint carrying boxes gets you looking around and blinking normally again.`,
      },
      { h: 'Long shifts and the break table' },
      {
        p: `Volunteer shifts often run three or four hours, and some people stay for two. The break is the easiest time to reset. Step away from the dock and the heaters, close your eyes for a minute, and use your drops then if you use them during the day. If you’re a regular, keeping the same routine each week makes it easier to remember. The [holiday meal volunteering guide](/guides/dry-eyes-volunteering-at-a-holiday-meal) covers kitchen shifts, and [bell ringers and other outdoor volunteers](/guides/dry-eyes-for-holiday-bell-ringers-and-volunteers) have their own guide.`,
      },
      { h: 'What to keep in your pocket' },
      {
        list: [
          `Your glasses, or a pair of clear glasses for dusty jobs.`,
          `A small pack of tissues and some hand sanitizer for before you touch your face.`,
          `Your eye drops in an inside jacket pocket, where body heat keeps them from sitting on a cold dock.`,
          `Lip balm and gloves for the drive-through line.`,
        ],
      },
      { h: 'Using a lubricating drop on a volunteer shift' },
      {
        p: `Quell is a lubricating eye drop designed to reinforce the tear film’s oil layer to help reduce moisture loss. Its Drug Facts panel gives its Uses as: {uses}. The directions read: {directions}. On a dusty dock this line matters most: {tip}.`,
      },
      {
        p: `The panel’s storage line reads: {storage}. An unheated warehouse in December can sit below that range, so don’t leave the bottle in a coat hung by the bay door or in a car in the lot. The label also carries this caution: {warnings}. Everything else is on our [Drug Facts page](/drug-facts).`,
      },
      { h: 'When to stop and get help' },
      {
        p: `Ordinary dryness after a long shift usually settles once you’re home in calmer air. If it doesn’t, the label tells you what to watch for: {stopUse} Pain, a feeling that something is still in the eye, or vision that stays blurry calls for an eye doctor, who can find the cause and decide what to do. The [symptoms guide](/guides/eye-symptoms-that-need-a-doctor) lists what shouldn’t wait.`,
      },
    ],
    faq: [
      {
        q: 'Why do my eyes get dry volunteering at a food bank?',
        a: `Warehouses have open bay doors, fans and heaters that keep air moving, dust from cardboard and shrink wrap, and close sorting work that slows blinking. Together those dry the tear film faster than an ordinary room.`,
      },
      {
        q: 'Can I bring eye drops to a food bank volunteer shift?',
        a: `Yes, and the break is a good time to use them. Wash your hands first, keep the tip from touching anything, and carry the bottle in an inside pocket so it stays within the label’s storage range.`,
      },
      {
        q: 'What should I do if dust gets in my eye while sorting donations?',
        a: `Stop, tell the shift lead, and use the site’s eyewash if there is one, following its instructions. A lubricating drop isn’t for something in the eye; see urgent care or an eye doctor if it still hurts or feels scratchy.`,
      },
      {
        q: 'Should I wear glasses to volunteer in a food bank warehouse?',
        a: `It helps. Regular glasses or clear safety glasses block wind from the loading dock and some of the dust from breaking down boxes, and reading glasses make small date stamps easier to check.`,
      },
    ],
  },
  {
    slug: 'dry-eyes-for-car-wash-and-detailing-workers',
    title: 'Dry eyes for car wash and detailing workers',
    description:
      'Spray mist, blower wind, cleaning chemicals and hours of sun glare off paint: why car wash and detailing work dries the eyes, and what helps on a shift.',
    category: 'using',
    addedOn: '2026-11-28',
    body: [
      {
        p: `Car wash and detailing work dries the eyes through wind, glare and close focus: industrial blowers at the tunnel exit, sun bouncing off wet paint and glass, and long stretches staring at a panel while you polish. Wear wraparound glasses, keep chemicals away from your face, blink fully between cars, and use a lubricating drop as its label directs. A chemical splash is for an eyewash and a doctor, not drops.`,
      },
      { h: 'Why the job is rough on the tear film' },
      {
        p: `The tear film’s oily top layer slows evaporation, and blinking spreads it fresh across the eye. A car wash pushes against both. Blowers move enormous amounts of air, a sunny lot throws glare from every direction, and detailing is focused, up-close work that makes people blink less. Add a shift that might run from opening to dusk on a busy Saturday, and it’s no surprise many workers finish with eyes that feel hot and sandy.`,
      },
      { h: 'The blowers at the tunnel exit' },
      {
        p: `Dryer blowers are built to strip water off a car in seconds, and anyone guiding cars out of the tunnel or towel-drying right after them stands in that air. Wind across an open eye dries it fast, and the blast often carries fine droplets of rinse water and whatever residue was on the car. Turn your face away when a car passes under the blowers, and work from the side of the vehicle rather than straight in the stream where you can.`,
      },
      { h: 'Glare off wet paint and glass' },
      {
        p: `A freshly washed car is a mirror. Dark paint, chrome and windshields reflect sun straight up into your face, and outdoor finishing lanes rarely have much shade. Squinting all afternoon narrows the eye and changes the way you blink.`,
      },
      {
        list: [
          `Polarized, wraparound sunglasses cut reflected glare and block the blower wind.`,
          `A cap with a brim shades your eyes from overhead sun.`,
          `Rotate the cars you finish so you’re not always facing into the low afternoon sun.`,
          `In winter, low sun at both ends of the day can be worse than summer noon.`,
        ],
      },
      { h: 'Detailing: hours of close focus' },
      {
        p: `Interior detailing, paint correction and headlight restoration all involve staring at a small area for a long time, often under a bright inspection light that shows every swirl. That kind of concentration slows blinking and leaves tears to evaporate between blinks. A simple rule helps: when you finish a panel, look up across the lot, blink slowly a few times, then start the next one. If you use a buffer, keep your face back from the pad, where polish can sling.`,
      },
      { h: 'Chemicals, foam and overspray' },
      {
        p: `Presoaks, wheel cleaners, tire shine, glass cleaner and degreasers all get sprayed, and mist drifts. The sting from overspray is different from ordinary dryness, and a lubricating drop isn’t meant for it. If any product gets in your eye, use the eyewash station or clean running water as your workplace instructs, check the product’s label or safety sheet, and get medical care; Poison Control can help you decide what to do next. Our page on [eye drops versus eye wash](/guides/eye-drops-vs-eye-wash) explains why they’re different tools.`,
      },
      {
        list: [
          `Spray low and away from your face, and stand upwind of your own work.`,
          `Wear the eye protection your employer provides for chemical work.`,
          `Wash or wipe your hands before touching your eyes; residue on gloves travels.`,
        ],
      },
      { h: 'Heat, cold and the break room' },
      {
        p: `Summer on a car wash lot means hot pavement and hot air, and winter means cold wet hands and a heater in the office that blows straight at whoever sits by it. Both dry the eyes. On breaks, sit away from the heater or the air conditioning vent, close your eyes for a minute, and use your drops then if that’s part of your routine. The [hot car guide](/guides/eye-drops-in-a-hot-car) explains why the bottle shouldn’t ride on your dashboard.`,
      },
      { h: 'Keeping drops at work' },
      {
        p: `Quell is a lubricating eye drop designed to reinforce the tear film’s oil layer to help reduce moisture loss. Its label gives the Uses as: {uses}. The directions are: {directions}. In a wet, dirty work area this one is easy to forget: {tip}.`,
      },
      {
        p: `For storage the panel says: {storage}. A tunnel office can be fine, but a toolbox in the sun or a car parked on the lot in July won’t be, and neither will a shelf by an open bay on a January morning. Keep the bottle in a locker, an inside pocket or your bag. The label also says: {warnings}. The whole panel is on our [Drug Facts page](/drug-facts).`,
      },
      { h: 'When it’s more than a long shift' },
      {
        p: `Tired, dry eyes after a busy day usually improve by the next morning. If yours don’t, the label is clear about when to stop: {stopUse} Pain, light that hurts, or a feeling that something is stuck in your eye after work should be checked by an eye doctor, who can find the cause and decide what to do. See [eye symptoms that need a doctor](/guides/eye-symptoms-that-need-a-doctor).`,
      },
    ],
    faq: [
      {
        q: 'Why do my eyes burn after working at a car wash?',
        a: `Usually a mix of blower wind, sun glare off wet paint and long periods of close focus, all of which dry the tear film. A sharp sting can also mean chemical mist got in your eye, which needs an eyewash and medical advice rather than lubricating drops.`,
      },
      {
        q: 'Should car wash workers wear sunglasses?',
        a: `Wraparound, polarized sunglasses cut glare from wet cars and block much of the wind from the dryer blowers. Use the eye protection your employer provides for chemical work.`,
      },
      {
        q: 'What should I do if car wash soap gets in my eye?',
        a: `Rinse at the eyewash station or with clean running water as your workplace instructs, check the product label, and get medical advice; Poison Control can help. Lubricating eye drops are not meant for chemical exposure.`,
      },
      {
        q: 'Where should detailers keep eye drops during a shift?',
        a: `In a locker, a bag or an inside pocket, away from direct sun, heaters and open bay doors. The label gives a storage range, and a toolbox in the sun or a car on the lot can fall outside it.`,
      },
    ],
  },
  {
    slug: 'dry-eyes-for-funeral-directors',
    title: 'Dry eyes for funeral directors',
    description:
      'Long visitations under warm lights, graveside wind, late calls and paperwork: why funeral directors get dry eyes, and practical ways to manage it.',
    category: 'using',
    addedOn: '2026-11-28',
    body: [
      {
        p: `Funeral directors get dry eyes from long hours in climate-controlled rooms, late-night calls, paperwork on screens, and graveside services in wind and cold. Keep vents off your face, take short breaks between visitations, wear sunglasses at the cemetery when it’s appropriate, and use a lubricating drop as its label directs. Fumes that sting or anything splashed in the eye is for an eyewash and a doctor, not a drop.`,
      },
      { h: 'Why the work wears on your eyes' },
      {
        p: `Blinking spreads the tear film, and the film’s oily outer layer slows evaporation between blinks. Funeral service asks you to be composed, attentive and on your feet for hours, often in rooms where the air is heated or cooled hard to keep a crowd comfortable. You may go from a warm chapel to a cold cemetery to a car with the heater running in a single morning. Then there are the nights: calls that come at 2 a.m., drives to a hospital or home, and paperwork that still has to be finished in the morning.`,
      },
      { h: 'Visitations under warm lights' },
      {
        p: `A visitation can run for hours with a steady line of families and friends. Many rooms have warm, focused lighting and a thermostat set for people in coats coming in from outside. You stand near the entrance or the family, listening closely and keeping your expression steady, and you blink less than you would in conversation. Dry, tired eyes by the end of the evening are common.`,
      },
      {
        list: [
          `Find out where the supply vents are in each room and stand outside their direct flow.`,
          `When there’s a lull, step into the office or hallway, close your eyes for half a minute, and blink slowly a few times.`,
          `Keep tissues in your pocket for yourself as well as for families.`,
          `If you use drops during the day, a quiet moment between visitations is a natural time.`,
        ],
      },
      { h: 'The preparation room' },
      {
        p: `Preparation work involves chemicals, close focus and bright task lighting. Ventilation systems move a lot of air to keep fumes down, and that moving air can dry the eyes on its own. A burning or stinging feeling from fumes is not ordinary dryness, and a lubricating drop isn’t the answer to it. Follow your workplace’s safety procedures and eye protection, step out to fresh air if your eyes sting, and if anything splashes into your eye, use the eyewash station as it instructs and get medical care. Poison Control can advise on chemical exposure.`,
      },
      { h: 'Graveside services in winter' },
      {
        p: `Cemeteries are usually open ground, and wind across a hillside in December can be sharp. You may be standing at the head of the grave for twenty minutes or more, facing the family, sometimes into the low winter sun. Cold wind makes eyes water as a reflex, and those tears run off without doing much good.`,
      },
      {
        list: [
          `Dark, conservative sunglasses are usually acceptable outdoors and block both wind and glare.`,
          `Position yourself with your back to the wind when you can do so respectfully.`,
          `Keep your drops in an inside jacket pocket; the label gives a storage range, and a bottle in a car at a winter cemetery can fall below it.`,
        ],
      },
      { h: 'Driving the procession' },
      {
        p: `Leading a procession means slow, careful driving with your attention on the road and the cars behind you, often with the heater running and the vents pointed up. Send the airflow to the windshield and floor instead of your face. If your eyes feel dry, use drops before you start the car, not at a stop in the middle of the procession, and only once your vision is clear. [Driving after eye drops](/guides/can-you-drive-after-putting-in-eye-drops) covers the timing.`,
      },
      { h: 'Late calls, paperwork and screens' },
      {
        p: `Removals at night, then arrangements, records and online forms during the day, add up to long stretches with too little sleep and a lot of screen time. Tired eyes and screen work are a hard pair. Set the monitor slightly below eye level, look away from it every so often, and try to finish a full blink rather than half-closing your eyes. Our [night shift guide](/guides/dry-eyes-on-the-night-shift) has ideas for odd hours.`,
      },
      { h: 'Grief, yours included' },
      {
        p: `You spend your days with people who are crying, and some services will move you too. Tears from emotion are different from the steady tears that keep the eye comfortable, and after a long cry many people notice their eyes feel dry and puffy. That’s normal. Our guide on [using eye drops after crying](/guides/should-i-use-eye-drops-after-crying) explains why.`,
      },
      { h: 'What Quell’s label says' },
      {
        p: `Quell is a lubricating eye drop designed to reinforce the tear film’s oil layer to help reduce moisture loss. The Drug Facts panel lists its Uses as: {uses}. The directions are: {directions}. Wash your hands first, and remember this line: {tip}. The panel also says: {warnings}. On storage: {storage}. You can read the full panel on our [Drug Facts page](/drug-facts).`,
      },
      { h: 'When to see an eye doctor' },
      {
        p: `Long days explain a lot of dryness, but not all of it. The label sets the limit: {stopUse} If your eyes hurt, your vision changes, or dryness keeps returning after a few days off, an eye doctor can find the cause and decide what to do. The [symptoms guide](/guides/eye-symptoms-that-need-a-doctor) lists signs that shouldn’t wait.`,
      },
    ],
    faq: [
      {
        q: 'Why do funeral directors get dry eyes?',
        a: `The work combines long visitations in heated or air-conditioned rooms, late-night calls, screen-heavy paperwork and outdoor services in wind and cold. Each of those dries the tear film or cuts down on blinking.`,
      },
      {
        q: 'Can a funeral director wear sunglasses at a graveside service?',
        a: `Many do, choosing plain, dark frames. Sunglasses block both wind and glare at an open cemetery, which helps eyes that tend to water and then feel dry.`,
      },
      {
        q: 'What should I do if embalming chemicals get in my eye?',
        a: `Use the eyewash station as it instructs, follow your workplace’s safety procedures, and get medical care; Poison Control can advise on chemical exposure. Lubricating eye drops are not meant for a chemical splash.`,
      },
      {
        q: 'When can a funeral director use eye drops during a long visitation?',
        a: `A short lull, stepped away into an office or hallway, is the natural time. Wash your hands, follow the label’s directions, and keep the bottle in an inside pocket rather than in a car or near a heater.`,
      },
    ],
  },
  {
    slug: 'dry-eyes-making-tamales-for-christmas',
    title: 'Dry eyes making tamales for Christmas',
    description:
      'Hours of spreading masa, steam from the pot, chile on your hands and a crowded warm kitchen: why a Christmas tamalada dries your eyes, and what helps.',
    category: 'seasonal',
    addedOn: '2026-11-28',
    body: [
      {
        p: `A Christmas tamalada is hard on the eyes because of what it asks: hours of close work spreading masa onto husks, bursts of steam every time the pot lid comes off, and a warm, crowded kitchen with the oven or stove running. Take turns at different jobs, lift lids away from your face, wash chile off your hands before touching your eyes, and use a lubricating drop on breaks as its label directs.`,
      },
      { h: 'Why a tamale day dries your eyes' },
      {
        p: `The tear film depends on regular, complete blinks to spread it and on its oily outer layer to slow evaporation. Making tamales by the dozen, often several dozen, keeps you focused on your hands for hours. Concentration cuts blinking. Meanwhile the kitchen gets warm and busy, people go in and out of the door to the cold yard, and the big pot steams for an hour or more at a time. By evening, plenty of cooks feel like their eyes are full of sand.`,
      },
      { h: 'Spreading masa for hours' },
      {
        p: `The assembly line is the long part. Someone soaks and separates husks, a few people spread masa, others add filling, fold and stack. The spreaders do the same small motion hundreds of times, eyes fixed on a husk a foot away. That close focus is the same reason reading and screens dry the eyes.`,
      },
      {
        list: [
          `Switch jobs every hour or so; folding and stacking let you look around more than spreading does.`,
          `Every few husks, look up across the room and blink slowly two or three times.`,
          `Sit or stand with good light over the work so you’re not squinting.`,
          `Keep the table away from the heater vent and the oven door.`,
        ],
      },
      { h: 'Steam from the tamale pot' },
      {
        p: `Checking whether the tamales are done means lifting the lid on a pot that’s been steaming for a long time. The first rush of steam is hot and goes straight up, right into the face of whoever leans over it. Tilt the lid so it opens away from you, step back for a second before you look in, and use tongs rather than bending close. Hot steam can burn skin and eyes, so give it the same respect as an open oven door.`,
      },
      { h: 'Chiles, spices and hands near your eyes' },
      {
        p: `Toasting dried chiles, blending sauce and handling filling leaves oils on your fingers that sting badly if they reach your eyes. Wearing gloves for chile work and washing your hands with soap before you touch your face is the simplest fix. If chile gets in your eye anyway and the burning doesn’t settle after rinsing, call a doctor or Poison Control for advice. Lubricating drops are for dryness, not for something irritating that’s gotten into the eye. Smoke from toasting chiles on a comal can sting too; run the exhaust fan and open a window.`,
      },
      { h: 'A warm, crowded kitchen' },
      {
        p: `Tamaladas are social, which is much of the point. That also means a kitchen full of people, a pot or two on the stove, maybe an oven heating something else, and the house heater running because it’s December. Warm, dry, moving air pulls water from the tear film faster. A cracked window or a fan pointed at the ceiling rather than at people helps more than turning the thermostat up. If the work moves to a garage or patio with a space heater, keep the heater aimed at legs, not faces.`,
      },
      { h: 'Wrapping, freezing and cleaning up' },
      {
        p: `At the end, tamales get counted, bagged and sent home with everyone, and the kitchen gets scrubbed. Cleaning sprays and bleach used near your face can sting. Spray onto a cloth instead of into the air, and if a cleaner gets in your eye, rinse and follow the product label’s instructions. Our [holiday baking guide](/guides/dry-eyes-when-holiday-baking) covers flour, ovens and decorating, the other big December kitchen jobs.`,
      },
      { h: 'Where to keep your drops in a busy kitchen' },
      {
        p: `Quell is a lubricating eye drop designed to reinforce the tear film’s oil layer to help reduce moisture loss. Its Drug Facts panel gives the Uses as: {uses}. The directions read: {directions}. With masa and chile on everyone’s hands, this matters: {tip}. Wash and dry your hands before you open the bottle.`,
      },
      {
        p: `The storage line is: {storage}. A shelf over the stove or a windowsill next to the steaming pot can get warmer than that, so keep the bottle in another room or in your bag. The panel also says: {warnings}. All of it is on our [Drug Facts page](/drug-facts).`,
      },
      { h: 'A tamalada routine that’s easier on your eyes' },
      {
        list: [
          `Before you start: put the work table away from heat vents and the stove.`,
          `During: rotate jobs, take a break every hour, and look across the room between husks.`,
          `At the pot: lift the lid away from you and step back from the first burst of steam.`,
          `With chiles: wear gloves and wash your hands before touching your face.`,
          `On breaks: wash up, sit somewhere cooler, and use your drops if that’s part of your routine.`,
        ],
      },
      { h: 'When it’s more than a long day in the kitchen' },
      {
        p: `Eyes that feel dry after a full day of cooking usually recover with sleep. The label says when to stop and get help: {stopUse} A burn from steam, a chemical in the eye, or pain and blurry vision that don’t clear need medical care. An eye doctor can find the cause and decide what to do; [these symptoms](/guides/eye-symptoms-that-need-a-doctor) shouldn’t wait. More December ideas are in our [holiday guides](/guides/topic/seasonal).`,
      },
    ],
    faq: [
      {
        q: 'Why do my eyes hurt after a long day of making tamales?',
        a: `Hours of close work spreading masa cut down on blinking, and a warm, busy kitchen with a steaming pot dries the tear film faster. Chile oils on your hands can also sting if they reach your eyes.`,
      },
      {
        q: 'Can tamale steam hurt your eyes?',
        a: `Hot steam can burn skin and eyes, so lift the pot lid away from your face and step back from the first burst. A steam burn to the eye needs medical care, not lubricating drops.`,
      },
      {
        q: 'What should I do if chile gets in my eye while making tamales?',
        a: `Rinse it, and if the burning doesn’t settle, call a doctor or Poison Control for advice. Lubricating eye drops are for dryness, not for something irritating that’s gotten into the eye.`,
      },
      {
        q: 'How do I keep my eyes from getting tired at a tamalada?',
        a: `Switch jobs every hour, look up and blink fully between husks, keep the work table away from heat vents, and take regular breaks somewhere cooler. Use drops on breaks if they’re part of your routine.`,
      },
    ],
  },
  {
    slug: 'dry-eyes-on-a-warm-weather-christmas-trip',
    title: 'Dry eyes on a warm-weather Christmas trip',
    description:
      'Heading somewhere sunny for Christmas? Plane air, beach glare, wind, pools and cold hotel rooms all dry the eyes. What to pack and how to keep drops in range.',
    category: 'seasonal',
    addedOn: '2026-11-28',
    body: [
      {
        p: `A warm-weather Christmas trip trades heater air for a new set of things that dry the eyes: cabin air on the flight, strong sun and glare off sand and water, steady beach wind, chlorinated pools and hotel rooms kept cold. Pack wraparound sunglasses and a hat, keep air conditioning off your face, and bring your eye drops in your carry-on, stored within the label’s temperature range.`,
      },
      { h: 'From heater air to beach air' },
      {
        p: `If you leave a cold place in December, your eyes may already be dry from weeks of indoor heat. Landing somewhere warm feels like relief, and for a day or two it often is. Then the sun, wind and air conditioning start to add up. The tear film’s oily outer layer slows evaporation, and anything that moves air across the eye or makes you squint speeds it up. Beach vacations do both.`,
      },
      { h: 'The flight down' },
      {
        p: `Airline cabins are dry, the overhead air nozzle blows straight down at your face, and a movie on the seatback screen keeps you staring for hours. Point the nozzle away or close it, take a break from the screen now and then, and close your eyes for a while on longer legs. Our [guide to dry eyes after flying](/guides/dry-eyes-after-flying) goes through a whole travel day. Pack your drops where you can reach them in your seat.`,
      },
      { h: 'Sun and glare in December' },
      {
        p: `Even in winter, sun at a beach is bright, and sand, water and white hotel walls all reflect it. Most people squint, and squinting all afternoon leaves eyes tired and dry. Sunglasses with wraparound frames block light from the sides, and polarized lenses cut glare off water. A wide-brimmed hat helps on a lounge chair. Indoors, switch to clear glasses if the light still bothers you. [Dry eyes on sunny winter days](/guides/why-do-my-eyes-feel-dry-on-sunny-winter-days) explains why bright light and dryness go together.`,
      },
      { h: 'Wind and salt spray' },
      {
        p: `Coastal afternoons are often breezy, and a boat ride, a beach walk or an open-top tour adds speed to the wind. Salt spray can sting too. Sunglasses work as a windbreak, and turning your back to the wind for a few slow blinks helps. Rinse salt from your hands before touching your eyes or opening your drops. A day on the water is covered in more detail in the [cruise guide](/guides/dry-eyes-on-a-christmas-cruise), which has a section on open decks.`,
      },
      { h: 'Cold hotel rooms' },
      {
        p: `Many warm-weather hotels and rentals keep the air conditioning running hard, and the unit often sits right next to the bed. Cooling removes moisture from the air, and a blower aimed at the pillow dries your eyes while you sleep.`,
      },
      {
        list: [
          `Aim the louvers up or away from the bed, or set the fan to a lower speed at night.`,
          `Set the thermostat a few degrees warmer than you would at home.`,
          `Close the bathroom door during a hot shower and open it afterward; it’s a small, free bit of humidity.`,
          `Don’t sleep with a ceiling fan on high directly above you.`,
        ],
      },
      { h: 'Pools and swimming' },
      {
        p: `Chlorinated water can leave eyes feeling irritated and dry after a long swim. Swim goggles help, and so does rinsing your face with fresh water afterward. The label doesn’t say anything about using drops right after swimming; if you’re unsure, a pharmacist can help. Our [swimming guide](/guides/dry-eyes-after-swimming) has more.`,
      },
      { h: 'Keeping drops within the label’s range' },
      {
        p: `Quell’s storage line reads: {storage}. A beach bag in full sun, a rental car in a parking lot, or a balcony table at midday can all go past the top of that range quickly in a warm climate. Keep the bottle in the shade of a bag’s inner pocket, take it with you instead of leaving it in the car, and store it in your room’s drawer rather than on a sunny windowsill. The full panel is on the [Drug Facts page](/drug-facts).`,
      },
      {
        p: `Quell is a lubricating eye drop designed to reinforce the tear film’s oil layer to help reduce moisture loss. Its Uses are: {uses}. The directions say: {directions}. With sunscreen and sand on your hands, this line matters: {tip}. If sunscreen gets in your eye, rinse it out; a lubricating drop isn’t meant for that.`,
      },
      { h: 'Packing and ordering before you go' },
      {
        list: [
          `Pack your drops in your carry-on so they’re with you on the plane rather than in checked luggage; our [packing guide](/guides/packing-eye-drops-for-a-cruise) has more on keeping them handy.`,
          `Bring enough for the whole trip plus a few days, since you may not find the same drop where you’re going.`,
          `Order before you leave. Quell ships to US addresses from Brentwood, Tennessee, and no delivery date is promised, so give yourself time.`,
          `If you’d rather have a bottle waiting at your destination, read [shipping eye drops to a hotel](/guides/shipping-eye-drops-to-a-hotel) first.`,
        ],
      },
      { h: 'If your eyes don’t settle on vacation' },
      {
        p: `A few dry, tired evenings are normal on a sunny trip. The label says when to stop and get help: {stopUse} Sunburned eyelids, eye pain, light that hurts or vision that doesn’t clear call for local medical care rather than another day of waiting. An eye doctor can find the cause and decide what to do. More holiday travel ideas are in our [seasonal guides](/guides/topic/seasonal).`,
      },
    ],
    faq: [
      {
        q: 'Why do my eyes get dry on a beach vacation?',
        a: `Strong sun and glare off sand and water make you squint, coastal wind speeds evaporation from the tear film, and hotel rooms often run the air conditioning hard. The flight there adds dry cabin air and hours of screens.`,
      },
      {
        q: 'Can eye drops get too hot at the beach?',
        a: `They can. The label gives a storage range, and a bag in full sun, a parked car or a sunny balcony can go past the top of it. Keep the bottle shaded in an inner pocket and take it with you.`,
      },
      {
        q: 'How do I keep hotel air conditioning from drying my eyes?',
        a: `Aim the louvers away from the bed, lower the fan speed at night and set the thermostat a few degrees warmer. Avoid sleeping under a ceiling fan on high.`,
      },
      {
        q: 'Should I pack eye drops in my carry-on for a Christmas trip?',
        a: `Yes. A carry-on keeps them with you on the plane, where you can use them and keep an eye on them, instead of in checked luggage you can’t reach. Bring enough for the whole trip, since you may not find the same drop at your destination.`,
      },
    ],
  },
  {
    slug: 'christmas-gifts-for-an-emt-or-paramedic',
    title: 'Christmas gifts for an EMT or paramedic',
    description:
      'Gift ideas for an EMT or paramedic that fit a 24-hour shift: food that travels, warm layers for winter calls, rest on days off, and eye comfort.',
    category: 'seasonal',
    addedOn: '2026-11-28',
    body: [
      {
        p: `The most useful Christmas gifts for an EMT or paramedic fit the shift: food and drink that survive hours in a rig, warm layers for winter calls, things that make sleep easier after a night on duty, and small comforts for the eyes and hands. Skip anything they’d need permission to carry or wear on the job, and when in doubt, give something for their days off.`,
      },
      { h: 'What an EMS shift is like' },
      {
        p: `Many EMS crews work long shifts, sometimes 12 or 24 hours, and the work moves between the ambulance, patients’ homes, roadsides and hospital hallways. Meals get interrupted, sleep comes in pieces, and the heater or air conditioning in the rig runs constantly. Gear, uniforms and what goes on the truck are usually set by the agency, so the safest gifts are personal items that ride in a bag, plus things for home.`,
      },
      { h: 'For the shift bag' },
      {
        list: [
          `An insulated bottle or travel mug that seals tightly and fits a cup holder.`,
          `A sturdy, washable lunch bag with room for two meals.`,
          `Shelf-stable snacks they actually like, packed in a small box they can grab on the way out.`,
          `A compact phone battery and a short charging cable.`,
          `Good socks; long shifts on hard floors and pavement are rough on feet.`,
          `Lip balm and a travel-size hand lotion for hands that get washed and gloved over and over on every shift.`,
        ],
      },
      { h: 'Warmth for winter calls' },
      {
        p: `December calls mean stretchers in parking lots, icy driveways and long waits outside while a scene is cleared. Personal layers that go under or with a uniform are often welcome: thin glove liners, a fleece neck gaiter, a plain knit cap, or a pack of hand warmers. Check what their agency allows before buying anything that would be worn over the uniform. A warm, waterproof pair of boots for off-duty use is a bigger gift that gets used all winter.`,
      },
      { h: 'Rest on days off' },
      {
        p: `Sleep is what most people in EMS say they want more of, and it often happens during the day. Blackout curtains, a comfortable sleep mask, a white noise machine or a weighted blanket can all help someone sleep at odd hours. A meal delivered on their first day off, or a promise to take care of a chore, means a lot to someone who’s been running calls for a full day.`,
      },
      { h: 'Something for tired, dry eyes' },
      {
        p: `Long hours in a rig with the vents running, bright lights in emergency departments, night driving and too little sleep are all hard on the eyes. A bottle of lubricating eye drops is a small, practical gift that fits a shift bag. Our guide to [dry eyes for EMTs and paramedics](/guides/dry-eyes-for-emts-and-paramedics) explains why the job dries the eyes and covers when not to use a drop, such as after a splash.`,
      },
      {
        p: `If you give Quell, it helps to know what it is: a lubricating eye drop designed to reinforce the tear film’s oil layer to help reduce moisture loss. The label’s Uses are: {uses}. The directions are: {directions}. The label also cautions: {warnings}. Point them to the [Drug Facts page](/drug-facts) so they can read the full panel before they use it.`,
      },
      { h: 'Keeping the gift within the label’s storage range' },
      {
        p: `The bottle’s storage line reads: {storage}. An ambulance cab in summer or a personal car in a January lot can go outside that range, so suggest they keep it in a bag that comes inside with them rather than on a dashboard. It’s a good reason to include a small zip pouch with the gift.`,
      },
      { h: 'Gifts from the crew or from the family' },
      {
        list: [
          `From the crew: a catered meal or a big tray of food delivered to the station, timed for a shift change.`,
          `From the family: a framed photo for their locker, a gift card for coffee near their station, or a day planned around sleeping in.`,
          `From a grateful patient or neighbor: a handwritten card often means more than an object; check whether the agency has rules about accepting gifts.`,
        ],
      },
      {
        p: `If they also work alongside firefighters, our [firefighter gift guide](/guides/christmas-gifts-for-a-firefighter) has ideas for the station kitchen.`,
      },
      { h: 'Ordering Quell as a gift' },
      {
        p: `Quell ships from Brentwood, Tennessee, to any US address, and you can send it straight to the recipient. Shipping is {shipping}, and {freeBottles} or more bottles ship free, which suits a gift for a whole crew. Tracking comes to the email you use at checkout. No delivery date is promised, so order well before you need it. Unopened bottles can be refunded within {returnDays} days of delivery without being sent back. For more December ideas, see our [holiday and gift guides](/guides/topic/seasonal).`,
      },
      { h: 'Gifts to skip' },
      {
        list: [
          `Medical equipment or supplies they’d need approval to carry.`,
          `Uniform items that may not meet their agency’s rules.`,
          `Anything bulky that won’t fit a locker or a shift bag.`,
          `Joke gifts about bad calls; most crews have heard them all.`,
        ],
      },
    ],
    faq: [
      {
        q: 'What is a good Christmas gift for an EMT?',
        a: `Practical things for a long shift: an insulated bottle, a sturdy lunch bag, good socks, a phone battery or warm glove liners. Anything that helps them sleep on days off, like blackout curtains or a sleep mask, is welcome too.`,
      },
      {
        q: 'What do paramedics need on a 24-hour shift?',
        a: `Food that travels, a way to keep drinks hot or cold, a charged phone, comfortable socks, and something for hands and lips that get dried out from constant washing. Small eye comfort items fit a bag easily.`,
      },
      {
        q: 'Are eye drops a good gift for an EMT?',
        a: `They can be. Long hours with the vents running, bright hospital lights and night driving dry the eyes, and a small bottle fits a shift bag. Include a note pointing them to the label so they can read the directions and caution first.`,
      },
      {
        q: 'What should a crew give their paramedic partner for Christmas?',
        a: `Something shared, like a meal delivered to the station at shift change, or something personal and small, like a good travel mug or warm glove liners. Check agency rules before giving anything worn on duty.`,
      },
    ],
  },
  {
    slug: 'can-i-use-eye-drops-after-taking-out-contacts',
    title: 'Can I use eye drops after taking out contacts?',
    description:
      'Quell’s label doesn’t mention contact lenses at all, including the time after you take them out. What it does say, and what to ask your eye doctor.',
    category: 'choosing',
    addedOn: '2026-11-28',
    body: [
      {
        p: `Quell’s label doesn’t mention contact lenses at all, so it doesn’t say whether to use drops after you take your lenses out or how long to wait before putting them back in. That’s a question for the eye doctor who fits your lenses. The label’s directions themselves don’t change: {directions}. Bring the bottle or its Drug Facts to your next visit and ask.`,
      },
      { h: 'What the label says, and where it stops' },
      {
        p: `Every Drug Facts panel is written for a specific use. Quell’s Uses read: {uses}. Its warnings, directions and storage lines are on the [Drug Facts page](/drug-facts). Nothing on the panel addresses lenses: not wearing them during use, not taking them out first, and not putting them back in afterward. When a label is silent on something, it’s not saying yes or no. It’s leaving the decision to someone who knows your eyes and your lenses.`,
      },
      { h: 'Why the timing question goes to your eye doctor' },
      {
        p: `Lenses come in many types and materials, and people wear them on very different schedules. The person who prescribed yours knows which kind you have, how your eyes respond to them, and what they want you to put in your eyes and when. A general website, including this one, doesn’t. That’s why we don’t give directions for using any eye drop around contact lenses. Our page on [contact lenses and Quell](/guides/contact-lenses-and-quell) explains what to show your eye doctor.`,
      },
      { h: 'Questions to bring to your appointment' },
      {
        list: [
          `Can I use a lubricating eye drop on days I don’t wear my lenses?`,
          `Is it all right to use one in the evening after I take my lenses out?`,
          `How long should I wait after using drops before I put lenses back in?`,
          `Does the type of lens I wear change your answer?`,
          `Is the dryness I feel after taking my lenses out something you want to look at?`,
        ],
      },
      {
        p: `Bring the bottle, a photo of the label, or the Drug Facts page on your phone so they can see the ingredients: {actives} as actives, and {inactives} as inactives.`,
      },
      { h: 'Lens solution and eye drops are different products' },
      {
        p: `Contact lens solutions are made for cleaning, rinsing or storing lenses, and they carry their own labels and directions. A lubricating eye drop is labeled for the eye itself. Don’t use one in place of the other unless its label or your eye doctor says you can. The [saline solution guide](/guides/eye-drops-vs-saline-solution) explains how those differ.`,
      },
      { h: 'Why eyes can feel dry once lenses come out' },
      {
        p: `Plenty of lens wearers notice dryness most at the end of the day, after hours of screens, heated or air-conditioned rooms, and lenses on the eye. The tear film’s oily outer layer slows evaporation, and anything that speeds evaporation or slows blinking can leave eyes feeling scratchy by evening. If the feeling is strong or happens every time, mention it to your eye doctor; it may say something about your lenses, your wearing schedule or your eyes.`,
      },
      { h: 'Lens-free evenings: what helps' },
      {
        list: [
          `Switch to glasses for the rest of the evening; they also block drafts from vents and fans.`,
          `Point heaters, fans and car vents away from your face.`,
          `Take breaks from phones and screens, and finish a full blink now and then.`,
          `Run a humidifier in the bedroom during heating season.`,
          `Get to bed at a reasonable hour; tired eyes feel drier.`,
        ],
      },
      {
        p: `None of those depend on what the label says about lenses, and they help whether or not you use a drop. Our guide to [screens and the tear film](/guides/screens-and-your-tear-film) explains why screens matter so much.`,
      },
      { h: 'If your eye doctor says yes' },
      {
        p: `Follow their instructions for timing, and the label’s for everything else. Wash and dry your hands first, and keep the tip clean: {tip}. The panel’s do-not-use line reads: {doNotUse}. Its caution reads: {warnings}. Store the bottle as printed: {storage}.`,
      },
      { h: 'When to call instead of waiting' },
      {
        p: `If your eye hurts, your vision changes, or the eye is very sensitive to light after you take a lens out, don’t wait for a routine visit; call your eye doctor. The label’s stop-use line applies whether or not you wear lenses: {stopUse} Our [symptoms guide](/guides/eye-symptoms-that-need-a-doctor) lists what needs prompt attention.`,
      },
    ],
    faq: [
      {
        q: 'Can I use eye drops after taking out my contacts?',
        a: `Quell’s label doesn’t mention contact lenses, so it doesn’t answer that. Ask the eye doctor who fits your lenses; bring the bottle or its Drug Facts so they can see what’s in it.`,
      },
      {
        q: 'How long should I wait after eye drops to put my contacts back in?',
        a: `The Quell label doesn’t say, because it doesn’t address lenses at all. Your eye doctor can tell you what timing makes sense for your lenses and your eyes.`,
      },
      {
        q: 'Why do my eyes feel dry after I take my contacts out?',
        a: `Often it’s the end of a long day of screens and heated or cooled air, with lenses on the eye the whole time. If it happens every time or feels strong, mention it to your eye doctor.`,
      },
      {
        q: 'Can I use contact lens solution as eye drops?',
        a: `Lens solutions are made for cleaning, rinsing or storing lenses and have their own directions. Don’t put one in your eye as a drop unless its label or your eye doctor says you can.`,
      },
    ],
  },
  {
    slug: 'can-i-use-eye-drops-after-a-spray-tan',
    title: 'Can I use eye drops after a spray tan?',
    description:
      'Quell’s label doesn’t mention tanning, but it does say to keep the tip clean. Handling drops around a spray tan, and what to do if mist gets in your eye.',
    category: 'choosing',
    addedOn: '2026-11-28',
    body: [
      {
        p: `Nothing on Quell’s label mentions spray tans, so it neither rules them out nor gives special instructions. The practical answer is to wash any tanning solution off your hands before you touch the bottle or your eyes, and to keep the tip clean as the label directs. If tanning mist got into your eye and it stings, rinse it; a lubricating drop isn’t meant for that.`,
      },
      { h: 'What Quell’s label covers' },
      {
        p: `The Drug Facts panel lists the Uses as: {uses}. The directions read: {directions}. Two other lines matter around any cosmetic: {tip}, and {warnings}. The label doesn’t talk about tanning, makeup or skincare, so the questions below are about handling, not about combining products. The whole panel is on our [Drug Facts page](/drug-facts).`,
      },
      { h: 'Why a spray tan and your eyes can clash' },
      {
        p: `A spray tan is a fine mist blown across the face, usually while you hold your eyes shut and your breath. Some of it settles on the eyelids, the lashes and the skin around the eyes, and your hands pick it up afterward. Rubbing your eyes in the hours after a session, or handling an eye drop bottle with tinted fingers, moves that residue toward the eye. Sessions also tend to happen right before an event, often a December party or a wedding, when you may already be short on sleep and staring at screens to plan.`,
      },
      { h: 'Before your appointment' },
      {
        list: [
          `If your eyes tend to feel dry, use your drops as the label directs before you leave home, with clean hands, rather than in the salon.`,
          `Take out anything the salon asks you to remove, and ask what they recommend for protecting your eyes during the spray.`,
          `Bring your glasses if you wear them, so you’re not tempted to touch your eyes.`,
          `Pack your drops in a clean pouch so the bottle doesn’t pick up product in your bag.`,
        ],
      },
      { h: 'During the session' },
      {
        p: `Follow the technician’s instructions for closing your eyes and turning your head. If you feel mist reach the eye, tell them right away and stop. A few seconds of discomfort is easier to deal with than solution that sits on the eye while you finish the session.`,
      },
      { h: 'After the tan: using drops with clean hands' },
      {
        p: `The tan stays on your skin for hours as it develops, and so does some residue on your hands and around your eyes. Before you open the bottle:`,
      },
      {
        list: [
          `Wash and dry your hands well, or use a clean tissue if the salon told you not to wet your skin yet.`,
          `Hold the bottle so your fingers don’t touch the tip, and keep the tip from touching your lashes or eyelids.`,
          `Tilt your head back and look up, rather than pulling the lower lid down with tinted fingers.`,
          `Replace the cap right away.`,
        ],
      },
      {
        p: `Our guide to [what counts as any surface](/guides/what-counts-as-any-surface-on-an-eye-drop-label) explains why the label’s tip warning includes skin and lashes.`,
      },
      { h: 'If tanning solution gets in your eye' },
      {
        p: `Stinging, burning or watering right after mist reaches the eye is a reaction to the product, not ordinary dryness, and a lubricating drop isn’t designed for it. Rinse the eye with clean water, check the product’s own label or ask the salon for it, and call Poison Control or a doctor if the stinging doesn’t settle. If your vision is blurry, your eye hurts, or it stays irritated, get it seen. The [eye drops versus eye wash guide](/guides/eye-drops-vs-eye-wash) explains why rinsing comes first.`,
      },
      { h: 'Party-week dryness' },
      {
        p: `If your eyes feel dry in the days around the tan, it’s often the rest of the week at work: late nights, screens, heated rooms and a car heater on the drive. Glasses instead of contacts on busy days, a humidifier at night and real screen breaks all help. Our guide to [using eye drops after a facial](/guides/can-you-use-eye-drops-after-a-facial) covers another common pre-event appointment.`,
      },
      { h: 'Tanning at home' },
      {
        p: `Home kits and tanning mousse bring the same issue to the bathroom mirror: product on your palms and near your eyes. Apply your eye drops before you start, when your hands are clean, and keep the bottle out of the bathroom while you tan so it doesn’t pick up product or sit in a steamy room. Wear a mitt if the kit includes one, wash your hands as soon as you finish, and keep the product away from the eyelids and lashes.`,
      },
      { h: 'When to see someone' },
      {
        p: `The label is clear about when to stop: {stopUse} Ongoing irritation after a cosmetic appointment is worth showing to an eye doctor, who can find the cause and decide what to do. See [symptoms that need a doctor](/guides/eye-symptoms-that-need-a-doctor) for what shouldn’t wait.`,
      },
    ],
    faq: [
      {
        q: 'Can I use eye drops after a spray tan?',
        a: `Quell’s label doesn’t mention tanning. Wash tanning solution off your hands first, keep the tip from touching your skin or lashes, and follow the label’s directions as usual.`,
      },
      {
        q: 'What should I do if spray tan gets in my eye?',
        a: `Rinse the eye with clean water, check the tanning product’s label, and call Poison Control or a doctor if the stinging doesn’t settle. A lubricating drop isn’t meant for product in the eye.`,
      },
      {
        q: 'Should I put eye drops in before or after a spray tan?',
        a: `The label doesn’t say. Many people find it easier to use their drops at home with clean hands before the appointment, then wait until their hands are clean again afterward.`,
      },
    ],
  },
  {
    slug: 'quell-password-reset-email-you-didnt-request',
    title: 'Got a Quell password reset email you didn’t ask for?',
    description:
      'A password reset email you didn’t request can be ignored: your password doesn’t change. How to check it’s real, and why you don’t need an account to order.',
    category: 'ordering',
    addedOn: '2026-11-28',
    body: [
      {
        p: `If you get a “Reset your Quell password” email you didn’t ask for, you can ignore it: the email itself says your password won’t change unless you use the link. The link works once and expires in 60 minutes. Don’t forward it, and don’t enter card details anywhere because of it. If you’re worried, sign in by typing quelldrop.com yourself, or call {phone} ({hours}).`,
      },
      { h: 'What the real reset email says' },
      {
        p: `When someone asks quelldrop.com to reset a password, the site sends one email to that address with the subject “Reset your Quell password.” It says that someone asked to reset the password for the address, that the link works once and expires in 60 minutes, and that if you didn’t request it you can ignore it and your password won’t change. It doesn’t ask for a card number, an order number or a reply.`,
      },
      { h: 'Why you might get one you didn’t request' },
      {
        list: [
          `You, or someone in your house, typed your address on the reset form by mistake.`,
          `Someone mistyped their own email and entered yours.`,
          `An automated program tried the form with your address.`,
        ],
      },
      {
        p: `A reset email doesn’t mean anyone got into your account. It means someone asked for a link to be sent to your inbox, which is the one place they can’t see. As long as you don’t use the link or share it, nothing changes.`,
      },
      { h: 'Do I need an account at all?' },
      {
        p: `No. Quell is sold with guest checkout, so you can order without ever creating a password; our page on [ordering without an account](/guides/do-i-need-an-account-to-order) explains how. Reset emails only go to addresses that have an account, so if you’ve never made one, the message is worth a closer look before you believe it.`,
      },
      { h: 'How to check that it’s really from quelldrop.com' },
      {
        list: [
          `Look at the link before you click it. On a computer, hover over the button; on a phone, press and hold. A real reset link points to quelldrop.com.`,
          `Check that the message asks for nothing but a new password, and only after you click through to the site.`,
          `Be wary of any message that threatens to close your account, mentions a charge, or asks you to “verify” payment details.`,
          `When in doubt, skip the link entirely and type quelldrop.com into your browser.`,
        ],
      },
      {
        p: `Our guide to [spotting a fake eye drop website](/guides/how-to-spot-a-fake-eye-drop-website) covers lookalike addresses, and [is this eye drop order email real?](/guides/is-this-eye-drop-order-email-real) covers order and shipping messages.`,
      },
      { h: 'Limits that keep the reset form from flooding your inbox' },
      {
        p: `The site caps how many reset requests it will accept from one connection in a few minutes, and how many reset emails one address can receive in an hour. The reset page also shows the same message whether or not an address has an account, so the form can’t be used to find out who shops here. If you’ve received several unexpected reset emails in a short time, that’s still safe to ignore, but call us if it keeps happening.`,
      },
      { h: 'If you did request it' },
      {
        list: [
          `Open the newest email; an older link may already be expired or used.`,
          `Use the link within 60 minutes. After that, request a new one.`,
          `Choose a password of at least 8 characters that you don’t use anywhere else.`,
          `If the link says it’s already been used or has expired, start again from the reset form.`,
        ],
      },
      { h: 'What we never ask for by email' },
      {
        p: `Card payments are entered on a secure payment page during checkout, not by email; our page on [why checkout uses a secure payment page](/guides/why-checkout-uses-a-secure-payment-page) explains how that works. No Quell email asks you to reply with a card number, a security code or a password. If one does, don’t answer it.`,
      },
      { h: 'Your orders are separate from your password' },
      {
        p: `Even if someone did change a password, an order is looked up with its order number and the email used at checkout, so guest orders don’t depend on an account at all. You can still check any order on the [order status page](/orders). If you used the same password on another site, change it there too; reused passwords are how one leak turns into several. A password manager makes unique passwords easy to keep.`,
      },
      { h: 'When to call' },
      {
        p: `Call {phone} ({hours}) if you got a reset email for an account you didn’t create, if you think someone else has your password, or if you’re not sure an email is genuine. Have the email open while you talk, but don’t read the link aloud or forward it. You can also reach us through the [contact details](/about#contact) on the About page.`,
      },
    ],
    faq: [
      {
        q: 'Why did I get a Quell password reset email I didn’t request?',
        a: `Someone, perhaps you or a person who mistyped their own address, entered your email on the reset form. The email itself says you can ignore it and your password won’t change.`,
      },
      {
        q: 'How long does a Quell password reset link work?',
        a: `It works once and expires in 60 minutes. If it has expired or already been used, request a new one from the reset form.`,
      },
      {
        q: 'Should I click a password reset link I didn’t ask for?',
        a: `No. If you didn’t request it, there’s no reason to click it. Ignore it, and if you want to check your account, type quelldrop.com into your browser yourself.`,
      },
      {
        q: 'Does a password reset email mean my account was hacked?',
        a: `Not by itself. It means someone asked for a link to be sent to your inbox. Your password only changes if the link in that email is used, so keep it to yourself and call us if you’re worried.`,
      },
    ],
  },
  {
    slug: 'can-someone-else-look-up-my-eye-drop-order',
    title: 'Can someone else look up my eye drop order?',
    description:
      'Quell’s order lookup needs both your order number and the email used at checkout. What it shows, who can see it, and how to keep your order details private.',
    category: 'ordering',
    addedOn: '2026-11-28',
    body: [
      {
        p: `Only someone who has both your order number and the email address you checked out with can look up a Quell order. With that pair, the [order status page](/orders) shows the status, the date, what was ordered, the totals, and the shipping name and address. A wrong guess gets the same “No order found” message as a real miss, and repeated tries are limited, so keep the confirmation email to yourself.`,
      },
      { h: 'What the lookup needs' },
      {
        p: `Guest orders don’t need an account, so the order page works like a lock with two keys: the order number from your confirmation email, which starts with Q-, and the exact email address used at checkout. Either one alone isn’t enough. Our guide to [finding your order number](/guides/finding-your-order-number) shows where it appears.`,
      },
      { h: 'What it shows once you’re in' },
      {
        list: [
          `The order status: awaiting payment, paid and preparing, shipped, or canceled.`,
          `The date the order was placed.`,
          `Each item, how many bottles, and the price paid.`,
          `The subtotal, the shipping charge and the total.`,
          `The shipping name and street address, city, state and ZIP.`,
        ],
      },
      {
        p: `It doesn’t show a card number. Payment details are entered on a secure payment page during checkout and aren’t part of the lookup. [What your order status means](/guides/what-your-order-status-means) explains each status.`,
      },
      { h: 'Why guessing doesn’t work' },
      {
        p: `If either the number or the email is wrong, the page says the same thing: no order found with that number and email. It never says “right number, wrong email,” so it can’t be used to learn whether an order exists. The site also limits how many lookups can be tried from one connection in a short window, and after that it asks the person to wait. A Quell order number is a string of letters and digits, which makes it hard to guess even before those limits.`,
      },
      { h: 'Who could see your order' },
      {
        p: `Realistically, the people who can look up an order are the people who can read the confirmation email: anyone with access to that inbox, and anyone you forward it to. That matters in a few common situations.`,
      },
      {
        list: [
          `A shared family email: everyone who reads it can check the order, including a gift you meant to keep quiet.`,
          `A work email: an IT department or a coworker covering your inbox may see your messages.`,
          `A forwarded confirmation: the recipient gets the order number, and they may know or guess the address it was sent to.`,
          `A screenshot posted online: the order number in the image is half of the pair.`,
        ],
      },
      { h: 'Is it safe to forward a confirmation?' },
      {
        p: `Forwarding a confirmation to someone you trust, like a spouse who wants to watch for the package, is fine. Just know that it gives them what they need to see the shipping address and what you paid. If you only want someone to watch for the package, copy just the tracking number into a message; the shipping email carries the order number too. For gifts, our page on [whether the recipient sees the price](/guides/will-the-gift-recipient-see-the-price) covers what reaches them.`,
      },
      { h: 'Keeping your order details private' },
      {
        list: [
          `Use an email address only you read when you check out.`,
          `Don’t post photos of confirmation or shipping emails.`,
          `Delete old confirmations from shared devices once an order arrives.`,
          `Type quelldrop.com yourself to check an order rather than following a link in a message you didn’t expect.`,
        ],
      },
      {
        p: `If a message claims to be about your order and asks for payment or personal details, it isn’t from us; see [is this eye drop order email real?](/guides/is-this-eye-drop-order-email-real).`,
      },
      { h: 'Signed-in accounts work differently' },
      {
        p: `If you have a Quell account and sign in, your account page lists the orders attached to it. That page is protected by your password rather than by the order number and email pair, so keep the password to yourself and sign out on shared computers. Signing in doesn’t pull in every guest order that happens to use your email address, so an order placed as a guest is still looked up on the order status page.`,
      },
      { h: 'If you think someone looked up your order' },
      {
        p: `Call {phone} ({hours}) with your order number. We can talk through what happened and what, if anything, needs to change. If the lookup isn’t finding your own order, [order lookup says no order found](/guides/order-lookup-says-no-order-found) lists the usual reasons, like a different email or a typo in the number.`,
      },
    ],
    faq: [
      {
        q: 'What does the Quell order lookup show?',
        a: `With the right order number and checkout email, it shows the status, the order date, the items and prices, the totals, and the shipping name and address. It doesn’t show a card number.`,
      },
      {
        q: 'Can someone find my eye drop order with just my email address?',
        a: `No. The lookup needs both the order number and the email used at checkout, and a wrong combination gets the same no-order-found message as a real miss.`,
      },
      {
        q: 'Is it safe to forward my eye drop order confirmation email?',
        a: `To someone you trust, yes. Keep in mind that it gives them what they need to see the shipping address and the amount paid, so send just the tracking number if you only want them to watch for the package.`,
      },
      {
        q: 'Why does the order page say the same thing for a wrong email and a wrong number?',
        a: `So the page can’t be used to find out whether an order number exists. Both mistakes return the same no-order-found message, and repeated tries are limited.`,
      },
    ],
  },
  {
    slug: 'ship-an-eye-drop-gift-to-yourself-or-to-them',
    title: 'Ship an eye drop gift to yourself or to them?',
    description:
      'Shipping a Quell gift straight to the recipient saves a step; shipping it to yourself lets you check the box first. How to choose, and what each way changes.',
    category: 'shipping',
    addedOn: '2026-11-28',
    body: [
      {
        p: `Ship an eye drop gift straight to the recipient when you won’t see them in person or want it to arrive on its own. Ship it to yourself when you want to check the box, add it to other presents, or hand it over. Either way, each order goes to one address, tracking goes to the email used at checkout, and the {returnDays}-day refund and replacement window starts at delivery.`,
      },
      { h: 'The short version' },
      {
        list: [
          `To them: one less trip to the post office, and they get it wherever they live. You won’t see the package before they do.`,
          `To you: you can look over the box and the seal, wrap it with other gifts, and give it in person. The clock on refunds and replacements starts when it reaches you, not when you hand it over.`,
          `Several people: each address needs its own order, since checkout ships an order to a single address.`,
        ],
      },
      { h: 'What changes when you ship to the recipient' },
      {
        p: `At checkout you enter their name, street address and a phone number in the shipping fields; our guide to [whose phone number to use](/guides/why-do-you-need-a-phone-number-to-ship) explains why one is required. The order confirmation and the shipping email go to the email address you type in, which is usually yours. That means you can watch the tracking, and they won’t get an email about the package unless you tell them it’s coming.`,
      },
      {
        p: `What arrives at their door is a package with their name on the label. If you’re wondering about the price, see [will the gift recipient see the price?](/guides/will-the-gift-recipient-see-the-price). If they won’t be home for a while in December, read our guide on [what happens if no one is home](/guides/what-if-no-one-is-home-when-eye-drops-arrive) before you choose this route.`,
      },
      { h: 'What changes when you ship to yourself' },
      {
        p: `Shipping to your own address gives you a chance to inspect the order before it becomes a gift. Open the outer shipping box, but leave the product carton as it is. Check that the right number of bottles arrived, that nothing is crushed, and that the carton looks intact. Our [arrival checklist](/guides/what-to-check-when-your-order-arrives) walks through it. If something is damaged, incorrect, or has a broken tamper seal, call within {returnDays} days of delivery for a replacement.`,
      },
      {
        p: `The catch is timing. Under our terms, the {returnDays} days for a refund on an unopened bottle, and for reporting a damaged or incorrect order, count from delivery to the address on the order. If a gift arrives at your house on December 1 and you give it on December 25, most of that window has already passed by the time the recipient sees it.`,
      },
      { h: 'Counting the window in December' },
      {
        list: [
          `Delivered December 1: the {returnDays}-day window runs to about December 31.`,
          `Delivered December 10: it runs to about January 9.`,
          `Delivered December 20: it runs to about January 19.`,
        ],
      },
      {
        p: `Those dates assume the standard {returnDays}-day window from our terms; the delivery date on your tracking is the one that counts. [When does the refund window start?](/guides/when-does-the-eye-drop-refund-window-start) explains more.`,
      },
      { h: 'Gifts for more than one person' },
      {
        p: `An order ships to one address. To send bottles to your sister in Ohio and a friend across town, place two orders, each with its own shipping address. Shipping is charged once per order: {shipping}, or free when an order reaches {freeBottles} or more bottles. If you plan to hand out several bottles yourself, one order to your own address can reach the free-shipping level and save the cost of separate shipments.`,
      },
      { h: 'Storage while you wait to give it' },
      {
        p: `If the gift sits in a closet or under the tree, keep it somewhere ordinary. The label’s storage line reads: {storage}. A car trunk, a cold garage or a sunny windowsill can fall outside that range. If you’re driving it to a family gathering, carry it inside the car with you rather than in the trunk.`,
      },
      { h: 'If something’s wrong after the recipient opens the box' },
      {
        p: `When you ship straight to them, they’re the first to see the package. If they find a damaged or broken-seal bottle, the call can come from either of you; have the order number ready, which is on your confirmation email. Our guide to [a gift that arrives damaged](/guides/what-if-a-gift-i-sent-arrives-damaged) covers what to do. Unopened bottles they don’t want can be refunded within the window without being sent back, and the refund goes to the original payment.`,
      },
      { h: 'Picking the right route' },
      {
        list: [
          `Recipient lives far away, and you won’t see them over the holidays: ship to them.`,
          `You’re visiting them anyway: ship to yourself, check it, and bring it.`,
          `You want it in a stocking with other small gifts: ship to yourself.`,
          `You’re not sure of their current address: ship to yourself, or ask them before ordering.`,
          `You’re buying for several people in different places: one order per address.`,
        ],
      },
      {
        p: `Whichever you pick, no delivery date is promised, so order with time to spare. More December shipping help is in [shipping during the holiday rush](/guides/shipping-eye-drops-during-the-december-holiday-rush).`,
      },
    ],
    faq: [
      {
        q: 'Should I ship a gift to myself or directly to the recipient?',
        a: `Ship directly when you won’t see them or want it to arrive on its own. Ship to yourself when you want to check the box, wrap it with other gifts or hand it over in person.`,
      },
      {
        q: 'Does the refund window start when I give the gift or when it’s delivered?',
        a: `When it’s delivered to the address on the order. If it sits at your house for a few weeks before you give it, that time counts toward the window.`,
      },
      {
        q: 'Can I send one eye drop order to two different people?',
        a: `Not to two addresses. An order ships to one address, so place a separate order for each recipient, or ship one order to yourself and hand the bottles out.`,
      },
      {
        q: 'Will the recipient get an email when I ship them a gift?',
        a: `The confirmation and shipping emails go to the email address entered at checkout, which is usually yours. They won’t hear about the package from us unless their email is the one you used.`,
      },
    ],
  },
  {
    slug: 'eye-drops-arriving-while-youre-away-for-christmas',
    title: 'Eye drops arriving while you’re away for Christmas?',
    description:
      'Leaving town for the holidays with an eye drop order on the way? Options for where to ship it, what a cold porch means for the bottle, and the refund clock.',
    category: 'shipping',
    addedOn: '2026-11-28',
    body: [
      {
        p: `If you’ll be away for Christmas, you can ship your eye drops to where you’ll be staying, order before you leave, or ask a neighbor to bring the package in. No delivery date is promised, so don’t count on it arriving the day before you go. A package left outside for days can fall outside the label’s storage range, and the {returnDays}-day refund window starts at delivery.`,
      },
      { h: 'Why holiday trips and deliveries collide' },
      {
        p: `December is when the most people leave home and when packages are slowest to predict. Quell ships from Brentwood, Tennessee, and the shipping email gives you tracking, but there’s no promised arrival date. An order placed a few days before a trip may land the day after you leave, and sit on the porch until you’re back.`,
      },
      { h: 'Option 1: Order early enough to pack it' },
      {
        p: `The simplest choice is to order well ahead and take the bottle with you. Check how many you have, count the days you’ll be gone, and add a few extra. The label’s directions are {directions}, so a trip of a week or two uses more than people sometimes guess. Our guide to [packing versus shipping ahead](/guides/pack-or-ship-eye-drops-for-holiday-travel) compares the two.`,
      },
      { h: 'Option 2: Ship to where you’ll be' },
      {
        p: `If you’re staying with family, you can put their address on the order. Use your own name, and if the mailbox carries only their name, add theirs in care of, as our [c/o guide](/guides/shipping-eye-drops-in-care-of-someone-else) explains. Give a phone number that will reach someone at that house. Tell your host it’s coming, since the tracking email goes to you, not them. [Shipping to yourself at someone else’s house](/guides/shipping-eye-drops-to-yourself-at-someone-elses-house) covers the rest.`,
      },
      { h: 'Option 3: Ask a neighbor to watch for it' },
      {
        p: `Share the tracking with a neighbor you trust and ask them to bring the box inside when it’s delivered. Our [guide to a package delivered to a neighbor](/guides/eye-drops-delivered-to-a-neighbor-by-mistake) is about the opposite situation, but its tips on labeling and asking apply here too. A building with a front desk or package room is another option; ask how long they hold packages over the holidays.`,
      },
      { h: 'Option 4: Wait until you’re home' },
      {
        p: `If you have enough drops for the trip, the easiest thing may be to order after you get back. That keeps a box from sitting on an empty porch, and you’ll be home to check it when it arrives.`,
      },
      { h: 'What a cold or warm porch means for the bottle' },
      {
        p: `The label’s storage line is: {storage}. A package on a December porch in much of the country will spend nights well below that, and a box in direct sun in a southern state can get warm even in winter. When you get home, bring it in and let it reach room temperature before you open it. Check it against the label too: {doNotUse}. If the carton is damaged or the seal is broken, call us. [Eye drops shipped in hot or cold weather](/guides/eye-drops-shipped-in-hot-or-cold-weather) has more.`,
      },
      { h: 'The refund clock keeps running while you’re gone' },
      {
        p: `Under our terms, an unopened bottle can be refunded if you contact us within {returnDays} days of delivery, and the same window applies to reporting a damaged or incorrect order. The window counts from the day tracking shows it was delivered, even if you’re three states away. If you come home after two weeks to a box that was delivered the day you left, you have less time than you might think.`,
      },
      {
        list: [
          `Check the tracking email for the delivery date when you get home.`,
          `Open the shipping box and look at the carton within a day or two.`,
          `If something’s wrong, call {phone} ({hours}) with your order number.`,
        ],
      },
      { h: 'Changing plans after you’ve ordered' },
      {
        p: `If you realize after checkout that the package will arrive while you’re gone, call {phone} ({hours}) as soon as you can. Have your order number ready. We can tell you where the order stands, but we can’t promise a change once it’s on its way. Our guide on [entering the wrong shipping address](/guides/wrong-shipping-address) covers similar situations.`,
      },
      { h: 'A quick checklist before you leave' },
      {
        list: [
          `Count your bottles and pack enough for the trip.`,
          `Decide where any new order should go: home, your host’s house, or nowhere until you’re back.`,
          `Forward the tracking to a neighbor if the box will sit on your porch.`,
          `Note the delivery date when it comes, because the refund window starts then.`,
        ],
      },
    ],
    faq: [
      {
        q: 'What happens if my eye drops are delivered while I’m on vacation?',
        a: `They’ll usually wait wherever the carrier leaves them, which may be a porch for days. When you get home, bring the box inside, let it reach room temperature, and check the carton and seal before you open it.`,
      },
      {
        q: 'Can I ship eye drops to my family’s house for Christmas?',
        a: `Yes. Put their address on the order with your name, add theirs in care of if the mailbox has only their name, and give a phone number that reaches someone there. Tell them it’s coming, since tracking goes to you.`,
      },
      {
        q: 'Does the refund window pause while I’m away?',
        a: `No. It counts from the delivery date shown in tracking, so a box that arrives the day you leave has been counting the whole time you’re gone.`,
      },
      {
        q: 'Are eye drops okay after sitting on a cold porch?',
        a: `The label gives a storage range, and a winter porch can fall below it. Bring the box in, let it warm to room temperature, and check the label’s do-not-use line before opening. Call us if the carton or seal is damaged.`,
      },
    ],
  },
  {
    slug: 'eye-drop-refund-or-replacement-which-applies',
    title: 'Refund or replacement: which fits your eye drop order?',
    description:
      'Unopened and unwanted bottles are refunded; damaged, wrong or broken-seal orders are replaced. How Quell’s policy sorts each situation, with examples.',
    category: 'returns',
    addedOn: '2026-11-28',
    body: [
      {
        p: `Under Quell’s terms, a refund is for unopened bottles you simply don’t want, within {returnDays} days of delivery, and you keep the bottle. A replacement is for orders that arrive damaged, incorrect, or with a broken tamper seal, reported within the same {returnDays} days. Opened bottles can’t be refunded. For either, call {phone} ({hours}) with your order number.`,
      },
      { h: 'The two paths in our terms' },
      {
        list: [
          `Refund: an unopened bottle you’ve changed your mind about. Contact us within {returnDays} days of delivery and we refund the product price. You don’t send the bottle back. Original shipping isn’t refunded.`,
          `Replacement: an order that arrives damaged, incorrect or with a broken tamper seal. Contact us within {returnDays} days and we replace it at no charge.`,
          `Neither: an opened bottle you don’t like or no longer need. For health and safety reasons, opened eye drops can’t be refunded, returned or resold.`,
        ],
      },
      {
        p: `Those are the rules as written in section 7 of our [terms](/terms). The rest of this page sorts real situations into one path or the other.`,
      },
      { h: 'Situations that point to a refund' },
      {
        list: [
          `You ordered more bottles than you need; [ordered too many?](/guides/ordered-too-many-bottles-of-eye-drops) covers it.`,
          `A gift recipient already had a supply and the bottle is still sealed.`,
          `You bought for a trip that was canceled, and the box is unopened.`,
          `Your eye doctor suggested something else before you opened it.`,
          `You read the label’s caution before opening and decided against it: {warnings}.`,
        ],
      },
      {
        p: `In each case the bottle stays sealed, and you call within the window. You don’t need to explain your reason. Our page on [what’s refunded](/guides/what-is-refunded-on-a-return) covers the amount.`,
      },
      { h: 'Situations that point to a replacement' },
      {
        list: [
          `The carton is crushed and a bottle is cracked or leaking.`,
          `The tamper seal is torn or missing when you first open the carton; see [broken tamper seal](/guides/broken-tamper-seal).`,
          `You ordered three bottles and two arrived.`,
          `Something other than what you ordered came in the box; see [if your order is wrong](/guides/if-your-order-is-wrong).`,
        ],
      },
      {
        p: `A replacement fixes the order you paid for. Don’t use a bottle whose seal is broken or that leaked in the box; set it aside and call.`,
      },
      { h: 'Gray areas, and how to think about them' },
      {
        p: `Some situations don’t fit neatly. A box that looks crushed but holds intact, sealed bottles is still an unopened, undamaged product; if you don’t want it, that’s a refund question, and if a bottle is cracked, it’s a replacement. A bottle that changes color has its own label line: {doNotUse}. If you notice that on a sealed bottle, call before opening it. And if you’ve opened a bottle and used it, the refund path is closed, but questions about how your eyes feel belong with your eye doctor or pharmacist, not with order support.`,
      },
      { h: 'The window: {returnDays} days from delivery' },
      {
        p: `Both paths use the same window, and it starts on the delivery date in your tracking, not the order date. If you’re giving the order as a gift, or traveling when it arrives, that clock still runs. [When does the refund window start?](/guides/when-does-the-eye-drop-refund-window-start) has examples. Report damage as soon as you see it rather than waiting until the end of the window.`,
      },
      { h: 'What to have ready when you call' },
      {
        list: [
          `Your order number, from the confirmation or shipping email.`,
          `The email address used at checkout.`,
          `How many bottles are affected, and whether they’re sealed.`,
          `For damage, a description of what you see; keep the box until the call is done.`,
        ],
      },
      {
        p: `Call {phone} during {hours}, or use the [contact details](/about#contact) on the About page. You can check where an order stands on the [order status page](/orders) first.`,
      },
      { h: 'Two examples, side by side' },
      {
        p: `Say you ordered four bottles, two arrived with a cracked cap, and you’ve decided you only need one of the good ones. The two cracked bottles are a replacement, because they arrived damaged. The extra sealed bottle you don’t want is a refund, because it’s unopened. One call can cover both. Or say a gift arrives with the right number of bottles but someone opened one to try it: the opened bottle can’t be refunded, but any sealed ones still can within the window.`,
      },
      { h: 'What happens next' },
      {
        p: `For a refund, the product price goes back to the original payment; [when will my refund show up?](/guides/when-will-my-eye-drop-refund-show-up) covers what to expect at the bank’s end. For a replacement, we arrange the correct or undamaged product at no charge. In neither case do you mail anything back.`,
      },
    ],
    faq: [
      {
        q: 'Do I get a refund or a replacement for damaged eye drops?',
        a: `A replacement. Under Quell’s terms, an order that arrives damaged, incorrect or with a broken tamper seal is replaced at no charge if you contact us within the window.`,
      },
      {
        q: 'Can I get a refund on eye drops I opened?',
        a: `No. For health and safety reasons, opened eye drops can’t be refunded, returned or resold. Unopened bottles can be refunded within the window without being sent back.`,
      },
      {
        q: 'Is the replacement window the same as the refund window?',
        a: `Yes. Both count from delivery, and both use the same number of days in our terms. Report damage as soon as you notice it.`,
      },
      {
        q: 'Do I have to explain why I want a refund on unopened eye drops?',
        a: `No. A sealed bottle within the window qualifies whatever the reason. Have your order number and the checkout email ready when you call.`,
      },
    ],
  },
  {
    slug: 'can-milky-eye-drops-be-preservative-free',
    title: 'Can milky eye drops be preservative-free?',
    description:
      'Milky describes how an eye drop looks; preservative-free describes what it leaves out. Quell is both. How to read each on a label, and what neither tells you.',
    category: 'formula',
    addedOn: '2026-11-28',
    body: [
      {
        p: `Yes. “Milky” and “preservative-free” describe different things, so one drop can be both. Milky is about appearance: oils dispersed in a water-based solution make it look cloudy rather than clear. Preservative-free is about what’s left out of the formula. Quell is both: its label describes it as a milky brown solution, and it contains no preservatives. Check the inactive ingredients on any label to confirm the second part.`,
      },
      { h: 'Two words, two questions' },
      {
        p: `When you look at an eye drop, you’re answering two separate questions. What does it look like? And what’s in it? “Milky” answers the first. It tells you the liquid isn’t clear, usually because it carries oil. “Preservative-free” answers part of the second. It tells you no preservative ingredient was added. Neither word says anything about the other, and neither says how a drop will feel.`,
      },
      { h: 'Why some drops look milky' },
      {
        p: `Oil and water don’t mix on their own. When a formula includes oils, they’re spread through the water as tiny droplets, and that scatters light the way milk does. Quell’s actives are {actives}, and one of them is an oil. Its inactive ingredients include emu oil. The label’s Other information section says: {milky}. The site adds: {appearance}. Our page on [why Quell is milky brown](/guides/why-is-quell-milky-brown) covers the color, and [what emulsion eye drops are](/guides/what-are-emulsion-eye-drops) explains the structure.`,
      },
      { h: 'What preservative-free means' },
      {
        p: `Many multi-use eye drops include a preservative to limit the growth of germs once the bottle is opened. A preservative-free drop leaves that ingredient out. Quell’s full inactive list is: {inactives}. The site states plainly that Quell contains no preservatives. [What does preservative-free mean?](/guides/what-does-preservative-free-mean) goes further into the term.`,
      },
      { h: 'Are milky drops more likely to have preservatives?' },
      {
        p: `There’s no rule tying the two together. Clear drops can contain preservatives or not, and so can milky ones. The only way to know is to read the inactive ingredients on the specific product. Appearance, price and the word “natural” on the front of a box don’t settle it.`,
      },
      { h: 'Reading a label for both' },
      {
        list: [
          `Product name: look for the words “preservative-free.” Quell is sold as preservative-free lubricating eye drops.`,
          `Active ingredients: see whether any oil is listed. Quell lists {mineralOil}.`,
          `Inactive ingredients: check every name for a preservative, and look for oils that would make the solution milky.`,
          `Other information: some labels, like Quell’s, describe the appearance outright.`,
          `Do not use: Quell’s says {doNotUse}, so it helps to know what normal looks like when the bottle is new.`,
        ],
      },
      {
        p: `Our [inactive ingredients guide](/guides/the-inactive-ingredients-section) explains how that part of the panel is laid out.`,
      },
      { h: 'Handling a preservative-free, milky drop' },
      {
        p: `A drop without a preservative relies on clean handling. The label says: {tip}. Wash your hands first, replace the cap right after use, and don’t share the bottle. For storage, the label says: {storage}. Those lines apply whatever the drop looks like.`,
      },
      { h: 'Does milky mean it will blur?' },
      {
        p: `Some people notice brief blur after any oil-containing drop, because the oil spreads over the eye’s surface. Blinking a few times usually clears it. If blur doesn’t clear, or comes with pain, stop and follow the label: {stopUse} Our guide to [blurry vision after eye drops](/guides/is-it-normal-for-vision-to-blur-after-eye-drops) has more.`,
      },
      { h: 'Other words that sit next to these on a box' },
      {
        list: [
          `“Lubricating” or “lubricant”: what the drop is for. Quell’s Purpose column lists its actives as Lubricant and Emollient.`,
          `“Emulsion”: a description of oil spread through water, which is why such drops look milky.`,
          `“Sterile”: a separate term about how the product is made and sealed, not the same thing as preservative-free.`,
          `“Natural”: a marketing word that tells you nothing about preservatives either way.`,
        ],
      },
      { h: 'Why a milky drop might suit someone' },
      {
        p: `The tear film’s outer layer is oil, and it slows evaporation of the watery layer below. Quell is designed to reinforce the tear film’s oil layer to help reduce moisture loss, which is why it contains oils and looks the way it does. Its Uses read: {uses}. Whether a particular drop is right for your eyes is a good question for an eye doctor or pharmacist; bring the label.`,
      },
    ],
    faq: [
      {
        q: 'Can a milky eye drop be preservative-free?',
        a: `Yes. Milky describes appearance, usually from oils in the formula, and preservative-free describes an ingredient that’s left out. Quell is both.`,
      },
      {
        q: 'Why are some preservative-free eye drops cloudy?',
        a: `They contain oils dispersed in a water-based solution, which scatters light and makes the liquid look milky. That has nothing to do with whether a preservative was added.`,
      },
      {
        q: 'How can I tell if a milky eye drop has preservatives?',
        a: `Read the inactive ingredients on that product’s Drug Facts panel. Appearance doesn’t tell you, and neither does the word natural on the front of a box.`,
      },
    ],
  },
  {
    slug: 'reading-an-eye-drop-color-warning-if-youre-color-blind',
    title: 'Color blind? Reading an eye drop’s color warning',
    description:
      'Quell’s label says not to use it if it changes color. If you’re color blind, here’s how to know what normal looks like and how to check a bottle with help.',
    category: 'label',
    addedOn: '2026-11-28',
    body: [
      {
        p: `Quell’s label says: {doNotUse}. If you’re color blind, you can still follow it. Learn what a new bottle looks like when you open it, ideally with someone who sees color typically, and note it in words you can check later: cloudy, light, even. If you’re ever unsure whether a bottle has changed, don’t use it, and ask a pharmacist or call {phone}.`,
      },
      { h: 'What the label asks you to check' },
      {
        p: `The Drug Facts panel has two lines about appearance. Under Do not use: {doNotUse}. Under Other information: {milky}. The site adds: {appearance}. So the starting point is a milky brown liquid, and the warning is about a change from that. Our page on [the color-change warning](/guides/do-not-use-if-the-color-changes) explains why labels include it.`,
      },
      { h: 'Why a color warning is harder with color blindness' },
      {
        p: `Color vision differences vary a lot from person to person. Some people mix up certain browns, greens and reds; others see colors as more muted. A milky brown liquid in a small bottle is a hard thing to judge even with typical color vision, because the bottle, the room light and the amount left all change how it looks. A change in color might look to you like a change in brightness or nothing at all.`,
      },
      { h: 'Learn what normal looks like on day one' },
      {
        list: [
          `When you open a new bottle, look at a drop on a white tissue or a white plate in daylight.`,
          `Ask someone with typical color vision to describe it, and write their words on the carton or in your phone.`,
          `Note things you can judge yourself: how cloudy it is, how light or dark it looks against white, and whether it looks even.`,
          `Take a photo in the same spot and light, so you have something to compare later.`,
        ],
      },
      { h: 'Checking a bottle later' },
      {
        p: `Use the same setup each time: same white background, same window or lamp, same distance. Compare a drop to your notes and photo. If it looks noticeably darker or lighter, or uneven in a way it wasn’t, count that as a possible change. A phone camera can help, but screens and cameras adjust colors on their own, so a photo is a guide, not a measurement.`,
      },
      { h: 'Ask someone, without feeling awkward' },
      {
        p: `A partner, a friend or a pharmacist can glance at a drop on a tissue in seconds. You don’t need to explain much: “Does this still look milky brown to you, like it did when I opened it?” Pharmacists answer label questions every day, and you can bring the bottle and the carton. Our guide to [who to call with questions about eye drops](/guides/who-to-call-with-questions-about-eye-drops) lists your options.`,
      },
      { h: 'When in doubt, don’t use it' },
      {
        p: `The label doesn’t ask you to decide whether a change is harmless. It says not to use the product. If you can’t tell, the safe reading is the cautious one: set the bottle aside and use a new one, or call us at {phone} ({hours}) to talk it through. If the bottle is still sealed and has just arrived, damaged or incorrect orders are replaced within {returnDays} days of delivery.`,
      },
      { h: 'Other lines that don’t depend on color' },
      {
        list: [
          `Keep the tip clean: {tip}.`,
          `Store it as printed: {storage}.`,
          `Check the printed expiration date; a magnifier helps with small print.`,
          `Check that the tamper seal was intact when you first opened the carton.`,
        ],
      },
      {
        p: `Our [checklist for first use](/guides/what-to-check-on-an-eye-drop-label-before-first-use) covers each of these.`,
      },
      { h: 'Light makes a bigger difference than people expect' },
      {
        p: `A bathroom with warm bulbs, a kitchen under cool white LEDs and a window on a cloudy day can make the same drop look like three different colors, even to someone with typical color vision. That’s why the comparison only works if the setup stays the same. Daylight near a window, without direct sun, is a good default. If you check at night, use the same lamp every time, and keep the white tissue or plate you used on the first day.`,
      },
      { h: 'Where to read the full label' },
      {
        p: `The complete panel is on our [Drug Facts page](/drug-facts), in text you can enlarge or have read aloud by your phone or computer. That’s handy for checking the wording of the color warning without relying on the small print on the box.`,
      },
      { h: 'When to stop for other reasons' },
      {
        p: `Color is only one check. The label also says: {stopUse} Those apply no matter what the bottle looks like, and they’re the reason to see an eye doctor, who can find the cause and decide what to do.`,
      },
    ],
    faq: [
      {
        q: 'How do I know if my eye drops changed color if I’m color blind?',
        a: `Learn what the bottle looks like when new, with help from someone who sees color typically, and record it in words and a photo. Compare later in the same light, and if you’re unsure, don’t use it.`,
      },
      {
        q: 'What color should Quell look like when it’s new?',
        a: `The label describes it as a milky brown solution, and the site notes that the milky brown look is normal. The warning is about a change from that starting appearance.`,
      },
      {
        q: 'Can a pharmacist check whether my eye drops look normal?',
        a: `Yes. Bring the bottle and carton, and ask whether a drop on a white tissue still matches the label’s description. Pharmacists answer label questions routinely.`,
      },
    ],
  },
  {
    slug: 'why-eye-drop-labels-dont-list-inactive-amounts',
    title: 'Why eye drop labels don’t list inactive amounts',
    description:
      'Drug Facts gives a strength for each active ingredient but only names the inactive ones. What that format tells you, what it can’t, and who to ask.',
    category: 'label',
    addedOn: '2026-11-28',
    body: [
      {
        p: `Eye drop labels give an amount for each active ingredient because those are the ones the product’s Uses rely on, and they list inactive ingredients by name only. That’s how the Drug Facts format works. Quell’s actives appear with strengths: {actives}. Its inactives are listed alphabetically, without amounts. For more detail, ask the company or a pharmacist.`,
      },
      { h: 'Two parts of the panel, two jobs' },
      {
        p: `The Active ingredients section answers “what does the work, and how much of it is there?” Each active has a strength and a Purpose beside it. The Inactive ingredients section answers a narrower question: “what else is in the bottle?” It’s a list of names, so you can check for anything you need to avoid. Our [active versus inactive ingredients guide](/guides/active-vs-inactive-ingredients-in-eye-drops) explains the split.`,
      },
      { h: 'What Quell’s actives tell you' },
      {
        p: `Quell lists three actives: {actives}. The number in parentheses is each one’s strength in the solution. Glycerol and polysorbate 80 are listed with the purpose Lubricant, and light mineral oil with Emollient. Those figures are useful for comparing the same ingredient across two products. [What the percentages mean](/guides/what-the-percentages-on-the-label-mean) covers how to read them.`,
      },
      { h: 'What the inactive list tells you' },
      {
        list: [
          `Every inactive ingredient by name, so you can scan for something you’re allergic to or avoiding.`,
          `Whether a preservative is present; Quell’s list has none.`,
          `Clues to how the drop looks: oils such as emu oil help explain why Quell is milky.`,
          `Sometimes a common name next to a technical one, as with “Dead Sea Salt (Sodium Chloride).”`,
        ],
      },
      { h: 'What it can’t tell you' },
      {
        p: `Without amounts, the list doesn’t say which inactive ingredient there’s most or least of. Quell lists them alphabetically, so the order isn’t a ranking either; [why inactives are alphabetical](/guides/why-are-inactive-ingredients-listed-alphabetically) explains that convention. You can’t work out from the label how much emu oil or manuka honey is in a bottle, and you shouldn’t try to guess from the order.`,
      },
      { h: 'Does the amount matter for an allergy?' },
      {
        p: `For allergies, presence usually matters more than amount, which is why the name list is the useful part. Quell’s label carries a caution that applies no matter how much of an ingredient is present: {warnings}. If you have an allergy to anything on the inactive list, talk to your doctor or pharmacist before using the drop, and bring the label. Unopened bottles can be refunded within {returnDays} days of delivery if you decide not to use them.`,
      },
      { h: 'Why amounts on inactives aren’t needed to follow the label' },
      {
        p: `Everything you need to use the product is spelled out elsewhere on the panel. The directions read: {directions}. The storage line reads: {storage}. The stop-use line reads: {stopUse} None of those depend on knowing how much of each inactive ingredient is present.`,
      },
      { h: 'How to find out more' },
      {
        list: [
          `Call the company: Quell is from {company}, reachable at {phone} ({hours}).`,
          `Ask a pharmacist, who can explain what an inactive ingredient usually does in an eye drop.`,
          `Read our ingredient pages, such as [emu oil in eye drops](/guides/emu-oil-in-eye-drops) and [manuka honey in eye drops](/guides/manuka-honey-in-eye-drops).`,
        ],
      },
      {
        p: `A company may not share exact amounts of every inactive ingredient, but it can still tell you whether an ingredient is present and answer questions about the label.`,
      },
      { h: 'Reading names you don’t recognize' },
      {
        p: `Inactive lists are full of technical names, and some appear on many products for ordinary reasons, such as adjusting the solution or helping oil and water mix. If one is unfamiliar, look it up by its full name, or ask a pharmacist what it usually does in an eye drop. Our guide to [pronouncing label ingredients](/guides/how-to-pronounce-eye-drop-label-ingredients) helps if you want to ask about one by phone.`,
      },
      { h: 'Comparing two products' },
      {
        p: `If you’re choosing between eye drops, compare the actives and their strengths first, then scan both inactive lists for anything you avoid and for a preservative. Don’t compare the order of inactive ingredients between products. Two drops can share a long list of inactive names and still differ a great deal in how they look and feel, and a short list isn’t automatically simpler or gentler. What the lists do let you compare reliably is presence: whether a preservative, an oil, or an ingredient you avoid appears at all. Our guide to [comparing two eye drop labels](/guides/how-to-compare-two-eye-drop-labels) walks through it, and the full Quell panel is on the [Drug Facts page](/drug-facts).`,
      },
    ],
    faq: [
      {
        q: 'Why do only active ingredients have percentages on eye drops?',
        a: `The Drug Facts format gives a strength for each active ingredient, since those carry the product’s Uses, and lists inactive ingredients by name only. Quell’s label follows that format.`,
      },
      {
        q: 'Can I find out how much emu oil is in Quell?',
        a: `The label lists emu oil by name among the inactive ingredients without an amount. You can call the company with questions, though exact amounts of inactive ingredients often aren’t shared.`,
      },
      {
        q: 'Does the order of inactive ingredients show which there is most of?',
        a: `Not on Quell’s label. Its inactive ingredients are listed alphabetically, so the order doesn’t rank them by amount.`,
      },
    ],
  },
]
