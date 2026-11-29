import type { Guide } from '@/lib/guide-types'

export const DAILY_20261129_C: Guide[] = [
  /*
   * Sources fetched 2026-11-29 for dry-eye-relief-burbank-ca:
   * - NOAA Regional Climate Centers ACIS (data.rcc-acis.org), 1991-2020 normals,
   *   SID USW00023152 (BURBANK GLENDALE PASADENA AP, elev 731 ft), saved at
   *   .daily-job/acis1129/USW00023152.json. Monthly [max F, precip in, min F]:
   *   Jan 67.0/2.97/45.3, Feb 66.8/3.95/46.4, Mar 69.5/2.43/49.0, Apr 72.7/0.74/51.9,
   *   May 75.5/0.29/56.6, Jun 80.3/0.09/59.9, Jul 86.7/0.01/64.5, Aug 88.9/0.01/64.9,
   *   Sep 86.6/0.11/62.9, Oct 79.4/0.60/57.5, Nov 72.5/0.69/49.0, Dec 66.1/2.02/44.2.
   *   Snowfall missing (M): left out. Annual precipitation summed: 13.91 in;
   *   Dec-Feb 8.94 in; May-Sep 0.51 in.
   * - No humidity or wind numbers: station not in relhum23.txt or wndspd23.txt.
   * - TSA liquids rule (3.4 oz / 100 mL carry-on containers): tsa.gov.
   */
  {
    slug: 'dry-eye-relief-burbank-ca',
    title: 'Dry eye relief in Burbank, California',
    description:
      'Burbank gets nearly two-thirds of its rain from December through February, and summer is nearly rainless. NOAA’s numbers and daily dry eye relief.',
    category: 'local',
    addedOn: '2026-11-29',
    body: [
      {
        p: `Dry eye relief in Burbank means planning around a lopsided year. NOAA’s normals for the Burbank airport station show about 13.9 inches of rain a year, nearly two-thirds of it from December through February, and barely half an inch from May through September. Keep car and room vents off your face, wear sunglasses outside, blink fully at screens, and use a lubricating drop as its label directs. See an eye doctor if dryness keeps returning.`,
      },
      { h: 'The station behind Burbank’s numbers' },
      {
        p: `The figures here come from NOAA’s 1991–2020 climate normals for the station listed as Burbank Glendale Pasadena Airport, which sits at about 730 feet on the floor of the valley in Burbank itself. That makes it one of the few local pages on this site where the station is inside the city it describes, so the numbers are a fair picture of the air on your street:`,
      },
      {
        list: [
          `February is the wettest month, at 3.95 inches, followed by January at 2.97 and December at 2.02.`,
          `July and August each average 0.01 inches, and June only 0.09.`,
          `The normal August high is 88.9°F; the normal December high is 66.1°F.`,
          `December nights fall to a normal low of 44.2°F, and January’s is 45.3°F.`,
        ],
      },
      {
        p: `Snowfall isn’t part of the published record for this station, so this page leaves it out. Pasadena, next door, has its own page built on a different station: [dry eye relief in Pasadena](/guides/dry-eye-relief-pasadena-ca).`,
      },
      { h: 'Why do my eyes feel drier in Burbank in summer?' },
      {
        p: `Five months with roughly half an inch of rain between them means the ground, the brush on the hillsides and the air itself have little moisture to give back. The tear film has three layers (an oily outer layer, a watery middle and a mucus layer against the eye), and dry, warm air pulls water from the middle one faster between blinks. Add a car that has sat in an open lot through an 88.9°F afternoon and an air conditioner blowing straight at the driver’s seat, and the drive home can be the driest part of the day.`,
      },
      {
        list: [
          `Point the dashboard vents at your chest or the side windows, not at your eyes.`,
          `Use recirculate on dusty or smoky days so outside air isn’t pulled in.`,
          `Keep wraparound sunglasses in the car; they block both glare and moving air.`,
          `At a red light, close your eyes for a slow count of two instead of staring ahead.`,
        ],
      },
      { h: 'Cool nights and heater mornings' },
      {
        p: `Burbank’s winter isn’t cold by most of the country’s standards, but the gap between day and night is wide. A normal December runs from 66.1°F in the afternoon down to 44.2°F before dawn, so many homes run the heater in the morning and again at night while the windows stay open at midday. Each heating cycle warms air without adding water to it. A small humidifier in the bedroom, a heater set a couple of degrees lower, and a chair moved away from the floor or wall vent all help. The guide [does a humidifier help dry eyes?](/guides/does-a-humidifier-help-dry-eyes) covers sizes and cleaning.`,
      },
      { h: 'The wet months are short' },
      {
        p: `December through February brings about 8.9 inches of the year’s 13.9. Those weeks are the easiest on the eyes outdoors, but storms here tend to come in bursts rather than a steady drizzle, so dry, clear spells sit between them. Once March’s 2.43 inches give way to April’s 0.74, the dry season is effectively back. If your eyes feel better in January and worse by late spring, the calendar is a likely part of the reason, and a useful detail to mention to an eye doctor.`,
      },
      { h: 'Long hours indoors at a screen' },
      {
        p: `Plenty of Burbank workdays happen in windowless rooms with steady air conditioning: offices, editing suites, sound stages and control rooms. Looking at a monitor slows the blink rate, and half-blinks leave the lower part of the eye uncovered. A few habits help on a long shift:`,
      },
      {
        list: [
          `Every 20 minutes, look across the room for about 20 seconds and blink fully a few times.`,
          `Set the top of the screen at or slightly below eye level so your lids sit lower.`,
          `Ask whether a desk fan or ceiling diffuser can be turned away from your seat.`,
          `Keep the bottle at your desk rather than in a hot car, and wash your hands before using it.`,
        ],
      },
      { h: 'Flying out of the Burbank airport' },
      {
        p: `The weather station shares its name with the airport, and plenty of Burbank residents fly from there. Cabin air is dry on any flight. TSA’s liquids rule allows carry-on containers of 3.4 ounces (100 milliliters) or less, and a Quell bottle holds {size}, so it fits in a carry-on liquids bag. Our guide to [dry eyes on a plane](/guides/dry-eyes-on-a-plane) has the in-flight routine.`,
      },
      { h: 'What Quell’s label says' },
      {
        p: `Quell is a lubricating eye drop designed to reinforce the tear film’s oil layer to help reduce moisture loss. Its Drug Facts panel lists its Uses as: {uses}. The directions read: {directions}. And to keep the dropper clean: {tip}.`,
      },
      {
        p: `For storage the panel says: {storage}. A glovebox in a Burbank August can climb well past the top of that range, so carry the bottle with you or keep it indoors. The full panel, including the warnings, is on the [Drug Facts page](/drug-facts).`,
      },
      { h: 'Ordering Quell to Burbank' },
      {
        p: `We ship from Brentwood, Tennessee, to Burbank and every other US address. Checkout is as a guest, shipping is {shipping}, and orders of {freeBottles} or more bottles ship free. A tracking email follows when the order ships, though no delivery date is promised, so reorder before the last bottle runs low. Unopened bottles can be refunded within {returnDays} days of delivery without sending them back. See the [Burbank page](/eye-drops/burbank-ca), the [California page](/eye-drops/state/california), or [order from the home page](/#buy).`,
      },
      { h: 'When to see an eye doctor in Burbank' },
      {
        p: `Weather explains a lot of dry, gritty days, but not all of them. An optometrist or ophthalmologist can find the cause and decide what to do; [which one to see](/guides/optometrist-or-ophthalmologist) explains the difference. Stop and get help on the label’s terms: {stopUse} Pain, sudden blurring and light sensitivity are on our list of [eye symptoms that need a doctor](/guides/eye-symptoms-that-need-a-doctor).`,
      },
    ],
    faq: [
      {
        q: 'What is the rainiest month in Burbank, California?',
        a: `February, at 3.95 inches in NOAA’s 1991–2020 normals for the Burbank airport station. January follows at 2.97 inches and December at 2.02.`,
      },
      {
        q: 'Does it rain in Burbank in the summer?',
        a: `Hardly. NOAA’s normals give June 0.09 inches and July and August 0.01 inches each, so the stretch from May through September adds up to about half an inch.`,
      },
      {
        q: 'Why do my eyes get dry driving around Burbank?',
        a: `A car parked in summer sun and an air conditioner aimed at your face dry the tear film quickly. Turn the vents toward your chest, wear sunglasses, and blink fully at stops.`,
      },
      {
        q: 'Can I take Quell eye drops on a flight from Burbank?',
        a: `Yes. A bottle holds {size}, which is under TSA’s 3.4-ounce (100-milliliter) limit for carry-on liquids, so it can go in your liquids bag.`,
      },
    ],
  },
  /*
   * Sources fetched 2026-11-29 for dry-eye-relief-lakewood-co:
   * - NOAA Regional Climate Centers ACIS (data.rcc-acis.org), 1991-2020 normals,
   *   SID USC00054762 (LAKEWOOD, elev 5628 ft), saved at
   *   .daily-job/acis1129/USC00054762.json. Monthly [max F, precip in, min F, snow in]:
   *   Jan 44.8/0.64/21.1/8.0, Feb 45.3/0.77/21.6/8.6, Mar 53.4/1.33/28.6/9.2,
   *   Apr 59.0/2.36/35.3/9.1, May 67.9/2.62/44.1/1.7, Jun 79.8/2.06/53.5/0.0,
   *   Jul 85.9/2.00/59.6/0.0, Aug 83.7/1.89/57.5/0.0, Sep 76.2/1.38/48.6/0.3,
   *   Oct 63.4/1.14/36.6/5.2, Nov 52.1/0.82/27.8/9.2, Dec 44.6/0.53/20.0/6.7.
   *   Summed: precipitation 17.54 in; snowfall 58.0 in; Dec-Feb precip 1.94 in;
   *   Apr-May precip 4.98 in.
   * - No humidity or wind numbers: station not in relhum23.txt or wndspd23.txt.
   */
  {
    slug: 'dry-eye-relief-lakewood-co',
    title: 'Dry eye relief in Lakewood, Colorado',
    description:
      'Lakewood sits at about 5,630 feet, and December is its driest month at 0.53 inches. NOAA’s normals and everyday dry eye relief for the west metro.',
    category: 'local',
    addedOn: '2026-11-29',
    body: [
      {
        p: `In Lakewood, dry eyes are mostly a winter problem with a sunny face. NOAA’s normals for the Lakewood station, at about 5,630 feet, make December the driest month at 0.53 inches of precipitation, with nights near 20°F that keep furnaces running for months. Humidify the bedroom, keep heater vents off your face, wear sunglasses outdoors, take blink breaks at screens, and use a lubricating drop as labeled. Persistent dryness belongs with an eye doctor.`,
      },
      { h: 'Lakewood’s weather station, by the numbers' },
      {
        p: `NOAA’s 1991–2020 climate normals for the station named Lakewood describe a year that runs dry at both ends and wet in late spring:`,
      },
      {
        list: [
          `About 17.5 inches of precipitation a year in total.`,
          `December gets 0.53 inches, January 0.64 and February 0.77: under two inches for the whole winter.`,
          `May is the wettest month at 2.62 inches, with April close behind at 2.36.`,
          `Normal snowfall adds up to about 58 inches, with March and November tied for the most at 9.2 inches each.`,
          `December runs from a normal high of 44.6°F to a low of 20.0°F; July from 85.9°F to 59.6°F.`,
        ],
      },
      {
        p: `Neighboring cities have their own pages built on their own stations, including [Centennial](/guides/dry-eye-relief-centennial-co) and [Boulder](/guides/dry-eye-relief-boulder-co).`,
      },
      { h: 'Why are my eyes so dry in Lakewood in December?' },
      {
        p: `Two things stack up. Outdoors, December is the month with the least precipitation in the station’s record. Indoors, a normal low of 20°F means the furnace cycles through every night, and warming cold air without adding water drops its relative humidity sharply. The tear film’s watery middle layer evaporates faster in that air, especially while you sleep near a vent or sit beside a space heater. A room humidifier, a slightly cooler thermostat at night, and closing the register nearest your pillow cost little and help most. Our [winter heating guide](/guides/winter-heating-and-dry-eyes) goes room by room.`,
      },
      { h: 'Snow that doesn’t add much moisture' },
      {
        p: `Fifty-eight inches of snow sounds like a damp place, yet November gets 9.2 inches of snow from only 0.82 inches of precipitation. Light, dry snow melts down to very little water, and sunny days often follow a storm quickly. Bright snow cover also reflects sunlight back up at your eyes, which makes people squint. Squinting narrows the eye but doesn’t replace full blinks. Sunglasses with side coverage help more on a white, windy afternoon.`,
      },
      { h: 'Altitude and a big daily temperature swing' },
      {
        p: `At about 5,630 feet, Lakewood sits more than a mile up, in thin air that is dry for much of the year, and the gap between afternoon and pre-dawn is wide: about 24 degrees in January and 26 in July. Each warm afternoon pulls moisture out of whatever it touches, including the surface of your eyes. The general guide to [dry air, wind and altitude](/guides/dry-air-wind-and-altitude) explains why elevation and evaporation go together.`,
      },
      { h: 'Commutes into the morning sun' },
      {
        p: `Lakewood borders Denver on the west, so a lot of workday driving heads east in the morning, straight into a low winter sun. Glare makes drivers squint and stare, and a defroster aimed at the windshield sends warm, dry air toward the front seats. A few changes help:`,
      },
      {
        list: [
          `Aim the heater at your feet and the windshield, not the upper vents.`,
          `Keep sunglasses in the car year round, not only in summer.`,
          `Clean the inside of the windshield; a hazy film scatters glare.`,
          `On weekend trips west into the mountains, plan stops; [mountain driving in winter](/guides/dry-eyes-driving-through-the-mountains-in-winter) has more.`,
        ],
      },
      { h: 'Spring storms and summer afternoons' },
      {
        p: `April and May together bring nearly five inches of precipitation, the closest Lakewood comes to a wet season, and many people notice their eyes feel better then. Summer turns warm and bright, with July highs near 86°F, but June through August still average about two inches a month, often as afternoon storms. Trail time before noon, a brimmed hat and sunglasses cover most of the outdoor glare.`,
      },
      { h: 'Using Quell the way the label says' },
      {
        p: `Quell is a lubricating eye drop designed to reinforce the tear film’s oil layer to help reduce moisture loss. Its Drug Facts panel gives its Uses as: {uses}. Directions: {directions}. Before use, check the color, because the panel says: {doNotUse}. Its normal look is described this way: {milky}.`,
      },
      {
        p: `Storage on the label reads: {storage}. A car left at a trailhead in a January cold snap can drop far below that, so bring the bottle inside with you. The [Drug Facts page](/drug-facts) has the whole panel.`,
      },
      { h: 'Ordering Quell to Lakewood' },
      {
        p: `Orders ship from Brentwood, Tennessee, to Lakewood and anywhere else in the US. There’s no account to make; checkout is as a guest. Shipping is {shipping}, or free on {freeBottles} or more bottles. No arrival date is promised, so order before you run out, and watch for the tracking email. An unopened bottle can be refunded within {returnDays} days of delivery, with nothing to send back. Local details are on the [Lakewood page](/eye-drops/lakewood-co) and the [Colorado page](/eye-drops/state/colorado).`,
      },
      { h: 'Finding an eye doctor for dryness that won’t quit' },
      {
        p: `If dryness keeps coming back through spring, when the air is at its dampest, the weather probably isn’t the whole story. An optometrist or ophthalmologist can find the cause and decide what to do, and [this comparison](/guides/optometrist-or-ophthalmologist) helps you pick. The label sets the limit: {stopUse}`,
      },
    ],
    faq: [
      {
        q: 'What is the driest month in Lakewood, Colorado?',
        a: `December, with 0.53 inches of precipitation in NOAA’s 1991–2020 normals for the Lakewood station. January (0.64) and February (0.77) are nearly as dry.`,
      },
      {
        q: 'How much snow does Lakewood, CO get a year?',
        a: `About 58 inches in a normal season at the Lakewood station, with March and November each averaging 9.2 inches. Because it’s light snow, it adds little water to the air.`,
      },
      {
        q: 'What is the elevation of Lakewood, Colorado?',
        a: `NOAA lists the Lakewood weather station at about 5,630 feet. That’s more than a mile up, and the dry air that comes with it is one reason eyes feel the difference there.`,
      },
      {
        q: 'Why do my eyes hurt driving east in Lakewood in the morning?',
        a: `Low winter sun straight ahead makes you squint and stare, and the heater often blows dry air upward. Wear sunglasses and send the heat to your feet; if the pain continues, see an eye doctor.`,
      },
    ],
  },
  /*
   * Sources fetched 2026-11-29 for dry-eye-relief-new-brunswick-nj:
   * - NOAA Regional Climate Centers ACIS (data.rcc-acis.org), 1991-2020 normals,
   *   SID USC00286055 (NEW BRUNSWICK 3 SE, elev 111 ft), saved at
   *   .daily-job/acis1129/USC00286055.json. Monthly [max F, precip in, min F, snow in]:
   *   Jan 40.3/3.74/22.9/8.3, Feb 42.8/2.97/24.0/9.3, Mar 50.6/4.40/31.0/5.2,
   *   Apr 62.5/3.89/40.8/0.6, May 72.1/4.03/50.6/0.0, Jun 81.2/4.83/60.4/0.0,
   *   Jul 86.5/4.83/65.6/0.0, Aug 84.7/4.66/64.0/0.0, Sep 78.4/4.18/56.5/0.0,
   *   Oct 66.5/4.11/44.2/0.2, Nov 55.5/3.40/35.2/0.5, Dec 45.4/4.49/28.4/4.9.
   *   Summed: precipitation 49.53 in; snowfall 29.0 in.
   * - https://www.rutgers.edu/about-rutgers: "Rutgers has locations in New
   *   Brunswick, Newark, and Camden"; New Brunswick is the "flagship location".
   * - No humidity or wind numbers: station not in relhum23.txt or wndspd23.txt.
   */
  {
    slug: 'dry-eye-relief-new-brunswick-nj',
    title: 'Dry eye relief in New Brunswick, New Jersey',
    description:
      'New Brunswick gets about 49.5 inches of rain and snowmelt a year, so dry eyes there are an indoor story. NOAA’s normals and what helps day to day.',
    category: 'local',
    addedOn: '2026-11-29',
    body: [
      {
        p: `New Brunswick is not a dry place outdoors: NOAA’s normals for the station just southeast of town show about 49.5 inches of precipitation a year, and no month under 2.97 inches. When eyes feel dry here, the cause is usually indoors: winter heat, summer air conditioning and long hours at screens. Humidify heated rooms, keep vents off your face, blink fully while reading, and use a lubricating drop as its label directs. See an eye doctor if it persists.`,
      },
      { h: 'Where the numbers come from' },
      {
        p: `This page uses NOAA’s 1991–2020 climate normals for the New Brunswick 3 SE station, about three miles southeast of the city at roughly 110 feet. Here is what it records:`,
      },
      {
        list: [
          `About 49.5 inches of precipitation in a normal year.`,
          `June and July are the wettest months, at 4.83 inches each.`,
          `February is the driest, and still gets 2.97 inches.`,
          `Normal snowfall totals about 29 inches, led by February at 9.3 and January at 8.3.`,
          `January runs from a normal high of 40.3°F to a low of 22.9°F; July from 86.5°F to 65.6°F.`,
        ],
      },
      {
        p: `In short, there is no dry season. Every month brings between about three and five inches, spread fairly evenly through the year. For another New Jersey city with a different station and a different set of numbers, see [dry eye relief in Newark](/guides/dry-eye-relief-newark-nj).`,
      },
      { h: 'Wet outside, dry inside' },
      {
        p: `Rain and snow raise humidity outdoors, but they don’t follow you into a heated building. A normal January low of 22.9°F means heat runs from roughly November into April, and heating cold air without adding water leaves it far drier than the air outside the window. That’s why someone can walk in from a wet, gray afternoon and feel their eyes sting within the hour. The fix is in the room, not the forecast:`,
      },
      {
        list: [
          `Run a cleaned humidifier in the bedroom and in a home office.`,
          `Turn down the heat at night, when your eyes are closed but the air keeps drying.`,
          `Move your desk or reading chair away from the radiator or floor vent.`,
          `After a shower, leave the bathroom door open so the steam spreads into the rooms nearby.`,
        ],
      },
      { h: 'Campus life and the semester calendar' },
      {
        p: `New Brunswick is the flagship location of Rutgers, according to the university, and a big share of the city’s days follow a semester calendar. Libraries, lecture halls and dorms are warm and sealed through the fall term, and December brings exam weeks spent at laptops. Concentrating on a screen slows your blink rate, and many blinks don’t close fully. Look up and across the room every 20 minutes or so, finish each blink, and keep the screen a little below eye level. Students can find a longer routine in [dry eyes while studying](/guides/dry-eyes-while-studying).`,
      },
      { h: 'Commuting in a New Jersey winter' },
      {
        p: `Plenty of people here commute by car or train. A cold car with the heater on high sends dry air straight at the driver, and a crowded train car in January is warm and stuffy. On the road, aim the heat at your feet and the windshield. On the platform, wind off an open track can make eyes water and then feel drier once you sit down. Wraparound glasses outside and a few slow blinks after you board help.`,
      },
      { h: 'Humid summers, cold rooms' },
      {
        p: `July and August bring highs in the mid-80s and nearly five inches of rain a month, so summer air outdoors is heavy. Indoors, air conditioners pull water from the air as they cool it. An office set to a low temperature for eight hours can leave eyes as dry in July as a heated room does in January. Ask for a vent to be redirected, and give your eyes the same screen breaks you would in winter.`,
      },
      { h: 'What the Quell label covers' },
      {
        p: `Quell is a lubricating eye drop designed to reinforce the tear film’s oil layer to help reduce moisture loss. The panel lists its active ingredients as {actives}. Its Uses: {uses}. Its directions: {directions}. It also says: {tip}.`,
      },
      {
        p: `The warning on the panel reads: {warnings}. Storage: {storage}. A bottle left on a radiator cover or windowsill can run warm, so keep it on a shelf at room temperature. Read the rest on the [Drug Facts page](/drug-facts).`,
      },
      { h: 'Getting Quell delivered in New Brunswick' },
      {
        p: `We ship from Brentwood, Tennessee, to homes, apartments and dorm mail addresses across the US; check your campus mail rules before using one. Guest checkout is the only kind. Shipping costs {shipping}, and {freeBottles} or more bottles ship free. You’ll get a tracking email once it ships, but no delivery date is promised, so order ahead of finals. Unopened bottles are refundable within {returnDays} days of delivery, and you keep them. More on the [New Brunswick page](/eye-drops/new-brunswick-nj) and the [New Jersey page](/eye-drops/state/new-jersey).`,
      },
      { h: 'When it’s time to see someone' },
      {
        p: `If your eyes stay dry in June, when the air is at its dampest, that’s worth an appointment. An optometrist or ophthalmologist can find the cause and decide what to do; our [guide to the two](/guides/optometrist-or-ophthalmologist) explains which to call. The label is clear about when to stop: {stopUse}`,
      },
    ],
    faq: [
      {
        q: 'How much rain does New Brunswick, NJ get a year?',
        a: `About 49.5 inches of precipitation in NOAA’s 1991–2020 normals for the New Brunswick 3 SE station, with every month getting at least 2.97 inches.`,
      },
      {
        q: 'Why are my eyes dry in New Jersey when it rains so much?',
        a: `Outdoor rain doesn’t reach heated or air-conditioned rooms. Heating cold winter air and cooling summer air both leave indoor air drier, so the tear film evaporates faster inside.`,
      },
      {
        q: 'How much snow does New Brunswick get?',
        a: `About 29 inches in a normal season at the New Brunswick 3 SE station, with February the snowiest month at 9.3 inches and January next at 8.3.`,
      },
      {
        q: 'Can Quell be shipped to a Rutgers dorm address?',
        a: `We ship to any US address, but campus mail rules vary, so check how your residence hall wants packages addressed. Tracking arrives by email, and no delivery date is promised.`,
      },
    ],
  },
  /*
   * Sources fetched 2026-11-29 for dry-eye-relief-norman-ok:
   * - NOAA Regional Climate Centers ACIS (data.rcc-acis.org), 1991-2020 normals,
   *   SID USC00346386 (NORMAN 3SSE, elev 1127 ft), saved at
   *   .daily-job/acis1129/USC00346386.json. Monthly [max F, precip in, min F, snow in]:
   *   Jan 49.9/1.37/27.7/1.2, Feb 54.4/1.60/31.3/1.2, Mar 63.2/2.80/39.8/0.2,
   *   Apr 71.4/3.48/48.2/0.0, May 78.8/5.14/58.4/0.0, Jun 87.2/4.79/67.3/0.0,
   *   Jul 92.5/3.71/71.2/0.0, Aug 92.1/3.61/70.2/0.0, Sep 84.2/3.68/62.2/0.0,
   *   Oct 73.7/3.43/50.3/0.0, Nov 61.8/2.04/38.8/0.5, Dec 51.6/2.00/30.6/1.0.
   *   Summed: precipitation 37.65 in; Nov-Feb 7.01 in; snowfall 4.1 in.
   * - https://www.ou.edu/about: university address 660 Parrington Oval, Norman,
   *   OK; "OU Norman campus".
   * - No humidity or wind numbers: station not in relhum23.txt or wndspd23.txt.
   */
  {
    slug: 'dry-eye-relief-norman-ok',
    title: 'Dry eye relief in Norman, Oklahoma',
    description:
      'Norman’s July nights stay near 71°F and January gets just 1.37 inches of rain, so AC and heat both dry the eyes. NOAA’s normals and what to do.',
    category: 'local',
    addedOn: '2026-11-29',
    body: [
      {
        p: `Norman dries the eyes in two seasons for two different reasons. NOAA’s normals for the Norman 3SSE station put July highs at 92.5°F with nights near 71°F, so air conditioning rarely rests, while January is the driest month at 1.37 inches and the heat runs every night. Keep vents off your face in both seasons, humidify the bedroom in winter, blink fully at screens, and use a lubricating drop as labeled. Ongoing dryness needs an eye doctor.`,
      },
      { h: 'Norman’s climate in NOAA’s records' },
      {
        p: `The numbers on this page are NOAA’s 1991–2020 climate normals for the Norman 3SSE station, just south-southeast of town at about 1,130 feet:`,
      },
      {
        list: [
          `About 37.7 inches of precipitation a year.`,
          `May is the wettest month at 5.14 inches, with June next at 4.79.`,
          `January is the driest at 1.37 inches, and November through February together get about 7 inches.`,
          `July averages a high of 92.5°F and a low of 71.2°F; August is nearly the same.`,
          `Normal snowfall is light, about 4 inches a season.`,
        ],
      },
      {
        p: `Oklahoma City, Edmond and Stillwater have their own pages built on their own stations. Start with [Oklahoma City](/guides/dry-eye-relief-oklahoma-city-ok) if you split your week between the two cities.`,
      },
      { h: 'Summer nights that never cool off' },
      {
        p: `Most dry-eye advice about summer focuses on afternoon heat, but Norman’s nights matter as much. A normal July low of 71.2°F means the air conditioner keeps working while you sleep, and cooling coils pull water out of the air as they chill it. A bedroom vent aimed at the bed keeps moving dry air across your face for hours. Turning the vent toward the wall, closing the one nearest your pillow, or running a ceiling fan on its lowest setting instead of a stronger airflow all help.`,
      },
      {
        list: [
          `Set the thermostat a degree or two warmer at night.`,
          `Clean or change the return-air filter on schedule so dust isn’t recirculated.`,
          `In the car, park in shade when you can and aim the vents at your chest.`,
          `Keep the bottle out of a hot vehicle; [eye drops in a hot car](/guides/eye-drops-in-a-hot-car) explains why.`,
        ],
      },
      { h: 'Why do my eyes feel drier in Norman in January?' },
      {
        p: `January’s 1.37 inches is the smallest monthly total in the station’s record, and nights fall to a normal 27.7°F. That combination means dry air outside and a furnace inside, which heats that dry air further and lowers its relative humidity. The watery layer of the tear film evaporates faster in it. A humidifier in the bedroom is the most direct answer; the comparison [humidifier or eye drops](/guides/humidifier-or-eye-drops-for-dry-eyes) explains how the two work together. Space heaters under a desk are another culprit, because they blow warm air upward toward your face.`,
      },
      { h: 'Spring storm season' },
      {
        p: `April through June is Norman’s wet stretch, with more than 13 inches between the three months. Storm days are humid, but they come with gusty outflow winds and, between systems, dry, bright days. On windy days, wraparound sunglasses do more than regular frames because they block air from the sides. After a storm passes, dust stirred up by the wind can make eyes feel gritty. Rinsing your face and washing your hands before touching your eyes is a sensible habit; something actually stuck in the eye is a reason to see a doctor or urgent care, not to reach for drops.`,
      },
      { h: 'A university town on screens' },
      {
        p: `The University of Oklahoma’s Norman campus shapes the city’s calendar, and a lot of that calendar happens at a laptop. December finals land right as heating season peaks. Reading and typing slow the blink rate, and partial blinks leave the lower edge of the eye exposed. Every 20 minutes, look across the room and blink fully a few times. Lower the screen slightly so your eyes aren’t wide open looking up. A lamp behind or beside you, rather than in front, cuts glare.`,
      },
      { h: 'Reading the Quell label' },
      {
        p: `Quell is a lubricating eye drop designed to reinforce the tear film’s oil layer to help reduce moisture loss. Per its Drug Facts panel, its Uses are: {uses}. The directions are: {directions}. The panel’s general caution: {warnings}.`,
      },
      {
        p: `It also says: {tip}. Storage: {storage}. A July dashboard in Norman can go far past that upper limit in minutes. The [Drug Facts page](/drug-facts) shows the whole panel, and the [self-check](/self-check) can help you sort out what you’re feeling before an appointment; it is not a diagnosis.`,
      },
      { h: 'Ordering Quell to Norman' },
      {
        p: `Orders go out from Brentwood, Tennessee, to Norman and every other US address. You check out as a guest; shipping is {shipping}, and {freeBottles} or more bottles ship free. No delivery date is promised, so reorder with time to spare, and follow the package with the tracking email. An unopened bottle can be refunded within {returnDays} days of delivery without being returned. See the [Norman page](/eye-drops/norman-ok) and the [Oklahoma page](/eye-drops/state/oklahoma).`,
      },
      { h: 'Seeing an eye doctor about dryness' },
      {
        p: `If dryness hangs on through the wet spring months, or comes with pain or blurred vision, book an appointment. An optometrist or ophthalmologist can find the cause and decide what to do. Bring a list of when it’s worst (summer nights, winter mornings, screen time) and the drops you’ve tried. The label’s own limit: {stopUse}`,
      },
    ],
    faq: [
      {
        q: 'What is the driest month in Norman, Oklahoma?',
        a: `January, at 1.37 inches of precipitation in NOAA’s 1991–2020 normals for the Norman 3SSE station. February follows at 1.60 inches.`,
      },
      {
        q: 'How hot does it get in Norman, OK in the summer?',
        a: `The normal July high at the Norman 3SSE station is 92.5°F and August’s is 92.1°F, with nights in both months staying near 70°F.`,
      },
      {
        q: 'Can air conditioning at night dry out your eyes?',
        a: `It can. Cooling removes water from the air, and a vent blowing toward the bed keeps drying the eye surface while you sleep. Turn the vent away and keep the thermostat a little warmer at night.`,
      },
      {
        q: 'Does Norman get much snow?',
        a: `Not much. NOAA’s normals give the Norman 3SSE station about 4 inches of snow a season, mostly in December, January and February.`,
      },
    ],
  },
  /*
   * Site facts for the three email guides below, read 2026-11-29:
   * - src/lib/email.ts: subjects "Your Quell order #… is confirmed", "… has
   *   shipped", "Running low on Quell?" ("This is the only reminder we'll send"),
   *   "Your Quell cart is waiting for you" ("We'll send one more reminder in a
   *   few days, and that's all"), "Your Quell cart is still saved" ("This is our
   *   last reminder about it"), self-check result emails sent on request.
   *   No unsubscribe link in any of them; cart and reorder emails invite a reply.
   * - src/lib/abandoned-cart.ts: first reminder eligible 2 hours after an unpaid
   *   checkout, within 7 days, from a once-a-day job; second reminder 3 to 5 days
   *   after the first, skipped if paid or if the same email started a later order.
   *   The first reminder has no later-order check.
   * - PROJECT_STATE.md: sender orders@quelldrop.com; Reply-To set to a staffed
   *   inbox (quelldrop.com itself has no MX, so it cannot receive mail).
   * - No newsletter or marketing checkbox in src/app/checkout or src/app/cart.
   * - /privacy: "We do not sell your personal information"; no advertising
   *   trackers or third-party cookies.
   */
  {
    slug: 'what-email-address-do-quell-emails-come-from',
    title: 'What email address do Quell emails come from?',
    description:
      'Quell’s order emails come from orders@quelldrop.com. How to add it to your contacts, find a lost email, and where your replies go.',
    category: 'ordering',
    addedOn: '2026-11-29',
    body: [
      {
        p: `Quell’s order emails are sent from orders@quelldrop.com, with Quell as the sender name. Adding that address to your contacts or safe senders list before or right after you order makes it more likely the confirmation and shipping emails land in your inbox. If you reply to one, the reply goes to a person on the Quell team rather than back to that sending address.`,
      },
      { h: 'The one sending address' },
      {
        p: `Every email the shop sends about an order uses the same From address: orders@quelldrop.com. That includes the confirmation after you pay, the notice when the order ships, the reminders about an unfinished checkout, and the single “Running low?” note. If something claiming to be a Quell order email comes from a different domain, be wary of it and check the order yourself on the [order lookup page](/orders) by typing the address into your browser, not by clicking. Our guide [is this eye drop order email real?](/guides/is-this-eye-drop-order-email-real) walks through the signs.`,
      },
      { h: 'How to add Quell to your contacts' },
      {
        p: `The exact steps differ by email program, but the idea is the same everywhere: tell your mailbox that this sender is someone you know.`,
      },
      {
        list: [
          `On a computer, open any email from orders@quelldrop.com, click the sender’s name, and choose the option to add it to contacts.`,
          `In most phone mail apps, tap the sender’s name at the top of the message, then tap add to contacts or create new contact.`,
          `If your mailbox has a safe senders or allowed senders list in its settings, add orders@quelldrop.com there.`,
          `If you use a work email, your company’s filter may sit in front of your inbox; your IT help desk can tell you whether outside senders are held.`,
        ],
      },
      {
        p: `You can do this before you buy. There’s nothing to wait for: put the address in your contacts, then check out.`,
      },
      { h: 'Why order emails sometimes land in spam' },
      {
        p: `Filters judge every message on its own, and a first email from a shop you’ve never bought from looks like what it is: a stranger. Short emails with a button and a dollar amount can also trip filters. Once you’ve marked one Quell email as not spam, or added the address to your contacts, later ones usually follow it into the inbox. If the confirmation never shows up at all, [didn’t get an order confirmation email?](/guides/no-order-confirmation-email) has the full checklist, including checking for a typo in the address you entered.`,
      },
      { h: 'Searching your mailbox for a Quell email' },
      {
        p: `Search for the sending address rather than the brand name, because “orders@quelldrop.com” only matches mail that came from the shop. Subject lines are predictable too, so these searches work well:`,
      },
      {
        list: [
          `“is confirmed”: the order confirmation, sent once payment goes through.`,
          `“has shipped”: the shipping notice, with tracking when a number is available.`,
          `“cart is waiting” or “cart is still saved”: reminders about a checkout that wasn’t paid.`,
          `“Running low”: the one reorder reminder.`,
        ],
      },
      {
        p: `Look in spam, junk, promotions, updates and archive folders as well as the inbox. Some mail apps also have a separate “other” tab that hides mail from new senders.`,
      },
      { h: 'Can I reply to a Quell email?' },
      {
        p: `Yes. The domain quelldrop.com can send mail but has no mailbox of its own, so the emails are set up to send replies somewhere else: a staffed inbox on the Quell team. Hitting reply is a fine way to say a bottle arrived damaged, a gift went to the wrong address, or the drops weren’t what you expected. The cart and reorder reminders specifically invite replies. For anything urgent, calling {phone} ({hours}) is faster.`,
      },
      {
        p: `Don’t reply with card numbers. No Quell email asks for payment details, and the shop never needs them in writing; card entry happens only on the payment provider’s secure page during checkout.`,
      },
      { h: 'Can I send a new email to orders@quelldrop.com?' },
      {
        p: `It’s better not to. Because the domain has no mailbox, a fresh message typed to orders@quelldrop.com, rather than a reply to one of its emails, may not reach anyone. To start a new conversation, use the [contact details on the About page](/about#contact) or call during the hours above, and have your order number handy. It starts with “Q-” and appears in the subject line of the confirmation email.`,
      },
      { h: 'Using a different email next time' },
      {
        p: `Checkout is guest checkout, so the address you type is the address that gets the emails for that order. If you change mailboxes, simply type the new one at your next checkout. Older orders stay tied to the address used when they were placed, and the order lookup page needs that same address with the order number. [Which email should I use to order eye drops?](/guides/which-email-to-use-when-ordering-eye-drops) covers personal, work and shared mailboxes.`,
      },
    ],
    faq: [
      {
        q: 'What email does Quell send order confirmations from?',
        a: `orders@quelldrop.com, with Quell as the sender name. The subject line reads “Your Quell order #… is confirmed,” followed by your order number.`,
      },
      {
        q: 'How do I stop Quell emails from going to spam?',
        a: `Add orders@quelldrop.com to your contacts or safe senders list, and mark any Quell email you find in spam as not spam. Later messages usually follow it into the inbox.`,
      },
      {
        q: 'Does replying to a Quell order email reach a real person?',
        a: `Yes. Replies are routed to a staffed inbox on the Quell team, not to the sending address. For urgent order problems, calling {phone} is quicker.`,
      },
      {
        q: 'Can I email orders@quelldrop.com directly?',
        a: `A brand-new message to that address may not be read, because the domain has no mailbox. Reply to one of your order emails instead, or use the contact details on our About page.`,
      },
    ],
  },
  {
    slug: 'cart-reminder-email-after-you-already-ordered',
    title: 'Got a cart reminder after you already ordered?',
    description:
      'A “cart is waiting” email can follow a paid order if an earlier checkout attempt went unpaid. Why it happens, and how to check before you click.',
    category: 'ordering',
    addedOn: '2026-11-29',
    body: [
      {
        p: `If you paid for a Quell order and then got a “Your Quell cart is waiting for you” email, it’s almost always about an earlier checkout attempt that never went through, such as a declined card you then retried. Your paid order isn’t affected. Check the order number in the email against your confirmation, and don’t use the reminder’s link unless you really want more bottles.`,
      },
      { h: 'Why this happens' },
      {
        p: `Each time you press the button to continue to payment, the site creates a new order with its own number and marks it as awaiting payment. If the card is declined, the payment page is closed, or the session times out, that order stays unpaid. When you try again and succeed, the successful attempt gets a different order number and moves to paid. The first attempt is still sitting there, unpaid, under your email address.`,
      },
      {
        p: `The reminder system looks at unpaid orders on their own. An unpaid order becomes eligible for the first reminder about two hours after it was started, and the job that sends reminders runs once a day. That first reminder doesn’t check whether you placed a later order, so it can arrive a few hours or even a day after you’ve already paid on a second try.`,
      },
      { h: 'How to tell which order the email is about' },
      {
        list: [
          `Find the order number near the bottom of the reminder. It starts with “Q-”.`,
          `Open your confirmation email, the one whose subject ends “is confirmed.” Its order number is in the subject.`,
          `If the two numbers differ, the reminder is about the unpaid attempt, and your paid order is unaffected.`,
          `To double-check, enter your paid order number and email on the [order lookup page](/orders) and confirm its status.`,
        ],
      },
      { h: 'Were you charged twice?' },
      {
        p: `The reminder itself says nothing was charged for the order it’s about, and an order that’s still waiting for payment never collected one. A declined attempt can sometimes look alarming on a banking app, though. If you see two charges, compare them to the order lookup page and read [charged twice for one eye drop order?](/guides/charged-twice-for-one-eye-drop-order) before calling your bank.`,
      },
      { h: 'Don’t click “Return to your cart” by accident' },
      {
        p: `The button in the reminder rebuilds your cart from the unpaid attempt, with the same number of bottles, on whatever device you open it on. That’s helpful when you meant to finish, but if you’ve already paid, following it through checkout would place a second, separate order. If you only want to see what’s going on, use the order lookup page instead of the button.`,
      },
      { h: 'Will a second reminder come?' },
      {
        p: `Normally the first reminder says one more will follow in a few days, and a second, final one (“Your Quell cart is still saved”) can arrive about three days later. In this situation it shouldn’t. The second reminder is skipped once the same email address has started any order after the unpaid one, paid or not, which your successful order did. It’s also never sent for an order that was paid. After that, nothing more is sent about the old attempt.`,
      },
      { h: 'Other times a reminder overlaps with a real order' },
      {
        list: [
          `You started checkout on a phone, gave up, and finished later on a laptop: the phone attempt is the unpaid one.`,
          `You changed the quantity partway and started over: the abandoned version can get a reminder.`,
          `Two people in a household used the same email on separate checkouts: one paid, one didn’t.`,
          `You paid, but the payment page was closed before it returned to the site: in that case look up the order before doing anything; the [order went through guide](/guides/how-do-i-know-my-eye-drop-order-went-through) explains what to check.`,
        ],
      },
      { h: 'If the reminder reminds you that you wanted more' },
      {
        p: `Sometimes the old attempt had a different quantity than the order you paid for, and the reminder is the nudge that you meant to buy for a second person or stock up. In that case, a fresh checkout from the [home page](/#buy) is cleaner than reviving the unpaid attempt, because you choose the quantity again from scratch. Shipping is charged once per order: {shipping}, or free on {freeBottles} or more bottles. Two paid orders don’t combine into one shipment, so if you’re close to the free-shipping quantity, one larger order costs less than two small ones.`,
      },
      { h: 'What you need to do' },
      {
        p: `Usually nothing. An unpaid attempt doesn’t ship and doesn’t bill, and the reminders stop on their own. If you’d like someone to look, reply to the reminder or call {phone} ({hours}) with both order numbers. If you did end up with two paid orders, unopened bottles can be refunded within {returnDays} days of delivery, and you don’t send them back.`,
      },
    ],
    faq: [
      {
        q: 'Why did I get a cart reminder email after I paid?',
        a: `It’s usually about an earlier checkout attempt with a different order number that never got paid, such as a declined card you retried. Your paid order isn’t affected.`,
      },
      {
        q: 'Should I click the link in a cart reminder if I already ordered?',
        a: `No. The link rebuilds a cart from the unpaid attempt, and finishing it would place a second order. Use the order lookup page to check your paid order instead.`,
      },
      {
        q: 'Will I keep getting cart reminders after I order?',
        a: `No. At most two reminders are ever sent for an unpaid order, and the second one is skipped once you’ve started a later order with the same email.`,
      },
      {
        q: 'Does a declined card attempt create its own order number?',
        a: `Yes. Every press of the button to continue to payment creates an order number, so a declined attempt and the paid retry have different numbers.`,
      },
    ],
  },
  {
    slug: 'can-i-unsubscribe-from-quell-emails',
    title: 'Can I unsubscribe from Quell emails?',
    description:
      'Quell has no mailing list to leave. What emails an order can trigger, how many of each, and how to ask us to stop the optional ones.',
    category: 'ordering',
    addedOn: '2026-11-29',
    body: [
      {
        p: `There’s no Quell newsletter or marketing list to unsubscribe from. Checkout has no sign-up box, and every email the shop sends is tied to something you did: an order, a checkout you didn’t finish, or a self-check result you asked for. The few reminders are capped and say so. To ask us not to send them, reply to one or call {phone}.`,
      },
      { h: 'Why there’s no unsubscribe link' },
      {
        p: `An unsubscribe link belongs on mail from a list. Quell doesn’t run one. The emails it sends are about a specific order number, and each says how many more are coming, if any. That’s why you won’t find the usual link at the bottom: there’s no list for it to remove you from. The [privacy policy](/privacy) also says the shop doesn’t sell personal information and doesn’t use advertising trackers or third-party cookies on the site.`,
      },
      { h: 'Every email an order can trigger' },
      {
        list: [
          `Order confirmation (“Your Quell order #… is confirmed”): sent once, when payment goes through. It’s your receipt.`,
          `Shipping notice (“… has shipped”): sent once, when the order leaves Brentwood, Tennessee, with tracking when a number is available.`,
          `Reorder reminder (“Running low on Quell?”): one note, timed to when the bottles might be running out. It says it’s the only one.`,
          `Cart reminders: only for a checkout that wasn’t paid, at most two, the second saying it’s the last.`,
          `Self-check result: only if you ask for your result by email on the [self-check](/self-check) page, and only once.`,
        ],
      },
      {
        p: `That’s the whole list. A confirmation and a shipping notice are the minimum for any paid order, and the rest depend on what you do.`,
      },
      { h: 'Can I stop the confirmation and shipping emails?' },
      {
        p: `Not really, and you wouldn’t want to. The confirmation is the record of what you paid, and its order number is what the [order lookup page](/orders) asks for. The shipping email carries the tracking link. If you’d rather they went somewhere else, the email on each order is whatever you typed at checkout, so use a different address next time. [Which email should I use to order eye drops?](/guides/which-email-to-use-when-ordering-eye-drops) has suggestions.`,
      },
      { h: 'Stopping the reorder reminder' },
      {
        p: `The “Running low?” note is the one email that isn’t strictly about getting an order to you. It’s sent once, and it asks rather than tells: if you’ve stopped using the drops, it says that’s no trouble at all. If you’d prefer not to get it, reply to your confirmation email or call {phone} ({hours}) and say so. When it comes depends on what you bought; [when does the reorder reminder come?](/guides/when-does-the-reorder-reminder-email-come) explains the timing.`,
      },
      { h: 'Stopping cart reminders' },
      {
        p: `If you started checkout and didn’t pay, the first reminder can come between a few hours and about a day later, and a second and final one a few days after that. You can ignore both; nothing was charged. The second is skipped on its own if you paid or started another checkout with the same email. To stop them sooner, reply to the first one and ask.`,
      },
      { h: 'What if Quell emails keep coming?' },
      {
        p: `Getting more than the list above suggests something else is going on. A few possibilities:`,
      },
      {
        list: [
          `Several orders, each with its own confirmation and shipping email. Check the order numbers in the subjects.`,
          `More than one unfinished checkout, each eligible for its own reminders.`,
          `Someone else typing your address at checkout. [Got a Quell order you didn’t place?](/guides/got-a-quell-order-you-didnt-place) covers what to do.`,
          `A message that only looks like Quell. Real ones come from orders@quelldrop.com and never ask for card details.`,
        ],
      },
      { h: 'What a Quell email never contains' },
      {
        p: `Knowing what isn’t in the shop’s emails makes the real ones easy to spot and the occasional fake easy to dismiss:`,
      },
      {
        list: [
          `No discount codes. The site has no promo codes, so an email offering one isn’t from us.`,
          `No countdowns or “last chance” pressure. The reminders say plainly how many more will come.`,
          `Nothing about your eyes or your health. Order emails talk about bottles and orders, not symptoms.`,
          `No request for a card number, a password or a bank login.`,
          `No subscription offer. There is no subscription; each order is a one-time purchase.`,
        ],
      },
      {
        p: `If an email that claims to be from Quell breaks any of these, don’t click it. Type quelldrop.com into your browser and check the order there instead.`,
      },
      { h: 'Marking Quell as spam' },
      {
        p: `It works, but it has a side effect: your mailbox learns to hide future Quell mail, including the confirmation and tracking for your next order. Asking us directly is the better route if you plan to buy again. If you don’t, marking it does no harm to you.`,
      },
    ],
    faq: [
      {
        q: 'Does Quell have a newsletter?',
        a: `No. There’s no newsletter or marketing list, and checkout has no sign-up box. The emails you get are tied to an order, an unfinished checkout, or a self-check result you asked for.`,
      },
      {
        q: 'How many emails will I get after ordering Quell?',
        a: `A paid order brings a confirmation and a shipping notice. Later, one “Running low?” reminder may follow, and it says it’s the only one.`,
      },
      {
        q: 'How do I stop the Quell reorder reminder email?',
        a: `Reply to your confirmation email or call {phone} during {hours} and ask. The reminder itself says it’s the only one we’ll send.`,
      },
      {
        q: 'Why is there no unsubscribe link in Quell emails?',
        a: `Because there’s no mailing list to leave. Each email is about a specific order or checkout and says how many more, if any, will follow.`,
      },
    ],
  },
  /*
   * Site facts for delivery-attempted and the holiday refund guide, read
   * 2026-11-29: /terms §6 ("Delivery estimates are estimates", risk of loss
   * passes on delivery, not responsible for carrier delays or an incorrect
   * address); /terms §7 (unopened: contact within 30 days of delivery, product
   * price refunded, not sent back, original shipping not refunded; opened: no
   * refund; damaged/incorrect/broken seal replaced within 30 days; call with
   * the order number); src/lib/email.ts (tracking link only when a number and a
   * linked carrier exist). Holiday dates from the job brief: Christmas Friday
   * Dec 25, New Year's Day Friday Jan 1, 2027. Whether the office is open on
   * those days is not stated anywhere, so the guide doesn't say.
   */
  {
    slug: 'what-does-delivery-attempted-mean-for-eye-drops',
    title: 'What does ‘delivery attempted’ mean for eye drops?',
    description:
      'Delivery attempted means the carrier tried to drop off your eye drops and couldn’t. What usually causes it, what to do next, and when to call us.',
    category: 'shipping',
    addedOn: '2026-11-29',
    body: [
      {
        p: `“Delivery attempted” on a Quell tracking page means the carrier brought your package to the address but couldn’t complete the drop-off, often because someone had to sign or accept it, the building was locked, or the address couldn’t be found. The package is still with the carrier. Open the tracking link in your shipping email for the next step it lists, and fix any address problem quickly.`,
      },
      { h: 'Where you’ll see it' },
      {
        p: `When your order ships, the shipping email (subject “Your Quell order #… has shipped”) includes a tracking number, and for the carriers the shop links to, a link straight to the carrier’s tracking page. Statuses such as “delivery attempted,” “notice left” or “unable to deliver” appear there, not on the Quell site. The [order lookup page](/orders) shows whether the order has shipped; the carrier’s page shows what happened at your door.`,
      },
      { h: 'Common reasons a delivery attempt fails' },
      {
        list: [
          `No safe place to leave it, or the driver couldn’t reach a front door, such as a locked lobby, a gate or a dog in the yard.`,
          `A missing apartment, suite or unit number, so the driver couldn’t tell which door was yours.`,
          `A business address that was closed when the driver came by, which happens a lot around holidays.`,
          `A street address the driver couldn’t match to a building, such as a new home not yet on maps.`,
          `Weather or road conditions that stopped the driver short of the door.`,
        ],
      },
      { h: 'What happens next' },
      {
        p: `That depends on the carrier and on why the attempt failed, so the tracking page is the source to trust. Typically it will show one of a few things: another attempt is planned, the package is being held for pickup at a carrier location, or the carrier needs more information from you. Some carriers leave a paper notice on the door with a reference number; keep it, because it helps when you call or go to pick up.`,
      },
      { h: 'Step by step: what to do' },
      {
        list: [
          `Open the tracking link in your shipping email and read the latest status and any instructions.`,
          `Compare the address in that same email with your real address, including any unit number.`,
          `If the carrier offers a way to choose redelivery or pickup, use it on the carrier’s own website.`,
          `If the package is held at a location, take ID and the notice or tracking number when you go.`,
          `If the address on the order was wrong, call us at {phone} ({hours}) with your order number.`,
        ],
      },
      { h: 'Could the eye drops be harmed while they wait?' },
      {
        p: `A short wait inside a carrier facility is a lot like any other part of the trip. A package sitting on a porch, in a mailbox or in a delivery truck in July or January is the bigger concern. The label’s storage line reads: {storage}. Once you have the package, check the box and the seal before opening the bottle; [what to check when your order arrives](/guides/what-to-check-when-your-order-arrives) lists what to look for. A damaged box or a broken seal is a reason to call us, and we’ll replace it within {returnDays} days of delivery.`,
      },
      { h: 'If it goes back to us' },
      {
        p: `When attempts run out, or the address can’t be fixed, carriers send packages back to the sender. That process is covered in [package returned to sender: what happens to my order?](/guides/eye-drop-package-returned-to-sender). It’s worth calling us before that happens if you can see it coming on the tracking page.`,
      },
      { h: 'Avoiding a failed attempt next time' },
      {
        list: [
          `Include the apartment, suite or unit number on the second address line at checkout.`,
          `Use an address where someone is usually around, or where packages can be left safely; a workplace mailroom is one option.`,
          `Before a holiday, think about whether an office address will be closed.`,
          `Enter a phone number you actually answer, since it goes with the order; [why checkout asks for a phone number](/guides/why-do-you-need-a-phone-number-to-ship) explains.`,
        ],
      },
      { h: 'Delivery attempted on a gift' },
      {
        p: `If you sent Quell to someone else, the tracking email comes to you, not to them, so they may not know a delivery was tried. Let them know a package is waiting and pass along the tracking number so they can pick it up or arrange redelivery themselves. If they’re away for the holidays, a held package may be the safer outcome than one left on a cold porch.`,
      },
      { h: 'What we can and can’t do' },
      {
        p: `Orders ship from Brentwood, Tennessee, to US addresses only, and no delivery date is promised. Once a package is with the carrier, the carrier controls when it’s delivered, held or returned, and our terms note that we’re not responsible for delays the carrier causes or that come from an incorrect address. We can help sort out what happened and what comes next if you call with your order number.`,
      },
    ],
    faq: [
      {
        q: 'What does delivery attempted mean on tracking?',
        a: `The carrier reached your address but couldn’t finish the delivery, for example because no one could accept it or the building was locked. The package is still with the carrier, and the tracking page shows what happens next.`,
      },
      {
        q: 'Will the carrier try to deliver my eye drops again?',
        a: `Often, but it depends on the carrier and the reason. Check the tracking link in your Quell shipping email for a second attempt, a pickup location, or a request for more information.`,
      },
      {
        q: 'What should I do if delivery was attempted at the wrong address?',
        a: `Compare the address in your shipping email with your real one. If the order address is wrong, call {phone} during {hours} with your order number as soon as you can.`,
      },
    ],
  },
  {
    slug: 'eye-drop-refund-requests-over-the-holidays',
    title: 'Asking for an eye drop refund over the holidays',
    description:
      'Quell’s refund window counts from delivery, and requests go by phone. How Christmas and New Year’s fall this year, and what to have ready.',
    category: 'returns',
    addedOn: '2026-11-29',
    body: [
      {
        p: `An unopened bottle of Quell can be refunded if you contact us within {returnDays} days of delivery, holidays included, and you don’t send it back. Requests go by phone at {phone} during {hours}. Christmas falls on Friday, December 25 and New Year’s Day on Friday, January 1, so a December delivery’s window runs well into January. Have your order number ready.`,
      },
      { h: 'What the refund policy says' },
      {
        p: `Section 7 of our [terms](/terms) sets out the rules, and they don’t change in December:`,
      },
      {
        list: [
          `Unopened bottles: contact us within {returnDays} days of delivery and we refund the product price. You keep the bottle.`,
          `Original shipping isn’t refunded.`,
          `Opened bottles can’t be refunded, returned or resold.`,
          `Damaged, incorrect or broken-seal orders are replaced at no charge within the same {returnDays} days.`,
        ],
      },
      { h: 'The clock starts at delivery' },
      {
        p: `The window doesn’t start when you ordered, when the box was wrapped or when someone opened their gifts. It starts on the day the package was delivered, which the tracking link in your shipping email shows. A bottle delivered on December 18 has until about the middle of January; one delivered on December 30 has until about the end of January. If you aren’t sure of the date, the tracking page is the record to check, not your memory of the week.`,
      },
      { h: 'Calling around Christmas and New Year’s' },
      {
        p: `Refunds and replacements are handled by phone, during the hours listed: {hours}. This year both holidays land on a Friday, which turns each into a three-day weekend for many people. We haven’t published holiday hours, so if a call on December 24, 25, 31 or January 1 isn’t answered, try again on the next weekday. Leaving a message isn’t a substitute for reaching someone, so keep trying until you speak with us. Because the deadline counts from delivery and runs {returnDays} days, a short holiday closure rarely puts a request out of time, as long as you don’t leave it to the last day.`,
      },
      { h: 'Before you call' },
      {
        list: [
          `Your order number, which starts with “Q-” and is in the subject of your confirmation email.`,
          `The email address used at checkout.`,
          `How many bottles you want refunded, and whether their seals are intact.`,
          `For damage or a wrong item: what you received and what’s wrong with it.`,
        ],
      },
      {
        p: `The [order lookup page](/orders) confirms the order details, and [before you call about an order](/guides/before-you-call-about-an-order) has a longer checklist.`,
      },
      { h: 'If the bottles were a gift' },
      {
        p: `The refund goes back on the original order, so the person who placed it is the one to call. If you received Quell from someone else and don’t want it, a sealed bottle can be passed along or kept on a shelf at room temperature for later; asking the giver to request a refund is another route. [Returning a Quell gift after Christmas](/guides/returning-a-quell-gift-after-christmas) covers the gift case in detail.`,
      },
      { h: 'When the box arrived damaged during the rush' },
      {
        p: `Holiday shipping volume means more boxes get crushed or wet. If the bottle itself is fine and sealed, you can use it. If the seal is broken, the bottle is cracked, or the order is wrong, don’t open or use it; call and we’ll replace it within {returnDays} days of delivery. [What to do if your order arrives damaged](/guides/damaged-order) walks through it.`,
      },
      { h: 'Opened one bottle from a bigger order' },
      {
        p: `Holiday orders are often for several bottles. If you opened one and the rest are still sealed, the sealed ones are still unopened bottles under the terms, so they can be refunded within the window; the opened one can’t. Say how many are sealed when you call, so the refund matches what you have. [Opened one bottle: can I return the rest?](/guides/opened-one-bottle-can-i-return-the-rest) covers this case.`,
      },
      { h: 'Changing your mind after the holidays' },
      {
        p: `A lot of December orders are bought ahead: a bottle for a trip, extras for houseguests, a spare to keep in a desk. If January comes and you don’t need them, check the delivery date and the seals, then call within the window. There’s no form to fill in and no box to post, because a bottle that has left our control can’t be resold, so we don’t ask for it back. If you’d rather keep the extras, store them as the label says: {storage}. A sealed spare in a closet or drawer is ready for the next dry stretch, and the dryness of a heated house rarely ends with the holidays; January and February keep the furnace running in most of the country.`,
      },
      { h: 'After the refund is approved' },
      {
        p: `The refund goes back on the original order. How long it takes to appear depends on your bank and card issuer, and holiday weeks can be slower everywhere. [When will my eye drop refund show up?](/guides/when-will-my-eye-drop-refund-show-up) explains what to expect and what to do if it doesn’t appear.`,
      },
    ],
    faq: [
      {
        q: 'Can I get a refund on eye drops bought in December?',
        a: `Yes, if the bottle is unopened and you contact us within {returnDays} days of delivery. You don’t send it back, and original shipping isn’t refunded.`,
      },
      {
        q: 'Is Quell customer service open on Christmas Day?',
        a: `Our listed hours are {hours}, and holiday hours haven’t been published. If a call on a holiday isn’t answered, try again the next weekday; the refund window counts from delivery.`,
      },
      {
        q: 'Does the eye drop refund window pause for the holidays?',
        a: `No. It runs {returnDays} days from the delivery date shown on tracking, holidays included. Call well before the last day so a closed office doesn’t matter.`,
      },
    ],
  },
  {
    slug: 'dry-eyes-for-audiobook-narrators',
    title: 'Dry eyes for audiobook narrators',
    description:
      'Audiobook narrators read for hours in quiet, sealed booths, often from a tablet. Why that dries the eyes, and how to fit relief into a session.',
    category: 'using',
    addedOn: '2026-11-29',
    body: [
      {
        p: `Audiobook narrators get dry eyes because the job combines long, unbroken reading with a booth built to be silent: the door is sealed, fans are often off or blocked, and the script sits on a bright tablet or monitor. Concentrated reading slows blinking. Plan eye breaks at chapter ends, set the screen a little below eye level, keep air from blowing on your face, and use a lubricating drop as its label directs between takes.`,
      },
      { h: 'Why narrating is hard on the eyes' },
      {
        p: `Most screen work lets your eyes wander. Narration doesn’t. You read every word, in order, a little ahead of your voice, for stretches that can run an hour or more before a break. The tear film needs regular, full blinks to spread its oil, water and mucus layers across the eye, and a reader keeping pace with a script tends to blink less often and less completely. Add a sealed room and a backlit page, and the surface of the eye has more time to dry between blinks than it would during an ordinary office hour.`,
      },
      { h: 'The booth itself' },
      {
        p: `A recording space is designed to keep sound out, which also tends to keep air still or move it in one direction. Booths differ a lot, and a home closet setup is different again:`,
      },
      {
        list: [
          `Ventilation fans are sometimes switched off during takes to cut noise, and the air warms up.`,
          `Where a quiet fan or duct does run, it often blows from one fixed spot; make sure it isn’t aimed at your face.`,
          `Foam and blankets on the walls hold dust, and a closet booth surrounded by clothes holds lint.`,
          `In winter the home or studio heat keeps the incoming air dry, and the booth inherits it.`,
        ],
      },
      {
        p: `A small, quiet humidifier outside the booth, in the room that feeds it air, raises the moisture without adding noise to the recording. Running it between sessions rather than during takes keeps it off the mic.`,
      },
      { h: 'Reading from a tablet or monitor' },
      {
        p: `Most narrators read from a screen now, because paper rustles. A backlit page set too bright for a dim booth makes you squint, and a screen placed high makes you open your eyes wider, which exposes more of the eye’s surface to the air.`,
      },
      {
        list: [
          `Set the screen so its top is at or slightly below eye level.`,
          `Match brightness to the room; a dim booth needs a dimmer page.`,
          `Use a larger font than you think you need, so you aren’t leaning in.`,
          `Turn off auto-advance or scrolling that you have to chase with your eyes.`,
        ],
      },
      { h: 'Building breaks into a session' },
      {
        p: `Narration already has natural stopping points: the end of a chapter, a retake, a sip of water for your voice. Use them for your eyes too. Look away from the screen at something across the room or out the door for twenty seconds, blink fully and slowly several times, and close your eyes for a few seconds before starting again. Many narrators mark pickups and errors anyway; adding a short eye break to the same pause costs nothing in recording time.`,
      },
      { h: 'Using drops without ruining a take' },
      {
        p: `Put drops in during a break, not mid-paragraph. The directions on Quell’s Drug Facts panel are: {directions}. A drop can blur vision briefly and make you blink and tear, so give your eyes a minute to settle before reading again; you don’t want to stumble over words while your vision clears. Keep a tissue nearby to dab the outer corner, and remember the panel’s instruction: {tip}. Quell is designed to reinforce the tear film’s oil layer to help reduce moisture loss, and its Uses are: {uses}.`,
      },
      {
        p: `Storage on the label reads: {storage}. A home studio in a converted closet or attic can run hot in summer, so keep the bottle in the main room rather than inside a warm booth. The [Drug Facts page](/drug-facts) has the complete panel.`,
      },
      { h: 'Long projects and deadline weeks' },
      {
        p: `A finished audiobook can mean many hours of recording, plus editing and proofing where you listen while reading along on screen. Those weeks stack long screen days back to back. Spread sessions across the day if your schedule allows, and care for your eyes the way you would your voice: rest them before they give out, not after. Podcasters and radio hosts face some of the same studio conditions; see [dry eyes for podcasters and radio hosts](/guides/dry-eyes-for-podcasters) for the live-broadcast side.`,
      },
      { h: 'When it’s more than a long session' },
      {
        p: `Dryness that lasts into your days off, gets worse over weeks, or comes with pain or blurry vision that doesn’t clear isn’t something to push through. An optometrist or ophthalmologist can find the cause and decide what to do. The label says when to stop: {stopUse} For a list of signs that need prompt attention, see [eye symptoms that need a doctor](/guides/eye-symptoms-that-need-a-doctor).`,
      },
    ],
    faq: [
      {
        q: 'Why do my eyes get dry when I record audiobooks?',
        a: `Reading a script nonstop slows your blinking, and a sealed booth with fans off or aimed at you dries the eye’s surface between blinks. Breaks at chapter ends and a lower, dimmer screen help.`,
      },
      {
        q: 'Can I use eye drops in the middle of a recording session?',
        a: `Use them during a break rather than mid-take. A drop can blur your vision for a moment, so let your eyes settle before you start reading again.`,
      },
      {
        q: 'Does a humidifier make noise in a recording booth?',
        a: `Some do. Put a quiet humidifier in the room that supplies the booth’s air and run it between takes, so it adds moisture without reaching the microphone.`,
      },
    ],
  },
  {
    slug: 'dry-eyes-in-an-evening-class-after-work',
    title: 'Dry eyes in an evening class after work',
    description:
      'An evening class after a full workday means a second round of screens and reading in a heated room. Why eyes give out by 8 p.m., and what helps.',
    category: 'using',
    addedOn: '2026-11-29',
    body: [
      {
        p: `Eyes often feel driest in an evening class because they’ve already had a full day: eight hours of screens and indoor air, a commute, then two or three more hours of slides, reading and notes in a heated or air-conditioned classroom. Take a real eye break between work and class, sit away from vents, keep your laptop low, blink fully during lectures, and use a lubricating drop as its label directs.`,
      },
      { h: 'Why the second shift feels worse' },
      {
        p: `Your eyes don’t start the evening fresh. Every hour of focused work slows blinking, and every hour in heated or cooled air speeds evaporation from the tear film. By the time a 6:30 class begins, the eye’s surface may have been running dry since mid-afternoon. Many adult learners also arrive tired, and tired eyes are less comfortable. Then the class asks for exactly what the workday did: reading small text, looking at a bright projector or screen, and concentrating hard.`,
      },
      { h: 'The gap between work and class' },
      {
        p: `The half hour between leaving work and sitting down in class is your one real chance to reset. Use it for your eyes rather than your phone:`,
      },
      {
        list: [
          `Walk outside or look out a window at distant things for a few minutes.`,
          `Close your eyes for a minute in the car or on the bus (not while driving).`,
          `If you use drops, this is a natural time; follow the label: {directions}.`,
          `Skip the phone scroll in the parking lot; it’s one more screen before three hours of them.`,
        ],
      },
      { h: 'Choosing a seat in the classroom' },
      {
        p: `Classrooms, labs and conference rooms used for evening courses are often heated or cooled for daytime use and stay that way at night. Where you sit makes a difference:`,
      },
      {
        list: [
          `Avoid seats directly under a ceiling vent or beside a wall heater.`,
          `Sit where you can see the screen without tilting your head back; looking up opens the eyes wider.`,
          `Choose a spot that isn’t facing a window with glare from parking-lot lights.`,
          `If the room is stuffy, a seat near the door gets a little air movement without a direct blast.`,
        ],
      },
      { h: 'Online classes from the kitchen table' },
      {
        p: `If your class meets online, the second shift happens at home, often on the same laptop you worked on since morning. Raise the laptop or use a separate monitor so the top of the screen is at eye level or a little below, turn on a lamp so the screen isn’t the only light in the room, and keep the heating vent from blowing across the table. Video classes add a small extra pull: watching faces and a shared screen at once keeps your eyes moving between windows. Our guide to [dry eyes from video calls](/guides/dry-eyes-from-video-calls) has more.`,
      },
      { h: 'Taking notes without staring' },
      {
        p: `Note-taking is where blinking slows most, because your eyes jump between the board, the slides and your page or keyboard. A few habits help: write in shorter bursts and look up between them, ask whether slides are posted afterward so you can listen more and copy less, and after each section, close your eyes for a few seconds while you think about what was said. Handwritten notes on paper are easier on the eyes than a second screen for some people.`,
      },
      { h: 'Homework after class' },
      {
        p: `Many evening students do readings late at night, after class ends. That’s a third reading session in one day. Where you can, move reading to a weekend morning, or at least to a well-lit room away from the heat. If you must read late, set a timer to stop every 20 minutes and look across the room. For exam weeks, [dry eyes while studying](/guides/dry-eyes-while-studying) covers longer cramming sessions.`,
      },
      { h: 'What Quell’s label covers' },
      {
        p: `Quell is designed to reinforce the tear film’s oil layer to help reduce moisture loss. The Drug Facts panel gives its Uses as: {uses}. It also says: {tip}. A bottle in a work bag or backpack should stay within the panel’s storage range: {storage}. That matters if you leave your bag in a car between work and class in the summer or winter. The full label is on the [Drug Facts page](/drug-facts).`,
      },
      { h: 'When the problem isn’t the schedule' },
      {
        p: `Long days explain a lot, but dryness that continues on days off, or eyes that hurt, look different or see differently, need an eye doctor. An optometrist or ophthalmologist can find the cause and decide what to do. The label’s guidance is: {stopUse} Our [self-check](/self-check) can help you put words to what you’re feeling before an appointment; it is not a diagnosis.`,
      },
    ],
    faq: [
      {
        q: 'Why are my eyes so dry in night class?',
        a: `They’ve usually already had a full day of screens and indoor air before class starts. Two or three more hours of reading slides and taking notes, often under a vent, dries them further.`,
      },
      {
        q: 'Where should I sit in class if I have dry eyes?',
        a: `Away from ceiling vents and wall heaters, and where you can see the screen without tilting your head back. Avoid facing a window with bright outdoor lights.`,
      },
      {
        q: 'Should I use eye drops before an evening class?',
        a: `The gap between work and class is a natural time if you use drops, following the label’s directions. Resting your eyes away from screens for a few minutes then helps as well.`,
      },
    ],
  },
  {
    slug: 'dry-eyes-for-baseball-umpires',
    title: 'Dry eyes for baseball and softball umpires',
    description:
      'Umpires track every pitch without blinking, in sun, wind and infield dust. Why their eyes dry out over a doubleheader, and what helps between innings.',
    category: 'using',
    addedOn: '2026-11-29',
    body: [
      {
        p: `Baseball and softball umpires get dry eyes because the job asks them to hold a steady, unblinking stare on every pitch, for two or three hours at a time, outdoors in sun, wind and drifting infield dust. Blink fully between pitches, use the breaks between innings and games for real eye rest, wear sunglasses on the bases when allowed, and use a lubricating drop as its label directs between games, not mid-inning.`,
      },
      { h: 'Why umpiring dries the eyes' },
      {
        p: `A plate umpire watches the ball from the pitcher’s hand to the catcher’s glove, and a blink at the wrong moment is a missed call. Base umpires watch tags and feet at the bag. That trained focus pushes blinks into the gaps between pitches, and many become partial blinks that don’t spread the tear film across the whole eye. Over a game, that adds up. Over a weekend tournament with four or five games, it adds up a lot.`,
      },
      { h: 'Behind the plate' },
      {
        p: `The plate umpire’s position brings its own conditions. Crouched behind the catcher, you’re close to the ground, where dirt kicked up by the batter and catcher drifts. The mask keeps a lot of it off your face, but on a gusty day fine dust gets through, and sweat can run into your eyes on hot days. Between batters and after foul balls, take the mask off for a moment, look away toward the outfield and blink several times. Something actually in the eye, a speck of grit you can’t blink out or a stinging that won’t stop, is a reason to step off and get it checked, not to put in drops.`,
      },
      { h: 'On the bases' },
      {
        p: `Base umpires stand for long stretches in open sun and wind, facing whichever way the play requires, which often means looking into the sun at some point in the game. Squinting narrows the eye but doesn’t take the place of full blinks. Where your association’s uniform rules allow sunglasses on the bases, they block glare and wind together; follow whatever your league or assignor says about eyewear, since rules vary.`,
      },
      { h: 'Doubleheaders, tournaments and travel' },
      {
        list: [
          `Between games, get out of the sun and wind, even if it’s just into your car with the vents pointed away from your face.`,
          `Close your eyes for a minute or two during the break instead of checking your phone.`,
          `Keep your gear bag in the shade; a bottle of drops left in a hot trunk can go past the label’s storage range.`,
          `On long drives to tournaments, aim the car’s air at your chest, not your eyes.`,
        ],
      },
      { h: 'Night games under lights' },
      {
        p: `Evening games change the problem. The sun is gone, but field lights are bright and directional, and following a ball up into them for a pop fly means staring into glare. Bugs drawn to the lights can also fly into eyes. Give your eyes a rest between innings by looking at the darker outfield or the sky away from the lights, rather than at the scoreboard or a phone.`,
      },
      { h: 'Using drops between games' },
      {
        p: `Quell is a lubricating eye drop designed to reinforce the tear film’s oil layer to help reduce moisture loss. Its Uses, per the Drug Facts panel: {uses}. The directions are: {directions}. A drop can blur vision for a moment, so put it in between games or during a long break, never right before you have to call a pitch. Wash or wipe your hands first, because hands that have been handling baseballs and gear aren’t clean, and follow the panel: {tip}.`,
      },
      {
        p: `Storage, per the label: {storage}. A dugout bench in July sun can run hotter than that, so a cooler bag in the shade or an inside pocket of your gear bag is a better home for the bottle. The [Drug Facts page](/drug-facts) has the full panel, including the warnings.`,
      },
      { h: 'The off-season and indoor work' },
      {
        p: `Many umpires also work indoor jobs, and winter brings heated rooms and screen time. If your eyes feel dry in December too, the field isn’t the only factor; [winter heating and dry eyes](/guides/winter-heating-and-dry-eyes) covers the indoor side. Referees and coaches in other sports face similar conditions; see [dry eyes for referees and coaches](/guides/dry-eyes-for-referees-and-coaches).`,
      },
      { h: 'When to see an eye doctor' },
      {
        p: `An umpire depends on sharp vision. If dryness comes with blurring that doesn’t clear when you blink, trouble judging distance, pain or light sensitivity, get it checked before your next assignment. An optometrist or ophthalmologist can find the cause and decide what to do. The label is clear: {stopUse}`,
      },
    ],
    faq: [
      {
        q: 'Why do umpires get dry eyes?',
        a: `Tracking every pitch means holding a steady stare and saving blinks for between pitches, for hours at a time, outdoors in sun, wind and dust. Many blinks become partial ones.`,
      },
      {
        q: 'Can an umpire use eye drops during a game?',
        a: `It’s better to wait for the break between games or a long pause. A drop can blur your vision briefly, which isn’t something you want right before calling a pitch.`,
      },
      {
        q: 'What should an umpire do if dirt gets in their eye?',
        a: `Step off, get out of the wind and try blinking it out. If something stays stuck or the eye keeps stinging or hurting, get it checked by a doctor or urgent care rather than using drops.`,
      },
    ],
  },
  {
    slug: 'dry-eyes-working-a-shift-on-christmas-day',
    title: 'Dry eyes working a shift on Christmas Day',
    description:
      'Working Christmas means a long shift on short staff, in heated air, then a family gathering after. How to keep your eyes comfortable through both.',
    category: 'seasonal',
    addedOn: '2026-11-29',
    body: [
      {
        p: `Working a shift on Christmas Day, which falls on a Friday this year, is hard on the eyes because it stacks a long, short-staffed shift in heated indoor air on top of an early start, little sleep and, often, a family gathering afterward. Keep vents and heaters off your face, take real eye breaks even when you can’t take long breaks, pack drops in a pocket, and use them as the label directs.`,
      },
      { h: 'Who works on Christmas, and what the day is like' },
      {
        p: `Hospitals, nursing homes, police and fire stations, hotels, restaurants, airports, gas stations, grocery and convenience stores, and plenty of factories and utilities stay open. For many people working the holiday, the shift itself is ordinary work under unusual conditions: fewer coworkers, more coverage per person, breaks that slip, and a building heated for a full crew but running with a skeleton one. People cover extra hours so colleagues can be home, and double shifts are common.`,
      },
      { h: 'Why your eyes feel it more than on a normal day' },
      {
        list: [
          `Short sleep. Christmas Eve celebrations, wrapping and an early alarm cut the night short, and tired eyes are less comfortable.`,
          `Fewer breaks. With fewer hands, a break to step outside or close your eyes is the first thing to go.`,
          `Dry heated air. December heat runs hard, and quiet buildings are often kept warm with little fresh air coming in.`,
          `More screens. Covering for absent coworkers often means more time at a computer, a register or a monitoring station.`,
        ],
      },
      { h: 'Small breaks that fit a busy shift' },
      {
        p: `You may not get your usual lunch, but you can almost always find 20 seconds. Each time you finish a task, look at something across the room or down a hallway and blink fully three or four times. When you wash your hands, close your eyes for a slow breath. If you work at a screen, lower its brightness to match the room and tilt it so you look slightly down. These are small, but over an eight- or twelve-hour shift they add up to many more full blinks.`,
      },
      { h: 'Your workstation on a quiet holiday' },
      {
        p: `With fewer people around, you may be able to change things that are normally fixed. Turn a desk fan away from your face, move a space heater so it warms your legs rather than blowing upward, or close a vent above a station you’ll sit at for hours. In a hospital, nursing station or control room, ask before adjusting anything shared, but a simple redirected vent rarely bothers anyone else.`,
      },
      { h: 'Packing for the shift' },
      {
        list: [
          `A bottle of drops in a pocket or locker, within the label’s storage range: {storage}.`,
          `A plan for clean hands before every use, since a busy shift means touching a lot of shared surfaces.`,
          `Glasses as a backup if you normally wear contacts. The label doesn’t give directions for contact lenses, so ask your eye doctor about using drops with them.`,
          `A scarf or hat for the walk to the car, since cold wind on a dark morning dries eyes too.`,
        ],
      },
      { h: 'Using Quell at work' },
      {
        p: `Quell is designed to reinforce the tear film’s oil layer to help reduce moisture loss. The Drug Facts panel gives its Uses as: {uses}. The directions are: {directions}. On a twelve-hour shift, that might mean once before you leave home, once around the middle of the shift and once after. A drop can blur vision briefly, so put it in when you can pause for a minute, not right before you drive, read a chart or hand over a patient. Also from the panel: {tip}.`,
      },
      { h: 'After the shift: the family gathering' },
      {
        p: `Many people head straight from work to a late Christmas dinner. That means a second heated room, sometimes a fireplace or candles, and a few hours of conversation, games or a holiday movie when your eyes are already worn. Sit away from the fireplace and the heater vents, and if someone has a humidifier, sit near it. Driving home late adds dashboard heat and oncoming headlights; [dry eyes when driving at night](/guides/dry-eyes-when-driving-at-night) has tips for that last leg.`,
      },
      { h: 'If you’re working nights' },
      {
        p: `A Christmas Eve night shift that ends on Christmas morning flips the schedule: you’re trying to sleep while the house is at its busiest. Blackout curtains, a cool, humidified bedroom and turning a heater vent away from the bed all help. Our guide to [dry eyes on the night shift](/guides/dry-eyes-on-the-night-shift) covers the routine in more depth.`,
      },
      { h: 'Ordering ahead of the holiday' },
      {
        p: `If you’re running low, order early rather than late. We ship from Brentwood, Tennessee, to US addresses, shipping is {shipping}, and {freeBottles} or more bottles ship free. No delivery date is promised, and December mail runs heavy, so don’t count on a bottle arriving before a particular shift. More holiday guides are in [Gifts and the holidays](/guides/topic/seasonal).`,
      },
      { h: 'When it’s more than a long day' },
      {
        p: `A hard shift explains tired, dry eyes for a day. If the dryness continues, or comes with pain, changes in vision or light sensitivity, see an optometrist or ophthalmologist, who can find the cause and decide what to do. The label says: {stopUse}`,
      },
    ],
    faq: [
      {
        q: 'Why do my eyes get so dry working holiday shifts?',
        a: `Short sleep, fewer breaks, more screen time while covering for others, and buildings heated with little fresh air all add up. Small, frequent eye breaks and redirected vents help most.`,
      },
      {
        q: 'How do I use eye drops on a 12-hour shift?',
        a: `Follow the label’s directions, which give a number of drops per day; many people spread them across the start, middle and end of a shift. Put drops in when you can pause for a minute.`,
      },
      {
        q: 'What day of the week is Christmas in 2026?',
        a: `Christmas Day 2026 falls on a Friday, so Christmas Eve is a Thursday. For many people working the holiday, that means a long weekend shift pattern.`,
      },
    ],
  },
  {
    slug: 'dry-eyes-in-the-week-between-christmas-and-new-years',
    title: 'Dry eyes the week between Christmas and New Year’s',
    description:
      'The days between Christmas and New Year’s scramble sleep, screens and indoor time. Why eyes get drier that week, and a simple routine to keep them comfortable.',
    category: 'seasonal',
    addedOn: '2026-11-29',
    body: [
      {
        p: `Eyes often feel drier in the week between Christmas and New Year’s because the usual structure disappears: people sleep late, stay up later, spend long hours indoors with the heat on, travel, and pick up new screens and games. This year that stretch runs from Saturday, December 26 to Thursday, December 31. Keep a loose routine with screen breaks, a humidifier and the label’s directions, and your eyes will notice.`,
      },
      { h: 'Why this week is different' },
      {
        p: `A normal week has built-in breaks for your eyes: a commute, meetings, errands, a walk to lunch. The in-between week strips many of them away. Some people are off work entirely; others are working with half the office gone. Either way, days blur together, and it’s easy to spend long stretches in one chair, in one heated room, looking at one screen. The tear film needs full, regular blinks, and long, unbroken focus cuts them down.`,
      },
      { h: 'The heat runs longer when everyone’s home' },
      {
        p: `With the household home from morning to night, the furnace runs more hours than on a workday, and heated air gets drier the longer it runs. Houseguests, a fireplace and cooking for a crowd add to it. A few changes help:`,
      },
      {
        list: [
          `Run a humidifier in the room where people gather, not only the bedroom.`,
          `Turn the thermostat down a couple of degrees; with more bodies in the house, it rarely feels colder.`,
          `Keep favorite chairs out of the path of floor vents and away from the fireplace.`,
          `Open a window for a few minutes after cooking, then close it; fresh air without a long draft.`,
        ],
      },
      { h: 'Sleep that drifts later every day' },
      {
        p: `Staying up late and sleeping in is part of the fun, but by Wednesday the schedule can be hours off, and short, broken sleep leaves eyes feeling scratchy in the morning. The heater cycling through the night dries the bedroom more when you’re in it longer. A humidifier and a lower nighttime thermostat help, and so does keeping a regular wake-up time within an hour or so, even if bedtime slides.`,
      },
      { h: 'New screens, games and gadgets' },
      {
        p: `New phones, tablets, laptops and game consoles get their heaviest use this week. Setting them up, learning them and playing with them all mean long stretches of close focus. Set a timer to look up every 20 minutes or so, keep a lamp on in the room rather than using the screen as the only light, and sit far enough back from a TV that you don’t have to scan the whole screen. If you’re setting up a new device, [setting up a new phone or laptop](/guides/dry-eyes-setting-up-a-new-phone-or-laptop-after-christmas) has device-specific tips.`,
      },
      { h: 'Travel home or to see family' },
      {
        p: `Many people travel this week, by car or by plane, and both are dry. Car heaters blow warm air at your face; aim the vents at your feet and the windshield instead. Cabin air on flights is dry on any route. A Quell bottle holds {size}, under TSA’s 3.4-ounce (100-milliliter) carry-on limit for liquids. [Dry eyes on a plane](/guides/dry-eyes-on-a-plane) covers in-flight habits.`,
      },
      { h: 'Getting outside' },
      {
        p: `A walk outside is one of the easiest eye breaks there is: your eyes focus far away and blink more naturally. Cold, windy days do dry the eyes, so sunglasses or a hat with a brim help, but twenty minutes outdoors usually leaves eyes feeling better than another twenty in front of a screen in a warm room.`,
      },
      { h: 'A simple routine for the week' },
      {
        list: [
          `Morning: open the curtains, run the humidifier in the living room, and look outside for a minute before picking up your phone.`,
          `Midday: a walk, an errand or a few minutes on the porch.`,
          `Afternoon screen time: a timer for breaks every 20 minutes.`,
          `Evening: lower the thermostat and keep the bedroom humidifier going.`,
          `If you use drops: follow the label: {directions}.`,
        ],
      },
      { h: 'Using Quell this week' },
      {
        p: `Quell is designed to reinforce the tear film’s oil layer to help reduce moisture loss. Its Uses: {uses}. If you’re traveling, keep the bottle in a carry-on or pocket rather than a cold trunk or hot dashboard; the label says {storage}. And from the panel: {tip}. The full label is on the [Drug Facts page](/drug-facts).`,
      },
      { h: 'If dryness hangs on past the holidays' },
      {
        p: `If your eyes stay dry once your routine is back in January, the holiday week wasn’t the cause. An optometrist or ophthalmologist can find the cause and decide what to do. The label says: {stopUse} More December guides are in [Gifts and the holidays](/guides/topic/seasonal).`,
      },
    ],
    faq: [
      {
        q: 'Why do my eyes feel dry over Christmas break?',
        a: `The week loses its usual breaks: people stay home with the heat on longer, sleep on a shifting schedule and spend more unbroken time on screens. Each of those dries the tear film.`,
      },
      {
        q: 'What days are between Christmas and New Year’s in 2026?',
        a: `Christmas falls on Friday, December 25, 2026, so the in-between week runs from Saturday, December 26 through New Year’s Eve on Thursday, December 31.`,
      },
      {
        q: 'Does having family over make the house drier?',
        a: `More people home usually means the furnace runs longer, and cooking and a fireplace add heat. A humidifier in the main room and a slightly lower thermostat help.`,
      },
    ],
  },
  {
    slug: 'dry-eyes-setting-up-a-new-phone-or-laptop-after-christmas',
    title: 'Dry eyes setting up a new phone or laptop',
    description:
      'Setting up a new phone, tablet or laptop after Christmas means hours of tiny text and staring. Settings that help your eyes, and when to take a break.',
    category: 'seasonal',
    addedOn: '2026-11-29',
    body: [
      {
        p: `Setting up a new phone, tablet or laptop dries the eyes because it’s hours of close, unbroken staring at small text: signing in, transferring photos, approving settings and typing passwords. Change the display settings first (larger text, lower brightness), split setup into shorter sessions, look away every 20 minutes, sit in a well-lit room away from heater vents, and use a lubricating drop as the label directs.`,
      },
      { h: 'Why setup is harder than normal use' },
      {
        p: `Ordinary screen use has pauses: you read, scroll, put the phone down. Setup has almost none. Each screen asks you to read fine print, find a button, type a code, check another device for a verification number, then wait for a progress bar you watch closely. Transferring a few years of photos and apps can take an afternoon. All of it is close focus, and close focus slows blinking, so the tear film evaporates between blinks.`,
      },
      { h: 'Change the display settings first' },
      {
        p: `The defaults on a new device are rarely right for your eyes. Before you start moving data over, spend two minutes on the display:`,
      },
      {
        list: [
          `Increase the text size. Most phones and laptops have a text size or display zoom setting.`,
          `Turn on automatic brightness, or lower brightness to match the room.`,
          `Use dark mode for setup screens at night if you find it more comfortable.`,
          `On a laptop, raise the screen so the top is at or just below eye level, using a stand or a stack of books.`,
        ],
      },
      { h: 'Split setup into sessions' },
      {
        p: `You don’t have to do it all at once. Do the essentials first: sign in, set up your passcode and get calls and messages working. Leave photo transfers, app logins and personalizing for later sessions. Many transfers run on their own once started, which is the perfect time to walk away. Check back every half hour rather than watching the progress bar.`,
      },
      { h: 'Passwords and codes without the squint' },
      {
        p: `Typing a long password from a note card, or reading a six-digit code from one screen and typing it into another, is some of the most intense focus in the whole process. A few things help: write passwords in large, clear print before you start, sit at a table with good light rather than on a couch in a dim room, and if a code is time-limited and you miss it, take a breath and request a new one rather than rushing. Your eyes don’t benefit from a race against a 30-second timer.`,
      },
      { h: 'Where you sit matters' },
      {
        p: `Setup often happens in the living room on Christmas afternoon, near the tree lights, the fireplace or a heater vent, with the room warmer than usual. Move to a spot with a lamp beside or behind you, away from vents and the fire, and keep the screen out of direct glare from a window. A humidifier nearby helps if the house has been heated for days with guests.`,
      },
      { h: 'Setting up a device for someone else' },
      {
        p: `If you’re the family tech helper, you may set up three or four devices in a day: a parent’s new phone, a child’s tablet, a partner’s laptop. That’s several hours of the same squinting. Take a real break between devices, and do the slow parts, such as transfers and updates, while you’re doing something else. Older relatives may want larger text on their new device too; set it up with them, rather than for them, so they know where to change it later.`,
      },
      { h: 'Using Quell during a long setup day' },
      {
        p: `Quell is designed to reinforce the tear film’s oil layer to help reduce moisture loss. Its Uses on the Drug Facts panel: {uses}. Directions: {directions}. A drop can blur your vision for a moment, so use it during a transfer or update, not while you’re trying to read a code. The panel also says: {tip}. The full label is on the [Drug Facts page](/drug-facts).`,
      },
      { h: 'Once the device is set up' },
      {
        p: `After the setup rush, the new device becomes part of daily life, and so does the screen time. The 20-20-20 habit (every 20 minutes, look about 20 feet away for about 20 seconds) works for any screen. More holiday screen-time ideas are in [holiday screen time and dry eyes](/guides/holiday-screen-time-and-dry-eyes), and more December guides are in [Gifts and the holidays](/guides/topic/seasonal).`,
      },
      { h: 'When to stop and see an eye doctor' },
      {
        p: `If your eyes still feel dry once the setup marathon is over, or you notice pain, blurring that doesn’t clear or sensitivity to light, an optometrist or ophthalmologist can find the cause and decide what to do. The label is clear: {stopUse}`,
      },
    ],
    faq: [
      {
        q: 'Why do my eyes hurt after setting up a new phone?',
        a: `Setup is hours of close focus on small text with almost no breaks, which slows blinking and dries the eye’s surface. Larger text, lower brightness and shorter sessions help.`,
      },
      {
        q: 'What phone settings are easier on dry eyes?',
        a: `A larger text size, automatic or lower brightness, and dark mode at night are easy places to start. Holding the phone a little lower and farther away also helps.`,
      },
      {
        q: 'How long should I take breaks when setting up a new laptop?',
        a: `Look away from the screen every 20 minutes for about 20 seconds, and step away entirely while photos and apps transfer. Splitting setup over a couple of days is fine.`,
      },
    ],
  },
  {
    slug: 'can-i-use-eye-drops-without-seeing-a-doctor',
    title: 'Can I use eye drops without seeing a doctor?',
    description:
      'Over-the-counter lubricating drops are made to be used without a visit first, by the label. When that’s fine, and when to see a doctor before you start.',
    category: 'choosing',
    addedOn: '2026-11-29',
    body: [
      {
        p: `Yes, for ordinary dryness. Over-the-counter lubricating eye drops like Quell are sold without a prescription so adults can use them on their own, following the Drug Facts label. See a doctor first, though, if your eye hurts, your vision has changed, something got into the eye, you were injured, you wear contact lenses, or the drops are for a child. And stop and ask a doctor if symptoms last past what the label allows.`,
      },
      { h: 'What “over the counter” means for you' },
      {
        p: `A prescription drop needs a doctor to decide you should use it. An over-the-counter drop is meant to be chosen and used by the buyer, which is why everything you need is printed on the box in the Drug Facts panel: what it’s for, how to use it, and when to stop. Quell is over the counter, so there’s nothing to upload and no prescription to show at checkout. [Can I buy eye drops without a doctor’s note?](/guides/can-i-buy-eye-drops-without-a-doctors-note) covers the buying side; this guide is about using them.`,
      },
      { h: 'When it’s reasonable to start on your own' },
      {
        list: [
          `Your eyes feel dry, gritty or tired after screens, heated rooms, wind or a long day.`,
          `The dryness comes and goes with the weather, the season or your schedule.`,
          `Your vision is normal once you blink, and nothing hurts.`,
          `You’re an adult using the drop for yourself, without contact lenses in.`,
        ],
      },
      {
        p: `In those cases the label is your guide. Quell’s Uses read: {uses}. Its directions: {directions}. Read the warnings before your first drop: {warnings}.`,
      },
      { h: 'When to see a doctor before using any drops' },
      {
        list: [
          `Eye pain, rather than mild discomfort.`,
          `A change in vision that doesn’t clear when you blink.`,
          `Something in the eye: grit you can’t blink out, a splash of a chemical, smoke or a spark. Chemicals call for Poison Control or urgent care right away.`,
          `An injury, such as a poke, a scratch or a blow to the eye.`,
          `Sudden sensitivity to light.`,
          `Recent eye surgery, in which case the surgeon’s instructions come first.`,
        ],
      },
      {
        p: `None of these is a dry-eye problem to fix with a lubricating drop. Our list of [eye symptoms that need a doctor](/guides/eye-symptoms-that-need-a-doctor) explains which ones are urgent.`,
      },
      { h: 'What the label leaves to a doctor or pharmacist' },
      {
        p: `A label can’t cover everyone. Quell’s doesn’t give directions for contact lens wearers, for children, or for using it alongside other eye drops, including prescription ones. If any of those apply, ask your eye doctor or pharmacist before you start. A pharmacist is often the quickest route: you can ask at the counter without an appointment, and bringing the box or a photo of the Drug Facts panel helps them answer.`,
      },
      { h: 'How long to go before getting checked' },
      {
        p: `Starting without a doctor doesn’t mean continuing without one forever. The label itself draws the line: {stopUse} If you find you need drops every day for weeks, or the dryness keeps coming back however careful you are, that’s worth an appointment too. An optometrist or ophthalmologist can find the cause and decide what to do; [which one to see](/guides/optometrist-or-ophthalmologist) explains the difference.`,
      },
      { h: 'Making the most of a doctor visit later' },
      {
        list: [
          `Note when your eyes feel worst: time of day, place, activity.`,
          `Bring the drops you’ve used, or a photo of their label.`,
          `Write down how often you’ve been using them.`,
          `Mention any medicines you take; your doctor or pharmacist can say whether they matter for your eyes.`,
        ],
      },
      {
        p: `The [self-check](/self-check) can help you organize what you’re feeling into a few clear answers to bring along. It is not a diagnosis.`,
      },
      { h: 'Buying for yourself versus someone else' },
      {
        p: `The over-the-counter idea assumes the person using the drops reads the label. If you’re buying for a parent, a partner or a roommate, pass the box along with the bottle, or point them to the panel online, so they can check the warnings and directions themselves. If they have any of the reasons above to see a doctor first, a bottle of drops isn’t a substitute for that visit, however kindly meant.`,
      },
      { h: 'Habits that help with or without drops' },
      {
        p: `Whatever you decide, a few changes reduce how hard your eyes have to work: full blinks and breaks at screens, a humidifier in heated rooms, vents and fans pointed away from your face, and wraparound sunglasses in wind. Quell is designed to reinforce the tear film’s oil layer to help reduce moisture loss; those habits slow moisture loss from the other side.`,
      },
    ],
    faq: [
      {
        q: 'Do I need to see a doctor before using lubricating eye drops?',
        a: `Not for ordinary dryness in an adult. Over-the-counter drops are meant to be used by following the label. See a doctor first for pain, vision changes, injuries or anything in the eye.`,
      },
      {
        q: 'Can a pharmacist tell me if eye drops are okay to use?',
        a: `A pharmacist can help with questions the label doesn’t answer, such as using drops with contact lenses or other eye medicines. Bring the box or a photo of the Drug Facts panel.`,
      },
      {
        q: 'When should I stop using eye drops and see a doctor?',
        a: `{stopUse}`,
      },
    ],
  },
  {
    slug: 'what-to-look-for-in-eye-drops-if-you-travel-often',
    title: 'What to look for in eye drops if you travel often',
    description:
      'Frequent travelers need eye drops that fit a carry-on, survive a hot or cold bag and stay clean on the go. What to check on the label and bottle.',
    category: 'choosing',
    addedOn: '2026-11-29',
    body: [
      {
        p: `If you travel often, look for eye drops that fit TSA’s carry-on liquids rule, tolerate the temperatures your bag will see, are easy to keep clean in a pocket, and come with directions you can follow on any schedule. Check the bottle size, the storage line and the warnings on the Drug Facts panel before you pack, and carry the drops with you, not in checked luggage or a car.`,
      },
      { h: 'Size: will it go through security?' },
      {
        p: `TSA’s liquids rule for carry-on bags allows containers of 3.4 ounces (100 milliliters) or less in a single quart-size bag. Nearly every eye drop bottle is far smaller than that; a Quell bottle holds {size}. If you also carry a large toiletry kit, the drops still have to fit in the same bag as everything else. [Are eye drops TSA compliant?](/guides/are-eye-drops-tsa-compliant) has the full rule, including the separate allowance for medically necessary liquids.`,
      },
      { h: 'Storage range: will it survive the trip?' },
      {
        p: `Travel exposes a bottle to more temperature swings than a bathroom shelf ever does: a parked rental car, a cold airplane hold, a sunny beach bag, a hotel window sill. Every Drug Facts panel has an Other information section with a storage line. Quell’s reads: {storage}. When you compare drops, look at that line and think about where yours will actually travel. Then plan to keep the bottle on your person: a jacket, a purse or a carry-on stays near room temperature far more often than a checked bag or a trunk. [Eye drops in a hot car](/guides/eye-drops-in-a-hot-car) explains why the car is the worst spot.`,
      },
      { h: 'Bottle or single-use vials' },
      {
        p: `Some lubricating drops come in multi-dose bottles, others in strips of single-use vials. For travel, each has trade-offs:`,
      },
      {
        list: [
          `A bottle is one small item to keep track of and is easy to fit in a liquids bag.`,
          `Vials are disposable, so a lost one isn’t a loss of your whole supply, but they’re easy to crush in a pocket and create trash on the go.`,
          `Either way, the label tells you how to keep it clean. Quell’s: {tip}.`,
        ],
      },
      {
        p: `[Single-use vials vs. multi-dose bottles](/guides/single-use-vials-vs-multi-dose-bottles) compares them in more detail. Quell comes in a bottle.`,
      },
      { h: 'Directions that fit a travel day' },
      {
        p: `A drop whose directions are simple is easier to follow across time zones. Quell’s say: {directions}. That doesn’t depend on clock time, so after a flight that crosses several time zones, count the day from when you wake rather than by the hour at home. If you’re unsure how to space doses on a long travel day, a pharmacist can help; the label doesn’t set a schedule.`,
      },
      { h: 'Preservative-free, and what it means for frequent use' },
      {
        p: `Travelers often use drops more on travel days than at home, because cabin air, hotel heating and long drives all dry the eyes. Quell is preservative-free. If you’re comparing drops for frequent use, the panel’s inactive ingredients list shows whether a preservative is included; [what does preservative-free mean?](/guides/what-does-preservative-free-mean) explains what to look for. Whatever you choose, use it the number of times the label directs, not more because you’re traveling.`,
      },
      { h: 'Read the warnings once, at home' },
      {
        p: `The middle of an airport isn’t the place to discover a warning that applies to you. Read the whole panel before your first trip with a new drop. Quell’s warnings include: {warnings}. The panel also notes: {doNotUse}. That second line matters on trips where the bottle has been through heat; if it ever looks different from the label’s description of {milky}, don’t use it.`,
      },
      { h: 'A small travel checklist' },
      {
        list: [
          `Drops in your carry-on liquids bag or a jacket pocket, never in checked luggage.`,
          `A spare bottle at home or in your work bag if you travel weekly.`,
          `Hand sanitizer or a plan to wash your hands before using them.`,
          `Sunglasses for windy, bright destinations, and a reminder to aim the plane or car vent away from your face.`,
        ],
      },
      { h: 'When travel isn’t the reason' },
      {
        p: `If your eyes are dry at home too, or the dryness lasts after you’ve been back for a while, see an optometrist or ophthalmologist, who can find the cause and decide what to do. The label says: {stopUse} For the in-flight routine itself, see [dry eyes on a plane](/guides/dry-eyes-on-a-plane).`,
      },
    ],
    faq: [
      {
        q: 'What size eye drops can I take on a plane?',
        a: `TSA allows carry-on liquid containers of 3.4 ounces (100 milliliters) or less in a quart-size bag. A Quell bottle holds {size}, well under that.`,
      },
      {
        q: 'Should I pack eye drops in checked luggage?',
        a: `It’s better to keep them in your carry-on or a pocket. Checked bags can get much hotter or colder than the label’s storage range, and you can’t reach them during the flight.`,
      },
      {
        q: 'How do I use eye drops when I change time zones?',
        a: `Count the day from when you wake up at your destination and follow the label’s number of drops per day. A pharmacist can help with spacing on a long travel day.`,
      },
    ],
  },
  {
    slug: 'what-to-look-for-in-eye-drops-if-you-work-at-a-computer',
    title: 'What to look for in eye drops for computer work',
    description:
      'At a desk, you may reach for drops several times a day. What to check on the label, why preservative-free matters to many people, and what drops can’t fix.',
    category: 'choosing',
    addedOn: '2026-11-29',
    body: [
      {
        p: `If you work at a computer, look for a lubricating eye drop whose Uses cover dryness, whose directions fit into a workday, and whose ingredient list you’re comfortable using several times a day, which leads many people to preservative-free drops. Keep it at room temperature at your desk, and pair it with screen breaks and a lower monitor. Drops help with the tear film; they don’t change how often you blink.`,
      },
      { h: 'Start with the Uses line' },
      {
        p: `Every over-the-counter drop’s Drug Facts panel starts with what it’s for. For desk work, you want a drop whose Uses describe dryness. Quell’s say: {uses}. Drops labeled mainly for something else, such as itching, aren’t built for the same job, so read this line before anything on the front of the box. [How to compare two eye drop labels side by side](/guides/how-to-compare-two-eye-drop-labels) walks through each section.`,
      },
      { h: 'Directions that fit an eight-hour day' },
      {
        p: `Screen work tempts people to use drops whenever their eyes feel dry. The label sets the amount instead. Quell’s directions read: {directions}. In a typical office day, that might mean once before you start, once around lunch and once in the late afternoon, though the label doesn’t set times. [Eye drops before or after computer work?](/guides/eye-drops-before-or-after-computer-work) looks at timing in more detail. If you find you need more than the label gives, that’s a sign to see an eye doctor, not to use more.`,
      },
      { h: 'Ingredients you’ll use daily' },
      {
        p: `A drop you use once on a windy day and a drop you use every workday are different decisions. Many people who use drops often prefer preservative-free ones, and the site’s own FAQ notes that preservatives such as benzalkonium chloride are a common source of irritation for people using drops several times a day. Quell is preservative-free. Its active ingredients are {actives}, and its inactive ingredients are {inactives}. Read the inactive list as well as the actives; that’s where a preservative would appear.`,
      },
      { h: 'Storage at a desk' },
      {
        p: `A desk drawer is usually a fine place for a bottle. The things to avoid at work are the windowsill in summer sun, the top of a space heater or computer tower, and a car between the office and home. Quell’s storage line reads: {storage}. Keep the cap on and the tip clean, as the label says: {tip}.`,
      },
      { h: 'What drops can’t do for screen eyes' },
      {
        p: `Screens dry the eyes mainly because people blink less and less completely while they concentrate. A lubricating drop is designed to support the tear film; Quell is designed to reinforce the tear film’s oil layer to help reduce moisture loss. It doesn’t make you blink more. That part is up to your setup and your habits:`,
      },
      {
        list: [
          `Lower the monitor so its top is at or just below eye level.`,
          `Every 20 minutes, look across the room for about 20 seconds and blink fully a few times.`,
          `Turn desk fans and overhead vents away from your face.`,
          `Match screen brightness to the room so you’re not squinting.`,
          `Use a humidifier near your desk in winter if your workplace allows it.`,
        ],
      },
      {
        p: `[How often should I take a break from screens?](/guides/how-often-should-i-take-a-break-from-screens) explains why those breaks matter.`,
      },
      { h: 'Glasses, contacts and other drops' },
      {
        p: `If you wear glasses, you can use drops normally; take the glasses off first. If you wear contact lenses, the Quell label doesn’t give directions for them, so ask your eye doctor before using any drops with your lenses in. The same goes for combining drops with prescription eye drops: the label doesn’t cover it, and a pharmacist or eye doctor can tell you whether and how.`,
      },
      { h: 'One bottle at work, one at home' },
      {
        p: `If you use drops on workdays and at home, some people keep a bottle in each place so they aren’t carrying one back and forth in a bag that sits in a hot or cold car. Each bottle should be stored the same way and kept clean. Write the date you opened it on the box if that helps you keep track, and check each one for the color described on the panel before use.`,
      },
      { h: 'Signs it’s more than screen time' },
      {
        p: `Dryness that stays on weekends and vacations, eye pain, blurred vision that doesn’t clear when you blink, or eyes that look different are reasons to see an optometrist or ophthalmologist, who can find the cause and decide what to do. The label puts it this way: {stopUse}`,
      },
    ],
    faq: [
      {
        q: 'What kind of eye drops are good for computer users?',
        a: `Look for a lubricating drop whose Uses cover dryness and whose directions fit your workday. Many people who use drops often prefer preservative-free ones; check the inactive ingredients.`,
      },
      {
        q: 'Should I keep eye drops at my desk?',
        a: `A desk drawer at room temperature is usually a good spot. Avoid sunny windowsills, the top of a heater or computer, and leaving the bottle in a car.`,
      },
      {
        q: 'Do eye drops make up for not taking screen breaks?',
        a: `No. Screens dry the eyes because you blink less, and drops don’t change that. Breaks, a lower monitor and redirected vents work alongside drops.`,
      },
    ],
  },
  {
    slug: 'glycerin-vs-carboxymethylcellulose-eye-drops',
    title: 'Glycerin vs. carboxymethylcellulose eye drops',
    description:
      'Glycerin and carboxymethylcellulose are two lubricant ingredients found on eye drop labels. How to tell which a drop has, and what Quell contains.',
    category: 'formula',
    addedOn: '2026-11-29',
    body: [
      {
        p: `Glycerin (also called glycerol) and carboxymethylcellulose sodium are two different lubricant ingredients you’ll see in the active ingredients line of over-the-counter eye drops. Neither name tells you a drop is right for you on its own. Quell contains glycerol, plus polysorbate 80 and light mineral oil; it doesn’t contain carboxymethylcellulose. Check the Drug Facts panel to see which a drop has, and ask a pharmacist to compare.`,
      },
      { h: 'Where each name appears on a label' },
      {
        p: `On an over-the-counter eye drop, the active ingredients are listed at the top of the Drug Facts panel, each with its strength and its purpose. That’s where you’ll find glycerin, glycerol or carboxymethylcellulose sodium if a drop uses them. Inactive ingredients are listed separately, lower down. [Active vs. inactive ingredients in eye drops](/guides/active-vs-inactive-ingredients-in-eye-drops) explains the difference.`,
      },
      {
        p: `Quell’s active ingredients line lists: {actives}. Its stated purposes are Lubricant for the first two and Emollient for the third. No carboxymethylcellulose appears in either the active or the inactive list.`,
      },
      { h: 'Glycerin and glycerol: one ingredient, two names' },
      {
        p: `Glycerin and glycerol are the same substance. Some labels use one name and some the other. Quell’s panel says {glycerol}. If you’re searching for glycerin eye drops, a drop that lists glycerol counts. [Glycerin vs. glycerol in eye drops](/guides/glycerin-vs-glycerol-in-eye-drops) covers the naming, and [what does glycerin do in eye drops?](/guides/what-does-glycerin-do-in-eye-drops) covers its role.`,
      },
      { h: 'What carboxymethylcellulose is' },
      {
        p: `Carboxymethylcellulose sodium is a different lubricant ingredient from glycerin, and people sometimes shorten it to CMC, though a label spells it out. Quell doesn’t contain it, so this guide says nothing about how it behaves in the eye; a pharmacist can. When it appears, the panel lists it in the active ingredients line with its own strength, just like glycerin would.`,
      },
      { h: 'How the two compare on a label' },
      {
        list: [
          `Both, when used, are listed as active ingredients with the purpose “Lubricant.”`,
          `A drop can contain one, the other, both, or neither, so read the whole active line.`,
          `The strength listed next to each is specific to that product; it isn’t a measure of how well the drop works.`,
          `The rest of the formula, including inactive ingredients and whether there’s a preservative, varies by product and matters as much as the active line.`,
        ],
      },
      { h: 'Which is better for dry eyes?' },
      {
        p: `There’s no answer on a label to that question, and this guide won’t pretend there is. Different people prefer different drops, and the reason one works well for someone can be the whole formula rather than a single ingredient. What you can do is read each panel’s Uses line to make sure it covers dryness, compare the active and inactive lists, and ask a pharmacist or eye doctor if you have a reason to prefer one ingredient over another. Quell’s Uses: {uses}.`,
      },
      { h: 'Reading the strengths' },
      {
        p: `Next to each active ingredient, the panel prints a strength; Quell’s appear in its active ingredients line above, exactly as printed. A larger number on one product than another doesn’t mean that drop is stronger in any useful sense, because the two ingredients are different substances doing their work in different formulas. Compare strengths only between drops with the same ingredient, and even then, the rest of the formula matters. [What the percentages on eye drop labels mean](/guides/what-the-percentages-on-the-label-mean) explains how to read those numbers.`,
      },
      { h: 'Questions to ask a pharmacist' },
      {
        list: [
          `Is there a reason to choose glycerin over carboxymethylcellulose or the reverse for me?`,
          `Does either drop have a preservative, and does that matter for how often I’ll use it?`,
          `Can I use this with the other eye drops or medicines I take?`,
          `What should I do if a new drop feels different from my old one?`,
        ],
      },
      { h: 'Why Quell uses three actives' },
      {
        p: `Quell combines two lubricants with an emollient, light mineral oil. It is designed to reinforce the tear film’s oil layer to help reduce moisture loss. [Why does Quell have three active ingredients?](/guides/why-quell-has-three-active-ingredients) explains the combination. The full list of what’s inside, including emu oil and manuka honey, is on the [Drug Facts page](/drug-facts).`,
      },
      { h: 'Switching from one to the other' },
      {
        p: `If you’ve been using a drop with carboxymethylcellulose and want to try one with glycerin, or the reverse, read the new label before your first drop, including its warnings. Quell’s include: {warnings}. Its appearance is also different from many clear drops; the panel says: {milky}. If you use other eye drops or prescription drops, the Quell label doesn’t cover using them together, so ask your pharmacist or eye doctor. And if your eyes aren’t comfortable after switching, the label is clear: {stopUse}`,
      },
    ],
    faq: [
      {
        q: 'Is glycerin the same as carboxymethylcellulose in eye drops?',
        a: `No. They’re two different lubricant ingredients. Glycerin is also called glycerol, and carboxymethylcellulose sodium is a separate ingredient that Quell doesn’t contain. A label lists whichever it contains among its actives.`,
      },
      {
        q: 'Does Quell contain carboxymethylcellulose?',
        a: `No. Quell’s active ingredients are {actives}. Carboxymethylcellulose doesn’t appear in its active or inactive ingredients.`,
      },
      {
        q: 'How do I know if eye drops contain glycerin?',
        a: `Look at the active ingredients line at the top of the Drug Facts panel. It may say glycerin or glycerol; both names mean the same ingredient.`,
      },
    ],
  },
  {
    slug: 'what-does-apply-mean-in-eye-drop-directions',
    title: 'What does “apply” mean in eye drop directions?',
    description:
      'Eye drop directions say “apply 1 drop.” What “apply” means in practice, where the drop goes, and what the label leaves to your doctor.',
    category: 'label',
    addedOn: '2026-11-29',
    body: [
      {
        p: `In eye drop directions, “apply” means put the drop into the eye itself: onto the surface of the eye, usually into the small pocket you make by gently pulling down the lower lid. It doesn’t mean rubbing it on the lid, the skin around the eye or the lashes. Quell’s directions read: {directions}. The label doesn’t describe technique, so the steps below are general, and a pharmacist can show you.`,
      },
      { h: 'Why labels say “apply”' },
      {
        p: `Labels use short, standard verbs so the directions fit on a small panel. “Apply” covers putting a drop or an ointment into the eye without saying exactly how, because technique varies from person to person. The key information is in the rest of the sentence: how many drops, how often, and where. [The Directions section on an eye drop label](/guides/directions-section-eye-drop-label) covers the whole line; this guide is about that first word.`,
      },
      { h: 'Where the drop goes' },
      {
        p: `The target is the eye’s surface, where the tear film sits. A drop that lands on closed lids, lashes or cheek doesn’t reach it. That’s why [drops on your eyelids](/guides/can-you-put-eye-drops-on-your-eyelids) aren’t the same as drops in your eye, and why it’s worth knowing [how to tell if the drop went in](/guides/how-do-i-know-if-the-eye-drop-went-in). The tear film has oil, water and mucus layers, and a lubricating drop needs to mix into it to do its job.`,
      },
      { h: 'Applying one drop, step by step' },
      {
        list: [
          `Wash your hands.`,
          `Tilt your head back or lie down, and look up.`,
          `Gently pull down your lower lid with one finger to make a small pocket.`,
          `Hold the bottle above the eye without touching it to the eye, lid or lashes, and squeeze one drop into the pocket.`,
          `Let go of the lid, close your eyes gently for a moment, and blink a few times.`,
          `Wipe any extra from your cheek with a clean tissue.`,
        ],
      },
      {
        p: `The label’s own cleanliness instruction applies to every step: {tip}.`,
      },
      { h: '“1 drop” and “in each eye”' },
      {
        p: `The directions say how much to apply and where. One drop is one drop, not a stream or two. If a drop misses, it’s reasonable to try again, since the first never reached the eye. “In each eye” means the same amount goes in the other eye too. If only one eye feels dry, or you’re unsure whether both need drops, [do you put eye drops in both eyes?](/guides/do-you-put-eye-drops-in-both-eyes) covers that question, and your eye doctor can advise.`,
      },
      { h: 'What “apply” doesn’t cover' },
      {
        p: `The Quell label doesn’t give directions for applying drops with contact lenses in, for children, or alongside other eye drops. Those are questions for your eye doctor or pharmacist. It also doesn’t say anything about makeup, eyelid wipes or other products around the eye. The panel’s caution is: {warnings}. That second part, for use in the eyes only, is the plain meaning of “apply” here: into the eye, nowhere else.`,
      },
      { h: 'Apply, instill, use: the same instruction' },
      {
        p: `Different labels and pharmacy printouts say the same thing in different words. “Instill” is a word you may see on prescription instructions; it means the same as apply: put drops into the eye. “Use 1 drop” on another product means the same, too. What changes from product to product is the number of drops and how often, so always follow the directions on the bottle you’re holding, not the one you used before. If a doctor has given you different directions, follow up with them; [doctor’s directions differ from the eye drop label?](/guides/what-if-a-doctor-gives-different-eye-drop-directions) explains.`,
      },
      { h: 'If applying drops is hard for you' },
      {
        p: `Many people flinch, blink at the wrong moment or can’t see the bottle tip. Practice helps, and so do small changes: lying down, using a mirror, resting your hand on your forehead to steady it, or having someone else help. Our guides on [putting in drops without flinching](/guides/how-to-put-in-eye-drops-without-flinching) and [using a mirror](/guides/how-to-put-in-eye-drops-using-a-mirror) go through each. A pharmacist can also show you at the counter.`,
      },
      { h: 'Before you apply a new bottle' },
      {
        p: `Check the bottle before your first drop. The panel says: {doNotUse}. Its normal look is described as: {milky}. Store it as directed: {storage}. The whole panel is on the [Drug Facts page](/drug-facts). And if applying the drops brings pain, vision changes or dryness that doesn’t settle, the label says: {stopUse}`,
      },
    ],
    faq: [
      {
        q: 'What does apply mean on eye drops?',
        a: `It means put the drop into the eye itself, usually into the pocket made by gently pulling down the lower lid. It doesn’t mean applying it to the lid, lashes or skin.`,
      },
      {
        q: 'Do you apply eye drops on the eyelid or in the eye?',
        a: `In the eye. A drop on the eyelid or lashes doesn’t reach the tear film on the eye’s surface. The label’s warnings say the product is for use in the eyes only.`,
      },
      {
        q: 'What should I do if an eye drop misses my eye?',
        a: `Since the drop never reached the eye, it’s reasonable to try again. Wipe your cheek with a clean tissue, steady your hand and keep the bottle tip from touching anything.`,
      },
    ],
  },
  // @@END
]
