import type { Guide } from '@/lib/guide-types'

export const DAILY_20261204_B: Guide[] = [
  /*
   * Sources fetched 2026-12-04 for dry-eye-relief-round-rock-tx:
   * - NOAA ACIS StnData (data.rcc-acis.org), 1991-2020 monthly normals for
   *   GEORGETOWN LAKE, TX (USC00413507, elev 874 ft), raw JSON in
   *   .daily-job/acis1204/USC00413507.json and .daily-job/b1204/USC00413507-extra.json
   *   (normal highs Jun 92.0, Jul 95.9, Aug 96.8, Sep 90.1, Jan 60.3, Dec 61.7 F;
   *   normal lows Jan 36.2, Dec 38.2, Jul 72.2 F; precip May 4.25 wettest,
   *   Jul 2.19 driest, annual sum 37.08 in; snowfall 0.0 every month)
   * - https://www.ncei.noaa.gov/sites/default/files/2024-11/relhum23.txt
   *   (AUSTIN, TX, morning/afternoon: Jan 79/59, Jul 88/50, Aug 86/49, Dec 79/58,
   *   Mar 80/56, May 87/59)
   * - https://www.ncei.noaa.gov/sites/default/files/2024-11/wndspd23.txt
   *   (AUSTIN: March highest month, September lowest; compared only)
   * - https://www.roundrocktexas.gov/departments/parks-and-recreation/
   *   (Old Settlers Park, Rock 'N River Water Park, Clay Madsen Recreation Center)
   */
  {
    slug: 'dry-eye-relief-round-rock-tx',
    title: 'Dry eye relief in Round Rock, Texas',
    description:
      'Round Rock summers run near 97°F with August afternoons at 49 percent humidity, and the AC never stops. NOAA’s numbers and daily dry eye relief.',
    category: 'local',
    addedOn: '2026-12-04',
    body: [
      {
        p: `Dry eye relief in Round Rock comes down to managing air conditioning for half the year. NOAA’s normals for Georgetown Lake, just north of the city, put August highs at 96.8°F, and Austin’s afternoon humidity bottoms out at 49 percent that month. Aim vents away from your face, blink fully at screens, shade your eyes outdoors, and use a lubricating drop as its label directs. An eye doctor handles pain or vision changes.`,
      },
      { h: 'Round Rock weather by the numbers' },
      {
        p: `The NOAA 1991 to 2020 normals used here come from Georgetown Lake, a station at 874 feet in Williamson County a short drive north. Its monthly figures sketch a long warm season and a short, mild winter:`,
      },
      {
        list: [
          `Normal highs reach 92.0°F in June, 95.9°F in July and 96.8°F in August, then ease to 90.1°F in September.`,
          `January’s normal high is 60.3°F, with a normal low of 36.2°F.`,
          `About 37 inches of precipitation fall in a normal year, with May the wettest month at 4.25 inches and July the driest at 2.19.`,
          `Normal snowfall is 0.0 inches in every month of the year.`,
        ],
      },
      {
        p: `Humidity comes from a different table. NOAA’s humidity table has no Round Rock row, so the nearest is Austin’s, published in NOAA’s relative humidity normals. Mornings there run humid all year, from 79 percent in January up to 89 percent in June. Afternoons are the part that matters for your eyes, and they slide to 50 percent in July and 49 percent in August.`,
      },
      { h: 'Why your eyes feel dry in a humid place' },
      {
        p: `It can seem odd to have dry eyes in Central Texas, where a summer morning feels like walking into a damp towel. The explanation is mostly indoors. From June through September, homes, offices, cars and stores run their air conditioning hard, and cooling equipment pulls water out of the air as it chills it. Your tear film sits in that conditioned air for most of the day, then steps out into heat for a few minutes, then goes back in. The outdoor humidity number never reaches it for long.`,
      },
      {
        p: `The tear film has an oily outer layer that slows evaporation from the watery layer beneath. Moving air across the eye speeds that evaporation up, whether it comes from a dashboard vent, a ceiling fan or a return grille over your desk. [Are dry eyes worse in summer or winter?](/guides/are-dry-eyes-worse-in-summer-or-winter) compares the two seasons.`,
      },
      { h: 'A summer routine for Round Rock' },
      {
        list: [
          `Turn car vents toward your chest or the footwell; a commute on I-35 is long enough for a face-level vent to dry your eyes before you reach the office.`,
          `At a desk, check whether a supply vent blows across your monitor area, and angle the louvers or move the chair a little.`,
          `Run errands and yard work in the morning, when Austin’s humidity readings sit in the 80s, rather than mid-afternoon.`,
          `Wear wraparound sunglasses outdoors; they cut glare and block some breeze.`,
          `Set a reminder to look away from your screen and blink completely every so often.`,
        ],
      },
      { h: 'Ball fields, splash pads and the summer afternoon' },
      {
        p: `The City of Round Rock lists Old Settlers Park among its parks, along with the Rock ’N River Water Park. A long tournament day or an afternoon at a water park puts your eyes in bright sun and the driest part of the day at once. A cap with a brim, sunglasses between innings or swims, and a cooler spot in the shade for a few slow blinks all help. Keep the eye drop bottle in a bag in the shade rather than on a sun-baked bleacher, since the label’s storage line reads: {storage}.`,
      },
      { h: 'Winter: mild days, heater nights' },
      {
        p: `Winter in Round Rock is gentle on paper. Georgetown Lake’s normal December high is 61.7°F, and the normal low is 38.2°F. That means the furnace or heat pump mostly runs at night and on the occasional cold snap, and forced-air heat dries indoor air quickly when it does. If your eyes feel scratchy on the first cold mornings of the year, the heating system is the usual suspect. A small humidifier in the bedroom and a lower thermostat at night can make those weeks easier. [Does a humidifier help dry eyes?](/guides/does-a-humidifier-help-dry-eyes) covers how to use one.`,
      },
      {
        p: `NOAA’s wind table for Austin shows March as the windiest month and September as the calmest. Spring wind on an open field or a bike ride is worth a pair of sunglasses even on a cool day.`,
      },
      { h: 'What the Quell label says' },
      {
        p: `Quell is a lubricating eye drop designed to reinforce the tear film’s oil layer to help reduce moisture loss. The Uses line on its Drug Facts panel reads: {uses}. {directions}. The panel adds a handling note: {tip}.`,
      },
      {
        p: `There’s also a general caution, quoted in full: {warnings}. Before each use, glance at the liquid; the panel notes: {milky}. Its do-not-use line is short: {doNotUse}. A bottle left in a parked car through a Round Rock August will move well outside its storage range, so keep it with you. The whole panel is on our [Drug Facts page](/drug-facts).`,
      },
      { h: 'Getting Quell in Round Rock' },
      {
        p: `Orders go out from Brentwood, Tennessee, to Round Rock, Georgetown, Pflugerville and every other US address. There’s no account required at checkout, shipping is {shipping}, and {freeBottles} or more bottles ship free. We don’t promise an arrival date, so reorder while some is still left. If you change your mind, unopened bottles are refunded within {returnDays} days of delivery, and you keep them. Local details live on the [Round Rock page](/eye-drops/round-rock-tx) and the [Texas page](/eye-drops/state/texas), and the [Austin guide](/guides/dry-eye-relief-austin-tx) covers the city next door.`,
      },
      { h: 'When to see an eye doctor in Round Rock' },
      {
        p: `A drop eases everyday dryness; it doesn’t tell you why your eyes feel the way they do. The label sets the line: {stopUse} Sudden pain, blurred vision that won’t clear, light sensitivity or one eye much worse than the other belong with an eye doctor. [Eye symptoms that need a doctor](/guides/eye-symptoms-that-need-a-doctor) lists what to watch for.`,
      },
    ],
    faq: [
      {
        q: 'Why are my eyes dry in Round Rock when it’s so humid?',
        a: `Most of a Round Rock summer is spent in air-conditioned rooms and cars, and cooling equipment removes water from the air. Austin’s afternoon humidity also drops to about 49 percent in August in NOAA’s table, so the outdoor air isn’t as damp as the mornings suggest.`,
      },
      {
        q: 'How hot does Round Rock get in the summer?',
        a: `NOAA’s 1991 to 2020 normals for Georgetown Lake, the station just north of Round Rock, show normal highs of 95.9°F in July and 96.8°F in August, with June and September both at or above 90°F.`,
      },
      {
        q: 'Does it snow in Round Rock, Texas?',
        a: `Normal snowfall at Georgetown Lake is 0.0 inches in every month in NOAA’s 1991 to 2020 normals. January’s normal low there is 36.2°F, so cold snaps happen, but measurable snow isn’t part of a normal year.`,
      },
      {
        q: 'Can I get Quell eye drops delivered in Round Rock?',
        a: `Yes. Quell ships from Brentwood, Tennessee, to Round Rock and the rest of Williamson County, and checkout works as a guest. No delivery date is promised, so order before your bottle runs out.`,
      },
    ],
  },
  /*
   * Sources fetched 2026-12-04 for dry-eye-relief-davenport-ia:
   * - NOAA ACIS StnData (data.rcc-acis.org), 1991-2020 monthly normals for
   *   DAVENPORT MUNICIPAL AP, IA (USW00094982, elev 746 ft), raw JSON in
   *   .daily-job/acis1204/USW00094982.json and .daily-job/b1204/USW00094982-extra.json
   *   (normal highs Jan 29.9, Feb 34.4, Dec 35.1, Mar 48.3, Apr 61.4, Jul 83.8 F;
   *   normal lows Jan 14.0, Feb 18.1, Dec 20.1 F; precip May 4.82 wettest,
   *   Jan 1.14 driest, annual sum 36.17 in; snowfall missing, left out)
   * - https://www.ncei.noaa.gov/sites/default/files/2024-11/relhum23.txt
   *   (MOLINE, IL, morning/afternoon: Apr 78/53, May 80/53, Jan 77/68, Dec 80/69,
   *   Aug 89/59)
   * - https://www.ncei.noaa.gov/sites/default/files/2024-11/wndspd23.txt
   *   (MOLINE: April highest month, March next, August lowest; compared only)
   * - https://davenportiowa.com/government/departments/parks_recreation/recreation_trails
   *   (Davenport's 11.3-mile section of the Mississippi River Trail parallels the river)
   * - https://davenportiowa.com/government/departments/parks_recreation/locations/le_claire_park_and_bandshell
   *   (LeClaire Park, 7 acres, panoramic river view, band shell, trail access)
   */
  {
    slug: 'dry-eye-relief-davenport-ia',
    title: 'Dry eye relief in Davenport, Iowa',
    description:
      'Davenport’s January highs average 29.9°F, so the furnace runs for months, and April brings the Quad Cities’ windiest weather. Dry eye relief by season.',
    category: 'local',
    addedOn: '2026-12-04',
    body: [
      {
        p: `Dry eye relief in Davenport is mostly a heating-season job. NOAA’s normals for Davenport Municipal Airport put January’s high at 29.9°F, so furnaces run from late fall into March, drying indoor air while the outdoor air stays damp. Add a humidifier, keep heat registers off your face, wear sunglasses in the spring wind off the river, and use a lubricating drop as its label directs. See an eye doctor for pain or vision changes.`,
      },
      { h: 'Davenport’s climate by the numbers' },
      {
        p: `Davenport Municipal Airport, on the north side of the city at 746 feet, is the station behind these NOAA 1991 to 2020 normals:`,
      },
      {
        list: [
          `Normal highs of 29.9°F in January, 34.4°F in February and 35.1°F in December.`,
          `Normal lows of 14.0°F in January and 20.1°F in December.`,
          `July is the warmest month, with a normal high of 83.8°F.`,
          `About 36 inches of precipitation in a normal year, wettest in May (4.82 inches) and June (4.73), driest in January (1.14).`,
        ],
      },
      {
        p: `The airport’s snowfall normal is missing from the record, so we leave it out rather than guess. Humidity comes from Moline, Illinois, just across the Mississippi in the Quad Cities, which has its own series in NOAA’s relative humidity normals.`,
      },
      { h: 'The furnace months: December through February' },
      {
        p: `Outdoors, a Quad Cities winter is humid. Moline’s afternoon relative humidity averages 68 percent in January and 69 percent in December, with mornings near 80. The dryness you feel in your eyes comes from what happens when that cold air gets heated. Air at 14°F holds very little water, and warming it to 70°F inside a house drops its relative humidity sharply, even though no water was removed. Forced-air heat then blows that dry air across the room for hours.`,
      },
      {
        list: [
          `Run a cool-mist or warm-mist humidifier in the bedroom, and clean it as its manual says.`,
          `Close or redirect the register nearest your bed or favorite chair.`,
          `Lower the thermostat a few degrees at night; the furnace cycles less often.`,
          `In the car, send the defroster to the windshield and the heat to the floor, not the dash vents.`,
          `Indoors at a laptop, look away and blink fully at regular intervals.`,
        ],
      },
      {
        p: `Our guide to [winter heating and dry eyes](/guides/winter-heating-and-dry-eyes) goes further into furnaces, heat pumps and space heaters.`,
      },
      { h: 'Spring wind off the Mississippi' },
      {
        p: `As the heat shuts off, the wind picks up. NOAA’s wind table for Moline shows April as the windiest month of the year, with March close behind, and August the calmest. April and May are also when afternoons turn driest outdoors, at 53 percent relative humidity in both months. A gusty, dry afternoon in April is a different problem from a stuffy January living room, but it reaches the tear film the same way: faster evaporation.`,
      },
      {
        p: `The City of Davenport describes its 11.3-mile section of the Mississippi River Trail as running parallel to the river, with LeClaire Park downtown, a 7-acre park with a river view and a band shell, as one of its main entry points. A spring walk or ride along that stretch puts open water, wind and sun glare in front of your eyes together. Wraparound sunglasses, a brimmed cap, and a few slow, complete blinks whenever you stop all help. [How to protect your eyes from cold wind](/guides/how-to-protect-your-eyes-from-cold-wind) has more on eyewear.`,
      },
      { h: 'Summer: humid outside, cooled inside' },
      {
        p: `By July and August, Moline’s mornings average 85 and 89 percent relative humidity, and afternoons sit in the high 50s. Most people’s eyes are comfortable outdoors then. The exception is air conditioning, which dries indoor air and pushes it through vents just as the furnace did in winter. The same habits carry over: vents away from the face and breaks from the screen.`,
      },
      { h: 'Quell’s label, in its own words' },
      {
        p: `Quell is a lubricating eye drop designed to reinforce the tear film’s oil layer to help reduce moisture loss. On the Drug Facts panel, the Uses read: {uses}. The directions are a single line: {directions}. The panel also asks: {tip}.`,
      },
      {
        p: `Its caution line reads: {warnings}. The storage line reads: {storage}. That range matters in a Davenport January, when a bottle left in a parked car on a 14°F night will sit far below it. Carry the bottle in an inside pocket and bring it in with you. [Can eye drops freeze in a cold car?](/guides/can-eye-drops-freeze-in-a-cold-car) explains more, and the full panel is on the [Drug Facts page](/drug-facts).`,
      },
      { h: 'Ordering Quell to Davenport' },
      {
        p: `We ship from Brentwood, Tennessee, to Davenport, Bettendorf and anywhere else in the US. You can check out as a guest, standard shipping is {shipping}, and orders of {freeBottles} bottles or more ship free. No delivery date is promised, so place a reorder while there’s still some in the bottle. Changed your mind? Unopened bottles are refunded within {returnDays} days of delivery, with nothing to send back. See the [Davenport page](/eye-drops/davenport-ia) and the [Iowa page](/eye-drops/state/iowa), or read [Dry eye relief in Dubuque](/guides/dry-eye-relief-dubuque-ia) for a river town further north.`,
      },
      { h: 'When dryness needs an eye doctor' },
      {
        p: `Drops are for everyday dryness. The label draws the line where they stop: {stopUse} Pain, vision that stays blurry after blinking, strong light sensitivity, or dryness that keeps returning through every season deserve a visit to an eye doctor. [Eye symptoms that need a doctor](/guides/eye-symptoms-that-need-a-doctor) walks through the signs.`,
      },
    ],
    faq: [
      {
        q: 'Why do my eyes get so dry in Davenport in the winter?',
        a: `Davenport’s normal January high is 29.9°F, so homes are heated for months. Heating cold outdoor air lowers its relative humidity sharply, and forced-air vents move that dry air across your eyes.`,
      },
      {
        q: 'Is Davenport windy in the spring?',
        a: `Yes. NOAA’s wind normals for Moline, across the river, make April the windiest month and March the next windiest, while August is the calmest.`,
      },
      {
        q: 'How cold does it get in Davenport, Iowa?',
        a: `NOAA’s 1991 to 2020 normals for Davenport Municipal Airport give January a normal high of 29.9°F and a normal low of 14.0°F, the coldest month of the year.`,
      },
      {
        q: 'Does Quell ship to Davenport and the Quad Cities?',
        a: `Yes. Quell ships from Brentwood, Tennessee, to Davenport, Bettendorf and the Illinois side of the Quad Cities, with guest checkout. No arrival date is promised, so order ahead.`,
      },
    ],
  },
  /*
   * Sources fetched 2026-12-04 for dry-eye-relief-mesa-az:
   * - NOAA ACIS StnData (data.rcc-acis.org), 1991-2020 monthly normals for
   *   EAST MESA, AZ (USC00022782, elev 1,518 ft), raw JSON in
   *   .daily-job/acis1204/USC00022782.json and .daily-job/b1204/USC00022782-extra.json
   *   (normal highs Jun 104.1, Jul 105.9, Aug 104.6, Sep 100.2, Jan 67.5, Dec 66.1 F;
   *   normal lows Jul 78.9, Jan 41.0, Dec 40.1 F; precip Jun 0.05, May 0.16,
   *   Apr 0.36, Feb 1.46 wettest, annual sum 10.76 in; snowfall missing, left out)
   * - https://www.ncei.noaa.gov/sites/default/files/2024-11/relhum23.txt
   *   (PHOENIX, AZ, morning/afternoon: Jun 28/12, May 32/13, Apr 39/16,
   *   Jul 42/21, Aug 47/24, Dec 59/34, Jan 60/33)
   * - https://www.ncei.noaa.gov/sites/default/files/2024-11/wndspd23.txt
   *   (PHOENIX: July highest month, April and May next, December lowest; compared only)
   * - https://www.maricopacountyparks.net/park-locator/usery-mountain-regional-park/
   *   (3939 N. Usery Pass Rd., Mesa; 3,648 acres; 2,840-foot elevation; Wind Cave
   *   Trail the most popular feature; next to Tonto National Forest)
   */
  {
    slug: 'dry-eye-relief-mesa-az',
    title: 'Dry eye relief in Mesa, Arizona',
    description:
      'June afternoons near Mesa average 12 percent humidity and highs pass 104°F. NOAA’s numbers for the East Valley and everyday steps for dry eye relief.',
    category: 'local',
    addedOn: '2026-12-04',
    body: [
      {
        p: `Dry eye relief in Mesa means planning around very dry air for much of the year. NOAA’s normals put June afternoons in nearby Phoenix at 12 percent relative humidity, and East Mesa’s June high at 104.1°F. Keep air conditioning off your face, wear wraparound sunglasses outdoors, take screen breaks, and use a lubricating drop exactly as its label directs. See an eye doctor for pain or changing vision.`,
      },
      { h: 'Mesa weather by the numbers' },
      {
        p: `The NOAA 1991 to 2020 normals used here come from the East Mesa station, at 1,518 feet on the east side of the city. Its monthly table:`,
      },
      {
        list: [
          `Normal highs of 104.1°F in June, 105.9°F in July and 104.6°F in August, still 100.2°F in September.`,
          `Even July nights stay warm, with a normal low of 78.9°F.`,
          `Winter highs are mild: 67.5°F in January and 66.1°F in December, with normal lows near 40°F.`,
          `Under 11 inches of precipitation in a normal year. June averages 0.05 inches and May 0.16, while February is the wettest month at 1.46.`,
        ],
      },
      {
        p: `East Mesa’s snowfall normal is missing, so it isn’t quoted here. The humidity figures come from Phoenix, the nearest station in NOAA’s relative humidity normals.`,
      },
      { h: 'Why May and June are the hardest months' },
      {
        p: `In Phoenix’s humidity table, afternoons fall to 16 percent in April, 13 percent in May and 12 percent in June. Even the mornings in June average only 28 percent. Air that dry pulls water from any exposed surface quickly, and the tear film is one of them. Blinking spreads a fresh layer across the eye, and the oily outer layer slows evaporation between blinks, but at 12 percent the gap between blinks matters more than it does in a damp climate.`,
      },
      {
        list: [
          `Do outdoor chores, dog walks and runs at first light, when humidity is at its daily high and temperatures are lowest.`,
          `Wear wraparound sunglasses; ordinary frames leave the sides open to hot, moving air.`,
          `In the car, aim the vents low; a Mesa commute in June means the AC runs from the moment the engine starts.`,
          `Indoors, keep the ceiling fan on its lowest setting or off while you read or watch TV.`,
          `Remember to blink fully during screen work; half-blinks leave the lower part of the eye uncovered.`,
        ],
      },
      { h: 'The monsoon months' },
      {
        p: `July and August bring the year’s second rainy stretch. East Mesa’s normal precipitation jumps from 0.05 inches in June to 1.18 in July and 1.29 in August, and Phoenix’s afternoon humidity rises to 21 and 24 percent. NOAA’s wind normals for Phoenix also make July the windiest month of the year. Storm outflow brings gusts and blowing dust, so close car windows and wear eyewear if you’re caught outside. If grit gets in your eye and doesn’t rinse out with blinking, an eye doctor or urgent care should look at it.`,
      },
      { h: 'Winter in Mesa and the hiking season' },
      {
        p: `From November through March, East Mesa’s normal highs run from about 66 to 77 degrees, and the outdoor calendar fills up. Maricopa County Parks describes Usery Mountain Regional Park, on Usery Pass Road in Mesa, as a 3,648-acre park beside the Tonto National Forest, with views from about 2,840 feet and the Wind Cave Trail as its most popular feature. A climb in the sun on a dry winter afternoon (Phoenix’s January afternoons average 33 percent humidity) still dries the eyes, and so does the breeze along an open ridge. Pack sunglasses, start early, and carry a drop in your pack rather than leaving it in the car.`,
      },
      {
        p: `NOAA’s wind table lists December as Phoenix’s calmest month, so the winter dryness you feel is more often indoor heat on cool nights than wind. A small humidifier in the bedroom helps on those nights.`,
      },
      { h: 'Quell’s Drug Facts panel' },
      {
        p: `Quell is a lubricating eye drop designed to reinforce the tear film’s oil layer to help reduce moisture loss. Its Uses: {uses}. Directions: {directions}. One more line on handling: {tip}.`,
      },
      {
        p: `The panel’s caution reads: {warnings}. The storage line matters a great deal in Mesa: {storage}. A closed car in a parking lot in June can get far hotter than that upper limit, so the bottle belongs in your bag, not the glove box. [Dry eyes in Phoenix](/guides/dry-eyes-in-phoenix) and [Dry eye relief in Scottsdale](/guides/dry-eye-relief-scottsdale-az) cover the rest of the Valley.`,
      },
      { h: 'Ordering Quell in Mesa' },
      {
        p: `Quell ships from Brentwood, Tennessee, to Mesa, Gilbert, Apache Junction and every other US address. Guest checkout is the default, shipping is {shipping}, and {freeBottles} or more bottles ship free. Since no delivery date is promised, reorder early, especially before summer. Unopened bottles can be refunded within {returnDays} days of delivery if you change your mind, and you don’t send them back. The [Mesa page](/eye-drops/mesa-az) and the [Arizona page](/eye-drops/state/arizona) have the local details.`,
      },
      { h: 'When to see an eye doctor' },
      {
        p: `A lubricating drop is for ordinary dryness. The panel lists when to stop: {stopUse} Eye pain, vision that doesn’t clear, a scratch you can feel with every blink, or something stuck under the lid needs an eye doctor. See [Eye symptoms that need a doctor](/guides/eye-symptoms-that-need-a-doctor) for more.`,
      },
    ],
    faq: [
      {
        q: 'What month has the lowest humidity in Mesa, Arizona?',
        a: `June. NOAA’s relative humidity normals for Phoenix, the nearest station, show June afternoons at 12 percent and mornings at 28 percent, with May close behind at 13 percent in the afternoon.`,
      },
      {
        q: 'How hot is Mesa in July?',
        a: `NOAA’s 1991 to 2020 normals for the East Mesa station put July’s normal high at 105.9°F and its normal low at 78.9°F, the warmest month of the year there.`,
      },
      {
        q: 'Where should I keep eye drops in the Arizona heat?',
        a: `With you, indoors or in a bag, never in a parked car. The label’s storage line reads: {storage}. A closed car in a Mesa summer can pass the upper end of that range quickly.`,
      },
      {
        q: 'Does Quell deliver to Mesa, AZ?',
        a: `Yes. Quell ships from Brentwood, Tennessee, to Mesa and the rest of the East Valley, and guest checkout needs no account. No arrival date is promised, so order before you run low.`,
      },
    ],
  },
  {
    slug: 'dry-eyes-for-blacksmiths',
    title: 'Dry eyes for blacksmiths and forge work',
    description:
      'Forge heat on your face, long stares at glowing steel, smoke and flying scale. How blacksmiths can keep their eyes comfortable through a day at the anvil.',
    category: 'using',
    addedOn: '2026-12-04',
    body: [
      {
        p: `Blacksmiths get dry eyes because the forge throws radiant heat straight at the face, and judging steel by its color means staring into the fire without blinking. Smoke, scale and a cold shop between heats add to it. Wear eye protection, step back from the fire between heats, blink fully while you watch the color, keep fans off your face, and use a lubricating drop as its label directs.`,
      },
      { h: 'Why the forge dries your eyes' },
      {
        p: `The tear film is thin: an oily outer layer over a watery middle and a mucus layer against the eye. The oil slows evaporation, but it can only do so much when a fire a couple of feet away is warming the surface of your eyes and the air in front of them. Hot, dry air takes water from the tear film quickly, and the forge creates exactly that air every time you lean in to check a bar.`,
      },
      {
        p: `Blinking is what rebuilds the film, and forge work discourages it. You’re watching a piece of steel climb from dull red to orange to yellow, waiting for the moment it’s ready to move to the anvil. A blink at the wrong time feels like losing the moment, so most smiths hold their eyes open far longer than they would at a desk.`,
      },
      { h: 'Reading the color without staring' },
      {
        p: `Many smiths keep the shop dim near the forge so they can read heat colors accurately, and that habit has a side effect: the brightest thing in the room is the fire, and your eyes lock onto it. A few changes keep the color reading while giving your eyes a break:`,
      },
      {
        list: [
          `Glance at the bar, then look away at a darker wall for a second or two, then back. The color won’t change that fast at most stages.`,
          `Make a habit of one full, slow blink every time you turn the piece in the fire.`,
          `Stand to the side of the forge mouth instead of directly in front of it, so the heat reaches you at an angle.`,
          `Use tongs long enough that your face stays back while you rotate the work.`,
        ],
      },
      { h: 'Coal smoke, propane and the hood' },
      {
        p: `A coal forge produces smoke when it’s lit and whenever fresh coal is added, and green coal coking at the edges gives off more. A propane forge runs cleaner, but it blasts hot air out of its opening. Either way, the air near your face is hotter and drier than the rest of the shop. A hood and flue that draw well carry smoke up and away; a weak draft leaves it hanging at eye height, where it stings. If smoke keeps rolling into your face, the draft is the first thing to look at, and [eye drops for smoke irritation](/guides/eye-drops-for-smoke-irritation) explains what a lubricating drop can and can’t do there.`,
      },
      { h: 'Scale, sparks and something in the eye' },
      {
        p: `Hot steel sheds scale when it’s hammered, and wire brushing, grinding and the quench all throw small bits into the air. Eye protection matters for every one of those steps, and the habit is worth keeping even for a quick tap on the anvil. If something does land in your eye and blinking doesn’t clear it in a moment, don’t rub it and don’t try to dig it out. A fleck of metal in the eye is a job for an eye doctor or urgent care, and it’s worth going promptly rather than waiting to see if it settles.`,
      },
      {
        p: `Glasses and face shields also block some of the heat and dry air coming off the forge, which helps your tear film as well. Wipe them clean so you aren’t squinting through smudges and scale dust.`,
      },
      { h: 'Cold shop, hot fire' },
      {
        p: `Plenty of smiths work in an unheated barn or garage through the winter, relying on the forge for warmth. That means your back is in cold air while your face is in hot, dry air, and walking from the fire to the vise or the grinder swings you between the two all session. Cold outdoor air carries little moisture to begin with. A box fan aimed at you for summer cooling causes a similar problem by pushing dry air across your eyes all afternoon; aim it at your chest or back instead.`,
      },
      {
        p: `Compare that with other hot trades on our site: [glassblowers](/guides/dry-eyes-for-glassblowers) face a furnace and a glory hole for hours, [welders](/guides/dry-eyes-for-welders) work under a hood, and [farriers](/guides/dry-eyes-for-stable-hands-and-farriers) carry a portable forge to the barn. The smith’s version is shorter bursts of intense heat with long stares in between.`,
      },
      { h: 'A forge-day routine' },
      {
        list: [
          `Before lighting the forge, check that your eye protection is clean and on the bench, not in the truck.`,
          `Between heats, step out of the fire’s path and close your eyes for a few seconds.`,
          `Take a real break every hour or so, away from the forge, ideally outside in fresh air.`,
          `Keep the eye drop bottle on a shelf well away from the forge and the quench tank.`,
          `Wash your hands before using a drop; scale dust and soot on your fingers shouldn’t go near your eyes.`,
          `At the end of the day, give your eyes a rest before switching to a phone or a screen.`,
        ],
      },
      { h: 'Keeping the bottle away from the heat' },
      {
        p: `A shelf near a forge can get far warmer than the rest of the shop, and a winter shop can drop below freezing by morning. The label’s storage line reads: {storage}. That usually means the bottle goes home with you rather than living in the shop. Keep the cap on and the tip clean; the label also says: {tip}.`,
      },
      { h: 'What Quell’s label covers' },
      {
        p: `Quell is a lubricating eye drop designed to reinforce the tear film’s oil layer to help reduce moisture loss. The panel lists its Uses as: {uses}. {directions}. The caution line reads: {warnings}. The whole panel is on our [Drug Facts page](/drug-facts), and [prices are on the home page](/#buy).`,
      },
      {
        p: `If you wear contact lenses at the forge, or already use another eye drop, the label gives no directions for either. Ask your eye doctor or pharmacist how to fit Quell in.`,
      },
      { h: 'When to see an eye doctor' },
      {
        p: `Dryness from forge heat should ease once you’re away from the fire. The label lists when to stop: {stopUse} A burn near the eye, a spark or scale fleck that won’t blink out, or vision that changes after a shop day all need an eye doctor. Our list of [eye symptoms that need a doctor](/guides/eye-symptoms-that-need-a-doctor) has more.`,
      },
    ],
    faq: [
      {
        q: 'Why do my eyes burn after blacksmithing?',
        a: `The forge throws radiant heat and hot, dry air at your face while you hold your eyes open to read the steel’s color. That speeds evaporation from the tear film. Smoke from a coal fire adds sting. If burning comes with pain or vision changes, see an eye doctor.`,
      },
      {
        q: 'Do blacksmiths need eye protection?',
        a: `Yes. Hammering, brushing, grinding and quenching all throw scale and sparks, so eye protection matters at every step. Glasses or a face shield also block some of the forge’s heat from reaching your eyes.`,
      },
      {
        q: 'How do you look at a forge fire without drying your eyes?',
        a: `Glance at the steel, look away at a darker spot, and blink fully each time you turn the piece. Stand to the side of the forge opening and use long tongs so your face stays back from the heat.`,
      },
      {
        q: 'Can I keep eye drops in my blacksmith shop?',
        a: `Not near the forge. The label’s storage line reads: {storage}. A shelf by the fire or an unheated shop on a winter night can fall outside that, so carry the bottle home.`,
      },
    ],
  },
  {
    slug: 'dry-eyes-for-coffee-roasters',
    title: 'Dry eyes for coffee roasters',
    description:
      'Roaster heat, chaff, smoke at the end of a batch and long looks through the sight glass. How coffee roasters can keep their eyes comfortable on production days.',
    category: 'using',
    addedOn: '2026-12-04',
    body: [
      {
        p: `Coffee roasters get dry eyes from heat and moving air at the machine: a hot drum face, exhaust, smoke as batches darken, and chaff drifting off the cooling tray. Watching bean color through the sight glass cuts blinking too. Keep fans and exhaust off your face, blink fully as you pull the trier, wear eye protection when emptying chaff, and use a lubricating drop as its label directs.`,
      },
      { h: 'Why roasting is hard on the eyes' },
      {
        p: `A roaster is a heat source you stand in front of for hours. The drum face and the area around the burner warm the air at eye level, and the machine’s fan pulls air through the drum and out the exhaust, so the space around it is both hot and moving. Hot, moving air speeds evaporation from the tear film, the thin layer of oil, water and mucus that keeps the eye’s surface smooth. The roast cycle also repeats: charge, watch, drop, cool, and charge again, with your face back in front of the machine every few minutes.`,
      },
      { h: 'The sight glass and the trier' },
      {
        p: `Much of roasting is looking. You watch beans tumble through the sight glass, pull the trier to check color and smell, and listen for first crack while keeping an eye on the profile on screen. Each of those is a moment of concentration, and people blink much less when they concentrate. Pulling the trier also puts your face close to warm air coming out of the drum.`,
      },
      {
        list: [
          `Pull the trier and step back half a pace before you look at the beans.`,
          `Blink fully every time you slide the trier back in; it’s a natural cue that repeats through every batch.`,
          `Between checks, look away from the sight glass to the far side of the room for a few seconds.`,
          `Keep your face out of the direct path of the trier port while beans are in the drum.`,
        ],
      },
      { h: 'Smoke and the end of a batch' },
      {
        p: `Light roasts make relatively little visible smoke, but as a batch moves toward darker roast levels, smoke increases, and the moment you drop the beans into the cooling tray releases a burst of it. A well-drawing exhaust and good room ventilation carry it away. When smoke lingers at head height, your eyes tend to sting and water, then feel dry afterward. If that happens most days, the ventilation is worth a look with whoever maintains the roaster. [Eye drops for smoke irritation](/guides/eye-drops-for-smoke-irritation) explains where a lubricating drop fits in.`,
      },
      { h: 'Chaff, the cooling tray and cleanup' },
      {
        p: `Chaff is the papery skin that comes off coffee beans during roasting. It collects in the chaff can or cyclone, and some always drifts off the cooling tray while the stirring arms turn and air is pulled through the beans. Emptying the chaff collector, brushing out the tray and cleaning the exhaust path all put dry, flaky debris in the air right where you’re leaning in.`,
      },
      {
        list: [
          `Wear eye protection when emptying chaff or cleaning ducts, not just when grinding or doing maintenance.`,
          `Turn away for a moment when the batch drops and the cooling fan kicks on.`,
          `If a flake gets in your eye, blink and let tears carry it out; don’t rub.`,
          `Wash your hands after cleanup before you touch your face or an eye drop bottle.`,
        ],
      },
      {
        p: `A speck that won’t blink out, or an eye that keeps feeling scratched after it’s gone, should be checked by an eye doctor.`,
      },
      { h: 'Cupping sessions' },
      {
        p: `Cupping puts a row of hot bowls on a table, and you lean over each one to smell the grounds, break the crust and taste. That means your face spends a lot of time a few inches above hot coffee. The steam itself is moist, but the session runs long and the concentration is high, so blinking slows down. Stand up straight between bowls, take a short break between flights, and rest your eyes before writing notes or entering scores on a tablet.`,
      },
      { h: 'Holiday rush and long production days' },
      {
        p: `December often means holiday blends, gift boxes and wholesale orders, so many roasteries run more batches in a day than usual. Longer stretches at the machine mean longer time in hot air, plus more screen time at the end of the day for orders and labels. Plan breaks into the schedule the same way you plan batches, and step outside, or at least away from the roaster, for a few minutes between runs. In a cold building, the roaster may be the warmest spot in the room, which makes it tempting to stand closer than you need to.`,
      },
      {
        p: `If you also work behind the counter, [dry eyes for baristas](/guides/dry-eyes-for-baristas) covers steam wands, grinders and drive-thru windows. This page is about the production side.`,
      },
      { h: 'Using a drop around the roaster' },
      {
        p: `Quell is a lubricating eye drop designed to reinforce the tear film’s oil layer to help reduce moisture loss. Its label gives the Uses as: {uses}. {directions}. Clean hands first, and remember the label’s note: {tip}.`,
      },
      {
        p: `Keep the bottle away from the roaster, the afterburner and any warm shelf above them. The label’s storage line reads: {storage}. A locker, a desk drawer in the office area, or your bag across the room is a better place. The label’s caution reads: {warnings}. If you wear contact lenses or use other drops, the label doesn’t give directions for that, so ask your eye doctor or pharmacist. The full panel is on our [Drug Facts page](/drug-facts), and you can [order from the home page](/#buy).`,
      },
      { h: 'When to see an eye doctor' },
      {
        p: `Roasting-day dryness usually settles once you’re away from the machine. The label says when to stop: {stopUse} A burn near the eye, a chaff flake or bean fragment that won’t come out, or vision that stays blurry needs an eye doctor. See [eye symptoms that need a doctor](/guides/eye-symptoms-that-need-a-doctor).`,
      },
    ],
    faq: [
      {
        q: 'Why do my eyes get dry when roasting coffee?',
        a: `The roaster heats and moves the air in front of you, and smoke builds as batches get darker. Watching the sight glass and pulling the trier also slow your blinking, so the tear film evaporates faster than usual.`,
      },
      {
        q: 'Can coffee chaff get in your eyes?',
        a: `Yes. Chaff is light and dry, and it drifts off the cooling tray and out of the chaff collector during emptying. Wear eye protection for cleanup, blink rather than rub if a flake gets in, and see an eye doctor if it won’t come out.`,
      },
      {
        q: 'Is coffee roasting smoke bad for your eyes?',
        a: `Smoke at head height commonly makes eyes sting and water. Good exhaust and room ventilation carry it away. If irritation lasts after you’ve left the roastery, or comes with pain or vision changes, see an eye doctor.`,
      },
      {
        q: 'Where should a coffee roaster keep eye drops?',
        a: `Away from the roaster and the afterburner. The label’s storage line reads: {storage}. A desk drawer, a locker or a bag on the far side of the room keeps the bottle within that.`,
      },
    ],
  },
  {
    slug: 'dry-eyes-for-stained-glass-artists',
    title: 'Dry eyes for stained glass artists',
    description:
      'Light tables, fine cutting lines, the grinder, flux fumes from soldering. How stained glass artists can keep their eyes comfortable in long studio sessions.',
    category: 'using',
    addedOn: '2026-12-04',
    body: [
      {
        p: `Stained glass work dries the eyes because it’s hours of close, careful looking: scoring along a pattern line, fitting pieces over a light table, foiling and soldering seams. People blink less when they focus that hard, and solder fumes, a grinder and a studio heater add to it. Wear eye protection, pause between pieces, keep fans off your face, and use a lubricating drop as its label directs.`,
      },
      { h: 'Why glass work slows your blinking' },
      {
        p: `Each blink spreads a fresh tear film across the eye, and between blinks the film thins as it evaporates. When you’re guiding a cutter along a curve, or checking whether a piece sits right on its pattern line, you tend to hold your eyes open far longer than usual. The work also keeps your gaze angled down at a table, which is a position where people often blink only partway. Those half-blinks leave the lower part of the eye drier than the rest. [How blinking spreads tears](/guides/how-blinking-spreads-tears) explains why full blinks matter.`,
      },
      { h: 'The light table' },
      {
        p: `Working on a light box or light table means looking straight into a bright, even surface for long stretches, through colored or textured glass that can be hard to read. Bright light and concentration together make it easy to stare. Turning the light table off when you aren’t judging color, and working under ordinary room light for cutting and foiling, gives your eyes a rest. If the room around the light table is dim, raise the room lighting so the table isn’t the only bright thing in view.`,
      },
      { h: 'Cutting and grinding' },
      {
        p: `Scoring glass and breaking it along the score sends small chips and slivers off the edge, and grozing pliers nibble away more. A glass grinder smooths edges with a wet head, which throws a fine spray of water and glass. Eye protection belongs on your face for every one of these steps.`,
      },
      {
        list: [
          `Wear safety glasses for cutting, breaking, grozing and grinding.`,
          `Use the grinder’s face shield if it has one, in addition to your glasses.`,
          `Brush the bench clear with a bench brush, never with your hand or by blowing on it.`,
          `If a sliver gets in your eye, don’t rub. Blink gently, and if it doesn’t clear, see an eye doctor or urgent care.`,
        ],
      },
      { h: 'Foiling, soldering and flux fumes' },
      {
        p: `Copper-foil and lead-came work both end at the soldering iron. Heating flux and solder releases fumes that rise straight up from the seam into your face, which is right where you’re looking. A fume extractor or a small fan placed to draw the fumes sideways and away keeps them out of your eyes. Aim it across the work, not toward you, because a fan blowing at your face dries the tear film just as fast as the fumes irritate it. [Dry eyes when soldering](/guides/dry-eyes-when-soldering) goes further into fume control and the iron.`,
      },
      {
        p: `Patina and cleaning products used after soldering can splash, too. Glasses stay on through the finishing steps, and a splash in the eye calls for a thorough rinse with clean water and a call to a doctor or Poison Control with the product’s label in hand.`,
      },
      { h: 'Studio air through the year' },
      {
        p: `Many glass studios are in garages, basements or spare rooms, and those spaces often rely on a space heater in winter or a fan in summer. Both move dry air. Point a heater at your legs, not your face, and keep a fan low and to the side. A small humidifier in a closed studio in winter makes the air easier on your eyes. Our guide to [dry eyes from a space heater](/guides/dry-eyes-from-a-space-heater) covers placement.`,
      },
      { h: 'A session routine for the bench' },
      {
        list: [
          `Finish a piece, then look across the room at something distant for a few seconds before starting the next.`,
          `Make a full, deliberate blink part of each break in the score.`,
          `Every hour or so, stand up, step away from the bench and rest your eyes.`,
          `Use a magnifier or reading glasses for fine foiling rather than leaning in and squinting.`,
          `Keep the eye drop bottle in a clean drawer, away from flux, solder dust and the hot iron’s stand.`,
          `Wash your hands before touching your eyes or the bottle; flux and lead residue should never reach your face.`,
        ],
      },
      { h: 'Using a lubricating drop in the studio' },
      {
        p: `Quell is a lubricating eye drop designed to reinforce the tear film’s oil layer to help reduce moisture loss. The panel’s Uses read: {uses}. {directions}. The panel also says: {tip}, which matters on a bench covered in glass dust.`,
      },
      {
        p: `The storage line reads: {storage}. An unheated garage studio in winter, or a shelf near a kiln if you also fuse glass, can fall outside that range. The caution line reads: {warnings}. If you wear contact lenses, the label gives no directions for them, so ask your eye doctor or pharmacist. The full panel is on our [Drug Facts page](/drug-facts), and you can [see prices and order](/#buy) there too. For a related craft, see [dry eyes for glassblowers](/guides/dry-eyes-for-glassblowers).`,
      },
      { h: 'When to see an eye doctor' },
      {
        p: `A drop is for ordinary dryness, not for glass in the eye or a chemical splash. The label is direct: {stopUse} A sliver that won’t blink out, pain after a splash, or vision changes after a session all belong with an eye doctor. Our [eye symptoms that need a doctor](/guides/eye-symptoms-that-need-a-doctor) page lists more.`,
      },
    ],
    faq: [
      {
        q: 'Why do my eyes get tired doing stained glass?',
        a: `Scoring, fitting pieces over a light table and soldering seams all hold your gaze in one spot, and people blink less when they focus closely. Fewer blinks let the tear film thin out, which leaves eyes feeling dry and tired.`,
      },
      {
        q: 'Do you need safety glasses for stained glass?',
        a: `Yes. Cutting, breaking, grozing and grinding all throw small chips of glass, and patina and cleaners can splash. Keep safety glasses on through every step, including finishing.`,
      },
      {
        q: 'Can soldering flux fumes irritate your eyes?',
        a: `Flux fumes rise straight from the seam toward your face and commonly sting the eyes. A fume extractor or a fan drawing fumes sideways, away from you, keeps them out of your line of sight.`,
      },
      {
        q: 'How often should I rest my eyes during stained glass work?',
        a: `A short look across the room after each piece and a real break away from the bench every hour or so suits most sessions. Add a full, deliberate blink each time you pause.`,
      },
    ],
  },
  {
    slug: 'dry-eyes-for-coin-collectors',
    title: 'Dry eyes for coin collectors',
    description:
      'Loupes, angled lamps, roll searching and long days on a coin show floor. How collectors can keep their eyes comfortable while reading dates and mint marks.',
    category: 'using',
    addedOn: '2026-12-04',
    body: [
      {
        p: `Coin collecting dries the eyes because reading a worn date or a tiny mint mark means holding perfectly still under a bright lamp, often through a loupe, and barely blinking. Long sorting sessions, coin show halls and auction photos on screens add more hours of staring. Light the coin from the side without heat in your face, rest your eyes between coins, blink fully, and use a lubricating drop as its label directs.`,
      },
      { h: 'Why looking at coins is so hard on the eyes' },
      {
        p: `Grading and attributing coins is detail work on a very small object. You’re tilting a coin to catch the light across its fields, hunting for a doubled letter, a repunched mint mark or a hairline scratch, and the whole time your eyes are locked in one spot. Concentration like that cuts the blink rate sharply. Each blink normally lays down a fresh tear film of oil, water and mucus; when blinks are few and far apart, that film thins and the eye surface starts to feel gritty or tired.`,
      },
      { h: 'Loupes, magnifiers and the coin in your hand' },
      {
        p: `A loupe brings the coin close enough to see detail, but it also narrows your attention to a tiny circle. The [jewelers and watchmakers guide](/guides/dry-eyes-for-jewelers-and-watchmakers) covers loupe habits at a bench. Collectors handle things a little differently because the coin moves, not the tool:`,
      },
      {
        list: [
          `Hold the coin by its edges and bring it up to a comfortable distance instead of leaning down over the table.`,
          `Set the loupe down between coins and look across the room for a few seconds before the next one.`,
          `Use a lower-power glass for the first pass and save the strongest one for the spots that need it.`,
          `A stand magnifier or a headband magnifier lets you keep both eyes working together for longer sorting sessions.`,
          `If you wear reading glasses, make sure your prescription is current; straining to focus makes people stare harder.`,
        ],
      },
      { h: 'Lamps, angles and heat' },
      {
        p: `Collectors often use a single strong lamp to the side so the light rakes across the surface and shows luster, wear and small marks. That angle is right for the coin, but if the lamp is an older halogen or incandescent bulb close to your head, it also warms the air beside your face and dries the tear film. A cool-running LED lamp gives the same angle without the heat. Keep the lamp head below eye level and pointed at the coin, never toward you, and avoid working with your face directly above the bulb.`,
      },
      { h: 'Searching rolls and bulk lots' },
      {
        p: `Searching rolls from the bank, sorting a jar of wheat cents, or working through a bulk lot means hundreds of coins in one sitting, each one a short, intense look. It’s the sort of session where an hour slips by without a real blink. Break it into sets:`,
      },
      {
        list: [
          `Sort in batches of one roll or one tray, then stand up and rest your eyes before the next.`,
          `Use the moment you flip a coin to check the reverse as a cue for one full blink.`,
          `Keep a fan or heater aimed away from the table; moving air across the face dries the eyes faster.`,
          `Work at a table where the main room light is on, not in a dark room with only the lamp.`,
        ],
      },
      { h: 'Coin shows and convention halls' },
      {
        p: `A coin show packs a bourse floor with dealer tables, bright overhead lights and steady ventilation, and a collector can spend most of a day walking the aisles and bending over cases. Convention hall air is often dry, especially in winter, and looking through glass display cases under bright lights brings on the same unblinking stare as the lamp at home. Take a break off the floor every hour or two, carry your eye drop bottle in a bag rather than a coat left in a cold car, and step away from the tables before you look at another coin through a loupe. [Dry eyes at a trade show or convention](/guides/dry-eyes-at-a-trade-show-or-convention) has more on long days in exhibit halls.`,
      },
      { h: 'Online auctions and coin photos' },
      {
        p: `Much buying now happens on screens: zooming into high-resolution photos of obverse and reverse, comparing listings and watching auction clocks run down. Screens reduce blinking on their own, and an auction finish adds the pressure of not looking away. Set the screen a little below eye level, enlarge the photo instead of leaning in, and give your eyes a rest before the final minutes of a lot you care about. [Screens and your tear film](/guides/screens-and-your-tear-film) explains why screens and dry eyes go together.`,
      },
      { h: 'Using a drop at the coin table' },
      {
        p: `Quell is a lubricating eye drop designed to reinforce the tear film’s oil layer to help reduce moisture loss. The panel’s Uses: {uses}. Directions: {directions}. Collectors already know not to touch a coin’s surface; the label asks the same of the dropper: {tip}.`,
      },
      {
        p: `Wash your hands before using a drop, since handling old coins leaves dirt and residue on your fingers, and keep the bottle off the table so a drip never lands on a coin. The storage line reads: {storage}. The label also includes this caution: {warnings}. The full panel is on the [Drug Facts page](/drug-facts), and you can [order Quell here](/#buy).`,
      },
      { h: 'When to see an eye doctor' },
      {
        p: `Tired eyes after a long sorting session usually settle with rest. The label says when to stop using the drop: {stopUse} If close work has become harder over time, if your vision blurs and stays that way, or if one eye bothers you more than the other, an eye exam is the next step. See [eye symptoms that need a doctor](/guides/eye-symptoms-that-need-a-doctor) for more.`,
      },
    ],
    faq: [
      {
        q: 'Why do my eyes hurt after looking at coins?',
        a: `Reading small details on a coin holds your eyes in one spot, often under a bright lamp, and you blink much less while concentrating. The tear film thins between blinks, so eyes feel dry and tired after a long session.`,
      },
      {
        q: 'What lamp should I use to look at coins without straining my eyes?',
        a: `A lamp to one side lets light rake across the coin, and a cool-running LED bulb gives that angle without warming the air near your face. Keep the room lights on too, so the lamp isn’t the only bright spot.`,
      },
      {
        q: 'How do I keep my eyes from getting tired at a coin show?',
        a: `Take a break off the bourse floor every hour or two, rest your eyes before using a loupe at the next table, and carry eye drops in a bag rather than leaving them in a cold car.`,
      },
      {
        q: 'Can I use eye drops while handling coins?',
        a: `Yes, with clean hands and the bottle kept away from the coins. Wash after handling old coins, use the drop as the label directs, and set the bottle down off the table.`,
      },
    ],
  },
  /*
   * Sources fetched 2026-12-04 for dry-eyes-at-a-three-kings-day-celebration:
   * - https://americanart.si.edu/node/1049 (Smithsonian American Art Museum,
   *   "In This Case: Los Reyes Magos": January 6 is the main gift-giving holiday
   *   in Spanish-speaking countries; on the night of January 5 children leave
   *   grass for the camels and a drink for the kings; traditions include parades,
   *   family gatherings and rosca de reyes with figurines hidden inside)
   * - El Museo del Barrio, New York: annual Three Kings Day parade and
   *   celebration in East Harlem (elmuseo.org listing seen in search results;
   *   the page itself returned 403, so no date or route is quoted)
   */
  {
    slug: 'dry-eyes-at-a-three-kings-day-celebration',
    title: 'Dry eyes at a Three Kings Day celebration',
    description:
      'A January 6 parade in the cold, a warm kitchen full of family, late nights and travel. Ways to keep your eyes comfortable through Three Kings Day.',
    category: 'seasonal',
    addedOn: '2026-12-04',
    body: [
      {
        p: `Three Kings Day, January 6, often means standing in cold wind at a parade, then gathering in a warm, crowded home to share rosca de reyes. Cold outdoor air and indoor heat both dry the tear film, and holiday travel adds more. Wear sunglasses at the parade, sit away from heater vents, blink fully during long visits, and use a lubricating drop as its label directs.`,
      },
      { h: 'When is Three Kings Day?' },
      {
        p: `Three Kings Day, or Día de los Reyes, falls on January 6. In 2027 that’s a Wednesday. The Smithsonian American Art Museum describes it as the main gift-giving holiday in Spanish-speaking countries, with traditions that vary from place to place: parades, family gatherings, and rosca de reyes, a ring-shaped cake with small figurines hidden inside. On the night of January 5, the museum notes, children leave out grass for the kings’ camels and something to drink for the kings.`,
      },
      {
        p: `In the United States, celebrations range from a quiet evening at home to community parades. In New York, El Museo del Barrio has long held a Three Kings Day parade and celebration in East Harlem. Whatever form yours takes, the eye-care side is about the same few things: cold air outside, warm dry air inside, late nights and travel.`,
      },
      { h: 'At a January parade' },
      {
        p: `A parade route in January means standing still in winter air for an hour or more, often with a breeze funneling down the street. Cold air carries little moisture, wind speeds evaporation from the eyes, and low winter sun can glare off windows and wet pavement.`,
      },
      {
        list: [
          `Wear wraparound sunglasses, even on a cloudy morning; they block wind as well as glare.`,
          `Stand with your back to the wind, or find a spot beside a building that breaks it.`,
          `Pull a scarf up over your nose and cheeks so your breath warms the air around your face.`,
          `Blink fully every so often, especially while children are watching the kings go by and you’re watching the children.`,
          `Keep your eye drop bottle in an inside pocket so it stays at body temperature, not in a stroller basket or a cold car.`,
        ],
      },
      {
        p: `[Dry eyes walking in a Christmas parade](/guides/dry-eyes-walking-in-a-christmas-parade) has more for anyone marching or riding in the procession rather than watching.`,
      },
      { h: 'A warm house full of family' },
      {
        p: `After the cold comes the opposite. A home full of relatives, with the heat turned up and an oven running for dinner and the rosca, has warm, dry air that moves every time the furnace kicks on. Sitting near a heat register or a space heater for a long visit dries the eyes steadily, and so does a kitchen where you’re leaning over a hot oven to check on the baking.`,
      },
      {
        list: [
          `Choose a seat away from heat registers, space heaters and the oven door.`,
          `If you’re hosting, run a humidifier in the main room for a day or two before guests arrive.`,
          `Step back from the oven when you open it, and let the first rush of hot air pass before you look in.`,
          `Crack a window in a crowded room for a few minutes if it feels stuffy.`,
        ],
      },
      { h: 'Gifts, games and screens' },
      {
        p: `If your family exchanges gifts on January 6, the morning may include new phones, tablets and video games. Children and adults alike blink less while focused on a screen. A gentle rule for the day helps everyone: look up from the screen every so often, and take breaks between rounds of a new game. Photos and video calls with relatives far away add more screen time; hold the phone a little below eye level so your eyes aren’t opened wide.`,
      },
      { h: 'Traveling to be with family' },
      {
        p: `Three Kings Day falls right after the long holiday stretch, and many people drive or fly to be with family for it. Car heaters blowing at the face and dry cabin air on a plane both dry the eyes. Point car vents toward your feet and chest, and on a flight, close the overhead air nozzle or turn it away. Our [winter road trip guide](/guides/eye-drops-for-a-winter-road-trip) and [traveling with eye drops](/guides/traveling-with-eye-drops) cover packing a bottle.`,
      },
      { h: 'What the Quell label says' },
      {
        p: `Quell is a lubricating eye drop designed to reinforce the tear film’s oil layer to help reduce moisture loss. Its Uses read: {uses}. {directions}. The label adds: {tip}.`,
      },
      {
        p: `The caution line reads: {warnings}. The storage line reads: {storage}. A bottle in a coat left in a cold car during a parade, or on a windowsill above a heater, can fall outside that range. If a child in your family has dry eyes, the label gives no directions for children, so ask an eye doctor or pharmacist. The full panel is on our [Drug Facts page](/drug-facts).`,
      },
      { h: 'Ordering before the holiday' },
      {
        p: `Quell ships from Brentwood, Tennessee, to addresses across the US, and no delivery date is promised, so order well before January if you’d like a bottle for the celebration or to give as a gift. Checkout is as a guest, and if you change your mind, unopened bottles can be refunded within {returnDays} days of delivery. You can [see prices and order](/#buy) on the home page.`,
      },
      { h: 'When to see an eye doctor' },
      {
        p: `Holiday dryness usually eases once you’re home and rested. The label lists when to stop using the drop: {stopUse} Eye pain, blurred vision that doesn’t clear, or sensitivity to light that lingers after the celebration should be checked by an eye doctor. Our [eye symptoms that need a doctor](/guides/eye-symptoms-that-need-a-doctor) page has more.`,
      },
    ],
    faq: [
      {
        q: 'What day is Three Kings Day in 2027?',
        a: `Three Kings Day, Día de los Reyes, is January 6, which falls on a Wednesday in 2027. Many families also mark the night of January 5, when children leave out grass for the kings’ camels.`,
      },
      {
        q: 'How do I keep my eyes from drying out at a Three Kings Day parade?',
        a: `Wear wraparound sunglasses, stand out of the wind, pull a scarf up over your cheeks and blink fully now and then. Keep your eye drops in an inside pocket so they stay warm.`,
      },
      {
        q: 'Why do my eyes feel dry at big family gatherings in winter?',
        a: `A heated house full of guests, with the oven running, has warm, dry air that moves each time the heat comes on. Sitting near a vent or heater for hours dries the tear film steadily.`,
      },
      {
        q: 'Can eye drops be a Three Kings Day gift?',
        a: `For someone who already uses eye drops and has mentioned dry eyes, a bottle can be a practical gift alongside other presents. Order early, since no delivery date is promised, and tuck it in beside a card or a few sweets.`,
      },
    ],
  },
  {
    slug: 'dry-eyes-from-a-pellet-stove',
    title: 'Dry eyes from a pellet stove',
    description:
      'A pellet stove’s blower pushes warm, dry air across the room, and cleaning the burn pot stirs up fine ash. How to keep your eyes comfortable all winter.',
    category: 'seasonal',
    addedOn: '2026-12-04',
    body: [
      {
        p: `A pellet stove can dry your eyes because its room blower pushes a steady stream of warm, dry air out across the room, often right at the height of a couch. Filling the hopper and cleaning the burn pot also stir up fine dust and ash. Sit out of the blower’s path, add moisture to the room, wear glasses for ash cleanup, and use a lubricating drop as its label directs.`,
      },
      { h: 'How a pellet stove dries the air you sit in' },
      {
        p: `Any heater warms indoor air without adding water to it, and warmer air with the same water in it has a lower relative humidity. That drier air pulls moisture from the tear film, the thin layer of oil, water and mucus over your eyes. A pellet stove adds one thing a wood stove usually doesn’t: a fan. Most pellet stoves use a convection or room blower to move heat out of the stove and into the house, so the warm air doesn’t just rise; it travels straight out from the front of the stove, across the room, for as long as the stove runs.`,
      },
      {
        p: `Moving air speeds evaporation from the eye, the same way a breeze dries laundry faster than still air. Sitting in a blower’s stream for an evening of reading or television is a lot like sitting in front of a car heater vent. Our guide to [dry eyes from a wood stove](/guides/dry-eyes-from-a-wood-stove) covers radiant heat from a firebox; this page is about the fan.`,
      },
      { h: 'Find the blower’s path, then move out of it' },
      {
        p: `Stand in front of the stove while it’s running and hold your hand out at seated head height. You’ll feel where the warm stream goes. Then arrange the room so that nobody’s face sits in it for long.`,
      },
      {
        list: [
          `Turn chairs and the couch so the stream passes beside them, not at them.`,
          `If the stove has a blower speed setting, a lower speed moves heat more gently, though the room may warm more slowly.`,
          `Don’t place a reading chair directly in front of the stove because it’s the warmest spot.`,
          `A ceiling fan on low, turning so it pushes warm air down along the walls, spreads heat without a direct breeze.`,
          `Keep a desk or bed out of the blower’s line in a room heated mainly by the stove.`,
        ],
      },
      { h: 'Filling the hopper' },
      {
        p: `Pouring a bag of pellets into the hopper releases a puff of fine dust, sometimes called fines, that collects at the bottom of each bag. Your face is usually right above the hopper when you do it. Turn your head away as the last of the bag goes in, pour slowly, and let the dust settle before you close the lid. If you see a lot of dust at the bottom of the bag, leave the last bit for the trash rather than pouring it in. Wash your hands afterward before you touch your eyes.`,
      },
      { h: 'Cleaning the burn pot and ash pan' },
      {
        p: `Pellet stoves need regular cleaning of the burn pot, where the pellets burn, and the ash pan beneath. The ash is very fine and lifts into the air at the slightest disturbance, and it’s easy to get a face full when you lean in to scrape the pot.`,
      },
      {
        list: [
          `Let the stove cool completely, as its manual directs, before cleaning.`,
          `Wear safety glasses or goggles; ordinary glasses help too.`,
          `Use slow, gentle movements with the scraper and brush.`,
          `Use an ash vacuum made for that job rather than a household vacuum, which can blow fine ash back out.`,
          `If ash gets in your eye, don’t rub. Blink, and rinse with clean water. If it still feels gritty or hurts, see an eye doctor.`,
        ],
      },
      { h: 'Putting moisture back into the room' },
      {
        p: `A humidifier in the room the stove heats is the most direct way to raise indoor humidity, and an inexpensive hygrometer will tell you how dry the room really is. Keep the humidifier away from the stove itself and follow its manual for cleaning. A kettle or pot of water on top of the stove is not something to try unless the stove’s manufacturer says the surface is meant for it. [Does a humidifier help dry eyes?](/guides/does-a-humidifier-help-dry-eyes) explains what to expect from one.`,
      },
      {
        p: `If a pellet stove heats only part of the house while a [space heater](/guides/dry-eyes-from-a-space-heater) fills the gaps, apply the same rule to both: warm air toward the room, not toward faces.`,
      },
      { h: 'Evenings in front of the stove' },
      {
        p: `Many pellet stoves have a glass door, and watching the flame is part of their appeal. Long evenings in front of the stove often combine a warm blower, a screen or a book, and a lot of focused looking. People blink less while they concentrate, so the tear film has longer to thin. Look away and blink fully every so often, and take a break from the screen before bed.`,
      },
      { h: 'What the Quell label says' },
      {
        p: `Quell is a lubricating eye drop designed to reinforce the tear film’s oil layer to help reduce moisture loss. The label lists its Uses as: {uses}. {directions}. A reminder from the label: {tip}.`,
      },
      {
        p: `Keep the bottle away from the stove, the hearth pad and any shelf above it. The label’s storage line reads: {storage}. The caution reads: {warnings}. The whole panel is on our [Drug Facts page](/drug-facts), and you can [order a bottle on the home page](/#buy).`,
      },
      { h: 'When to see an eye doctor' },
      {
        p: `Dryness from a heated room usually eases with a better seat and some moisture in the air. The label lists when to stop using the drop: {stopUse} Ash or a pellet fragment that won’t blink out, pain, or vision changes need an eye doctor. See [eye symptoms that need a doctor](/guides/eye-symptoms-that-need-a-doctor) for more.`,
      },
    ],
    faq: [
      {
        q: 'Can a pellet stove cause dry eyes?',
        a: `It can contribute. A pellet stove warms the air without adding moisture, and its room blower pushes that dry air across the room. Sitting in the stream for hours speeds evaporation from the tear film.`,
      },
      {
        q: 'Where should I sit with a pellet stove?',
        a: `Out of the blower’s direct path. Feel where the warm air travels at seated head height, then angle chairs and the couch so it passes beside them rather than at your face.`,
      },
      {
        q: 'Why do my eyes sting when I clean my pellet stove?',
        a: `Burn pot and ash pan ash is very fine and lifts into the air easily. Let the stove cool, wear glasses or goggles, move slowly and use an ash vacuum. Rinse with clean water if ash gets in, and see an eye doctor if it still hurts.`,
      },
      {
        q: 'Should I use a humidifier with a pellet stove?',
        a: `A humidifier in the room the stove heats adds back moisture the heat takes out. Keep it away from the stove and clean it as its manual says. A hygrometer shows how dry the room actually is.`,
      },
    ],
  },
  /*
   * Sources fetched 2026-12-04 for dry-eyes-on-a-first-day-hike:
   * - https://www.americasstateparks.org/americas-state-parks-hosts-first-day-hikes/
   *   (First Day Hikes take place in state parks across all 50 states on January 1;
   *   guided or self-guided; guided hikes often led by park rangers or local
   *   historians; some popular parks require free online registration, many guided
   *   hikes are drop-in; originated more than 30 years ago at the Blue Hills
   *   Reservation in Massachusetts; layering advice)
   * - https://www.nps.gov/articles/000/first-day-hikes.htm (a tradition started by
   *   state park systems; ranger-led First Day Hikes in national parks)
   */
  {
    slug: 'dry-eyes-on-a-first-day-hike',
    title: 'Dry eyes on a New Year’s Day hike',
    description:
      'First Day Hikes run in state parks in all 50 states on January 1. How to keep cold wind, low sun, snow glare and foggy glasses from drying your eyes.',
    category: 'seasonal',
    addedOn: '2026-12-04',
    body: [
      {
        p: `A New Year’s Day hike can dry your eyes through cold wind, bright low sun and snow glare, with a heated car before and after. Many people also start the hike short on sleep. Wear wraparound sunglasses, keep glasses from fogging, blink fully at viewpoints, keep car vents off your face, and use a lubricating drop as its label directs. See an eye doctor for pain or vision changes.`,
      },
      { h: 'What are First Day Hikes?' },
      {
        p: `America’s State Parks describes First Day Hikes as guided or self-guided hikes held in state parks in all 50 states on January 1. The tradition began more than 30 years ago at the Blue Hills Reservation in Massachusetts. Guided hikes are often led by park rangers or local historians; many are drop-in, while some popular parks ask for free online registration. The National Park Service also lists ranger-led First Day Hikes in some national parks. Check your state park agency’s site in late December for times, distances and meeting points.`,
      },
      { h: 'The night before and the morning of' },
      {
        p: `A January 1 hike often follows a late New Year’s Eve. Short sleep, a smoky or crowded party, and hours of screens and photos can leave eyes feeling dry before you’ve laced your boots. [New Year’s Eve and dry eyes](/guides/new-years-eve-and-dry-eyes) has ideas for the night itself. For the morning:`,
      },
      {
        list: [
          `Pack the night before, eye drops and sunglasses included, so the morning is calm.`,
          `Give your eyes a few quiet minutes away from your phone before you leave.`,
          `Put the eye drop bottle in an inside jacket pocket, not a pack’s outer pocket, so it stays warm.`,
        ],
      },
      { h: 'The drive to the trailhead' },
      {
        p: `On a cold morning, the car’s heater runs at full blast, and the defroster pushes hot, dry air up toward the windshield and your face. A long drive to a park can dry your eyes before the hike begins. Send the heat to the floor, keep dash vents pointed at your chest, and use the defroster only until the glass is clear. On the way home, after hours in the cold, it’s tempting to blast the heat; warm up gradually instead. [Eye drops for a winter road trip](/guides/eye-drops-for-a-winter-road-trip) has more on the car.`,
      },
      { h: 'Cold wind and a group pace' },
      {
        p: `Cold air holds little moisture, and wind moves it across your eyes. On a guided hike, you also stop to listen to the ranger, then catch up with the group, which means stretches of standing in the wind followed by brisker walking that can make your eyes water.`,
      },
      {
        list: [
          `Wraparound sunglasses or clear glasses block much of the wind.`,
          `When the group stops, turn your back to the wind while you listen.`,
          `Pull a neck gaiter up over your cheeks to warm the air near your eyes.`,
          `Watery eyes in cold wind can still be dry eyes; dab gently with a clean tissue instead of wiping hard with a glove.`,
        ],
      },
      {
        p: `[Dry eyes on a winter hike](/guides/dry-eyes-on-a-winter-hike) covers wind above the tree line and longer winter trips.`,
      },
      { h: 'Low sun and snow glare' },
      {
        p: `In winter, the sun stays low in the sky, which puts it close to your line of sight for much of the day, especially on a trail that heads east or west. Snow, ice and frozen lakes reflect that light back up. Squinting against glare is tiring and changes how you blink. Wear sunglasses with good coverage even on a cool, bright day, and a brimmed hat under your hood helps with the low angle.`,
      },
      { h: 'Glasses that fog' },
      {
        p: `Glasses fog when warm, moist breath reaches cold lenses, and a gaiter or scarf pulled up for warmth sends your breath straight up into them. Fogged glasses lead to a lot of rubbing and squinting. Pinch the top of the gaiter so it sits snugly over your nose, or wear it just below the nose. Anti-fog lens wipes help, and a stop to let lenses clear is better than wiping your eyes with a cold glove. [Why do my eyes feel dry when wearing glasses?](/guides/why-do-my-eyes-feel-dry-when-wearing-glasses) explains more.`,
      },
      { h: 'Using a drop on the trail' },
      {
        p: `Quell is a lubricating eye drop designed to reinforce the tear film’s oil layer to help reduce moisture loss. Its Uses: {uses}. The directions read: {directions}. On the trail, it helps to step out of the wind, take off gloves, and clean your hands with a wipe. The label notes: {tip}.`,
      },
      {
        p: `The storage line reads: {storage}. On a below-freezing hike, a bottle in an outer pocket or left in the car can drop below that, so keep it close to your body. The caution reads: {warnings}. If you wear contact lenses on hikes, the label doesn’t give directions for them, so ask your eye doctor or pharmacist. Everything on the panel is on our [Drug Facts page](/drug-facts).`,
      },
      { h: 'After the hike' },
      {
        p: `Back home, the warm, dry indoor air can make eyes feel drier than they did outside. Sit away from heat registers, give your eyes a break before scrolling through hike photos, and use a humidifier in the room where you rest. If you’re making the hike a yearly tradition, [planning your eye drop supply for the new year](/guides/planning-your-eye-drop-supply-for-the-new-year) helps with reordering, and you can [order Quell](/#buy) ahead of the holiday since no delivery date is promised.`,
      },
      { h: 'When to see an eye doctor' },
      {
        p: `Wind and sun can make eyes feel gritty for a few hours. The label is clear about when to stop using the drop: {stopUse} Snow glare that leaves your eyes painful or very light-sensitive later in the day, or blurry vision that doesn’t clear, should be checked by an eye doctor. See [eye symptoms that need a doctor](/guides/eye-symptoms-that-need-a-doctor) for more.`,
      },
    ],
    faq: [
      {
        q: 'What is a First Day Hike?',
        a: `A guided or self-guided hike in a state park on January 1. America’s State Parks says First Day Hikes are held in all 50 states, and the tradition started at the Blue Hills Reservation in Massachusetts more than 30 years ago.`,
      },
      {
        q: 'Do you need to register for a First Day Hike?',
        a: `It depends on the park. America’s State Parks notes that some popular parks ask for free online registration, while many guided hikes are drop-in. Check your state park agency’s site in late December.`,
      },
      {
        q: 'How do I keep my glasses from fogging on a winter hike?',
        a: `Fit your gaiter or scarf snugly over the bridge of your nose, or wear it just below the nose, so your breath doesn’t rise into the lenses. Anti-fog wipes help, and a short stop to let lenses clear beats rubbing your eyes.`,
      },
      {
        q: 'Should I wear sunglasses on a New Year’s Day hike?',
        a: `Yes. The low winter sun and glare off snow or ice reach your eyes from low angles, and wraparound sunglasses also block cold wind. A brimmed hat adds shade.`,
      },
    ],
  },
]
