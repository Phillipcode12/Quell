import type { Guide } from '@/lib/guide-types'

export const DAILY_20261204_A: Guide[] = [
  /*
   * Sources fetched 2026-12-04 for dry-eye-relief-franklin-tn:
   * - https://data.rcc-acis.org/StnData, sid USC00403280, NOAA 1991-2020 monthly
   *   normals (raw: .daily-job/acis1204/USC00403280.json and
   *   .daily-job/a1204/mint-USC00403280.json)
   *   (FRANKLIN SEWAGE PLANT, elev 663 ft: Jan max 49.1 F, min 28.6 F; Feb min
   *   31.1 F; Dec min 31.8 F; Jul max 90.8 F, min 68.5 F; Aug max 90.2 F;
   *   monthly precip sums to 53.79 in, May wettest 5.39, Oct driest 3.47;
   *   snowfall sums to 1.7 in, Jan 0.9)
   * - .daily-job/relhum23.txt (NCEI relhum23), NASHVILLE, TN (no Franklin row):
   *   Jan 80/64, Mar 79/54, Apr 80/51, Aug 89/55, Sep 89/55, Oct 86/53,
   *   Dec 81/63, morning/afternoon
   * - .daily-job/wndspd23.txt, NASHVILLE: Jan-Apr windiest, Aug calmest
   *   (compared only, no speeds stated)
   * - https://www.franklintn.gov/government/departments-a-j/communications/public-outreach-special-events/annual-events-festivals
   *   (Christmas Parade December 5, 2026; Dickens of a Christmas December
   *   12-13, 2026, downtown)
   * Brentwood as Quell's shipping origin is a site fact (brief).
   */
  {
    slug: 'dry-eye-relief-franklin-tn',
    title: 'Dry eye relief in Franklin, Tennessee',
    description:
      'Franklin’s driest afternoons come in April and October, not midwinter. NOAA’s numbers, furnace season and spring wind, plus daily dry eye habits.',
    category: 'local',
    addedOn: '2026-12-04',
    body: [
      {
        p: `Dry eye relief in Franklin, Tennessee, follows the calendar. Nashville’s records, the nearest in NOAA’s humidity table, put the driest afternoons in April and October, and furnaces dry the air indoors from late fall into March. Keep heat vents off your face, blink fully at screens, use a lubricating drop exactly as its label directs, and see an eye doctor about pain or changes in vision.`,
      },
      { h: 'What NOAA’s normals say about Franklin' },
      {
        p: `NOAA’s 1991–2020 climate normals for the Franklin Sewage Plant station, at 663 feet and published through the National Weather Service’s NOWData, describe a warm, rainy town with short, mild winters:`,
      },
      {
        list: [
          `July is the hottest month, with a normal high of 90.8°F and a low of 68.5°F. August is close behind at 90.2°F.`,
          `January’s normal high is 49.1°F and its low 28.6°F. February and December lows sit just under freezing, at 31.1°F and 31.8°F.`,
          `Monthly precipitation adds up to about 53.8 inches. May is the wettest month at 5.39 inches; October is the driest at 3.47.`,
          `Snowfall normals total about 1.7 inches a year, with January’s 0.9 inch the largest share.`,
        ],
      },
      {
        p: `Rain is spread through all twelve months, and even the driest one averages close to three and a half inches. So when eyes feel parched in Franklin, the sky usually isn’t the cause. The usual suspects are heated rooms in winter, wind from January into spring, and the drier afternoons of April and October.`,
      },
      { h: 'Why April and October afternoons feel driest' },
      {
        p: `NOAA’s relative humidity table carries no Franklin row, so the closest station is Nashville. Mornings there are damp all year, from 79 percent in March to 89 percent in August and September. Afternoons drop much lower. April averages 51 percent, the lowest of any month, October follows at 53 and March at 54. January afternoons average 64 percent, and December 63.`,
      },
      {
        p: `That swing describes a typical Franklin spring or fall day: a cool, dewy start, then a warm afternoon when the air pulls moisture off any wet surface, the eye included. Weekend games, yard work and walks along Main Street in April land in the driest part of the year. A few changes help:`,
      },
      {
        list: [
          `Schedule mowing, mulching and leaf blowing for the morning when you can, and wear wraparound glasses for the blower.`,
          `Choose sunglasses that sit close to the face on breezy afternoons, since they block moving air as well as light.`,
          `Give your eyes a few slow, complete blinks when you come back inside.`,
          `Read our page on [dry air, wind and altitude](/guides/dry-air-wind-and-altitude) for why moving air speeds evaporation from the tear film.`,
        ],
      },
      { h: 'Spring wind in Middle Tennessee' },
      {
        p: `NOAA’s wind table for Nashville shows January through April as the windiest stretch of the year and August as the calmest. Wind thins the tear film faster than still air at the same humidity, because it keeps carrying away the moist layer just above the eye. In January that wind is cold; by April it’s mild, and it arrives in the same month that afternoon humidity bottoms out. Driving with the windows down, standing on an open sideline or riding a bike into a headwind all add up. Close the windows on breezy highway drives, and point the car’s vents at your chest rather than your face.`,
      },
      { h: 'Winter in Franklin: damp outside, dry indoors' },
      {
        p: `By the numbers, a Franklin winter is gentle. Still, nights near or below freezing from December through February keep the heat running most evenings. When a furnace warms cold air to room temperature without adding water, the relative humidity inside drops sharply, even while Nashville’s winter afternoons outdoors average in the 60s. That’s why a living room can feel dry on a gray, drizzly January day.`,
      },
      {
        list: [
          `Turn floor registers and space heaters away from the couch, the desk and the bed.`,
          `Run a humidifier in the bedroom. Our guide to [whether a humidifier helps dry eyes](/guides/does-a-humidifier-help-dry-eyes) covers placement and cleaning.`,
          `Send the car’s heat to the floor and the defroster to the glass, not to your face.`,
          `Turn ceiling fans off on cold nights; they keep air moving across your eyes while you sleep.`,
        ],
      },
      { h: 'Screens, commutes and December downtown' },
      {
        p: `People blink less while reading a screen or watching the road, and every partial blink leaves part of the eye uncovered a little longer. A long commute each way, followed by hours at a laptop, stacks those two habits. Look away from the screen every 20 minutes, blink fully a few times, and set the monitor a little below eye level so your lids cover more of each eye.`,
      },
      {
        p: `December brings the town outdoors. The City of Franklin’s annual events calendar lists the Christmas Parade on December 5, 2026, and Dickens of a Christmas downtown on December 12 and 13. An afternoon on Main Street means cold air outside, then warm, dry shops and restaurants inside. Wear glasses outdoors, take short breaks indoors, and keep a bottle of drops in a coat pocket rather than in a car that sits in the cold all afternoon.`,
      },
      { h: 'What Quell’s label says' },
      {
        p: `Quell is a preservative-free lubricating eye drop, and its Drug Facts panel lists the uses as: {uses}. Directions: {directions}. The formula pairs {actives} as active ingredients, and Quell is designed to reinforce the tear film’s oil layer to help reduce moisture loss. The label also says: {tip}.`,
      },
      {
        p: `Storage matters in a Tennessee summer. The label’s storage line reads: {storage}. July’s normal high in Franklin is 90.8°F, above the top of that range, so a glovebox in a parked car is the wrong place for a bottle from June through August. Keep it in a bag you carry or in a cabinet at home. Our [Drug Facts page](/drug-facts) lists every section of the panel.`,
      },
      { h: 'Ordering Quell from Brentwood' },
      {
        p: `Quell ships from Brentwood, Tennessee, Franklin’s neighbor, though no delivery date is promised. You can check out as a guest without an account, shipping is {shipping}, and orders of {freeBottles} or more bottles ship free. If you change your mind, unopened bottles can be refunded within {returnDays} days of delivery without sending them back. The [Franklin page](/eye-drops/franklin-tn) and the [Tennessee page](/eye-drops/state/tennessee) cover the area, and our [Nashville guide](/guides/dry-eye-relief-nashville-tn) looks at the city to the north.`,
      },
      { h: 'When to see an eye doctor' },
      {
        p: `{stopUse} A lubricating drop is for comfort. Dryness that keeps coming back, eyes that hurt, or vision that blurs and doesn’t clear with blinking are reasons to book a visit with an optometrist or ophthalmologist in Williamson County. Our list of [eye symptoms that need a doctor](/guides/eye-symptoms-that-need-a-doctor) explains which ones shouldn’t wait.`,
      },
    ],
    faq: [
      {
        q: `Why are my eyes so dry in Franklin, TN in the spring?`,
        a: `April afternoons are the least humid of the year at the nearest NOAA humidity station, Nashville, at 51 percent, and January through April is the windiest stretch. Wind and drier afternoon air together speed evaporation from the eye’s surface.`,
      },
      {
        q: `Does Franklin, Tennessee get much snow?`,
        a: `Not much. NOAA’s 1991–2020 normals for the Franklin station total about 1.7 inches of snow a year, with January the snowiest month at 0.9 inch. Cold nights still keep furnaces running, which dries indoor air.`,
      },
      {
        q: `Is it OK to keep eye drops in my car in Franklin in the summer?`,
        a: `The label’s storage line reads: {storage}. Franklin’s normal July high of 90.8°F is already above that range before the sun heats a closed car, so carry the bottle with you or keep it indoors.`,
      },
    ],
  },
  /*
   * Sources fetched 2026-12-04 for dry-eye-relief-las-cruces-nm:
   * - https://data.rcc-acis.org/StnData, sid USC00298535, NOAA 1991-2020 monthly
   *   normals (raw: .daily-job/acis1204/USC00298535.json and
   *   .daily-job/a1204/mint-USC00298535.json)
   *   (STATE UNIVERSITY, NMSU campus, elev 3,886 ft: Jan min 29.6 F; Mar precip
   *   0.26, Apr 0.22 (driest); Jun max 96.2 F; Jul max 95.6 F, precip 1.77;
   *   Aug 1.73; Sep 1.41; Dec max 58.1 F, min 29.7 F; monthly precip sums to
   *   9.14 in, Jul-Sep 4.91; snowfall sums to 1.0 in)
   * - .daily-job/relhum23.txt, EL PASO, TX (no Las Cruces row): Mar 41/20,
   *   Apr 35/16, May 35/16, Jun 39/18, Jul 56/29, Aug 59/31, Sep 58/31,
   *   Dec 58/37, morning/afternoon
   * - .daily-job/wndspd23.txt, EL PASO: Apr windiest, then Mar and May;
   *   Aug-Sep calmest (compared only, no speeds stated)
   * - https://www.blm.gov/visit/omdp (Organ Mountains area "adjacent to and on
   *   the east side of Las Cruces"; Dripping Springs Visitor Center 10 miles
   *   east of I-25 Exit 1 on the western edge of the Organ Mountains; hiking,
   *   horseback riding, mountain biking, camping, wildlife viewing, photography)
   */
  {
    slug: 'dry-eye-relief-las-cruces-nm',
    title: 'Dry eye relief in Las Cruces, New Mexico',
    description:
      'Afternoons at the nearest NOAA humidity station average 16 percent in April and May. Las Cruces climate numbers and everyday dry eye relief habits.',
    category: 'local',
    addedOn: '2026-12-04',
    body: [
      {
        p: `Dry eye relief in Las Cruces means planning around desert air. NOAA’s normals for the New Mexico State University station total about 9 inches of precipitation a year, and El Paso, the nearest humidity record, averages 16 percent on April and May afternoons. Block the spring wind with wraparound glasses, keep vents off your face, blink fully at screens, and use a lubricating drop as its label directs.`,
      },
      { h: 'Las Cruces by the numbers' },
      {
        p: `NOAA’s 1991–2020 climate normals for the State University station, on the New Mexico State University campus at 3,886 feet, as published through the National Weather Service’s NOWData:`,
      },
      {
        list: [
          `Monthly precipitation adds up to about 9.1 inches a year. April is the driest month at 0.22 inch, with March next at 0.26.`,
          `July (1.77 inches), August (1.73) and September (1.41) together bring about 4.9 inches, more than half of the yearly total.`,
          `June is the hottest month, with a normal high of 96.2°F. July follows at 95.6°F.`,
          `December’s normal high is 58.1°F with a low of 29.7°F, and January’s low is 29.6°F.`,
          `Snowfall normals come to about an inch for the whole year.`,
        ],
      },
      {
        p: `Read in order, those months describe a long, nearly rainless spring, a summer rainy season that softens the air for about three months, and a winter of mild afternoons and nights that dip below freezing. Each one is hard on the tear film in its own way.`,
      },
      { h: 'Spring: the driest and windiest months' },
      {
        p: `NOAA’s relative humidity table has no Las Cruces row, so the closest station it lists is El Paso, Texas. There, April and May afternoons average 16 percent, June 18 and March 20. Even the mornings in April and May average only 35 percent. NOAA’s wind table for El Paso ranks April as the windiest month, with March and May close behind.`,
      },
      {
        p: `Very dry air and steady wind together pull water off the eye’s surface fast, and blowing grit adds its own scratchiness. From March through May, these habits make the biggest difference:`,
      },
      {
        list: [
          `Wear wraparound sunglasses or glasses with side shields for walking, cycling and errands on gusty afternoons.`,
          `Keep car windows up on dusty days, with the vents aimed at your chest rather than your eyes.`,
          `Do outdoor chores early, when El Paso’s spring humidity figures run about double the afternoon’s.`,
          `Wash your face and lids with clean water after a windy outing, eyes closed, before you reach for a towel.`,
          `Our guide to [eye drops for dust in the air](/guides/eye-drops-for-dust-in-the-air) explains what a lubricating drop can and can’t do on a gritty day.`,
        ],
      },
      { h: 'June heat, then the summer rains' },
      {
        p: `June is the harshest month of all: a 96.2°F normal high on campus and 18 percent afternoon humidity at El Paso. In July the rainy season, often called the monsoon, starts to change things. El Paso’s afternoon humidity rises to 29 percent in July and 31 in August and September, and NOAA’s wind table lists August and September as the calmest months. Those are the gentlest weeks of the year for dry eyes outdoors.`,
      },
      {
        p: `Indoors, summer is a different matter. Air conditioning cools the house by pulling moisture out of the air and blowing it around, and a ceiling fan over the bed keeps that air moving across your eyes through the night. Point vents and fans away from where you sit and sleep. Bottles need care too. The label’s storage line reads: {storage}. June’s normal high of 96.2°F is well past the top of that range, so the car or the patio is no place to keep eye drops.`,
      },
      { h: 'Winter: bright days and cold nights' },
      {
        p: `December and January bring normal highs in the upper 50s and lows just under 30°F at the campus station. El Paso’s December afternoons average 37 percent humidity, the highest afternoon figure of its year, yet still dry by most standards. Heaters run every night once the sun goes down, and a fireplace or space heater blowing warm air at the couch dries eyes the same way June wind does.`,
      },
      {
        list: [
          `Turn space heaters so the warm air crosses the room instead of your face.`,
          `Run a small humidifier in the bedroom on cold nights; our [humidity guide](/guides/what-humidity-is-good-for-dry-eyes) explains what reading to aim for.`,
          `Keep wearing sunglasses outdoors in winter; they block wind and glare in any month.`,
        ],
      },
      { h: 'The Organ Mountains and days outdoors' },
      {
        p: `The Bureau of Land Management describes the Organ Mountains area of the Organ Mountains-Desert Peaks National Monument as adjacent to and on the east side of Las Cruces. Its Dripping Springs Visitor Center sits 10 miles east of Interstate 25, Exit 1, on the western edge of the range, and the BLM lists hiking, horseback riding, mountain biking, camping, wildlife viewing and photography among the things to do.`,
      },
      {
        p: `A morning on a desert trail combines dry air, sun, wind and dust. Wear sunglasses with a close fit and a hat with a brim, stop in shade every so often to close your eyes for a minute, and carry your eye drops in a pack pocket away from direct sun. Squinting against glare for hours tires the lids, so polarized lenses are worth it for long hikes.`,
      },
      { h: 'Screens, study and long drives' },
      {
        p: `A semester of lectures on a laptop, a shift at a monitor, or a long drive up the valley all cut down on blinking. Each partial blink leaves part of the eye uncovered a little longer, and in Las Cruces air that surface dries quickly. Every 20 minutes, look across the room or out the window and blink fully a few times. Keep the screen slightly below eye level so the lids cover more of each eye.`,
      },
      { h: 'What the Quell label says' },
      {
        p: `Quell is a preservative-free lubricating eye drop. The Drug Facts panel gives its uses as: {uses}. Directions read: {directions}. Its active ingredients are {actives}, and the formula is designed to reinforce the tear film’s oil layer to help reduce moisture loss. The warnings line reads: {warnings}. Before each drop, remember the label’s tip: {tip}. The full panel is on our [Drug Facts page](/drug-facts).`,
      },
      {
        p: `Quell ships from Brentwood, Tennessee, to addresses across the US, with no delivery date promised. Guest checkout is open, shipping is {shipping}, and {freeBottles} or more bottles ship free. If you change your mind, unopened bottles can be refunded within {returnDays} days of delivery, with nothing to send back. See the [Las Cruces page](/eye-drops/las-cruces-nm), the [New Mexico page](/eye-drops/state/new-mexico), and our guide to [dry eyes in El Paso](/guides/dry-eyes-in-el-paso) for its neighbor across the state line.`,
      },
      { h: 'When to see an eye doctor in Las Cruces' },
      {
        p: `{stopUse} Desert air explains a lot of everyday dryness, but not all of it. Pain, blurred vision that blinking doesn’t clear, or dryness that returns week after week deserve an exam by an optometrist or ophthalmologist. Our page on [eye symptoms that need a doctor](/guides/eye-symptoms-that-need-a-doctor) lists the ones to act on promptly.`,
      },
    ],
    faq: [
      {
        q: `Why does the air in Las Cruces dry out my eyes?`,
        a: `NOAA’s normals for the NMSU station total about 9 inches of precipitation a year, and El Paso, the nearest humidity station, averages 16 percent on April and May afternoons. Air that dry pulls moisture from the eye’s surface quickly, especially with spring wind.`,
      },
      {
        q: `What is the windiest month in Las Cruces?`,
        a: `NOAA’s wind table has no Las Cruces row, but the nearest station, El Paso, ranks April as its windiest month, with March and May next. August and September are its calmest.`,
      },
      {
        q: `Does monsoon season help dry eyes in Las Cruces?`,
        a: `Outdoors, a little. El Paso’s afternoon humidity rises from 16 percent in May to about 30 percent from July through September, and August and September are its calmest months. Air conditioning indoors still dries the air, so keep vents off your face.`,
      },
    ],
  },
  /*
   * Sources fetched 2026-12-04 for dry-eye-relief-chesapeake-va:
   * - https://data.rcc-acis.org/StnData, sid USC00448837, NOAA 1991-2020 monthly
   *   normals (raw: .daily-job/acis1204/USC00448837.json and
   *   .daily-job/a1204/mint-USC00448837.json)
   *   (WALLACETON-LAKE DRUMMOND, elev 21 ft: Jan max 52.9 F, min 23.6 F; Feb
   *   precip 3.35 (driest), min 25.2 F; Jul max 91.4 F, min 63.1 F, precip 5.60
   *   (wettest); Aug 5.57; Sep 5.58; Dec min 27.4 F; monthly precip sums to
   *   54.09 in; snowfall missing, left out)
   * - .daily-job/relhum23.txt, NORFOLK, VA: Jan 74/58, Feb 74/56, Mar 73/54,
   *   Apr 73/51, Aug 83/61, Sep 82/61, morning/afternoon
   * - .daily-job/wndspd23.txt, NORFOLK: Mar-Apr windiest, Aug calmest
   *   (compared only, no speeds stated)
   * - https://www.fws.gov/refuge/great-dismal-swamp (near 113,000 acres; largest
   *   intact remnant of a vast forested wetland that covered over a million
   *   acres in Virginia and North Carolina; activities incl. hiking, birding,
   *   auto tour, boating, photography)
   * - https://www.fws.gov/refuge/great-dismal-swamp/visit-us/activities/boating---non-motorized
   *   (Lake Drummond averages 3 feet deep; Feeder Ditch access at the Ballahack
   *   Road Boat Ramp along the Dismal Swamp Canal in Chesapeake, VA)
   */
  {
    slug: 'dry-eye-relief-chesapeake-va',
    title: 'Dry eye relief in Chesapeake, Virginia',
    description:
      'Chesapeake’s air is damp most of the year, so dry eyes usually start indoors and in the March and April wind. NOAA’s numbers and daily relief habits.',
    category: 'local',
    addedOn: '2026-12-04',
    body: [
      {
        p: `Dry eye relief in Chesapeake, Virginia, starts indoors. The outdoor air is damp most of the year, with afternoons at nearby Norfolk averaging 51 to 61 percent humidity in NOAA’s records, so dryness tends to come from furnace heat in winter, air conditioning in summer, and the March and April wind. Aim vents away from your face, blink fully at screens, and use a lubricating drop as its label directs.`,
      },
      { h: 'Chesapeake’s climate in NOAA’s normals' },
      {
        p: `The station NOAA uses here is Wallaceton-Lake Drummond, at 21 feet in the Great Dismal Swamp corner of Chesapeake. Its 1991–2020 climate normals, published through the National Weather Service’s NOWData, show:`,
      },
      {
        list: [
          `About 54.1 inches of precipitation in a normal year, with no month below 3.35 inches (February, the driest).`,
          `A wet late summer: July averages 5.60 inches, September 5.58 and August 5.57.`,
          `July highs of 91.4°F, with lows near 63°F.`,
          `January highs of 52.9°F and lows of 23.6°F, the coldest nights of the year. December lows average 27.4°F and February’s 25.2°F.`,
        ],
      },
      {
        p: `The station’s snowfall normals are missing from NOAA’s record, so this guide leaves snow out. What the figures do show is a place that rarely goes long without rain, where the cold months still bring nights well below freezing. Those cold nights are what keep heat running indoors.`,
      },
      { h: 'Humid outdoors, dry indoors' },
      {
        p: `NOAA’s relative humidity table lists Norfolk as the nearest station. Mornings there average between 73 and 83 percent in every month. Afternoons are lower but never low by national standards: 51 percent in April at the bottom, 54 in March, and 61 in August and September at the top. January afternoons average 58 percent.`,
      },
      {
        p: `So why do eyes feel dry in a place this damp? Because most hours are spent inside. A heat pump or furnace warming 24-degree air to 70 degrees lowers its relative humidity steeply, since warm air can hold far more water than cold air. In July and August the swing runs the other way: air conditioning wrings moisture out of the house to cool it and keeps the air moving. In both seasons, the air right in front of your face is drier and faster-moving than the weather report suggests.`,
      },
      { h: 'Winter: heat pumps, furnaces and cold mornings' },
      {
        list: [
          `Redirect floor and ceiling vents so warm air doesn’t blow across the couch, desk or pillow.`,
          `Put a humidifier in the bedroom and clean it on the schedule its maker gives. Our guide on [how often to run a humidifier for dry eyes](/guides/how-often-should-you-run-a-humidifier-for-dry-eyes) has a simple routine.`,
          `In the car on a 25-degree morning, send the heat to the floor and the defroster to the windshield.`,
          `Blink slowly a few times after scraping frost or walking in from the cold.`,
        ],
      },
      { h: 'March and April: the windy months' },
      {
        p: `NOAA’s wind table for Norfolk ranks March and April as the windiest months and August as the calmest. Those two spring months also hold the lowest afternoon humidity of the year at that station. Moving air pulls moisture off the eye much faster than still air, so a breezy April afternoon working in the yard, walking a dog along an open road, or sitting on a ball field bench can leave eyes gritty by dinner.`,
      },
      {
        list: [
          `Close-fitting sunglasses or safety glasses cut wind across the eye.`,
          `Turn your back to gusts while raking or blowing out the garage.`,
          `Spread outdoor projects across shorter sessions on the windiest days.`,
        ],
      },
      { h: 'Summer air conditioning and commuting' },
      {
        p: `With July highs above 91°F, air conditioning runs at home, at work and in the car for months. The dashboard vents are often only a foot or two from your face, which turns a commute into an hour of cool, dry air blowing straight at the eyes. Tilt the vents toward the ceiling or your chest, and set a reminder to blink fully at red lights. At a desk, the same rule applies to the monitor as anywhere: look away every 20 minutes and finish each blink.`,
      },
      { h: 'Paddling and hiking in the Great Dismal Swamp' },
      {
        p: `The U.S. Fish and Wildlife Service describes the Great Dismal Swamp National Wildlife Refuge, at near 113,000 acres, as the largest intact remnant of a vast forested wetland that once covered over a million acres of Virginia and North Carolina. Its boating page lists a water-only entrance, the Feeder Ditch, at the Ballahack Road Boat Ramp along the Dismal Swamp Canal in Chesapeake, and notes that Lake Drummond averages 3 feet deep.`,
      },
      {
        p: `Shade under the trees is easy on the eyes. Open water on the lake is a different setting: reflected sun, wind with nothing to block it, and long stretches of looking toward the horizon. Wear polarized sunglasses with a strap, keep your drops in a dry bag out of the sun, and rest your eyes for a minute between paddling stretches. Bug spray near the face is another irritant to keep away from the eyes; apply it to your hands first and avoid the lids.`,
      },
      { h: 'What Quell’s Drug Facts panel says' },
      {
        p: `Quell is a preservative-free lubricating eye drop. Its uses, word for word: {uses}. Directions: {directions}. Its three actives are {actives}, its inactive list includes emu oil, and Quell is designed to reinforce the tear film’s oil layer to help reduce moisture loss. {tip}. The label’s storage line reads: {storage}. July afternoons here pass that range, so a parked car in summer is no place for the bottle. Our [Drug Facts page](/drug-facts) shows the complete panel.`,
      },
      {
        p: `Orders ship from Brentwood, Tennessee, with no delivery date promised. Check out as a guest; shipping is {shipping}, and orders of {freeBottles} or more bottles ship free. Unopened bottles can be refunded within {returnDays} days of delivery if you change your mind, with nothing to send back. See the [Chesapeake page](/eye-drops/chesapeake-va) and the [Virginia page](/eye-drops/state/virginia), and our guide to [Norfolk](/guides/dry-eye-relief-norfolk-va) for the neighboring city.`,
      },
      { h: 'When to call an eye doctor' },
      {
        p: `{stopUse} Indoor air explains much everyday dryness, but an eye that hurts, vision that stays blurry after blinking, or dryness that keeps returning should be looked at by an optometrist or ophthalmologist. Our page on [eye symptoms that need a doctor](/guides/eye-symptoms-that-need-a-doctor) describes the ones to act on quickly.`,
      },
    ],
    faq: [
      {
        q: `Why do my eyes feel dry in Chesapeake, VA when it’s so humid?`,
        a: `Most dryness here starts indoors. Heating cold winter air lowers its relative humidity, and air conditioning removes moisture in summer, while vents push that air toward your face. Spring wind adds to it in March and April.`,
      },
      {
        q: `What is the least humid month in Chesapeake, Virginia?`,
        a: `NOAA’s humidity table has no Chesapeake row. At Norfolk, the nearest station, April has the lowest afternoon average at 51 percent, followed by March at 54.`,
      },
      {
        q: `How cold does it get at night in Chesapeake in winter?`,
        a: `NOAA’s 1991–2020 normals for the Wallaceton-Lake Drummond station put January’s average low at 23.6°F, with February at 25.2°F and December at 27.4°F, so heat runs most winter nights.`,
      },
    ],
  },
  {
    slug: 'dry-eyes-for-homeschool-parents',
    title: 'Dry eyes for homeschool parents',
    description:
      'Reading aloud, lesson plans on a laptop and grading at the kitchen table add up. Blink breaks, table setup and label basics for homeschool parents.',
    category: 'using',
    addedOn: '2026-12-04',
    body: [
      {
        p: `Homeschool parents often get dry, tired eyes because the school day never really leaves the house: reading aloud with eyes fixed on the page, planning lessons on a laptop, checking math at the kitchen table, and sitting near heat vents all winter. Use the switch between subjects as a blink break, set screens a little low, turn vents away from the table, and use a lubricating drop as its label directs.`,
      },
      { h: 'Why teaching at home is hard on your eyes' },
      {
        p: `Focused reading lowers how often you blink, and a screen lowers it further. A homeschool day strings those moments together for hours: a chapter read aloud, a video lesson watched side by side, a worksheet checked line by line, then a stack of tomorrow’s plans on the laptop after dinner. Classroom teachers face the same work, and our guide on [dry eyes for teachers](/guides/dry-eyes-for-teachers) covers a school building. At home the difference is that there’s no bell, no hallway walk between periods, and often no clear end to the day.`,
      },
      {
        p: `The setting adds its own strain. A kitchen table may sit under a ceiling fan, beside a heat register, or across from a bright window that throws glare on every page. In winter, forced-air heat dries the room, and the oven running for lunch makes it warmer still. Every one of those speeds evaporation from the tear film, the thin layer of oil, water and mucus that keeps the eye’s surface smooth.`,
      },
      { h: 'Turn the gaps between lessons into blink breaks' },
      {
        p: `Homeschool days already have natural pauses: a child finishing a problem, a subject change, a snack. Each one is a chance to rest your eyes without stopping the day. A simple routine:`,
      },
      {
        list: [
          `When a child starts independent work, close your eyes for a slow count of five, then open them and blink fully three times.`,
          `At each subject change, look out a window or across the room at something far away for about 20 seconds.`,
          `After a read-aloud chapter, set the book down and let your eyes rest while the kids narrate back what they heard.`,
          `During snack or recess, step outside or to another room so your eyes leave the page and the screen entirely.`,
          `Set a quiet timer for once an hour if the morning tends to run together.`,
        ],
      },
      { h: 'Setting up the kitchen-table classroom' },
      {
        list: [
          `Put the lamp to the side of the work, not behind the page facing you, so light doesn’t bounce off glossy workbooks.`,
          `Set the laptop or tablet slightly below eye level. Looking down a little lets the lids cover more of each eye.`,
          `Turn the ceiling fan off or to its lowest speed during seated lessons in winter.`,
          `Close or redirect the heat register closest to your chair.`,
          `Run a humidifier in the room where most lessons happen; our guide on [whether a humidifier or eye drops fit dry eyes better](/guides/humidifier-or-eye-drops-for-dry-eyes) compares the two.`,
          `Sit with the window beside you rather than behind your child, so you aren’t staring into daylight while helping.`,
        ],
      },
      { h: 'Reading aloud, grading and planning at night' },
      {
        p: `Reading aloud is a particular strain because you keep your eyes on the text while talking, and the habit of skipping blinks to keep your place is easy to fall into. Hold the book a bit lower than chin height, and use paragraph breaks or page turns as moments to look up at your listeners. Picture books with big pages read more comfortably from a lap than held up for everyone to see.`,
      },
      {
        p: `Evenings bring the second shift: checking work, keeping attendance and records, building next week’s plans, and ordering curriculum online. By then your eyes have already been busy for hours. Dim, warm room light with a bright screen is a hard combination, so turn up a lamp near the laptop and take a short eyes-closed pause every few pages of grading. Our page on [dry eyes grading before winter break](/guides/dry-eyes-grading-before-winter-break) has more tips for long stacks of papers.`,
      },
      { h: 'Co-ops, field trips and winter weeks' },
      {
        p: `Co-op classes, library days and field trips change the setting but not always the strain. A fellowship hall or rented classroom may have heaters running hard in December, and a field trip to a farm, a zoo or a nature center means wind and cold. Wear sunglasses outside on bright or breezy days, and keep a bottle of drops in the bag that already carries snacks and pencils. The label’s storage line reads: {storage}. A van parked through a long summer outing can run hotter than that, so bring the bag inside with you.`,
      },
      { h: 'What about the kids’ eyes?' },
      {
        p: `Quell’s label gives no directions for children. If your child complains of dry, scratchy or tired eyes during school, ask your pediatrician, an eye doctor or a pharmacist what fits their age. Our page on [eye drops and children](/guides/eye-drops-and-children) explains what the label does and doesn’t cover. Store your own bottle out of reach, because the label also says: {swallowed}.`,
      },
      {
        p: `Screen habits that help you help them too. Short breaks, a lamp to the side, and screens slightly below eye level are good classroom setup for everyone at the table.`,
      },
      { h: 'What Quell’s label says for adults' },
      {
        p: `Quell is a preservative-free lubricating eye drop. Its stated uses: {uses}. Directions: {directions}. The active ingredients are {actives}, and Quell is designed to reinforce the tear film’s oil layer to help reduce moisture loss. Expect the look the label describes: {milky}. And from the panel’s when-using section: {tip}. The complete panel is on the [Drug Facts page](/drug-facts).`,
      },
      { h: 'Ordering for a homeschool household' },
      {
        p: `Ordering takes a few minutes between lessons. Check out as a guest with no account needed; shipping is {shipping}, and orders of {freeBottles} or more bottles ship free. There are no promo codes or subscriptions to manage, and you’ll get one reorder reminder email. If you change your mind, unopened bottles can be refunded within {returnDays} days of delivery without sending them back. [Order on the home page](/#buy).`,
      },
      { h: 'When to see an eye doctor' },
      {
        p: `{stopUse} Tired eyes after a long school day are common, but eye pain, vision that stays blurry, or dryness that comes back every day deserve an eye exam for you, not only for the kids. Our list of [eye symptoms that need a doctor](/guides/eye-symptoms-that-need-a-doctor) can help you decide when to call.`,
      },
    ],
    faq: [
      {
        q: `Why do my eyes get so tired and dry when I homeschool?`,
        a: `Reading aloud, grading and planning on a laptop all lower your blink rate, and kitchen tables often sit near fans, heat vents or bright windows. Hours of that without a real break leave the eye’s surface drier by afternoon.`,
      },
      {
        q: `Can homeschool kids use Quell eye drops?`,
        a: `Quell’s label gives no directions for children, so ask your pediatrician, an eye doctor or a pharmacist about your child’s eyes. Keep your own bottle stored out of their reach.`,
      },
      {
        q: `How do I take eye breaks while homeschooling?`,
        a: `Use the natural pauses: close your eyes while a child starts independent work, look far away at each subject change, and leave the page entirely during snack time. A quiet hourly timer helps on busy mornings.`,
      },
    ],
  },
  {
    slug: 'dry-eyes-for-picture-framers',
    title: 'Dry eyes for picture framers',
    description:
      'Measuring mats to the sixteenth, cleaning glass under bright lights and the December framing rush strain the eyes. Shop habits and label basics.',
    category: 'using',
    addedOn: '2026-12-04',
    body: [
      {
        p: `Picture framers get dry eyes from staring hard at small, bright things: tape measures read to the sixteenth, mat bevels, and glass checked for specks under strong lamps. Add dust from cutting moulding and mat board, glass-cleaner mist and a heated shop in winter. Blink fully between steps, keep dust and spray below face level, angle lights away from your eyes, and use a lubricating drop as its label directs.`,
      },
      { h: 'Why framing work dries your eyes' },
      {
        p: `Close, precise work lowers the blink rate. Framing is one precise job after another: measuring artwork, marking the mat, lining up the mat cutter, checking a bevel corner for overcuts, joining moulding corners, and fitting the package together without trapping a hair under the glass. Each step asks for a steady stare, and a busy bench can go hours without a real pause.`,
      },
      {
        p: `The materials add irritants. Cutting and sanding moulding throws fine wood dust and finish particles. Mat board sheds paper fibers when it’s cut. Glass cleaner sprays a fine mist, and hot glue or framing adhesives carry their own odors. Under a work light, in a heated shop, all of that meets an eye that isn’t blinking much.`,
      },
      { h: 'Mat cutting and measuring to the sixteenth' },
      {
        p: `Reading a ruler down to the sixteenth of an inch, then sighting along a cutting rail, is the kind of focus that makes people forget to blink until their eyes sting. A few small changes spread the strain out:`,
      },
      {
        list: [
          `Blink deliberately, two or three full blinks, after every measurement you write down.`,
          `Use a ruler or cutter with high-contrast markings so you aren’t squinting at faint lines.`,
          `Raise the cutting table or use a stool so your eyes look down at the board rather than straight ahead; a downward gaze leaves less of the eye exposed.`,
          `Look across the shop for a few seconds after each cut before checking the bevel.`,
          `If you use a magnifier or reading glasses for corners, take them off between tasks so your focus can relax.`,
        ],
      },
      { h: 'Glass cleaning and glazing under bright lights' },
      {
        p: `Glazing is where many framers feel it most. You clean a sheet, hold it under the light at an angle, and hunt for streaks, lint and fingerprints, sometimes several times before closing the frame. The light bounces straight back at you, and the search makes you widen your eyes and hold still.`,
      },
      {
        list: [
          `Set the inspection lamp off to one side so reflections slide past your face.`,
          `Spray cleaner onto the cloth instead of the glass, which keeps mist away from your eyes.`,
          `Use a lint-free cloth and a soft brush for final specks rather than blowing across the glass.`,
          `Work glazing in short sets and close your eyes for a few seconds between frames.`,
        ],
      },
      { h: 'Dust from moulding and mat board' },
      {
        p: `Chopping, sanding and joining moulding fills the air with wood and finish dust, and a mat cutter leaves a fine trail of board fibers. Run dust collection or a shop vacuum at the source, sweep with a damp method rather than a broom, and wear safety glasses at the saw or chopper. Our guide on [dry eyes for woodworkers](/guides/dry-eyes-for-woodworkers) covers sawdust in a larger shop, and our page on [eye drops for dust in the air](/guides/eye-drops-for-dust-in-the-air) explains where a lubricating drop fits and where it doesn’t. If grit gets in an eye, don’t rub it; rinse with clean water and see a doctor if it still feels stuck.`,
      },
      { h: 'Winter heat and the holiday framing rush' },
      {
        p: `When December brings in family photos, children’s art, diplomas and prints to be framed as gifts, the longer hours at the bench land just as the shop heater runs hardest. Warming cold air without adding water lowers its relative humidity, so a small shop with a space heater near the counter can feel very dry by afternoon.`,
      },
      {
        list: [
          `Aim heaters at your legs or across the floor, never at face height.`,
          `Run a humidifier in the work area; artwork and mat board stored nearby should stay away from its mist.`,
          `Break a long order list into blocks with a short walk or a customer conversation between them.`,
          `Keep a bottle of drops in a drawer away from the heater. The label’s storage line reads: {storage}.`,
        ],
      },
      { h: 'Using a lubricating drop at the bench' },
      {
        p: `Quell is a preservative-free lubricating eye drop. The Drug Facts panel lists its uses as: {uses}. Directions: {directions}. Quell is designed to reinforce the tear film’s oil layer to help reduce moisture loss, and its active ingredients are {actives}. Wash dust and glass cleaner off your hands before putting drops in, and keep the bottle tip clean; the label puts it this way: {tip}.`,
      },
      {
        p: `Plan drops around natural breaks, like the start of the day, lunch and the end of a shift, rather than mid-cut. The panel’s warnings read: {warnings}. Our [Drug Facts page](/drug-facts) has the full panel.`,
      },
      { h: 'Buying for yourself or a framer you know' },
      {
        p: `Quell ships from Brentwood, Tennessee, to US addresses, with no delivery date promised. Guest checkout works, shipping is {shipping}, and {freeBottles} or more bottles ship free, which makes it easy to keep one at the shop and one at home. A bottle can also go to a framer as a gift. If you change your mind, unopened bottles are refundable within {returnDays} days of delivery with nothing to send back. [Order here](/#buy).`,
      },
      { h: 'When to see an eye doctor' },
      {
        p: `{stopUse} Framers rely on sharp close vision, so changes in it are worth checking promptly. An optometrist or ophthalmologist can examine eyes that ache after work or stay dry on days off. See our list of [eye symptoms that need a doctor](/guides/eye-symptoms-that-need-a-doctor).`,
      },
    ],
    faq: [
      {
        q: `Why do my eyes get dry when I’m framing pictures?`,
        a: `Measuring, mat cutting and inspecting glass all hold your eyes in a steady stare, which lowers the blink rate. Wood dust, mat fibers, cleaner mist and heated shop air add to it.`,
      },
      {
        q: `How do I keep glass cleaner from bothering my eyes?`,
        a: `Spray the cleaner onto the cloth instead of the glass so mist stays away from your face, and work with good airflow. Wash your hands before touching your eyes or using drops.`,
      },
      {
        q: `What lighting is easier on the eyes for framing work?`,
        a: `Place inspection and task lamps to the side of the work so reflections from glass and glossy prints slide past your face. Avoid a lamp directly behind the piece facing you.`,
      },
    ],
  },
  {
    slug: 'dry-eyes-for-medical-residents',
    title: 'Dry eyes for medical residents on long shifts',
    description:
      '24-hour calls, charting at workstations, night float and board prep on screens. Practical habits for dry eyes during residency, plus label basics.',
    category: 'using',
    addedOn: '2026-12-04',
    body: [
      {
        p: `Medical residents get dry eyes from a stack of habits that residency makes routine: hours of charting at a workstation, hospital air moved hard by ventilation, masks that push breath upward, night float, and board questions on a screen after the shift ends. Build blinks into handoffs and note-writing, keep a bottle in your white coat, use a lubricating drop as its label directs, and get your own eyes checked when something changes.`,
      },
      { h: 'Why residency is rough on the eyes' },
      {
        p: `Most of a resident’s day is close visual work. Reviewing labs, reading imaging reports, entering orders and writing notes all happen at a monitor, and a screen lowers the blink rate. Long call shifts stretch those hours further, and studying in the evening adds more. Between patients, the time that might have rested your eyes is often spent on a phone answering pages.`,
      },
      {
        p: `Hospital buildings add moving, conditioned air. Ventilation runs constantly, workstations often sit under supply vents, and winter heating dries the air further. A surgical or procedure mask that fits loosely over the nose sends each exhaled breath up across the eyes. Our page on [dry eyes from wearing a face mask](/guides/dry-eyes-from-wearing-a-face-mask) explains why and how a better fit helps.`,
      },
      { h: 'Charting at workstations on wheels' },
      {
        p: `Workstations on wheels and shared desktops are rarely set up for the person using them, and most residents don’t have time to adjust each one. A few seconds of setup still pays off over a shift:`,
      },
      {
        list: [
          `Lower the monitor or raise the chair so your gaze falls slightly down at the screen; the lids then cover more of each eye.`,
          `Turn up screen brightness on a dim unit at night rather than leaning in and squinting.`,
          `Finish each note with three slow, complete blinks before you sign it.`,
          `Move a cart out from under a ceiling vent if it’s blowing straight on you.`,
          `Use the walk to the next patient’s room as a break: look down the hallway instead of at your phone.`,
        ],
      },
      { h: '24-hour calls and night float' },
      {
        p: `Eyes tend to feel worse late in a long shift, when you’ve been awake and focused for many hours and the ward is quiet and dim. Night float rotations shift that strain to the hours when you’d normally be asleep. Our guides on [dry eyes on the night shift](/guides/dry-eyes-on-the-night-shift) and [dry eyes after a double shift](/guides/dry-eyes-after-a-double-shift) cover sleep schedules and the drive home; the points below are specific to residency.`,
      },
      {
        list: [
          `Use the quiet minutes after sign-out or between admissions to close your eyes for a minute, even if you can’t sleep.`,
          `If you wear contact lenses, Quell’s label gives no directions for them, so ask your eye doctor how to handle lenses and drops on long calls.`,
          `In the call room, point the fan or the room’s vent away from the bed.`,
          `Wear sunglasses for the drive home after a night shift; bright morning light after a dim ward makes people squint.`,
        ],
      },
      { h: 'Studying for boards on a screen' },
      {
        p: `Question banks, review videos and lecture slides add hours of screen time on days off and after shifts. The timed format makes people stare without blinking through each question. Try a short eyes-closed pause after every block, study by a window or with a lamp beside the screen rather than in a dark room, and close the laptop for a real break at least once an hour. Our guide on [dry eyes while studying for exams](/guides/dry-eyes-while-studying) has a fuller plan for test prep.`,
      },
      { h: 'Procedures, loupes and the operating room' },
      {
        p: `Surgical rotations bring bright overhead lights, long stretches of fixed focus, and sometimes magnifying loupes. Our page on [dry eyes for operating room staff](/guides/dry-eyes-for-operating-room-staff) covers the OR setting in detail. For residents, the useful habits are simple: use drops before scrubbing rather than during a case, blink deliberately during pauses, and adjust your mask so breath goes out the sides instead of up.`,
      },
      { h: 'Keeping drops in a white coat pocket' },
      {
        p: `A small bottle fits a coat pocket, but a coat goes through a lot in a day. Wash your hands before using drops, and keep the cap on tight; the label also says: {tip}. Leave a spare in your locker or bag in case the coat goes to the laundry. The label’s storage line reads: {storage}. A car parked outside through a summer call shift can get hotter than that range, so take the bottle in with you.`,
      },
      { h: 'What Quell’s label says' },
      {
        p: `Quell is a preservative-free lubricating eye drop sold over the counter. The Drug Facts panel lists its uses as: {uses}. Directions: {directions}. Its active ingredients are {actives}, with emu oil among the inactive ingredients, and Quell is designed to reinforce the tear film’s oil layer to help reduce moisture loss. The warnings line: {warnings}. The full panel is on our [Drug Facts page](/drug-facts).`,
      },
      {
        p: `Ordering fits between rotations. Guest checkout needs no account, shipping is {shipping}, and orders of {freeBottles} or more bottles ship free. A bottle also makes a gift for a co-resident. If you change your mind, unopened bottles can be refunded within {returnDays} days of delivery with nothing to mail back. [Order from the home page](/#buy).`,
      },
      { h: 'When to see an eye doctor yourself' },
      {
        p: `{stopUse} Residents spend their days caring for others and can put off their own appointments for months. If your eyes hurt, your vision changes, or dryness follows you into every day off, book a visit with an optometrist or ophthalmologist. Our list of [eye symptoms that need a doctor](/guides/eye-symptoms-that-need-a-doctor) is a quick reference.`,
      },
    ],
    faq: [
      {
        q: `Why are my eyes so dry during residency?`,
        a: `Charting and studying on screens lower your blink rate for hours, and hospital ventilation, winter heat and loose-fitting masks all move dry air across the eyes. Long calls and night float leave little time to rest them.`,
      },
      {
        q: `Can I keep eye drops in my white coat pocket?`,
        a: `Yes, with clean hands and a tightly closed cap. The label’s storage line reads: {storage}. Keep a spare in your bag or locker for days the coat goes to the laundry.`,
      },
      {
        q: `How can residents rest their eyes on a 24-hour call?`,
        a: `Close your eyes for a minute after sign-out or between admissions, blink fully before signing each note, and use walks between patient rooms to look into the distance instead of at your phone.`,
      },
    ],
  },
  {
    slug: 'why-do-my-eyes-feel-dry-after-a-steam-room',
    title: 'Why do my eyes feel dry after a steam room?',
    description:
      'A steam room is humid, so the dryness usually starts after you leave: dry locker room air, towels, hair dryers and cold wind outside. What helps.',
    category: 'using',
    addedOn: '2026-12-04',
    body: [
      {
        p: `Your eyes usually feel dry after a steam room because of what happens next, not the steam itself. You step from moist, hot air into a dry, air-conditioned or heated locker room, rub your face with a towel, stand under a hair dryer, and then walk out into winter wind. Pat instead of rubbing, keep dryers off your face, wear glasses outside, and use a lubricating drop as its label directs.`,
      },
      { h: 'Is the steam room itself drying your eyes?' },
      {
        p: `Not in the way a dry sauna does. Steam rooms are filled with water vapor, so the air on your face is moist while you sit there. A traditional dry sauna is the opposite: very hot, low-humidity air that pulls moisture off the eye while you’re inside. Our guide to [dry eyes in a sauna](/guides/dry-eyes-in-a-sauna) covers that setting. In a steam room, eyes may feel comfortable during the session, and the dryness shows up in the next half hour.`,
      },
      {
        p: `Heat still matters. Sweat runs down your forehead, and salty sweat in the eyes stings. Wiping it away repeatedly with your fingers or a rough towel irritates the lids. Some people also close their eyes tightly against the heat, then open them wide once they step out, which can make the change in air feel sharper.`,
      },
      { h: 'Stepping out into dry air' },
      {
        p: `Gyms and spas keep locker rooms and hallways comfortable with heating in winter and air conditioning in summer, and both dry the air compared with the steam room you just left. Ceiling fans and exhaust vents keep that air moving. The tear film, the layer of oil, water and mucus over the eye, loses water faster in dry, moving air, so the jump from saturated air to drier air is noticeable.`,
      },
      {
        list: [
          `Sit for a few minutes in a cooler, quieter spot before heading to the locker room fan.`,
          `Blink slowly and fully a few times as you leave the steam room.`,
          `Shower with lukewarm rather than very hot water, keeping the spray off your open eyes.`,
          `Our page on [why your eyes feel dry after a shower](/guides/why-do-my-eyes-feel-dry-after-a-shower) explains the bathroom version of the same shift.`,
        ],
      },
      { h: 'Towels, sweat and hair dryers' },
      {
        p: `Rubbing your eyes with a towel is the easiest habit to change. Rough terry cloth drags across the lids and can push sweat, lotion or conditioner into the eye. A wall-mounted hair dryer blows hot air straight at face height. Small fixes help:`,
      },
      {
        list: [
          `Pat your face dry with a soft, clean towel, keeping eyes closed.`,
          `Use a separate small towel for your face instead of the one you used on the bench.`,
          `Turn the hair dryer so the air flows from above and behind your head, and keep your eyes closed when it passes the front.`,
          `Wait until hands are washed and dry before touching your eyes or using drops.`,
        ],
      },
      { h: 'Eucalyptus and scented steam' },
      {
        p: `Some steam rooms add eucalyptus or other scented oils to the steam. Scents and vapors like these can irritate the eyes in some people, and you breathe and blink in them for the full session. If your eyes sting in a scented room, try an unscented one, sit lower where the vapor may be less dense, or keep the session shorter. If stinging continues after you leave, rinse your face with clean water.`,
      },
      { h: 'Winter: from the steam room to the parking lot' },
      {
        p: `A cold, windy walk to the car after a steam session is the sharpest change of all. Hot, moist air one minute, freezing wind the next, then a car heater blowing at your face. Put on glasses or sunglasses before you go outside, and set the car heater to the floor with the defroster on the windshield. Our guide on [how to protect your eyes from cold wind](/guides/how-to-protect-your-eyes-from-cold-wind) has more ideas, and our page on [dry eyes in a hot tub in winter](/guides/dry-eyes-in-a-hot-tub-in-winter) covers the outdoor version of hot water and cold air.`,
      },
      { h: 'Contact lenses in the steam room' },
      {
        p: `If you’re wondering whether to wear lenses in steam, start here. Quell’s label gives no directions for contact lenses, and lens care questions belong with your eye doctor, who can tell you what fits your lenses and your routine. If you wear glasses instead, expect them to fog when you step out; take them off for the session and wipe them dry before heading outdoors.`,
      },
      { h: 'Using a lubricating drop after a steam session' },
      {
        p: `Once you’ve cooled down, dried your hands and left the steamy air, a lubricating drop can help with dryness. Quell is a preservative-free lubricating eye drop whose label lists its uses as: {uses}. Directions: {directions}. Quell is designed to reinforce the tear film’s oil layer to help reduce moisture loss, using {actives} as its active ingredients. Before each use, recall the label’s tip: {tip}.`,
      },
      {
        p: `Leave the bottle in your locker or bag, not in the steam room. The label’s storage line reads: {storage}. Steam rooms are built to run hot. See the [Drug Facts page](/drug-facts) for the full panel, or [order Quell](/#buy) with guest checkout. Shipping is {shipping}, and orders of {freeBottles} or more bottles ship free.`,
      },
      { h: 'When dryness is more than the steam room' },
      {
        p: `{stopUse} If your eyes feel dry most days, not only after a session, or if they hurt or your vision changes, an eye doctor can look for the cause. Our page on [eye symptoms that need a doctor](/guides/eye-symptoms-that-need-a-doctor) lists the signs to take seriously.`,
      },
    ],
    faq: [
      {
        q: `Is a steam room good for dry eyes?`,
        a: `The steam itself is moist, so eyes often feel fine during the session. The dryness tends to come afterward, from dry locker room air, towel rubbing, hair dryers and cold wind outside, so how you leave matters as much as the steam.`,
      },
      {
        q: `Why do my eyes sting in a eucalyptus steam room?`,
        a: `Scented oils and vapors can irritate the eyes in some people, and you sit in them for the whole session. Try an unscented room or a shorter session, and rinse your face with clean water if stinging continues.`,
      },
      {
        q: `Should I put eye drops in before or after a steam room?`,
        a: `After is usually more practical: cool down, wash and dry your hands, and leave the steamy air first. Keep the bottle in your locker rather than taking it into the heat.`,
      },
    ],
  },
  {
    slug: 'dry-eyes-for-bookbinders',
    title: 'Dry eyes for bookbinders',
    description:
      'Sewing signatures, paring leather and finishing under bright task lamps lower your blink rate. Bench habits for bookbinders with dry eyes.',
    category: 'using',
    addedOn: '2026-12-04',
    body: [
      {
        p: `Bookbinders get dry eyes from long, still focus at close range: punching sewing stations, sewing signatures, paring leather, tooling titles and checking squares under a bright lamp or magnifier. Paper dust, paste and climate-controlled rooms add to it. Blink fully between sections of work, angle lamps off to the side, keep dust down, and use a lubricating drop as its label directs.`,
      },
      { h: 'Why binding work dries the eyes' },
      {
        p: `People blink less when they concentrate on something small, and bookbinding is one small, careful task after another. Marking and punching sewing stations has to line up exactly across a stack of folded signatures. Sewing means watching a needle and waxed thread through each hole. Squaring a text block, setting boards and turning in covering material all reward a fixed stare. An afternoon at the bench can pass with few real blinks.`,
      },
      {
        p: `If you sew on a frame, the work sits at chest height and your eyes look slightly down, which is easier on the eye’s surface. Close tasks done at eye level, like checking a spine for alignment or holding a page up to the light, leave more of each eye exposed to the air.`,
      },
      { h: 'Paper dust, leather and adhesives' },
      {
        p: `Trimming, sanding and scraping text-block edges throws fine paper dust. Paring and sanding leather leaves its own fine particles on the bench. Brushing those off with a puff of breath sends them toward your face. Paste and glue don’t raise dust, but working over them for long stretches keeps your head down and still.`,
      },
      {
        list: [
          `Sweep dust into a bin with a soft brush rather than blowing it away.`,
          `Sand edges in a press with a shop vacuum or dust collection nearby.`,
          `Wear safety glasses when trimming or using a plough, and when knocking down sanding dust.`,
          `Wash your hands after paring or handling paste and before touching your eyes.`,
        ],
      },
      { h: 'Task lamps, magnifiers and finishing' },
      {
        p: `Good light is essential for fine work, but a lamp aimed straight back at your eyes from glossy endpapers or gold leaf creates glare that makes people squint. Gold and blind tooling also mean a heated finishing stove or electric tool near your face for long stretches, and warm air rising from it passes right by your eyes.`,
      },
      {
        list: [
          `Set task lamps to the side of the work, at an angle, so reflections from paper and foil go past your face.`,
          `Place the finishing stove or tool heater off to one side rather than directly in front of you.`,
          `Use magnifiers or headband loupes in sets and take them off between steps so your focus can relax.`,
          `Look across the room for a few seconds after each line of tooling.`,
        ],
      },
      { h: 'Climate-controlled conservation rooms' },
      {
        p: `Conservation and library studios often keep steady temperature and humidity for the sake of the books and paper. Those settings are chosen for the collection, not for people’s eyes, and ventilation keeps the air moving. In winter, a home studio with forced-air heat can be drier still. If your eyes feel dry by mid-afternoon in either space, the air is part of it.`,
      },
      {
        list: [
          `Sit out of the direct path of supply vents and fans.`,
          `At home, a humidifier in the studio helps both you and your paper; our page on [whether a humidifier helps dry eyes](/guides/does-a-humidifier-help-dry-eyes) has setup tips.`,
          `Break long conservation sessions into shorter blocks with a walk in between.`,
        ],
      },
      { h: 'A bench routine for your eyes' },
      {
        list: [
          `At the start of each signature, take three slow, complete blinks.`,
          `After every few signatures sewn, close your eyes for a count of ten.`,
          `Between steps that use the press, let your eyes rest on something distant while the book sits.`,
          `End the session by looking out a window for a minute before you switch to your phone.`,
        ],
      },
      {
        p: `Binding shares its close focus with other handwork. Our guides on [dry eyes doing embroidery or cross-stitch](/guides/dry-eyes-doing-embroidery-or-cross-stitch) and [dry eyes when doing calligraphy](/guides/dry-eyes-when-doing-calligraphy) cover needlework and lettering, which overlap with sewing and titling.`,
      },
      { h: 'What Quell’s label says' },
      {
        p: `Quell is a preservative-free lubricating eye drop. Its Drug Facts panel lists the uses as: {uses}. Directions: {directions}. The active ingredients are {actives}, and Quell is designed to reinforce the tear film’s oil layer to help reduce moisture loss. The panel also says: {tip}. Keep the bottle away from paste pots and the finishing stove; the label’s storage line reads: {storage}. The full panel is on our [Drug Facts page](/drug-facts).`,
      },
      {
        p: `Quell ships from Brentwood, Tennessee, to US addresses, with guest checkout and no subscription. Shipping is {shipping}, and orders of {freeBottles} or more bottles ship free. A bottle can be a gift for a binder friend. If you change your mind, unopened bottles can be refunded within {returnDays} days of delivery without sending them back. [Order on the home page](/#buy).`,
      },
      { h: 'When to see an eye doctor' },
      {
        p: `{stopUse} Close work depends on clear near vision. If you notice that your eyes ache, your focus changes, or dryness continues on days away from the bench, see an optometrist or ophthalmologist. Our page on [eye symptoms that need a doctor](/guides/eye-symptoms-that-need-a-doctor) lists the signs that shouldn’t wait.`,
      },
    ],
    faq: [
      {
        q: `Why do my eyes get dry when I’m bookbinding?`,
        a: `Sewing, paring, tooling and squaring a book all demand a steady, close stare, and that lowers your blink rate. Paper dust, warm air from a finishing stove and climate-controlled rooms add to it.`,
      },
      {
        q: `How should I light my bookbinding bench?`,
        a: `Put task lamps to the side of the work at an angle so reflections from paper, gold leaf and glossy endpapers don’t bounce into your eyes. Avoid a lamp shining straight back at you.`,
      },
      {
        q: `Does paper dust irritate your eyes?`,
        a: `Fine dust from trimming and sanding paper can get into the eyes and feel scratchy. Sweep with a soft brush instead of blowing, use dust collection when sanding, and wear safety glasses for trimming.`,
      },
    ],
  },
  {
    slug: 'dry-eyes-playing-in-a-handbell-choir',
    title: 'Dry eyes playing in a handbell choir',
    description:
      'Reading music while watching the director, under stage lights in a heated sanctuary, makes December handbell concerts hard on dry eyes. What helps.',
    category: 'seasonal',
    addedOn: '2026-12-04',
    body: [
      {
        p: `Handbell ringers get dry eyes in December because the job asks your eyes to do two things at once: follow your line in the score and catch every cue from the director, often under bright lights in a heated sanctuary. Long rehearsals and back-to-back services add hours. Mark your music so you can glance instead of stare, blink at rests, keep heat vents off the bell tables, and use a lubricating drop as its label directs.`,
      },
      { h: 'Why ringing is hard on the eyes' },
      {
        p: `Handbell music moves fast. Each ringer covers specific notes, sometimes several bells, and has to find their next entrance, ring on the beat, damp the bell against the shoulder or the padded table, and switch bells without missing a measure. All of that happens while eyes jump between the page and the director’s hands. People blink less when they concentrate, and a ringer’s concentration rarely lets up until the final chord.`,
      },
      {
        p: `December stacks the schedule. Extra rehearsals for Advent and Christmas services, a community concert or two, and repeated performances on Christmas Eve can mean several long sessions in a single week, often in the evening when eyes are already tired from the day.`,
      },
      { h: 'Reading music and watching the director' },
      {
        p: `Looking back and forth between the score on the table and a director a few yards away means constant refocusing, and the strain builds over a long piece. A few habits make it easier:`,
      },
      {
        list: [
          `Highlight your notes and bell changes in pencil or color so you can find your place with a glance.`,
          `Raise the music binder on a stand so the score sits closer to the director’s line of sight, which shortens each eye jump.`,
          `Use rests and long sustained chords for a full, slow blink.`,
          `Between pieces, close your eyes for a few seconds while the director turns pages.`,
          `Practice difficult passages at home so you depend on the page less during the concert.`,
        ],
      },
      { h: 'Stage lights and heated sanctuaries' },
      {
        p: `Concert lighting and the warm air of a heated building in winter both speed evaporation from the tear film. Spotlights aimed at a bell choir also create glare off polished brass and white gloves, which makes people squint. Sanctuaries often have forced-air vents along the floor or ceiling, and a bell table set right beside one can blow warm, dry air across the ringers for an hour or more.`,
      },
      {
        list: [
          `Ask whether the bell tables can sit away from heating vents and fans for rehearsals and concerts.`,
          `If lights are adjustable, angle them so they light the ringers without shining straight into their eyes.`,
          `Bring a small bottle of drops in your concert bag for the break between rehearsal and performance.`,
        ],
      },
      { h: 'Gloves, polishing and the bells themselves' },
      {
        p: `If your choir rings in gloves to protect the bells’ finish, or polishes the bells before the season, a little care with your hands matters. Polish and cleaner residue on gloves or fingers is something to keep away from your eyes. Wash your hands after polishing, and take gloves off before touching your face or using drops. If a glove is dusty from the storage case, swap it for a clean pair before the concert.`,
      },
      { h: 'Long rehearsals and Christmas Eve services' },
      {
        p: `Plan the eyes the way you plan the music. In a two-hour rehearsal, ask for a short break halfway, and use it to look across the room at something far away. On days with several services, step out of the bright chancel between them, even for five minutes. Our guide on [dry eyes for pianists and church musicians](/guides/dry-eyes-for-pianists-and-church-musicians) covers organ and piano benches, and our page on [dry eyes at a holiday concert or show](/guides/dry-eyes-at-a-holiday-concert-or-show) is written for the audience side of the same season.`,
      },
      { h: 'Using drops around rehearsal' },
      {
        p: `Quell is a preservative-free lubricating eye drop. The Drug Facts panel gives its uses as: {uses}. Directions: {directions}. That spacing fits a concert day well: once before you leave home, once at the rehearsal break, once before bed. Its actives are {actives}, and Quell is designed to reinforce the tear film’s oil layer to help reduce moisture loss.`,
      },
      {
        p: `A couple of label details matter in a busy choir room. The when-using line says: {tip}. And from the storage section: {storage}. A car left in a cold church lot through a long Christmas Eve may fall below that range, so keep the bottle in your bag inside. The full panel is on our [Drug Facts page](/drug-facts).`,
      },
      { h: 'A gift for your bell choir' },
      {
        p: `A bottle of Quell can go to a ringer or director as a gift. Guest checkout works, shipping is {shipping}, and orders of {freeBottles} or more bottles ship free, handy if you’re buying for several members. No delivery date is promised, so order early in the season. If you change your mind, unopened bottles can be refunded within {returnDays} days of delivery without sending them back. Find more December ideas in our [gifts and holidays guides](/guides/topic/seasonal), or [order here](/#buy).`,
      },
      { h: 'When to see an eye doctor' },
      {
        p: `{stopUse} Dryness after a long concert week is common, but eye pain, vision that doesn’t clear with blinking, or trouble reading the music that keeps getting worse are reasons to see an optometrist or ophthalmologist. Our list of [eye symptoms that need a doctor](/guides/eye-symptoms-that-need-a-doctor) can help you decide.`,
      },
    ],
    faq: [
      {
        q: `Why do my eyes get dry during handbell rehearsal?`,
        a: `Ringers read music and watch the director at the same time, which lowers the blink rate, and rehearsals often run long in heated rooms. Bright lights and vents near the bell tables add to it.`,
      },
      {
        q: `How can I stop losing my place in handbell music?`,
        a: `Highlight your notes and bell changes so you can find them with a glance, and raise the music closer to the director’s line of sight. Fewer long stares at the page also give your eyes chances to blink.`,
      },
      {
        q: `Should handbell ringers touch their eyes while wearing gloves?`,
        a: `It’s wise not to. Gloves can carry polish residue and dust from the bell cases, so take them off and wash your hands before touching your eyes or using drops.`,
      },
    ],
  },
  {
    slug: 'dry-eyes-on-a-winter-whale-watching-trip',
    title: 'Dry eyes on a winter whale-watching trip',
    description:
      'Wind on deck, salt spray, glare off the water and hours behind binoculars dry the eyes. How to stay comfortable on a winter whale-watching cruise.',
    category: 'seasonal',
    addedOn: '2026-12-04',
    body: [
      {
        p: `Winter whale-watching dries your eyes through cold wind on an open deck, salt spray, glare off the water and long stretches of staring at the horizon or through binoculars without blinking. Wear wraparound sunglasses with a strap, stand on the side of the boat away from the wind, rest your eyes inside the cabin between sightings, and use a lubricating drop as its label directs.`,
      },
      { h: 'When to go whale watching in winter' },
      {
        p: `NOAA Fisheries describes eastern North Pacific gray whales heading south along the coast of North America in the fall to wintering and calving areas off Baja California, Mexico. Calves are born from early January to mid-February, and from mid-February to May the whales can be seen moving north past the U.S. West Coast. NOAA Fisheries calls it one of the longest annual migrations of any mammal, about 10,000 miles round-trip and in some cases upwards of 14,000.`,
      },
      {
        p: `That puts West Coast gray whale viewing in winter and early spring. Whatever coast or species you go out for, a winter trip on the water combines the conditions that are hardest on the tear film: moving air, low temperatures, bright reflected light and hours of focused looking.`,
      },
      { h: 'Wind and spray on the deck' },
      {
        p: `A boat moving through the water creates its own wind on top of the weather, and the bow takes the brunt. Wind pulls moisture off the eye’s surface quickly, and salt spray stings when it lands. Here’s what helps:`,
      },
      {
        list: [
          `Wear wraparound sunglasses or sport glasses that sit close to the face, with a strap so they stay on at the rail.`,
          `Stand on the downwind side of the boat or behind the cabin when you’re not actively watching.`,
          `Wear a hat with a brim and pull a hood or buff up to block wind from the sides.`,
          `Keep a soft cloth and a small bottle of fresh water to rinse salt off your glasses; wiping dry salt scratches lenses and smears.`,
          `Don’t rub your eyes with salty, cold hands. Wipe your hands first.`,
        ],
      },
      { h: 'Glare and scanning the water' },
      {
        p: `Looking for a spout or a fluke means scanning a wide, bright surface for a long time. Sun on the water reflects straight up into your eyes, and squinting tires the lids. Polarized lenses cut reflected glare from the surface. Even on an overcast winter day, the light off the water can be bright enough to make you squint, so bring sunglasses regardless of the forecast. When you catch yourself staring, blink slowly a few times and shift your gaze to the shoreline for a moment.`,
      },
      { h: 'Binoculars and cameras' },
      {
        p: `Holding binoculars or a camera viewfinder to your eye locks your focus and cuts blinking further. Wind sneaking around the eyecups still reaches the eye.`,
      },
      {
        list: [
          `Lower the binoculars between scans and blink a few times before raising them again.`,
          `Use the rubber eyecups and keep the lenses clean of salt so you don’t strain to see through haze.`,
          `If you’re photographing, switch between eyes now and then, or use the camera’s rear screen for some shots.`,
          `NOAA Fisheries recommends observing large whales from at least 100 yards, so a good pair of binoculars matters more than leaning toward the rail.`,
        ],
      },
      { h: 'Inside the heated cabin between sightings' },
      {
        p: `If your boat has an enclosed cabin, on a cold day it’s tempting to sit right next to the heater. Warm, dry cabin air then wind on deck, back and forth for three hours, is tough on the eyes. Sit away from heater vents, close your eyes for a minute while you warm up, and save a drop for a calm moment inside rather than on a rolling deck. Our guides to [dry eyes on a boat](/guides/dry-eyes-on-a-boat) and [dry eyes for sailors and boaters in winter](/guides/dry-eyes-for-sailors-and-boaters-in-winter) cover more time on the water.`,
      },
      { h: 'Packing for the trip' },
      {
        list: [
          `Sunglasses with a strap. If you wear contact lenses, Quell’s label gives no directions for them, so ask your eye doctor what suits a windy day on the water.`,
          `A lens cloth and a small bottle of fresh water for salt.`,
          `A hat, a buff or scarf, and gloves so your hands stay warm enough to handle a dropper bottle.`,
          `Your eye drops in an inside pocket. The label’s storage line reads: {storage}. A jacket pocket keeps the bottle from sitting in the cold on deck.`,
          `If you’re flying to the coast, our page on [whether eye drops are TSA compliant](/guides/are-eye-drops-tsa-compliant) covers the liquids rule.`,
        ],
      },
      { h: 'What Quell’s label says' },
      {
        p: `Quell is a preservative-free lubricating eye drop. Its uses, as printed: {uses}. Directions: {directions}. With {actives} as active ingredients, Quell is designed to reinforce the tear film’s oil layer to help reduce moisture loss. On a moving boat, sit down to put drops in, steady your hand against your cheek, and follow the label’s tip: {tip}. See the [Drug Facts page](/drug-facts) for every section.`,
      },
      {
        p: `If a whale-watching trip is a holiday gift, a bottle of Quell can go along with it as a gift too. Checkout works as a guest, shipping is {shipping}, and {freeBottles} or more bottles ship free. No delivery date is promised, so order ahead of the trip. If you change your mind, unopened bottles can be refunded within {returnDays} days of delivery. [Order here](/#buy).`,
      },
      { h: 'When to see an eye doctor' },
      {
        p: `{stopUse} If your eyes are still sore or blurry a few days after a trip, or salt or grit feels stuck after rinsing with clean water, an optometrist or ophthalmologist should take a look. Our page on [eye symptoms that need a doctor](/guides/eye-symptoms-that-need-a-doctor) lists the signs that need prompt care.`,
      },
    ],
    faq: [
      {
        q: `When is gray whale migration season on the West Coast?`,
        a: `NOAA Fisheries says eastern North Pacific gray whales head south along the coast in the fall to winter off Baja California, Mexico, and can be seen moving north past the U.S. West Coast from mid-February to May.`,
      },
      {
        q: `How do I keep my eyes from drying out on a whale-watching boat?`,
        a: `Wear wraparound sunglasses with a strap, stand on the downwind side between sightings, and lower your binoculars often to blink. Sit away from the cabin heater when you go inside to warm up.`,
      },
      {
        q: `Do I need polarized sunglasses for whale watching?`,
        a: `Polarized lenses cut glare reflected off the water, which makes scanning for spouts easier on the eyes. A close fit and a strap also block wind on deck.`,
      },
    ],
  },
]
