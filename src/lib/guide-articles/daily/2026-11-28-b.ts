import type { Guide } from '@/lib/guide-types'
export const DAILY_20261128_B: Guide[] = [
  /*
   * Sources fetched 2026-11-28 for dry-eye-relief-cleburne-tx:
   * - NOAA Regional Climate Centers ACIS (data.rcc-acis.org), 1991–2020 monthly
   *   normals, SID USC00411800 = CLEBURNE, TX, elev 783 ft
   *   (raw JSON: .daily-job/acis1128/USC00411800.json). Rows used, as
   *   [normal max F, precip in, normal min F, snow in]: Jan 56.8/2.61/33.3/0.3;
   *   Feb 61.0/2.52/37.1/0.3; Mar 68.2/3.47/44.5/0.0; Apr 76.2/3.08/52.5/0.0;
   *   May 82.7/4.27/61.9/0.0; Jun 90.4/3.90/69.9/0.0; Jul 94.8/2.11/72.5/0.0;
   *   Aug 95.3/2.83/72.2/0.0; Sep 88.6/3.02/65.7/0.0; Oct 78.4/4.43/54.4/0.0;
   *   Nov 66.9/2.92/43.5/0.0; Dec 58.4/2.53/35.5/0.2.
   *   Monthly precip normals sum to 37.69 in; snowfall normals sum to 0.8 in.
   * No humidity or wind data for this station. Elevation rounded to "about 780 feet".
   * County (Johnson) from src/lib/locations.generated.ts. Neighbor guide
   * dry-eye-relief-burleson-tx uses the Burleson station; this one is built on
   * the July dry spell, yard work, fall and winter mornings instead.
   */
  {
    slug: 'dry-eye-relief-cleburne-tx',
    title: 'Dry eye relief in Cleburne, Texas',
    description:
      'Cleburne’s August highs average 95.3°F and July is its driest month. NOAA’s station numbers, yard-work timing and everyday dry eye relief.',
    category: 'local',
    addedOn: '2026-11-28',
    body: [
      {
        p: `Dry eye relief in Cleburne means planning around two kinds of dry air: summer heat that peaks at a normal 95.3°F in August, and furnace air on winter mornings near freezing. NOAA’s normals for the town’s own station show July as the driest month. Do outdoor chores early, keep vents off your face, use a lubricating drop as its label directs, and see an eye doctor if dryness keeps coming back.`,
      },
      { h: 'What the Cleburne station records' },
      {
        p: `Cleburne has its own long-record weather station, listed by NOAA simply as Cleburne, at about 780 feet. NOAA’s 1991–2020 climate normals for the Cleburne station, as published through the National Weather Service’s NOWData, sketch the year like this:`,
      },
      {
        list: [
          `About 37.7 inches of precipitation in a normal year, summed from the monthly normals.`,
          `October is the wettest month at 4.43 inches, with May close behind at 4.27.`,
          `July is the driest month at 2.11 inches, just as the normal high reaches 94.8°F.`,
          `August is the hottest month, with a normal high of 95.3°F and a normal low of 72.2°F.`,
          `January’s normal low is 33.3°F, and its normal high is 56.8°F.`,
          `Normal snowfall adds up to less than an inch for the whole year, spread across December, January and February.`,
        ],
      },
      {
        p: `Those figures describe a town where the hardest months on the eyes aren’t always the obvious ones. A wet October can still mean a dry living room, and a mild January afternoon often follows a morning that started a few degrees above freezing.`,
      },
      { h: 'July: the driest month lands in the heat' },
      {
        p: `For most of the year, Cleburne’s rain arrives at a steady two and a half to four and a half inches a month. July breaks the pattern. It brings the least rain of any month, and its normal high sits within a degree of August’s. A July afternoon can feel heavy and still pull moisture off the surface of the eye, especially in a breeze or in front of a box fan on the porch.`,
      },
      {
        p: `The bigger pressure in July is indoors. Air conditioning runs from late spring into fall, and a cooled room’s vents keep a steady stream of air moving across your face. A truck cab with the A/C on high does the same thing for the drive into town. Point the dash vents at your chest, turn the bedroom ceiling fan down a notch, and keep the bottle somewhere it will stay within its labeled range: {storage}.`,
      },
      { h: 'Yard, garden and chores before the heat' },
      {
        p: `Normal July and August lows stay above 72°F, so even sunrise isn’t cool in midsummer. It is, though, the calmest and least glaring part of the day. Mowing, weeding a garden bed, hauling feed or mending a fence line kicks up dust and clippings, and doing it after lunch adds full sun and the hottest air. A few habits help:`,
      },
      {
        list: [
          `Start outdoor jobs as early as you can, and save the shady ones for the afternoon.`,
          `Wear wraparound sunglasses or glasses that cover the sides of your eyes.`,
          `Mow so the chute throws clippings away from where you’ll walk next.`,
          `Take short breaks in the shade and blink slowly and completely a few times.`,
          `Wash your hands before you touch your eyes or the dropper bottle.`,
        ],
      },
      {
        p: `If grit, a grass seed or anything else actually gets into the eye and doesn’t rinse out with clean water, that isn’t a job for lubricating drops. Have it looked at by an eye doctor or urgent care. Our guide to [dry eyes when gardening](/guides/dry-eyes-when-gardening) has more on sun and dust in the yard.`,
      },
      { h: 'Fall’s wet stretch and the first cool mornings' },
      {
        p: `September still runs hot, with a normal high of 88.6°F, but by October the high falls to 78.4°F and the station records its wettest month. That’s when windows open again and the A/C finally gets a rest. It’s also when a bright, breezy day can follow a soggy week, and eyes that felt fine through the rain start to feel scratchy once the sun and wind come back. By November the normal low is 43.5°F, and the heat starts coming on in the mornings.`,
      },
      { h: 'Winter mornings at the edge of freezing' },
      {
        p: `Cleburne’s winters are short, but they’re cold enough to matter. December’s normal low is 35.5°F, January’s is 33.3°F and February’s is 37.1°F, so a furnace or heat pump does real work on winter nights. Warming cold air raises its temperature without adding moisture, which lowers its relative humidity. That’s why a house can feel parched in January even after a rainy week. Snow is rare here, but the cold snaps that bring it keep the heat running harder.`,
      },
      {
        list: [
          `Keep the thermostat a little lower at night and add a blanket instead.`,
          `Move a favorite chair, or the head of the bed, away from floor and ceiling registers.`,
          `If you use a humidifier, keep it clean and follow its maker’s directions.`,
          `Don’t sleep with a space heater pointed toward your face.`,
        ],
      },
      {
        p: `Our guide to [winter heating and dry eyes](/guides/winter-heating-and-dry-eyes) goes through it room by room.`,
      },
      { h: 'Screens and the long evening' },
      {
        p: `Plenty of a Cleburne day ends up on a screen: paperwork at an office or a shop counter, a phone at the kitchen table, a show after supper. People blink less often and less completely while they concentrate on a screen, which gives the tear film longer to thin between blinks. Look up and across the room every so often, finish each blink, and keep the screen a little below eye level. [Screens and your tear film](/guides/screens-and-your-tear-film) explains why that helps.`,
      },
      { h: 'What Quell’s label covers' },
      {
        p: `Quell is a lubricating eye drop designed to reinforce the tear film’s oil layer to help reduce moisture loss. Its Drug Facts panel gives its Uses as: {uses}. The directions read: {directions}. The panel adds a handling rule: {tip}.`,
      },
      {
        p: `It also carries this caution: {warnings}. When you open the box, expect what the carton describes: {milky}. {appearance} The do-not-use line reads: {doNotUse}. The full panel is on our [Drug Facts page](/drug-facts).`,
      },
      { h: 'Ordering Quell to Cleburne' },
      {
        p: `Quell ships from Brentwood, Tennessee, to Cleburne and the rest of Johnson County, along with every other US address. You can check out as a guest, shipping is {shipping}, and orders of {freeBottles} or more bottles ship free. Tracking comes by email once the order ships, but no delivery date is promised, so reorder before you’re down to the last few days. Unopened bottles can be refunded within {returnDays} days of delivery without sending them back. The [Cleburne page](/eye-drops/cleburne-tx) and the [Texas page](/eye-drops/state/texas) have local details, and our [Burleson guide](/guides/dry-eye-relief-burleson-tx) covers the town up the road.`,
      },
      { h: 'When to see an eye doctor' },
      {
        p: `Heat, wind and furnace air explain a lot of everyday dryness, but not all of it. An eye doctor can find the cause and decide what to do, especially if your eyes stay uncomfortable through mild spring weather or bother you more on one side. Quell’s label sets a clear point to stop: {stopUse} Our list of [eye symptoms that need a doctor](/guides/eye-symptoms-that-need-a-doctor) covers the warning signs.`,
      },
    ],
    faq: [
      {
        q: 'What is the hottest month in Cleburne, Texas?',
        a: 'August, by a hair. NOAA’s 1991–2020 normals for the Cleburne station put August’s normal high at 95.3°F and July’s at 94.8°F, with lows above 72°F in both months.',
      },
      {
        q: 'What is the driest month in Cleburne?',
        a: 'July, at 2.11 inches in NOAA’s 1991–2020 normals for the Cleburne station. October is the wettest at 4.43 inches, and the year adds up to about 37.7 inches.',
      },
      {
        q: 'Does it snow in Cleburne, Texas?',
        a: 'Rarely. The station’s normal snowfall adds up to less than an inch a year, split among December, January and February. Winter mornings near freezing matter more for dry eyes, because they keep the heat running.',
      },
      {
        q: 'Can I get Quell delivered to Cleburne?',
        a: 'Yes. Quell ships to Cleburne and any other US address from Brentwood, Tennessee, with guest checkout and free shipping on {freeBottles} or more bottles. No delivery date is promised, so order before you run out.',
      },
    ],
  },
  /*
   * Sources fetched 2026-11-28 for dry-eye-relief-palm-beach-gardens-fl:
   * - NOAA Regional Climate Centers ACIS (data.rcc-acis.org), 1991–2020 monthly
   *   normals, SID USC00086764 = PALM BEACH GARDENS, FL, elev 20 ft
   *   (raw JSON: .daily-job/acis1128/USC00086764.json). Rows used, as
   *   [normal max F, precip in, normal min F]: Jan 73.5/3.38/55.5; Feb 75.2/2.64/57.0;
   *   Mar 77.2/3.76/60.4; Apr 81.4/3.18/64.4; May 84.1/6.36/68.9; Jun 87.8/9.22/73.4;
   *   Jul 89.2/7.23/75.0; Aug 89.4/8.28/75.3; Sep 88.0/8.38/74.9; Oct 84.5/5.96/70.6;
   *   Nov 79.8/3.85/64.5; Dec 75.3/3.76/59.6. Snowfall missing (M), left out.
   *   Monthly precip normals sum to 66.00 in; May–Oct 45.43 in; Nov–Apr 20.57 in.
   * No humidity or wind data for this station (not in relhum23/wndspd23).
   * Neighbor dry-eye-relief-west-palm-beach-fl is built on wind and humidity
   * tables; this one is built on the wet/dry season split and A/C instead.
   */
  {
    slug: 'dry-eye-relief-palm-beach-gardens-fl',
    title: 'Dry eye relief in Palm Beach Gardens, Florida',
    description:
      'Palm Beach Gardens gets about 66 inches of rain a year, most of it May through October. NOAA’s numbers, A/C season, dry winters and eye relief.',
    category: 'local',
    addedOn: '2026-11-28',
    body: [
      {
        p: `Dry eye relief in Palm Beach Gardens is mostly about the air you’re in. NOAA’s normals for the city’s own station show about 66 inches of rain a year, yet the wettest months are when air conditioning runs hardest, and the drier winter pulls everyone outdoors into sun and breeze. Keep vents off your face, shade your eyes outside, use a lubricating drop as labeled, and see an eye doctor if dryness lingers.`,
      },
      { h: 'Palm Beach Gardens by NOAA’s numbers' },
      {
        p: `The station NOAA lists as Palm Beach Gardens sits at about 20 feet. NOAA’s 1991–2020 climate normals for the Palm Beach Gardens station describe a year with two clear halves:`,
      },
      {
        list: [
          `About 66 inches of precipitation in a normal year, summed from the monthly normals.`,
          `June is the wettest month at 9.22 inches, followed by September at 8.38 and August at 8.28.`,
          `February is the driest month at 2.64 inches.`,
          `May through October brings about 45.4 inches, more than twice the roughly 20.6 inches of November through April.`,
          `August has the warmest normals: a high of 89.4°F and a low of 75.3°F.`,
          `January is the coolest month, with a normal high of 73.5°F and a normal low of 55.5°F.`,
        ],
      },
      {
        p: `Twice as much rain in half the year shapes how people here spend their days, and it shapes when eyes tend to feel dry.`,
      },
      { h: 'Why eyes feel dry in the rainiest months' },
      {
        p: `It sounds backward that a place this wet could leave eyes scratchy, but summer in Palm Beach Gardens is lived mostly in cooled air. From June through September the normal highs run from 87.8°F to 89.4°F, and the nights barely ease off, with lows from 73.4°F to 75.3°F. Air conditioners cool the air and pull water out of it, and their vents keep it moving across your face at a desk, in the car and in bed. A day that goes house, car, office, store, car, house can keep your eyes in that moving air from breakfast to bedtime.`,
      },
      {
        list: [
          `Aim car vents at your chest or the side windows rather than your face.`,
          `Angle office and bedroom vents toward the ceiling where you can.`,
          `Run the ceiling fan on a lower setting at night.`,
          `Look away from your screen now and then and blink fully, since concentration slows blinking.`,
        ],
      },
      { h: 'February: the driest month, and the busiest outdoors' },
      {
        p: `The dry season runs the other way. February brings just 2.64 inches, and from November through April no month tops 3.9 inches. Normal highs from 73.5°F to 81.4°F make these the months for tee times, tennis, long walks, boat days and lunch on a patio. More hours outside means more hours in sun and moving air, and a breeze across an open fairway or the water speeds evaporation from the eye.`,
      },
      {
        list: [
          `Wear wraparound sunglasses on the course, on the water and on long walks.`,
          `Turn your face out of the wind between shots, at anchor or on a bench by the water.`,
          `Carry the bottle in a bag instead of leaving it in a parked car.`,
          `Keep to your scheduled drops instead of stacking extra ones; the label sets the count.`,
        ],
      },
      {
        p: `[Dry eyes on the golf course](/guides/dry-eyes-on-the-golf-course) and [dry eyes on a boat](/guides/dry-eyes-on-a-boat) go into each in more detail.`,
      },
      { h: 'Cool mornings and the first heater of the year' },
      {
        p: `January’s normal low of 55.5°F isn’t cold by most standards, but it’s cool enough that some households flip the heat pump to heat for a few mornings or plug in a small space heater by the bed or desk. Either one dries the air nearest it. If you run one, point it at your legs, not your face, and don’t sit in its direct stream while you read or work. December, with a normal low of 59.6°F, often brings the first of those mornings.`,
      },
      { h: 'Errands, offices and big indoor spaces' },
      {
        p: `A lot of daily life here runs through large indoor rooms: shopping centers, medical offices, gyms, restaurants and open-plan workplaces. Strong air handling, bright lighting and a phone in hand add up over an afternoon of errands. Step outside for a minute between stops when it’s pleasant, give your eyes a few slow blinks while you wait in line, and carry the bottle so a scheduled drop doesn’t have to wait until you get home.`,
      },
      {
        p: `In a parked car, heat builds well past the outdoor temperature in any month. The storage line on the carton reads: {storage}. A bottle in a glove box through a summer afternoon can move past that range quickly, so it belongs in your bag or pocket.`,
      },
      { h: 'What the Quell label says' },
      {
        p: `Quell is a lubricating eye drop designed to reinforce the tear film’s oil layer to help reduce moisture loss. The Uses section reads: {uses}. The directions say: {directions}. When you use it, the label asks you to keep the dropper clean: {tip}.`,
      },
      {
        p: `The warnings section says: {warnings}. The carton also notes: {milky}. That color is expected for its oil-based ingredients, and the label’s one do-not-use line reads: {doNotUse}. You can read every section on our [Drug Facts page](/drug-facts) before you buy.`,
      },
      { h: 'Ordering Quell to Palm Beach Gardens' },
      {
        p: `We ship from Brentwood, Tennessee, to Palm Beach Gardens and every other US address. Checkout works as a guest, shipping is {shipping}, and {freeBottles} or more bottles ship free. You’ll get tracking by email, though no delivery date is promised, so order before the bottle runs low. Unopened bottles can be refunded within {returnDays} days of delivery, and you don’t send them back. See the [Palm Beach Gardens page](/eye-drops/palm-beach-gardens-fl) and the [Florida page](/eye-drops/state/florida), or compare our guide to [West Palm Beach](/guides/dry-eye-relief-west-palm-beach-fl), just to the south.`,
      },
      { h: 'When to see an eye doctor' },
      {
        p: `Cooled air in summer and sun and breeze in winter account for a lot of discomfort, but they don’t explain everything. If your eyes stay dry when you’ve changed the air around you, or if anything about your vision changes, an eye doctor can find the cause and decide what to do. The label puts the line plainly: {stopUse}`,
      },
    ],
    faq: [
      {
        q: 'What is the rainiest month in Palm Beach Gardens?',
        a: 'June, at 9.22 inches in NOAA’s 1991–2020 normals for the Palm Beach Gardens station. September and August follow at 8.38 and 8.28 inches.',
      },
      {
        q: 'When is the dry season in Palm Beach Gardens?',
        a: 'November through April. Those six months add up to about 20.6 inches in NOAA’s normals, against about 45.4 inches from May through October, and February is the driest month at 2.64 inches.',
      },
      {
        q: 'Why are my eyes dry in Palm Beach Gardens in the summer?',
        a: 'Most summer hours are spent in air-conditioned rooms and cars, and A/C pulls moisture from the air while its vents keep air moving across your eyes. Redirecting vents and blinking fully at screens both help.',
      },
      {
        q: 'Does Quell ship to Palm Beach Gardens, FL?',
        a: 'Yes. Quell ships from Brentwood, Tennessee, to any US address, including Palm Beach Gardens, with guest checkout and free shipping on {freeBottles} or more bottles.',
      },
    ],
  },
  /*
   * Sources fetched 2026-11-28 for dry-eye-relief-santa-ana-ca:
   * - NOAA Regional Climate Centers ACIS (data.rcc-acis.org), 1991–2020 monthly
   *   normals, SID USW00093184 = SANTA ANA JOHN WAYNE AP, CA, elev 43 ft
   *   (raw JSON: .daily-job/acis1128/USW00093184.json). Rows used, as
   *   [normal max F, precip in, normal min F]: Jan 67.0/2.59/48.6; Feb 66.7/2.64/50.1;
   *   Mar 67.7/1.62/52.3; Apr 70.2/0.52/54.9; May 71.3/0.27/59.3; Jun 74.1/0.01/62.6;
   *   Jul 78.9/0.04/66.2; Aug 80.4/0.01/67.1; Sep 79.9/0.10/65.0; Oct 76.5/0.54/59.2;
   *   Nov 71.9/0.80/53.3; Dec 66.5/2.04/48.3. Snowfall missing (M), left out.
   *   Monthly precip normals sum to 11.18 in; Apr–Nov 2.29 in; Dec–Mar 8.89 in.
   * John Wayne Airport lies south of downtown Santa Ana (not inside the city);
   * described only as "a few miles south of downtown". No humidity or wind data.
   * Neighbors anaheim-ca and fullerton-ca use their own stations and angles
   * (summer rain totals, theme-park days, freeway commutes); this one is built
   * on the eight months under an inch, dust, kitchens and December at home.
   */
  {
    slug: 'dry-eye-relief-santa-ana-ca',
    title: 'Dry eye relief in Santa Ana, California',
    description:
      'Eight months of the year bring Santa Ana under an inch of rain each. NOAA’s John Wayne Airport numbers and dry eye relief for the long dry season.',
    category: 'local',
    addedOn: '2026-11-28',
    body: [
      {
        p: `Dry eye relief in Santa Ana starts with a long dry season. NOAA’s normals for nearby John Wayne Airport show April through November each bringing less than an inch of rain, about 2.3 inches combined, while the full year totals roughly 11.2. Keep fans and vents off your face, cover your eyes in wind and dust, use a lubricating drop exactly as labeled, and see an eye doctor for anything that persists.`,
      },
      { h: 'Santa Ana’s weather, read at the airport' },
      {
        p: `The long-record station closest to Santa Ana is at John Wayne Airport, a few miles south of downtown, at about 40 feet. NOAA’s 1991–2020 climate normals for John Wayne Airport, as published through the National Weather Service’s NOWData, show a year that barely changes temperature and changes moisture a great deal:`,
      },
      {
        list: [
          `About 11.2 inches of precipitation in a normal year, summed from the monthly normals.`,
          `December through March brings about 8.9 of those inches, and February is the wettest month at 2.64.`,
          `June and August each average 0.01 inches, and July 0.04.`,
          `August is the warmest month, with a normal high of 80.4°F, and September is close behind at 79.9°F.`,
          `December is the coolest, with a normal high of 66.5°F and a normal low of 48.3°F.`,
        ],
      },
      {
        p: `The warmest and coolest months’ normal highs are fewer than 14 degrees apart. What swings is the water.`,
      },
      { h: 'Eight months under an inch' },
      {
        p: `From April through November, not one month at the airport averages an inch of rain, and the eight of them together add up to about 2.3 inches. Over that stretch, dust settles on cars, porch rails, window screens and sidewalks, and a breeze or a passing truck lifts it again. Waiting at a bus stop, walking a kid to school or working a job outdoors means hours in that air. Dry, moving air thins the tear film faster between blinks, and fine dust can make eyes feel gritty even when nothing is stuck in them.`,
      },
      {
        list: [
          `Wear sunglasses that wrap toward the sides when you’ll be outside for a while.`,
          `Stand with your back to the wind at a stop or a curb when you can.`,
          `Rinse dust off your face and hands when you come in, before touching your eyes.`,
          `Wipe down the fan blades and vent covers at home, which collect dust through the dry months.`,
        ],
      },
      {
        p: `If a speck of grit or debris lands in your eye and doesn’t come out with a gentle rinse of clean water, don’t try to solve it with drops. An eye doctor or urgent care should take a look.`,
      },
      { h: 'Late summer is the warm stretch' },
      {
        p: `Santa Ana’s warmest weather comes late. July’s normal high is 78.9°F, August’s 80.4°F and September’s 79.9°F, and October still reaches 76.5°F. That puts the warmest weeks right at the start of the school year and well into fall. Classrooms and offices run their A/C, homes lean on fans in the evening, and a fan aimed at the bed keeps air moving across your face for hours while you sleep. Pointing it at your feet or across the room keeps the room comfortable without drying your eyes as much. [Screens and your tear film](/guides/screens-and-your-tear-film) covers the homework-and-laptop side of those evenings.`,
      },
      { h: 'Kitchens, shops and work on your feet' },
      {
        p: `Plenty of Santa Ana jobs keep people on their feet in air that’s hot, dusty or both: restaurant kitchens, auto and body shops, cleaning crews, construction sites, warehouses and salons. Heat from a grill or a dryer, overspray, sawdust and the breeze from a shop fan all speed up how fast the eye’s surface dries. Follow your workplace’s rules for eye protection, take your breaks somewhere out of the airflow, and keep the bottle in a clean pocket or locker rather than on a dusty counter.`,
      },
      {
        p: `A splash of a cleaning product, a chip of metal or a burn from grease is different from dryness. Rinse with clean water and get medical help, or call Poison Control for a chemical. Lubricating drops aren’t meant for any of those.`,
      },
      { h: 'December: the coolest month, and a full house' },
      {
        p: `The holidays land in the coolest part of the year, with December nights averaging 48.3°F. Windows close, the heater comes on, and a house fills with relatives, cooking and long evenings in front of the TV. Warmed indoor air loses relative humidity, and a hot oven and a crowded living room don’t help. Turn the thermostat down a little when the house is full, keep a heater from blowing across the couch, and give your eyes a break from screens between the movie and the group chat. Our guide to [winter heating and dry eyes](/guides/winter-heating-and-dry-eyes) has more on the heater.`,
      },
      { h: 'What Quell’s label says' },
      {
        p: `Quell is a lubricating eye drop designed to reinforce the tear film’s oil layer to help reduce moisture loss. On its Drug Facts panel, the Uses statement reads: {uses}. The directions are short: {directions}. One rule in the panel is about the bottle itself: {tip}.`,
      },
      {
        p: `The panel’s caution reads: {warnings}. Store it as the carton says: {storage}. That matters in a car parked in the sun, which gets far hotter than the air outside. {appearance} The whole panel is on our [Drug Facts page](/drug-facts).`,
      },
      { h: 'Ordering Quell to Santa Ana' },
      {
        p: `Quell ships from Brentwood, Tennessee, to Santa Ana and every other US address. Guest checkout is available, shipping is {shipping}, and orders of {freeBottles} or more bottles ship free. A tracking email follows once it ships, but no delivery date is promised, so give yourself a cushion before the bottle runs out. Unopened bottles can be refunded within {returnDays} days of delivery without sending them back. The [Santa Ana page](/eye-drops/santa-ana-ca) and the [California page](/eye-drops/state/california) have more, and our [Anaheim guide](/guides/dry-eye-relief-anaheim-ca) looks at the city next door.`,
      },
      { h: 'When to see an eye doctor' },
      {
        p: `Dust and dry air explain a great deal, but they don’t explain eyes that stay uncomfortable after the rains return in winter, or symptoms that keep getting worse. An eye doctor can find the cause and decide what to do. Quell’s label is direct about when to stop: {stopUse} See [eye symptoms that need a doctor](/guides/eye-symptoms-that-need-a-doctor) for the signs not to wait on.`,
      },
    ],
    faq: [
      {
        q: 'How much rain does Santa Ana, California get?',
        a: 'About 11.2 inches in a normal year, according to NOAA’s 1991–2020 normals for John Wayne Airport. Roughly 8.9 inches of that falls from December through March.',
      },
      {
        q: 'What is the coldest month in Santa Ana?',
        a: 'December, with a normal high of 66.5°F and a normal low of 48.3°F at John Wayne Airport. January is nearly the same, at 67.0°F and 48.6°F.',
      },
      {
        q: 'Why do my eyes feel gritty in Santa Ana in the summer?',
        a: 'From April through November the area averages under an inch of rain a month, so dust builds up and blows around, and dry, moving air thins the tear film. Wraparound sunglasses and rinsing your face after time outside help.',
      },
      {
        q: 'Can I order Quell to Santa Ana, CA?',
        a: 'Yes. Quell ships to Santa Ana from Brentwood, Tennessee, like any US address. Checkout works as a guest, and {freeBottles} or more bottles ship free.',
      },
    ],
  },
  /*
   * Sources fetched 2026-11-28 for dry-eye-relief-chapel-hill-nc:
   * - NOAA Regional Climate Centers ACIS (data.rcc-acis.org), 1991–2020 monthly
   *   normals, SID USW00093785 = CHAPEL HILL WILLIAMS AP, NC, elev 512 ft
   *   (raw JSON: .daily-job/acis1128/USW00093785.json). Rows used, as
   *   [normal max F, precip in, normal min F]: Jan 51.2/3.39/31.7; Feb 54.8/2.75/33.8;
   *   Mar 62.7/3.94/40.1; Apr 72.2/3.56/48.1; May 79.1/3.46/57.0; Jun 86.3/4.36/65.3;
   *   Jul 89.6/4.13/69.3; Aug 87.8/3.81/67.9; Sep 81.9/4.41/62.2; Oct 72.3/3.20/49.6;
   *   Nov 62.4/3.20/39.5; Dec 54.2/3.35/34.5. Snowfall missing (M), left out.
   *   Monthly precip normals sum to 43.56 in.
   * Elevation rounded to "about 510 feet". No humidity or wind data.
   * The university is described only as "a university town"; no institution,
   * stadium or landmark is named (none checked on an official site today).
   * Neighbors durham-nc, raleigh-nc and cary-nc use their own stations and
   * angles (Feb dry month, April humidity, home offices); this one follows the
   * academic year, leaf season and fall Saturdays.
   */
  {
    slug: 'dry-eye-relief-chapel-hill-nc',
    title: 'Dry eye relief in Chapel Hill, North Carolina',
    description:
      'Chapel Hill’s January nights average 31.7°F and its summers reach 89.6°F. NOAA’s Williams Airport numbers and eye relief through the school year.',
    category: 'local',
    addedOn: '2026-11-28',
    body: [
      {
        p: `Dry eye relief in Chapel Hill follows the school year. From August highs of 87.8°F to January nights that average 31.7°F at the town’s Williams Airport station, students, staff and everyone else move between air-conditioned or heated classrooms, libraries, offices and apartments, usually with a screen in front of them. Blink fully, keep vents off your face, use a lubricating drop as labeled, and see an eye doctor if it persists.`,
      },
      { h: 'The Williams Airport station’s numbers' },
      {
        p: `Chapel Hill’s long-record station is listed by NOAA as Chapel Hill Williams Airport, at about 510 feet. NOAA’s 1991–2020 climate normals for that station, as published through the National Weather Service’s NOWData, give the town’s calendar like this:`,
      },
      {
        list: [
          `About 43.6 inches of precipitation in a normal year, summed from the monthly normals.`,
          `September is the wettest month at 4.41 inches, with June close behind at 4.36.`,
          `February is the driest at 2.75 inches, and no month falls below that.`,
          `July is the hottest month, with a normal high of 89.6°F and a normal low of 69.3°F.`,
          `January is the coldest, with a normal high of 51.2°F and a normal low of 31.7°F.`,
          `December and February nights average 34.5°F and 33.8°F, so three months sit near or below freezing after dark.`,
        ],
      },
      { h: 'August move-in through fall break' },
      {
        p: `The academic year starts in the heat. August’s normal high is 87.8°F, and September, the wettest month, still averages 81.9°F. Moving boxes up stairs, sitting in packed lecture halls and studying in a room with the A/C cranked all happen at once. Cooled air is drier air, and a vent above a desk or bunk keeps it flowing across your face. Rearranging the furniture so you aren’t sitting in the stream, or closing one vent in a dorm or apartment, often does more than anything else.`,
      },
      {
        list: [
          `Pick a seat away from ceiling vents in a lecture hall or library reading room.`,
          `Point a desk fan at your body, not your eyes.`,
          `Keep a bottle in your bag so a scheduled drop doesn’t wait until you get home.`,
          `Step outside between classes and look at something far away for a minute.`,
        ],
      },
      { h: 'Late nights at a screen' },
      {
        p: `Papers, problem sets, lab reports and grant deadlines mean long stretches at a laptop, often late in the evening. People blink less often and less completely when they concentrate on a screen, so the tear film has longer to thin between blinks. By December, when exams arrive, the normal high is just 54.2°F and the heat is running in every building. Pausing every so often to blink slowly and look across the room, lowering the screen slightly and turning down the brightness at night all help. Our guide to [dry eyes during finals week](/guides/dry-eyes-during-finals-week) has a full routine for exam season.`,
      },
      { h: 'Fall Saturdays outside' },
      {
        p: `October’s normal high is 72.3°F and November’s 62.4°F, which makes fall the season for long afternoons outdoors: games, tailgates, a farmers market, a run on a wooded trail. Hours in the sun and wind, often with a phone up for photos, can leave eyes dry by evening. Wraparound sunglasses cut both glare and breeze, and taking them off only when you’re in the shade keeps the wind off your eyes. For a cold-weather game later in the season, see [dry eyes at an outdoor winter game](/guides/dry-eyes-at-an-outdoor-winter-game).`,
      },
      { h: 'Wooded streets and leaf season' },
      {
        p: `Wherever a Chapel Hill yard has big trees, fall brings leaf blowers along with the leaves. Raking, blowing and bagging leaves throws up fine dust, bits of bark and pollen. Wear glasses that cover the sides of your eyes while you work, keep the blower’s stream pointed away from you, and wash your face and hands before touching your eyes. If something lands in your eye and won’t rinse out, see an eye doctor or urgent care instead of reaching for drops. [Dry eyes when raking leaves](/guides/dry-eyes-when-raking-leaves) has more.`,
      },
      { h: 'January: below freezing after dark' },
      {
        p: `The spring semester begins in the coldest month of the year. With a normal January low of 31.7°F, furnaces and heat pumps run most nights. Heating cold outdoor air lowers its relative humidity, and the result is a bedroom or office that feels dry no matter how much rain fell that week. Turning the thermostat down a couple of degrees at night, keeping your bed away from the register and running a clean humidifier if you have one all help. Our guide to [winter heating and dry eyes](/guides/winter-heating-and-dry-eyes) covers it room by room.`,
      },
      { h: 'What the Quell label covers' },
      {
        p: `Quell is a lubricating eye drop designed to reinforce the tear film’s oil layer to help reduce moisture loss. Its Drug Facts panel lists its Uses as: {uses}. It gives one set of directions: {directions}. It also says: {tip}.`,
      },
      {
        p: `The caution on the panel reads: {warnings}. For storage it says: {storage}. A bottle left in a car on a hot September afternoon, or on a windowsill above a radiator, can move past that range. The full label is on our [Drug Facts page](/drug-facts).`,
      },
      { h: 'Ordering Quell to Chapel Hill' },
      {
        p: `Quell ships from Brentwood, Tennessee, to Chapel Hill and every other US address, including apartments and campus housing as long as the address is complete. You can check out as a guest, shipping is {shipping}, and {freeBottles} or more bottles ship free. You’ll get tracking by email, but no delivery date is promised. Unopened bottles can be refunded within {returnDays} days of delivery without sending them back. The [Chapel Hill page](/eye-drops/chapel-hill-nc) and the [North Carolina page](/eye-drops/state/north-carolina) have more, and our [Durham guide](/guides/dry-eye-relief-durham-nc) covers the city next door.`,
      },
      { h: 'When to see an eye doctor' },
      {
        p: `Heated and cooled air, screens and wind explain a lot of everyday dryness, but not every case. An eye doctor can find the cause and decide what to do if your eyes stay uncomfortable through a break, when you’re off screens, or if anything about your vision changes. Quell’s label is specific: {stopUse} See [eye symptoms that need a doctor](/guides/eye-symptoms-that-need-a-doctor) for more.`,
      },
    ],
    faq: [
      {
        q: 'How cold does Chapel Hill get in the winter?',
        a: 'January is the coldest month, with a normal low of 31.7°F and a normal high of 51.2°F in NOAA’s 1991–2020 normals for Chapel Hill Williams Airport. December and February nights average just above freezing.',
      },
      {
        q: 'What is the wettest month in Chapel Hill?',
        a: 'September, at 4.41 inches, with June close behind at 4.36. February is the driest month at 2.75 inches, and the year adds up to about 43.6 inches.',
      },
      {
        q: 'Why do my eyes feel dry in a lecture hall?',
        a: 'Large rooms run strong air conditioning or heat, ceiling vents keep air moving across your face, and taking notes on a laptop slows your blinking. A seat away from the vents and regular look-away breaks help.',
      },
      {
        q: 'Can I ship Quell to a Chapel Hill apartment?',
        a: 'Yes. Quell ships to any complete US address, apartments and campus housing included. Add the unit or room number on the second address line so the package reaches you.',
      },
    ],
  },
  {
    slug: 'dry-eyes-using-a-laptop-in-bed-or-on-the-couch',
    title: 'Dry eyes using a laptop in bed or on the couch',
    description:
      'A laptop on your lap sits close and at an odd angle, in a warm room at night. Why that dries your eyes, and how to set up the bed or couch instead.',
    category: 'using',
    addedOn: '2026-11-28',
    body: [
      {
        p: `A laptop in bed or on the couch dries your eyes in several ways at once: the screen sits close and at an awkward angle, you blink less while you read, scroll or binge a show, and evening rooms are often heated or fan-cooled. Bring the screen closer to eye level, keep vents and fans off your face, take look-away breaks, and use a lubricating drop as its label directs.`,
      },
      { h: 'Why a laptop on your lap is different from a desk' },
      {
        p: `At a desk, a laptop sits at a fixed distance on a hard surface, and you tend to sit upright and shift around. On a couch or in bed, the laptop goes wherever your body happens to be. It rests on your thighs, your stomach or a pillow, and the screen ends up closer than you’d place it at a desk, sometimes tilted back so you look at it from below.`,
      },
      {
        p: `Two things follow. First, you settle in. A comfortable spot is exactly the kind you don’t leave for an hour or three, so the breaks you’d naturally take at a desk, getting up for coffee or turning to a coworker, don’t happen. Second, where the screen sits changes how wide your eyes open. Looking straight ahead or up at a screen exposes more of the eye’s surface than looking slightly down, and more exposed surface means more evaporation between blinks.`,
      },
      { h: 'The common positions, and what each does' },
      {
        list: [
          `Propped on pillows with the laptop on your knees: the screen is often level with or above your eyes, so they open wide. Lower the screen’s tilt and move the laptop a little farther away.`,
          `Slouched on the couch with the laptop on your stomach: the screen is very close and usually angled up at you. Sit up enough to put it on your thighs or a lap desk.`,
          `Lying on your side: one eye is half pressed into the pillow and the other is doing the work. Switch sides now and then, or sit up for anything longer than a few minutes.`,
          `Lying on your stomach with the laptop on the mattress: your neck tilts back and your eyes stretch open to see the screen. This is the position to save for short checks.`,
          `Cross-legged with the laptop on a pillow: often the closest to a desk setup, especially if the pillow is firm enough to raise the screen.`,
        ],
      },
      { h: 'The room around you at night' },
      {
        p: `Evenings are when most people sit down with a laptop in bed or on the couch, and evening rooms are rarely neutral. In winter the heat is running, and heating cold air lowers its relative humidity. In summer a ceiling fan or the air conditioning moves air across the couch or bed. A space heater by the couch or a fan clipped to the headboard puts a stream of air right at your face for as long as you’re there.`,
      },
      {
        p: `The lighting matters too. A bright screen in a dark room is the setup most people end up with at night, and it tends to make you lean in and stare. A lamp behind or beside you, rather than behind the screen, evens out the room and makes it easier to look away and refocus. Turning the screen brightness down to match the room helps for the same reason.`,
      },
      { h: 'Setting up for a long session' },
      {
        list: [
          `Use a lap desk, a firm pillow or a couch arm to raise the laptop and steady it, so the top of the screen sits about at eye level or a little below.`,
          `Push the laptop back toward your knees so the screen isn’t inches from your face.`,
          `Make the text bigger rather than leaning in to read it.`,
          `Point the fan at your feet or across the room, and keep the space heater well to the side.`,
          `Set a timer for every half hour or so to look across the room for a moment and blink slowly a few times.`,
          `Get up between episodes or documents, even if it’s just to refill a glass.`,
        ],
      },
      {
        p: `None of this needs to be perfect. The goal is simply to break the long, fixed stare that a comfortable spot invites. [Screens and your tear film](/guides/screens-and-your-tear-film) explains why blinking slows at a screen, and [dry eyes from looking at your phone in bed](/guides/dry-eyes-from-looking-at-your-phone-in-bed) covers the smaller screen.`,
      },
      { h: 'Working from bed vs. watching from the couch' },
      {
        p: `Work and entertainment wear on your eyes in different ways. Answering email or editing a document from bed means small text, constant reading and very little looking away. Watching a show from the couch is more relaxed, but a gripping episode can keep you from blinking fully for long stretches, and streaming services start the next one before you think to get up. If you work from bed often, a proper desk setup for the long tasks and the bed for the short ones is worth the effort. If it’s binge-watching, moving the laptop to a table across the room, or casting the show to a TV, puts the screen at a more comfortable distance.`,
      },
      { h: 'Falling asleep with the laptop open' },
      {
        p: `It happens: the laptop slides to the side and you drift off mid-episode, with the screen still glowing and the fan still running. Waking up with scratchy, dry eyes after a night like that is common. Closing the laptop before you get sleepy, setting a sleep timer on the video, and keeping fans off your face at night all help. Our guide to [dry eyes in the morning when you wake up](/guides/dry-eyes-in-the-morning-when-you-wake-up) has more on that side of it.`,
      },
      { h: 'Where a lubricating drop fits' },
      {
        p: `Quell is a lubricating eye drop designed to reinforce the tear film’s oil layer to help reduce moisture loss. Its Uses are: {uses}. The directions read: {directions}. Many people make one of those drops in the evening, before a long session, rather than reaching for the bottle only once their eyes feel scratchy.`,
      },
      {
        p: `Wash your hands before you use it, especially if you’ve been eating on the couch. The panel adds: {tip}. Keep the bottle on a nightstand or shelf rather than tucked into the couch cushions or next to a heater; the storage line reads: {storage}. The full panel is on our [Drug Facts page](/drug-facts).`,
      },
      { h: 'When to see an eye doctor' },
      {
        p: `If your eyes stay dry after you’ve changed the setup and the room, or they bother you even on nights away from screens, an eye doctor can find the cause and decide what to do. Pain or any change in your vision shouldn’t wait. The label is specific: {stopUse}`,
      },
    ],
    faq: [
      {
        q: 'Is it bad for your eyes to use a laptop in bed?',
        a: 'It tends to dry them more than desk use, because the screen sits close and at an angle that opens your eyes wide, the room is often heated or fan-cooled, and you stay put for long stretches. Raising the screen and taking breaks helps.',
      },
      {
        q: 'How should I sit on the couch with a laptop?',
        a: 'Sit up enough to rest the laptop on your thighs, a lap desk or a firm pillow, with the top of the screen near eye level and the laptop pushed back toward your knees. Keep fans and heaters pointed away from your face.',
      },
      {
        q: 'Why do my eyes feel dry after watching shows on my laptop in bed?',
        a: 'Watching closely slows your blinking, the screen is close, and bedrooms at night often have a fan or heat running. Watching from farther away, getting up between episodes and closing the laptop before you get sleepy all help.',
      },
      {
        q: 'Should I turn down my laptop brightness at night?',
        a: 'Matching the screen to the room makes it easier to look away and refocus without squinting. A lamp beside or behind you, rather than a dark room with a bright screen, helps for the same reason.',
      },
    ],
  },
  {
    slug: 'dry-eyes-in-long-work-meetings',
    title: 'Dry eyes in long work meetings',
    description:
      'Conference room air, a bright projector screen and an hour of note-taking add up to dry eyes. Where to sit, when to look away and how to fit in a drop.',
    category: 'using',
    addedOn: '2026-11-28',
    body: [
      {
        p: `Long meetings dry your eyes because you sit still in conditioned air, look at a projected screen or a laptop for an hour or more, and blink less while you listen and take notes. Choose a seat out of the vent’s path, look away from the screen during discussion, push for a short break each hour, and use a lubricating drop between sessions as its label directs.`,
      },
      { h: 'Why a conference room is hard on the eyes' },
      {
        p: `A conference room is built to hold many people at once, so its heating and cooling are sized for a full table. Air often comes from ceiling diffusers placed over the table, which puts the stream right where people sit. The door stays closed, the blinds may be drawn for the projector, and people stay in the same chair for the whole meeting. That combination of steady airflow, little movement and close attention is a recipe for a thinning tear film.`,
      },
      {
        p: `A meeting also asks for a particular kind of focus. You’re watching a speaker, reading a slide, glancing at your notes and waiting for your turn to talk, and each of those holds your gaze steady. People blink less often and less completely when they concentrate, and by the end of a long agenda that adds up.`,
      },
      { h: 'Where to sit' },
      {
        list: [
          `Look up when you walk in and find the ceiling vents. Pick a chair that isn’t directly under one.`,
          `Sit a little farther from the projector screen rather than in the front row, so you can take in a whole slide without staring.`,
          `Avoid the seat next to a floor heater or a wall unit.`,
          `If you can, sit where you can see a window or the far wall, which gives your eyes somewhere distant to rest.`,
        ],
      },
      { h: 'Projectors, big screens and slide decks' },
      {
        p: `A bright projected image in a dimmed room makes you lean in and lock on. Dense slides with small text make it worse, because you read them like a page. During discussion, when the slide isn’t changing, look away: at the person speaking, at your notes, at the far end of the table. If you’re presenting, larger fonts and fewer words per slide help everyone in the room, and turning the lights up a little between sections gives eyes a break.`,
      },
      { h: 'The laptop on the table' },
      {
        p: `Many people take notes on a laptop or follow along with a shared document during a meeting. That means switching between a close screen and a far one, often with the laptop flat on the table so you look down at it. Taking notes by hand for part of the meeting, closing the laptop when you don’t need it and enlarging the text on your screen all reduce the strain. [Screens and your tear film](/guides/screens-and-your-tear-film) explains why screens slow blinking.`,
      },
      { h: 'Full-day workshops, trainings and offsites' },
      {
        p: `A full-day session is a long meeting stacked on top of itself, often in a hotel ballroom or training room with even more air handling. These habits make it easier:`,
      },
      {
        list: [
          `Take the full break when one is offered. Step out of the room, ideally outside or into a hallway with a window.`,
          `At lunch, sit somewhere other than your session seat.`,
          `Bring a refillable bottle of water and a sweater, so you don’t end up sitting in front of a heater or under a cold vent to stay comfortable.`,
          `If you’re organizing, plan a break at least once an hour and keep the room lights moderate rather than dark.`,
        ],
      },
      { h: 'Hybrid meetings' },
      {
        p: `A hybrid meeting combines a room with a screen of remote faces, which can mean watching a wall display, a laptop and the people at the table all at once. Sit where you can see the wall screen without turning your head sharply, and look away from it when the remote speaker isn’t talking. If you join from your own desk, our guide to [dry eyes from video calls](/guides/dry-eyes-from-video-calls) covers self-view, camera height and back-to-back calls.`,
      },
      { h: 'Fitting in a drop on a meeting day' },
      {
        p: `Quell is a lubricating eye drop designed to reinforce the tear film’s oil layer to help reduce moisture loss. Its directions read: {directions}. That schedule fits a workday well: one in the morning, one around midday, one later. On a day packed with meetings, the gap between sessions is the natural time for the midday drop.`,
      },
      {
        list: [
          `Step out to a restroom or your desk, and wash your hands first.`,
          `Tilt your head back, pull down the lower lid and let one drop fall in. The label says: {tip}.`,
          `Close your eyes gently for a moment and wipe any overflow with a clean tissue.`,
          `Give your vision a moment to settle before you head back in, since some people notice brief blur from oil-based drops.`,
        ],
      },
      {
        p: `Keep the bottle in a bag or desk drawer rather than a hot car. The carton says: {storage}. Its Uses read: {uses}. The rest of the panel is on our [Drug Facts page](/drug-facts), and [dry eyes in a heated office](/guides/dry-eyes-in-a-heated-office) covers the desk you return to.`,
      },
      { h: 'When to see an eye doctor' },
      {
        p: `If your eyes feel dry even on quiet days with no meetings, or if dryness comes with pain or changes in how you see, the room isn’t the whole story. An eye doctor can find the cause and decide what to do. The label is clear about when to stop: {stopUse}`,
      },
    ],
    faq: [
      {
        q: 'Why do my eyes get dry in conference rooms?',
        a: 'Conference rooms often blow heated or cooled air from vents over the table, the door stays shut, and you sit in one spot watching a screen. Close attention slows blinking, so the tear film has longer to thin.',
      },
      {
        q: 'Where should I sit in a meeting if my eyes get dry?',
        a: 'Away from the ceiling vents and any wall or floor heater, a few rows back from the projector screen, and ideally with a view of a window or the far wall for your eyes to rest on.',
      },
      {
        q: 'Is it rude to put in eye drops during a meeting?',
        a: 'It’s more comfortable for everyone if you step out to a restroom or your desk, where you can wash your hands first and keep the bottle tip clean. Most meetings have a natural gap that works.',
      },
      {
        q: 'How can I keep my eyes comfortable at a full-day training?',
        a: 'Take every break outside the room, sit somewhere new at lunch, choose a seat away from vents and heaters, and look away from the slides during discussion instead of staring at them.',
      },
    ],
  },
  {
    slug: 'dry-eyes-for-archivists',
    title: 'Dry eyes for archivists',
    description:
      'Faded handwriting, microfilm readers, scanners and steady climate control make archive work hard on the eyes. What helps, from the stacks to the screen.',
    category: 'using',
    addedOn: '2026-11-28',
    body: [
      {
        p: `Archivists get dry eyes from long hours of close reading: faded handwriting, small type, microfilm readers and scanning stations, often in reading rooms and storage areas where heating and cooling run constantly and dust from old paper is part of the job. Look away often, keep moving air off your face, wash your hands before touching your eyes, and use a lubricating drop as labeled.`,
      },
      { h: 'Why archive work is hard on the eyes' },
      {
        p: `Very little of an archivist’s day involves glancing. Processing a collection means reading folder after folder to describe it. Reference work means finding a single line in a ledger or a name in a census page. Transcription means deciphering a hand that fades in and out. Each of these holds your gaze on something close and detailed, and people blink less often and less completely while they concentrate. The tear film gets longer to thin between blinks, and by mid-afternoon eyes can feel scratchy and slow to focus.`,
      },
      {
        p: `Then there’s the setting. Collections are usually kept in climate-controlled rooms where the air handling runs steadily, and reading rooms are often quiet, closed spaces where people stay put for hours. Moving air speeds evaporation from the eye, and long, still sessions mean fewer natural breaks.`,
      },
      { h: 'Microfilm, microfiche and scanners' },
      {
        list: [
          `Microfilm and microfiche readers project a bright image, often in a dim corner. Raise the room lighting near the reader if you can, and turn down the reader’s brightness to what you actually need.`,
          `Scanning stations and overhead cameras mean hours of placing pages and checking images on a monitor. Alternate between the two tasks rather than doing a hundred scans and then a hundred checks.`,
          `Quality control on digitized images is screen work of the most demanding kind: zooming, comparing and looking for small faults. Build in a pause every page batch to look across the room.`,
          `Magnifiers and loupes help with fine print, but they also lock your gaze. Put them down between lines and let your eyes wander for a moment.`,
        ],
      },
      { h: 'Dust, old paper and what gets in the eye' },
      {
        p: `Old paper, bindings and boxes shed fine dust, and anyone who has opened a long-untouched carton knows the smell and the haze that come with it. Handling those materials and then rubbing your eyes is the usual way dust gets where it shouldn’t. Follow your institution’s handling rules for gloves and masks, keep your hands away from your face while you work, and wash them before you touch your eyes or a dropper bottle.`,
      },
      {
        p: `If a flake, a speck of debris or anything else gets into your eye and doesn’t come out with a gentle rinse of clean water, or if your eye burns or stings after working with a moldy or dusty collection, that’s a reason to see an eye doctor or urgent care, not to reach for a lubricating drop.`,
      },
      { h: 'The reading room desk' },
      {
        list: [
          `Choose a seat that isn’t under a supply vent, and move if you notice a steady breeze on your face.`,
          `Use a book cradle or a slanted stand so you can read without hunching down over the page.`,
          `Adjust the task lamp so the page is evenly lit without glare off glossy photos or plastic sleeves.`,
          `Follow the reading room’s rules about what’s allowed at the table; liquids usually stay far from the materials, which is another reason to put in a drop away from the desk.`,
        ],
      },
      { h: 'Long screen days in digital work' },
      {
        p: `More and more archival work happens on screens: writing finding aids, managing databases, answering reference email and reviewing digitized collections. The same habits that help any heavy screen user help here. Keep the monitor a little below eye level and at arm’s length, enlarge the text instead of leaning in, and look away from the screen every so often to something far off. [Screens and your tear film](/guides/screens-and-your-tear-film) explains why blinking slows at a monitor, and [dry eyes for librarians](/guides/dry-eyes-for-librarians) covers a closely related job.`,
      },
      { h: 'Where Quell fits in the workday' },
      {
        p: `Quell is a lubricating eye drop designed to reinforce the tear film’s oil layer to help reduce moisture loss. Its Uses are: {uses}. The directions read: {directions}. On a long reading room day, that can mean one drop before you start, one at lunch and one in the afternoon.`,
      },
      {
        p: `Step away from the collections to use it, wash your hands first, and keep the bottle clean. The label says: {tip}. It also carries this caution: {warnings}. For storage it reads: {storage}. Keep the bottle in your bag or locker, not on a windowsill or a radiator. The full panel is on our [Drug Facts page](/drug-facts).`,
      },
      { h: 'When to see an eye doctor' },
      {
        p: `If your eyes stay dry on days off, if they ache or blur in a way that doesn’t clear, or if one eye bothers you more than the other, an eye doctor can find the cause and decide what to do. Quell’s label is direct about it: {stopUse} Our list of [eye symptoms that need a doctor](/guides/eye-symptoms-that-need-a-doctor) can help you decide how soon.`,
      },
    ],
    faq: [
      {
        q: 'Why do archivists get dry eyes?',
        a: 'The work is long, close reading of faded or small text, often on microfilm readers or scanning monitors, in climate-controlled rooms with steady airflow. Concentration slows blinking, and moving air speeds evaporation.',
      },
      {
        q: 'Can old paper dust irritate your eyes?',
        a: 'Dust from old paper and boxes can make eyes feel gritty, especially if you rub them after handling materials. If something gets in your eye and won’t rinse out, or your eye burns, see an eye doctor or urgent care.',
      },
      {
        q: 'Do microfilm readers dry out your eyes?',
        a: 'They can, because you stare at a bright image for long stretches, often in a dim corner. Raising the room light, lowering the reader’s brightness and pausing to look away all help.',
      },
      {
        q: 'Can I keep eye drops at a reading room desk?',
        a: 'Follow the reading room’s rules, since liquids usually stay away from collections. Keeping the bottle in a bag or locker and stepping away to use it protects both the materials and the bottle tip.',
      },
    ],
  },
  {
    slug: 'dry-eyes-in-a-ski-lodge-after-skiing',
    title: 'Dry eyes in a ski lodge after a day on the slopes',
    description:
      'Coming in from cold wind to a warm, heated lodge and a roaring fire can leave eyes drier than the slopes did. Where to sit, and what to do at lunch and après.',
    category: 'seasonal',
    addedOn: '2026-11-28',
    body: [
      {
        p: `A ski lodge can dry your eyes more than the slopes did. You come in from cold wind and glare into warm, heated air, often near a fireplace, and heating cold air drops its relative humidity just as your eyes are already worn out. Sit away from the fire and heat vents, keep your goggles on until you’re inside, and use a lubricating drop as its label directs.`,
      },
      { h: 'Why the lodge can feel worse than the run' },
      {
        p: `Outside, cold wind and bright snow work on your eyes for hours. Goggles block most of the wind, but they come off on the lift, at the top for a photo and on the walk in. By the time you push through the lodge doors, the tear film has had a long day.`,
      },
      {
        p: `Inside, the change is abrupt. Ski lodges are heated hard against the cold, the doors open and close constantly, and many have a big fireplace or wood stove as the centerpiece. Warming cold mountain air raises its temperature without adding moisture, so relative humidity indoors can be quite low. Add radiant heat from the fire and a room full of people, and the air your eyes meet at lunch is anything but gentle. [Ski trips, cold wind and dry eyes](/guides/ski-trips-and-dry-eyes) covers the slope side of the day.`,
      },
      { h: 'Where to sit' },
      {
        list: [
          `Pick a table a few steps back from the fireplace, not the bench right beside it.`,
          `Avoid seats near the entry doors, where cold drafts and warm blasts alternate.`,
          `Look for floor or wall heaters and sit away from the direct stream.`,
          `If there’s a quieter upstairs or side room, it often has steadier air than the main hall.`,
        ],
      },
      {
        p: `Sitting by the fire is half the point of a lodge, and nobody is suggesting you skip it. Facing sideways to the fire, rather than straight at it, and moving back a little once you’ve warmed up both reduce the heat on your face. Our guide to [fireplaces, candles and dry eyes](/guides/fireplaces-candles-and-dry-eyes) covers fire at home.`,
      },
      { h: 'The lunch break' },
      {
        p: `Midday in the lodge is the natural moment to reset. Take your goggles and helmet off, and give your eyes a few slow, complete blinks before you look at your phone. Check the trail map or the forecast later rather than first. If you use a lubricating drop, lunch is a good time for the midday one, after you’ve washed your hands in the restroom.`,
      },
      {
        list: [
          `Wash your hands before touching your eyes, since gloves and poles pick up grime.`,
          `Wipe the inside of your goggles with the lens cloth, not your glove, before you head back out.`,
          `Steam from soup or a hot drink feels nice on the face, but it’s a brief comfort rather than a fix.`,
          `Head back out with goggles already on and sealed before you step into the wind.`,
        ],
      },
      { h: 'Boot rooms, lockers and the bottle' },
      {
        p: `The bottle has its own day to get through. An inside jacket pocket keeps it close to body temperature on the hill. In the lodge, a locker is fine, but don’t leave it on a boot dryer, next to a heater or on the hearth. A car in the lot can drop well below freezing by afternoon. Quell’s storage line reads: {storage}. If a bottle freezes or overheats, our guide to [whether eye drops can freeze in a cold car](/guides/can-eye-drops-freeze-in-a-cold-car) explains what to look at.`,
      },
      { h: 'Après-ski: the evening in the warm' },
      {
        p: `After the lifts close, the day usually moves to a bar, a crowded restaurant, a condo or a hotel room, all of them heated, many with a fire. People settle in for hours, look through the day’s photos and videos on their phones, and often finish with a hot tub. Each of those is pleasant and each is a little drying. A few small habits help:`,
      },
      {
        list: [
          `Turn the condo or hotel thermostat down at night and use the extra blanket.`,
          `Keep the room’s fan or heater from blowing across the bed.`,
          `Keep phone sessions short and hold the screen a bit lower, rather than up in front of your face.`,
          `In a hot tub, keep your face out of the steam and spray, and rinse your face with clean water afterward.`,
        ],
      },
      { h: 'What the Quell label covers' },
      {
        p: `Quell is a lubricating eye drop designed to reinforce the tear film’s oil layer to help reduce moisture loss. Its Uses read: {uses}. The directions are: {directions}. The label adds: {tip}. It also carries this caution: {warnings}. You can read the whole panel on our [Drug Facts page](/drug-facts) before you pack.`,
      },
      {
        p: `A lubricating drop isn’t the answer to everything that happens on a ski trip. If ice, a branch or a pole tip hits your eye, if your eyes hurt after a bright day on the snow, or if your vision changes, get medical care. The label is specific: {stopUse}`,
      },
      { h: 'More for the winter trip' },
      {
        p: `If you’re planning the rest of the trip, [dry eyes under ski goggles](/guides/dry-eyes-under-ski-goggles) covers fit and fog, and [why your eyes feel dry after skiing](/guides/why-do-my-eyes-feel-dry-after-skiing) follows the day into the evening. More winter guides are in [gifts and the holidays](/guides/topic/seasonal).`,
      },
    ],
    faq: [
      {
        q: 'Why do my eyes feel dry in the ski lodge?',
        a: 'Lodges are heated hard against the cold, and warming cold air lowers its relative humidity. Fireplaces, door drafts and a crowded room add to it, right after hours of wind and glare on the slopes.',
      },
      {
        q: 'Where should I sit in a ski lodge if my eyes are dry?',
        a: 'A few steps back from the fireplace, away from the entry doors and out of the direct stream of any heater. A quieter side room or upstairs area often has steadier air than the main hall.',
      },
      {
        q: 'Should I use eye drops at lunch on a ski day?',
        a: 'If you use a lubricating drop, lunch in the lodge is a natural time for your midday one, after washing your hands. Follow the label’s directions rather than adding extra drops.',
      },
      {
        q: 'Can I leave eye drops in a ski locker?',
        a: 'A lodge locker is fine as long as it stays within the label’s storage range. Avoid boot dryers, heaters and the hearth, and don’t leave the bottle in a car that drops below freezing.',
      },
    ],
  },
  {
    slug: 'dry-eyes-making-a-holiday-photo-book',
    title: 'Dry eyes making a holiday photo book',
    description:
      'Sorting a year of photos for a holiday photo book or calendar means hours of zooming and scrolling at night. How to pace it so your eyes don’t pay for it.',
    category: 'seasonal',
    addedOn: '2026-11-28',
    body: [
      {
        p: `Making a holiday photo book or calendar means hours of scrolling through a year of pictures, zooming in on faces and lining up pages, usually in the evening in a heated room. Your blinking slows while you sort and edit, so your eyes dry out. Work in shorter sessions, look away between pages, keep heat off your face, and use a lubricating drop as its label directs.`,
      },
      { h: 'Why sorting photos is harder on eyes than browsing' },
      {
        p: `Flipping through photos for fun is relaxed. Choosing them for a book is not. You compare near-identical shots, zoom in to check whether eyes are open, crop, straighten and judge color, then drag each one into a layout and check that the text box doesn’t cover anyone’s face. Every step asks for close attention, and people blink less often and less completely when they concentrate on a screen. Over a few hours that leaves eyes scratchy and slow to refocus.`,
      },
      {
        p: `There’s also the volume. A year of family photos on a phone can run to thousands, and the urge is to get through them all in one evening once you’ve started.`,
      },
      { h: 'Break the job into sittings' },
      {
        list: [
          `First sitting: on your phone or computer, mark favorites month by month without editing anything.`,
          `Second sitting: choose the layout and the template, and drop in the favorites.`,
          `Third sitting: crop, straighten and adjust color.`,
          `Last sitting: proofread captions and dates, and check every page at full size before ordering.`,
        ],
      },
      {
        p: `Splitting it up means each session is shorter and you come back with rested eyes, which also makes you better at spotting the blurry shot or the typo. Every 20 or 30 minutes, look across the room for a moment and blink slowly a few times.`,
      },
      { h: 'Laptop, tablet or phone?' },
      {
        p: `A larger screen lets you see a full page spread at a comfortable distance, so a laptop or desktop is usually easier on the eyes for the layout and editing steps. Phones are fine for marking favorites, but small thumbnails make you hold the screen close and squint. Tablets fall in between. Whatever you use, enlarge the thumbnails rather than leaning in, and keep the screen a little below eye level.`,
      },
      { h: 'Zooming, cropping and checking color' },
      {
        p: `The fiddly parts are where you stare hardest. When you zoom in to check a face or fix a crop, make the decision and zoom back out instead of lingering. Color checking is easier at a moderate screen brightness in a lit room than at full brightness in the dark, and the print will match your expectations better too. If you’re squinting at a caption, increase the preview size rather than your effort.`,
      },
      { h: 'The room in December' },
      {
        p: `Photo books and calendars tend to get made in late November and December, when it’s dark by dinnertime and the heat is on. Heating cold outdoor air lowers its relative humidity, and a space heater by the desk or a ceiling fan above it keeps that air moving across your face. Point heaters at your legs, turn the fan down, and keep a lamp on so the screen isn’t the only light in the room. Our guide to [dry eyes when it gets dark early](/guides/dry-eyes-when-it-gets-dark-early) has more on those evenings, and [holiday screen time and dry eyes](/guides/holiday-screen-time-and-dry-eyes) covers the season’s other screens.`,
      },
      { h: 'Deadlines without the all-nighter' },
      {
        p: `Photo services set their own order cutoffs for holiday delivery, and those dates push people into one long, late push. Starting a week or two earlier than you think you need to is the simplest way to avoid it. If you do end up working late, stop at a natural break, such as the end of a month’s photos, rather than at the point your eyes give out.`,
      },
      { h: 'Where a lubricating drop fits' },
      {
        p: `Quell is a lubricating eye drop designed to reinforce the tear film’s oil layer to help reduce moisture loss. Its Uses are: {uses}. The directions read: {directions}. On an evening of photo editing, one of those drops before you sit down can be part of the routine.`,
      },
      {
        p: `Wash your hands first, especially if you’ve been snacking at the keyboard. The panel also says: {tip}. Keep the bottle off the desk near a space heater or a sunny window; its storage line reads: {storage}. The whole panel is on our [Drug Facts page](/drug-facts).`,
      },
      { h: 'If the photo book is a gift' },
      {
        p: `A photo book for a grandparent or a calendar for a parent is a classic holiday present. If the person you’re making it for also spends long evenings reading or at screens, a bottle of lubricating drops can sit alongside it. Before you give one, read the label’s caution: {warnings}. More ideas are in [gift ideas for someone with dry eyes](/guides/gift-ideas-for-someone-with-dry-eyes) and in [gifts and the holidays](/guides/topic/seasonal).`,
      },
      { h: 'When to see an eye doctor' },
      {
        p: `If your eyes stay dry after the project is done, or if dryness comes with pain or changes in your vision, it’s more than a long night of editing. An eye doctor can find the cause and decide what to do. The label sets the line: {stopUse}`,
      },
    ],
    faq: [
      {
        q: 'Why do my eyes hurt after making a photo book?',
        a: 'Sorting and editing photos means hours of close attention, zooming and comparing, which slows your blinking. December evenings in a heated room add dry air, so eyes can feel scratchy by the end.',
      },
      {
        q: 'How long should I work on a photo book at a time?',
        a: 'Shorter sittings are easier on the eyes than one long night. Split the job into choosing, layout, editing and proofreading, and look away from the screen every 20 or 30 minutes.',
      },
      {
        q: 'Is it easier on the eyes to make a photo book on a laptop or a phone?',
        a: 'Usually a laptop or desktop, because you can see a full page spread at a comfortable distance. Phones work for marking favorites, but small thumbnails make you hold the screen close.',
      },
    ],
  },
  {
    slug: 'christmas-gifts-for-a-sister-in-law-or-brother-in-law',
    title: 'Christmas gifts for a sister-in-law or brother-in-law',
    description:
      'Gift ideas for a sister-in-law or brother-in-law: who to ask, how to match the family’s budget, and when a practical gift like eye drops actually fits.',
    category: 'seasonal',
    addedOn: '2026-11-28',
    body: [
      {
        p: `The easiest Christmas gift for a sister-in-law or brother-in-law is one their own sibling or spouse helps you pick: ask your partner, or your brother or sister, what they’ve mentioned needing, keep to the amount the family usually spends, and lean practical over personal when you’re unsure. A useful everyday item, something the whole household can share, or a bottle of lubricating eye drops for someone who spends long days at screens all fit.`,
      },
      { h: 'Which kind of in-law are you shopping for?' },
      {
        p: `“Sister-in-law” and “brother-in-law” cover two different relationships, and the right gift often depends on which one you mean:`,
      },
      {
        list: [
          `Your spouse’s or partner’s sibling. You may have known them for years through family gatherings without ever being close one-on-one. Your partner is the expert here.`,
          `Your sibling’s spouse or partner. They married into your family, and a thoughtful gift can do a lot to make them feel part of it. Your brother or sister knows what they actually use.`,
          `Your spouse’s sibling’s spouse. Some families count this one too. If so, a gift for the couple is usually the simplest answer.`,
        ],
      },
      { h: 'Ask the person who knows them' },
      {
        p: `A short, specific question works better than “what does she want?” Try asking what they’ve complained about lately, what they do on weekends, or what they’d never buy for themselves. Answers like “his commute is brutal,” “she reads every night,” or “they just got a dog” give you something to work with. Ask early in December so there’s time to order and ship.`,
      },
      { h: 'Match what the family already does' },
      {
        p: `Families have unspoken rules about gifts between in-laws, and breaking them in either direction can be awkward. If siblings draw names, stick to the agreed amount. If gifts usually go couple to couple, give to the couple. If everyone does a small token and a card, a large present can make the other side feel they’ve underdone it. Your partner or sibling can tell you which kind of family this is.`,
      },
      { h: 'Ideas by the way they spend their days' },
      {
        list: [
          `Long hours at a computer: a laptop stand, a desk lamp with an adjustable arm, or a good pair of headphones.`,
          `A reader: a book light, a gift card to a local bookstore, or a subscription they wouldn’t buy for themselves.`,
          `Outdoors a lot: warm gloves that work with a phone, a neck gaiter, wraparound sunglasses or a thermos.`,
          `A long drive to work: an insulated travel mug, a phone mount, or a car organizer.`,
          `New to the house or the family: a framed family photo from a recent gathering, or something from your hometown.`,
          `Hard to read: something for the whole household, such as a box of good coffee or a board game for the next family visit.`,
        ],
      },
      { h: 'When eye drops make sense as a gift' },
      {
        p: `A bottle of lubricating eye drops isn’t a romantic present, and it isn’t meant to be. It fits when you know the person has mentioned dry or scratchy eyes: the brother-in-law who stares at spreadsheets until late, the sister-in-law who drives for work, or anyone who spends winters in a heated house. Paired with something warmer, like a mug or a book, it reads as thoughtful rather than clinical. If you aren’t sure they’d welcome it, ask your partner or sibling before you buy.`,
      },
      {
        p: `Quell is a lubricating eye drop designed to reinforce the tear film’s oil layer to help reduce moisture loss. Its Uses read: {uses}. Before you give it, check the label’s caution, which is the one line most relevant to a gift: {warnings}. If they have an egg or bird allergy, choose something else.`,
      },
      { h: 'A gift from both of you' },
      {
        p: `In many families, gifts to in-laws come from a couple rather than one person. That takes the pressure off you to know them well, and it lets your partner add the personal touch. Sign the card from both of you, and let the person closest to them hand it over if you’re together on Christmas. If you’re buying for your sibling’s spouse, a gift for both of them is often the warmest option of all.`,
      },
      { h: 'Shipping it to their house' },
      {
        p: `If they live far away, you can ship Quell straight to them. Put their name and address in the shipping fields and your own email on the order, so the confirmation and tracking come to you. Shipping is {shipping}, and {freeBottles} or more bottles ship free, which can make one order for several relatives worth it. No delivery date is promised, so order well ahead of the holidays. Our guide to [sending Quell as a gift](/guides/sending-quell-as-a-gift) walks through it, and [returning a Quell gift after Christmas](/guides/returning-a-quell-gift-after-christmas) covers what happens if it isn’t the right fit.`,
      },
      { h: 'More gift ideas for the family' },
      {
        p: `If you’re shopping for the rest of the in-law side too, see [Christmas gifts for a mother-in-law](/guides/christmas-gifts-for-a-mother-in-law), [Christmas gifts for a father-in-law](/guides/christmas-gifts-for-a-father-in-law) and [Christmas gifts for in-laws you don’t know well](/guides/christmas-gifts-for-in-laws-you-dont-know-well). Everything else for the season is in [gifts and the holidays](/guides/topic/seasonal).`,
      },
    ],
    faq: [
      {
        q: 'What do you get a sister-in-law for Christmas?',
        a: 'Ask your partner or sibling what she’s mentioned needing, keep to what the family usually spends, and choose something she’ll use: a book light for a reader, warm gloves for someone outdoors, or something her whole household can enjoy.',
      },
      {
        q: 'What do you get a brother-in-law for Christmas?',
        a: 'Start with how he spends his days. A laptop stand or headphones suit someone at a desk, an insulated mug suits a commuter, and a board game or coffee for the household works when you don’t know him well.',
      },
      {
        q: 'Should I buy my sister-in-law and her husband one gift?',
        a: 'If your family usually gives couple to couple, yes. One gift for the household, signed from both of you, is easier to get right than two personal gifts for people you see only on holidays.',
      },
      {
        q: 'Is it weird to give a brother-in-law eye drops for Christmas?',
        a: 'Not if he has mentioned dry or scratchy eyes from screens, driving or heated rooms. Pair it with something warmer, like a mug or a book, and check the label’s caution about egg or bird allergies first.',
      },
    ],
  },
  {
    slug: 'eye-drops-for-smoke-irritation',
    title: 'Eye drops for smoke irritation: what the label says',
    description:
      'Campfire, grill or wildfire smoke in your eyes? What a lubricating drop’s label covers, what to do first, and when smoke irritation needs a doctor.',
    category: 'choosing',
    addedOn: '2026-11-28',
    body: [
      {
        p: `After smoke from a campfire, grill or fireplace, step into clean air, rinse your face and eyelids with clean water, and avoid rubbing. A lubricating drop can then be used as labeled; Quell’s Uses are a protectant against further irritation or to relieve dryness. The label doesn’t mention smoke, though. Burning that doesn’t fade, pain, blurred vision, or smoke from a house fire or chemicals needs a doctor.`,
      },
      { h: 'What smoke does to your eyes' },
      {
        p: `Smoke is a mix of hot air, fine particles and gases, and all three reach the eye’s surface. The heat near a fire dries the air you’re breathing and blinking in. The particles settle on the eye and lids and make them feel gritty. The gases sting, and the eyes respond the way they do to most irritants: they water, burn and want to close. After the watering stops, many people notice the opposite feeling, a dry, scratchy surface that lasts into the evening.`,
      },
      { h: 'Is it okay to use eye drops after smoke?' },
      {
        p: `For the everyday kind of smoke, the kind that drifts across a backyard fire pit or comes off the grill, a lubricating drop used as its label directs is reasonable once you’re out of the smoke and have rinsed off. Quell is a lubricating eye drop designed to reinforce the tear film’s oil layer to help reduce moisture loss. Its label lists its Uses as: {uses}. Its directions read: {directions}.`,
      },
      {
        p: `What the label doesn’t do is promise anything about smoke, or set a schedule beyond those directions. More drops won’t clear smoke faster, and a drop isn’t a rinse. If your eyes still feel irritated after rinsing and a normal dose, that’s information worth paying attention to.`,
      },
      { h: 'What to do first' },
      {
        list: [
          `Move upwind or indoors, away from the source.`,
          `Wash your hands, since they’ve likely touched wood, ash or the grill.`,
          `Rinse your face and closed eyelids with cool, clean water to wash off ash and soot.`,
          `Blink several times, slowly and fully.`,
          `Don’t rub your eyes, which can grind particles into the surface.`,
          `If you wear contact lenses, follow your eye doctor’s advice; the Quell label doesn’t cover lenses.`,
        ],
      },
      { h: 'Campfires and fire pits' },
      {
        p: `Smoke follows the wind, and around a fire pit the wind shifts. Sit upwind, and move when the smoke finds you instead of waiting it out. Dry, seasoned wood smokes less than green or wet wood. Keep your face back from the flames when you add a log or poke the fire, since that sends up a burst of sparks and smoke. [Dry eyes at a winter bonfire](/guides/dry-eyes-at-a-winter-bonfire) has more on long nights by an outdoor fire.`,
      },
      { h: 'Grills, smokers and the kitchen' },
      {
        p: `Opening a grill lid or a smoker door sends a cloud straight up toward your face. Step to the side as you open it and let the first puff clear before you lean in. Indoors, searing and broiling fill a kitchen fast; run the range hood and crack a window. If grease spatters or a hot ember jumps toward your eye, a burn is a different matter from smoke and needs prompt medical care.`,
      },
      { h: 'Fireplaces and wood stoves' },
      {
        p: `Indoor fires add a second problem: radiant heat that dries the air in front of the hearth. Sit to the side rather than straight in front of it, keep the damper fully open while the fire burns, and make sure the room isn’t filling with smoke. Our guide to [fireplaces, candles and dry eyes](/guides/fireplaces-candles-and-dry-eyes) covers where to sit and how to burn more cleanly.`,
      },
      { h: 'Wildfire smoke days' },
      {
        p: `Wildfire smoke can settle over a region for days. On those days, check your local air quality forecast, stay indoors with windows closed when it’s heavy, and set the car’s air to recirculate. Smoky days are also the days to keep your eye drop routine steady rather than skipping drops. If smoke irritation comes with coughing, trouble breathing or chest discomfort, get medical advice; that’s beyond what any eye drop label covers.`,
      },
      { h: 'When it’s a doctor’s call' },
      {
        p: `Quell’s label sets the line for stopping: {stopUse} Smoke from a structure fire, burning plastic, fireworks or chemicals is a different exposure from wood smoke and should be checked. So should an ember, a speck of ash that won’t rinse out, or any eye that hurts or sees differently afterward. An eye doctor can find the cause and decide what to do. See [eye symptoms that need a doctor](/guides/eye-symptoms-that-need-a-doctor) for the signs not to wait on, and read the full panel on our [Drug Facts page](/drug-facts).`,
      },
    ],
    faq: [
      {
        q: 'Can eye drops help with smoke irritation?',
        a: 'A lubricating drop can be used as labeled once you’re out of the smoke and have rinsed off; Quell’s Uses are a protectant against further irritation or to relieve dryness. Its label doesn’t mention smoke, and irritation that continues needs a doctor.',
      },
      {
        q: 'Is it okay to use eye drops after sitting by a campfire?',
        a: 'Yes, as the label directs, after you’ve moved away from the smoke, washed your hands and rinsed your face. More drops than the directions call for won’t clear smoke any faster.',
      },
      {
        q: 'What should I do if smoke gets in my eyes?',
        a: 'Get into clean air, rinse your face and closed lids with cool, clean water, blink fully and don’t rub. Pain, blurred vision or burning that lasts, or smoke from chemicals or a house fire, needs medical care.',
      },
      {
        q: 'How do I keep campfire smoke out of my eyes?',
        a: 'Sit upwind and move when the wind shifts, burn dry wood, and keep your face back when you add a log or stir the fire. Wraparound glasses help too.',
      },
    ],
  },
  {
    slug: 'eye-drops-for-dust-in-the-air',
    title: 'Eye drops for dust in the air: when they fit',
    description:
      'Gritty eyes after yard work or a dusty attic? When a lubricating drop fits, why it isn’t a rinse, and what to do if a speck stays stuck in your eye.',
    category: 'choosing',
    addedOn: '2026-11-28',
    body: [
      {
        p: `Lubricating eye drops fit when dry, dusty air has left your eyes feeling gritty; Quell’s label lists its Uses as a protectant against further irritation or to relieve dryness. They aren’t meant for flushing out a speck that’s stuck in your eye. Rinse first with clean water, and if something stays in, hurts or blurs your vision, see an eye doctor or urgent care.`,
      },
      { h: 'Gritty air vs. something in your eye' },
      {
        p: `These two feel similar at first, and telling them apart decides what you do next.`,
      },
      {
        list: [
          `Dusty air: both eyes feel dry and scratchy after time in a dusty place, the feeling is spread out, and it eases once you’re in clean air and have rinsed off.`,
          `Something in the eye: one eye, a sharp or poking feeling, often in one spot, that gets worse when you blink or look in a certain direction, sometimes with heavy watering.`,
        ],
      },
      {
        p: `The first is a dryness and irritation problem, the kind a lubricating drop’s label speaks to. The second is a foreign body, and the answer is to get it out safely, not to add drops on top of it.`,
      },
      { h: 'Where the dust comes from' },
      {
        list: [
          `Yard work: mowing, leaf blowing, trimming hedges and spreading mulch.`,
          `Indoors: emptying a vacuum, dusting high shelves, changing a furnace filter or shaking out rugs.`,
          `Renovation: sanding drywall, cutting wood, pulling up old carpet.`,
          `Attics, basements, garages and storage units that haven’t been opened in a while.`,
          `Dirt roads, dry fields and windy days in dry climates.`,
        ],
      },
      { h: 'Do eye drops get dust out of your eye?' },
      {
        p: `Not reliably. A single drop is a small amount of liquid, and it’s meant to spread across the surface, not wash it. To flush out dust or grit, rinse with plenty of clean, lukewarm water or an eyewash made for the purpose, blinking as you go. [Eye drops vs. eye wash](/guides/eye-drops-vs-eye-wash) explains the difference between the two products.`,
      },
      {
        p: `Once your eyes are clean, they may still feel dry and scratchy from the time spent in dusty air. That’s where a lubricating drop, used as its label directs, fits.`,
      },
      { h: 'Before and after a dusty job' },
      {
        list: [
          `Wear glasses or goggles that cover the sides of your eyes.`,
          `Keep the work between you and the wind, so dust blows away from you.`,
          `Wet down a dusty floor lightly before sweeping it.`,
          `Afterward, wash your hands and face before touching your eyes.`,
          `Change your shirt if it’s covered in dust, since it’s right under your face.`,
          `Don’t rub your eyes; if they itch or feel gritty, rinse instead.`,
        ],
      },
      { h: 'Using Quell after dusty work' },
      {
        p: `Quell is a lubricating eye drop designed to reinforce the tear film’s oil layer to help reduce moisture loss. Its Uses read: {uses}. The directions say: {directions}. Use it after you’ve rinsed off and washed your hands, not in the middle of the dust.`,
      },
      {
        p: `The label’s handling rule matters more than usual after dirty work: {tip}. A bottle that rode in a dusty pocket or toolbox should have its cap wiped before you open it. The storage line reads: {storage}, so don’t leave it in a hot truck or a freezing garage. The rest of the panel is on our [Drug Facts page](/drug-facts).`,
      },
      { h: 'Dust at home all winter' },
      {
        p: `In winter, closed windows and a running furnace mean indoor dust recirculates and the air is drier. A clean furnace filter, regular vacuuming and dusting with a damp cloth all reduce what’s floating around, and a ceiling fan with dusty blades spreads it across the room every time it spins. Our guide to [winter heating and dry eyes](/guides/winter-heating-and-dry-eyes) covers the dry-air side of the same season.`,
      },
      { h: 'When it needs a doctor' },
      {
        p: `See an eye doctor or urgent care if a speck stays in after rinsing, if you feel something scratching every time you blink, if dust came from metal, glass, concrete or chemicals, or if your vision blurs or your eye hurts. Don’t try to remove anything with a fingertip, tweezers or a cotton swab. Quell’s label also sets a point to stop: {stopUse} An eye doctor can find the cause and decide what to do.`,
      },
    ],
    faq: [
      {
        q: 'Can eye drops get dust out of your eye?',
        a: 'Not reliably. A drop is a tiny amount of liquid meant to spread over the eye, not flush it. Rinse with plenty of clean, lukewarm water or an eyewash instead, and see a doctor if something stays in.',
      },
      {
        q: 'Do eye drops help with dusty eyes?',
        a: 'After you’ve rinsed off, a lubricating drop can be used as labeled for eyes that feel dry and gritty from dusty air. Quell’s label lists its Uses as a protectant against further irritation or to relieve dryness.',
      },
      {
        q: 'Should I rinse my eyes or use eye drops after dust gets in them?',
        a: 'Rinse first. Clean water or an eyewash flushes dust out, and a lubricating drop can follow for leftover dryness. If you still feel something scratching when you blink, get it checked.',
      },
      {
        q: 'Why do my eyes feel gritty after cleaning out the garage?',
        a: 'Stirred-up dust settles on the eyes and lids, and dry air speeds up evaporation from the eye’s surface. Glasses that cover the sides of your eyes, washing up afterward and not rubbing all help.',
      },
    ],
  },
  {
    slug: 'hairspray-or-perfume-in-your-eyes',
    title: 'Hairspray or perfume in your eyes: what to do',
    description:
      'Sprayed hairspray or perfume in your eye? Rinse with clean running water and call Poison Control. Why a lubricating drop isn’t the first step.',
    category: 'choosing',
    addedOn: '2026-11-28',
    body: [
      {
        p: `If hairspray or perfume gets in your eye, rinse it right away with clean, lukewarm running water for several minutes, holding the lids open, and don’t rub. Then call Poison Control at 1-800-222-1222 for advice, and get medical care if pain, burning or blurry vision continues. A lubricating eye drop isn’t a rinse and isn’t meant for a spray in the eye.`,
      },
      { h: 'Why sprays in the eye are different from dryness' },
      {
        p: `Hairspray, perfume, body spray and setting spray are made for hair and skin, not eyes. They can contain alcohol, fragrance, propellants and resins, and the mist is easy to catch in the face. When it lands in an eye, the sting comes fast and the eye waters hard. That’s an exposure to a product, which is a different situation from the slow dryness that a lubricating drop’s label talks about.`,
      },
      { h: 'Hairspray in your eyes: what to do' },
      {
        list: [
          `Go straight to a sink or shower.`,
          `Hold the eye open with clean fingers and let lukewarm, gently running water flow across it, from the inner corner outward.`,
          `Keep rinsing for several minutes, even after the sting starts to fade.`,
          `Don’t rub the eye or pat it with a towel that has product on it.`,
          `Call Poison Control at 1-800-222-1222 and have the product container with you.`,
        ],
      },
      {
        p: `The specialists at Poison Control can tell you whether home rinsing is enough or you should be seen. If the eye still hurts, burns, looks different or your vision isn’t clear after rinsing, go to urgent care or an emergency room.`,
      },
      { h: 'Perfume or body spray in your eye' },
      {
        p: `Perfume and cologne are usually mostly alcohol, which is why they sting so sharply. The steps are the same: rinse with running water for several minutes, don’t rub, and call Poison Control. A spritz that caught the edge of your eyelid and wiped off can usually be handled by washing your face and lid with water and plain soap, keeping it away from the eye itself.`,
      },
      { h: 'Can you use eye drops after hairspray in your eye?' },
      {
        p: `Not as a substitute for rinsing. A single drop is a tiny amount of liquid meant to spread across the eye, and it won’t wash out a spray the way running water does. Quell’s label lists its Uses as: {uses}. It doesn’t say anything about sprays, cosmetics or chemicals, and nothing in its directions covers an exposure like this.`,
      },
      {
        p: `Once the eye has been rinsed and Poison Control or a doctor has said it’s fine, some people notice leftover dryness. Whether a lubricating drop makes sense at that point is a good question for whoever advised you. If you do use one, follow the label exactly: {directions}. The label also says: {stopUse}`,
      },
      { h: 'Spraying without catching your eyes' },
      {
        list: [
          `Close your eyes before you spray, and keep them closed for a second or two after.`,
          `Hold hairspray at arm’s length and spray from behind or above, not at your face.`,
          `Spray perfume on your wrists or neck, then step away, rather than walking into a cloud.`,
          `Do your hair before your eye makeup, so spray doesn’t settle on freshly done lids.`,
          `Don’t spray in a small closed bathroom; open the door or run the fan.`,
        ],
      },
      { h: 'Fragrance, sprays and dry eyes every day' },
      {
        p: `Even without a direct hit, a bathroom full of hairspray mist or a strongly scented room can make sensitive eyes feel irritated. Ventilation helps, and so does doing your hair a few minutes before you need to leave so the mist has cleared. Quell’s ingredient list names no fragrance; its inactive ingredients are {inactives}. Our guide to [dyes and fragrance in Quell](/guides/are-there-dyes-or-fragrance-in-quell-eye-drops) goes through that list.`,
      },
      { h: 'Where hairstylists and makeup artists fit' },
      {
        p: `People who handle sprays for a living face this risk often. If that’s you, see [dry eyes for hairstylists](/guides/dry-eyes-for-hairstylists) for the salon side of it, including what to do when product gets into a client’s eye or your own.`,
      },
      { h: 'When to get help right away' },
      {
        p: `Get medical care promptly if the pain is severe, the eye stays very irritated after rinsing, your vision is blurry or dim, or the spray was a strong chemical rather than a cosmetic. Bring the container. For anything after that, an eye doctor can find the cause of lingering symptoms and decide what to do. Our list of [eye symptoms that need a doctor](/guides/eye-symptoms-that-need-a-doctor) has more, and the full Quell panel is on our [Drug Facts page](/drug-facts).`,
      },
    ],
    faq: [
      {
        q: 'What should I do if I spray hairspray in my eye?',
        a: 'Rinse it right away with lukewarm, gently running water for several minutes while holding the lids open, and don’t rub. Then call Poison Control at 1-800-222-1222, and get medical care if pain or blurry vision continues.',
      },
      {
        q: 'Is hairspray in your eyes dangerous?',
        a: 'It’s a product exposure, so rinse it out promptly with clean, lukewarm running water. Poison Control at 1-800-222-1222 can tell you whether rinsing is enough or you should be seen.',
      },
      {
        q: 'Can I use eye drops after getting perfume in my eye?',
        a: 'Not in place of rinsing with running water, which is the first step. Quell’s label doesn’t cover sprays or chemicals, so ask Poison Control or a doctor before using a drop afterward.',
      },
      {
        q: 'Why does perfume burn so much in the eye?',
        a: 'Most perfumes and colognes are largely alcohol along with fragrance oils, and both sting the eye’s surface. Rinsing well with running water is the fastest way to clear it.',
      },
    ],
  },
  {
    slug: 'missed-cyber-monday-buying-eye-drops-after-it-ends',
    title: 'Missed Cyber Monday? Buying eye drops after it ends',
    description:
      'Didn’t order on Cyber Monday? Quell never had a sale to miss. What ordering in December looks like, from free shipping to gift orders and reminders.',
    category: 'ordering',
    addedOn: '2026-11-28',
    body: [
      {
        p: `If you missed Cyber Monday on November 30, 2026, you didn’t miss anything on Quell. There’s no Cyber Monday sale, no promo code and no holiday price, so ordering on December 1 or any day after costs the same. The cost per bottle still drops at {freeBottles} or more bottles, which ship free. What does change in December is timing, so order before you run low.`,
      },
      { h: 'Was there a Cyber Monday deal you missed?' },
      {
        p: `No. Quell’s price is the same every day of the year, and the store doesn’t use promo codes, flash sales or limited-time offers. That means you can’t have missed a deadline, and there’s no point watching for a “last chance” email. If you see a site or an ad claiming a Quell Cyber Monday discount that’s still running, be cautious; our guide to [how to spot a fake eye drop website](/guides/how-to-spot-a-fake-eye-drop-website) explains what to check.`,
      },
      {
        p: `Our guide to [whether to wait for Cyber Monday](/guides/should-i-wait-for-cyber-monday-to-buy-eye-drops) covers the before side of the same question. This one is for the week after.`,
      },
      { h: 'What ordering looks like the week after' },
      {
        list: [
          `The price per bottle is unchanged.`,
          `Shipping is {shipping} on smaller orders and free on {freeBottles} or more bottles, as always.`,
          `Checkout works as a guest; you don’t need an account.`,
          `You can order up to 10 bottles in one order.`,
          `You’ll get a confirmation email, then a shipping email with tracking once it’s on its way.`,
        ],
      },
      {
        p: `Nothing about the process is seasonal. The only thing that’s different from March is how busy everything else gets.`,
      },
      { h: 'Why December timing still matters' },
      {
        p: `We don’t promise a delivery date at any time of year, and December is when packages of every kind pile up. Winter weather can slow things too. If you’re close to the bottom of a bottle, ordering now gives the package more time. Our guide to [shipping eye drops during the December holiday rush](/guides/shipping-eye-drops-during-the-december-holiday-rush) explains what to expect without promising anything we can’t control.`,
      },
      { h: 'Buying gifts after Cyber Monday' },
      {
        p: `Plenty of people finish their gift shopping in December rather than over the long weekend. If Quell is one of your gifts, put the recipient’s name and address in the shipping fields and your own email on the order. Each order ships to one address, so gifts for people in different places need separate orders. Before you give it, check the label’s caution: {warnings}. Our guide to [sending Quell as a gift](/guides/sending-quell-as-a-gift) has the steps.`,
      },
      { h: 'Giving Tuesday, the day after' },
      {
        p: `Cyber Monday is followed by Giving Tuesday, which falls on December 1 this year. If you’re thinking of buying eye drops for a shelter, a senior center or someone in your community who could use them, the order works like any other: their name and address go in the shipping fields, and you stay the buyer. Ask the organization first whether it accepts donated over-the-counter products. Our guide to [buying eye drops for a charity on Giving Tuesday](/guides/buying-eye-drops-for-a-charity-on-giving-tuesday) goes through the questions to ask.`,
      },
      { h: 'Ordering for yourself and for family' },
      {
        p: `If several people in your household use eye drops, or you’re buying for a parent and yourself, one order to one address can reach the free shipping threshold sooner. Our page on [how many bottles to order](/guides/how-many-bottles-to-order) helps you pick a number you’ll actually use before the expiration dates on the cartons. Buying more than that just to hit a number isn’t a saving.`,
      },
      { h: 'Year-end FSA and HSA money' },
      {
        p: `December is also when many people look at what’s left in a flexible spending account. Plan rules differ, including deadlines and whether any money carries over, so check with your plan administrator. Your plan also decides what paperwork a claim needs. Our guide to [spending FSA money before the year ends](/guides/spending-fsa-money-before-year-end) has more.`,
      },
      { h: 'After you order' },
      {
        list: [
          `Watch for the confirmation email. If it doesn’t arrive, check spam before ordering again, so you don’t end up with two orders.`,
          `The shipping email carries tracking once the order leaves Brentwood, Tennessee.`,
          `Later on, we send one reminder email when it may be time to reorder, and that’s all. There’s no subscription.`,
          `Unopened bottles can be refunded within {returnDays} days of delivery, and you don’t send them back.`,
        ],
      },
      { h: 'Before the first drop' },
      {
        p: `However you time the order, the bottle that arrives is the same. Quell is a lubricating eye drop designed to reinforce the tear film’s oil layer to help reduce moisture loss. Its directions read: {directions}. When you open it, the carton notes: {milky}. Read the full panel on our [Drug Facts page](/drug-facts), and [order from the home page](/#buy) whenever you’re ready.`,
      },
    ],
    faq: [
      {
        q: 'Did I miss a Cyber Monday sale on Quell?',
        a: 'No. Quell had no Cyber Monday sale or promo code, and the price is the same every day. Ordering after Cyber Monday costs exactly what it would have cost that day.',
      },
      {
        q: 'Is Quell cheaper the week after Cyber Monday?',
        a: 'The price doesn’t change. What lowers the cost per bottle any day of the year is ordering {freeBottles} or more bottles, which ship free.',
      },
      {
        q: 'Can I still order eye drops as a Christmas gift in December?',
        a: 'Yes. Put the recipient’s name and address in the shipping fields and your email on the order. No delivery date is promised, so ordering earlier in December gives the package more time.',
      },
      {
        q: 'What day is Giving Tuesday 2026?',
        a: 'Tuesday, December 1, 2026, the day after Cyber Monday. Quell’s ordering works the same that day as any other.',
      },
    ],
  },
  {
    slug: 'buying-eye-drops-for-a-charity-on-giving-tuesday',
    title: 'Buying eye drops for a charity on Giving Tuesday',
    description:
      'Want to send eye drops to a shelter or senior center on Giving Tuesday? What to ask the group first, and how a Quell order to them works.',
    category: 'ordering',
    addedOn: '2026-11-28',
    body: [
      {
        p: `You can buy eye drops on Giving Tuesday, December 1, 2026, and ship them straight to a shelter, senior center or community group, as long as the group says it can accept them. Ask first, then order as you would any gift: the contact person’s name and the group’s address go in the shipping fields, your email goes on the order, and you remain the buyer for any refund.`,
      },
      { h: 'Ask the organization before you buy' },
      {
        p: `Charities that take donated goods usually have rules about what they can accept, and over-the-counter medicines are often handled differently from clothes or canned food. A five-minute call or email saves you from buying something they have to turn away. Useful questions:`,
      },
      {
        list: [
          `Do you accept donated over-the-counter products like eye drops?`,
          `Do they need to arrive sealed and in their original cartons?`,
          `Is there a minimum time left before the expiration date?`,
          `Which address should packages go to, and whose name should be on them?`,
          `Is someone there to receive deliveries on weekdays, or do packages sit outside?`,
          `Would a gift card, cash donation or something else help you more right now?`,
        ],
      },
      {
        p: `That last question matters. On Giving Tuesday, many groups are asking for money because it lets them buy exactly what they need. If they say eye drops would be welcome, you’ll know they’re wanted.`,
      },
      { h: 'Who might use them' },
      {
        p: `People in shelters, older adults in senior housing, volunteers who work long outdoor shifts at a food bank, and anyone who spends winter in heated rooms can deal with dry eyes. An organization that runs a supply closet or puts together care kits may be glad to have a few bottles. Others won’t have a way to hand out medicine at all. That’s their call, not ours or yours.`,
      },
      { h: 'How the order works' },
      {
        list: [
          `Add bottles to your cart from the [home page](/#buy). One order can hold up to 10 bottles, and {freeBottles} or more ship free.`,
          `Check out as a guest. Put the contact person’s first and last name in the name fields, and the organization’s street address below it.`,
          `Use the second address line for a suite, a building name or “Attn: supply room,” whatever the group told you.`,
          `Enter a phone number for delivery. Whose number to use is covered in our guide to [why checkout asks for a phone number](/guides/why-do-you-need-a-phone-number-to-ship).`,
          `Use your own email address, so the confirmation and tracking come to you.`,
          `Pay on the secure payment page. Shipping is {shipping} on orders under {freeBottles} bottles.`,
        ],
      },
      {
        p: `Checkout has no donation option or charity discount; it’s an ordinary order shipped to someone else’s address. If you want bottles to go to two different groups, place two orders, one for each address.`,
      },
      { h: 'Timing around the holidays' },
      {
        p: `No delivery date is promised at any time of year, and December is the busiest stretch for packages. If the group is closed for part of the holidays, ask when someone will be there to sign for or bring in deliveries, so a box doesn’t sit on a cold doorstep. Our guide to [shipping eye drops to an office closed for the holidays](/guides/shipping-eye-drops-to-an-office-closed-for-holidays) covers the same problem for workplaces.`,
      },
      { h: 'What to tell the organization' },
      {
        p: `When you confirm the order, send the contact person a short note: how many bottles, what they are, and the tracking link once you have it. Include what the label says so staff can decide who should use them. Quell’s Uses read: {uses}. The directions are: {directions}. The caution they’ll want to know about reads: {warnings}. The full panel is on our [Drug Facts page](/drug-facts), and you can share that link with them.`,
      },
      {
        p: `The label doesn’t cover use with contact lenses or in children, and staff should send anyone with those questions to a doctor or pharmacist. It also says to keep the bottle out of children’s reach, and: {swallowed}.`,
      },
      { h: 'If the group can’t use them' },
      {
        p: `If the bottles arrive and the organization finds it can’t accept them after all, unopened bottles can be refunded within {returnDays} days of delivery, and they don’t need to be sent back. Because you placed the order, you’re the one to call {phone} ({hours}) with the order number. Damaged, incorrect or broken-seal orders are replaced within the same window. The group can keep or pass on bottles that are refunded, so ask what they’d prefer.`,
      },
      { h: 'Taxes and receipts' },
      {
        p: `Whether a donation of goods is deductible depends on the organization and your own tax situation, and we can’t advise on it. Ask the charity whether it gives receipts for donated items, and talk to a tax professional. Your order confirmation email shows what you paid if you need a record of the purchase. Our guide to [whether eye drops are tax deductible](/guides/are-eye-drops-tax-deductible) covers the personal side of that question.`,
      },
    ],
    faq: [
      {
        q: 'Can I donate eye drops to a homeless shelter?',
        a: 'Ask the shelter first. Many have rules about donated over-the-counter products, such as sealed cartons and dates. If they say yes, you can ship an order straight to the address they give you.',
      },
      {
        q: 'Does Quell have a Giving Tuesday donation program?',
        a: 'No. There’s no donation option at checkout. You can still buy bottles and ship them to an organization that has agreed to accept them, with yourself as the buyer.',
      },
      {
        q: 'Whose name should go on an eye drop order shipped to a charity?',
        a: 'The name of the person the organization tells you will receive it, with the group’s address and any suite or “Attn” line below. Use your own email so the confirmation comes to you.',
      },
      {
        q: 'What if the charity can’t accept the eye drops I sent?',
        a: 'Unopened bottles can be refunded within {returnDays} days of delivery without being sent back. As the buyer, call {phone} with the order number to arrange it.',
      },
    ],
  },
  {
    slug: 'refund-or-card-dispute-for-an-eye-drop-order',
    title: 'Refund or card dispute? What to try first',
    description:
      'Unhappy with an eye drop order and wondering whether to dispute the charge? For a Quell order, what our refund covers, and when your bank is the right call.',
    category: 'returns',
    addedOn: '2026-11-28',
    body: [
      {
        p: `For most problems with a Quell order, call us first at {phone} ({hours}) with your order number. Unopened bottles can be refunded within {returnDays} days of delivery without sending them back, and damaged, incorrect or broken-seal orders are replaced. A card dispute through your bank is the right step for a charge you don’t recognize at all, or one we haven’t resolved.`,
      },
      { h: 'What a refund from us covers' },
      {
        p: `Our terms set out what we can do, and calling us gets it started faster than any other route:`,
      },
      {
        list: [
          `Unopened bottles: refunded within {returnDays} days of delivery. You don’t send them back. The product price is refunded; original shipping isn’t.`,
          `Opened bottles: can’t be refunded, returned or resold, for health and safety reasons.`,
          `Damaged, incorrect or broken-seal orders: replaced at no charge within the same {returnDays} days.`,
          `An order we can’t fulfill: the authorization is released or refunded in full.`,
        ],
      },
      {
        p: `The [terms of service](/terms) have the exact wording, and our guide to [what is refunded on an order](/guides/what-is-refunded-on-a-return) goes through each case.`,
      },
      { h: 'What a card dispute is' },
      {
        p: `A dispute, sometimes called a chargeback, is a request you make to your card issuer asking it to reverse a charge. The bank runs its own process, with its own forms, deadlines and decisions, and it contacts the merchant for its side. It’s an important protection for real fraud and for charges that a merchant refuses to fix. It’s also slower and more formal than a phone call, and it takes the outcome out of both your hands and ours.`,
      },
      { h: 'When to call us first' },
      {
        list: [
          `You changed your mind about unopened bottles.`,
          `The box arrived crushed, a bottle leaked or the seal was broken.`,
          `You received the wrong item or the wrong number of bottles.`,
          `You think you placed the same order twice.`,
          `The package seems lost or was returned to us.`,
        ],
      },
      {
        p: `Each of these has a direct answer from us. Have the order number from your confirmation email ready. If you think you were charged twice, our guide to [being charged twice for one order](/guides/charged-twice-for-one-eye-drop-order) explains how to tell a real duplicate from a pending authorization.`,
      },
      { h: 'When your bank is the right call' },
      {
        list: [
          `You don’t recognize the charge at all, and nobody in your household placed an order. Our guide to [a charge you don’t recognize](/guides/dont-recognize-a-charge-from-an-eye-drop-order) has steps to check first.`,
          `Your card number was stolen and used without your permission.`,
          `You’ve contacted us about a problem the terms cover and it hasn’t been resolved.`,
        ],
      },
      {
        p: `For a stolen card, call your bank right away. That’s about your account’s safety, and it shouldn’t wait for anyone else.`,
      },
      { h: 'Don’t run both at once' },
      {
        p: `If we’ve already refunded you and you also open a dispute for the same charge, the bank and the merchant end up working on the same money twice, which can delay everything and sometimes leave the refund and the dispute tangled together. If you’ve opened a dispute and then get a refund from us, tell your bank so it can close the dispute. If you’ve called us and want to wait for the outcome, give it time before you go to the bank.`,
      },
      { h: 'How payment works on a Quell order' },
      {
        p: `Payment is processed by Authorize.net on a secure page you’re sent to at checkout. Card details are entered directly with Authorize.net and never pass through our servers. If you want to know when the charge actually posts, our guide to [when your card is charged](/guides/when-is-my-card-charged) explains the timing of authorizations and charges.`,
      },
      { h: 'What to have ready when you call us' },
      {
        list: [
          `The order number from your confirmation email.`,
          `The date and amount of the charge as it appears on your statement.`,
          `What’s wrong: unopened bottles you no longer want, a damaged box, a broken seal, the wrong item or a missing package.`,
          `For damage, a description of what you see, and photos if you have them.`,
          `Whether you’ve already contacted your bank, so nobody works on the same charge twice.`,
        ],
      },
      { h: 'A note on medical questions' },
      {
        p: `If the reason you want your money back is that the drops didn’t agree with you, the refund question and the medical one are separate. The label is clear about stopping: {stopUse} Talk to an eye doctor about the symptoms, and call us about the order. Our guide to [order questions vs. medical questions](/guides/order-questions-vs-medical-questions) explains who answers what.`,
      },
    ],
    faq: [
      {
        q: 'Should I dispute an eye drop charge or ask for a refund?',
        a: 'For a Quell order you placed, ask us first by calling {phone} with your order number. Disputes through your bank are for charges you don’t recognize or problems we haven’t resolved.',
      },
      {
        q: 'Can I get a refund on Quell without disputing the charge?',
        a: 'Yes. Unopened bottles are refunded within {returnDays} days of delivery without sending them back, and damaged, incorrect or broken-seal orders are replaced. A phone call is all it takes to start.',
      },
      {
        q: 'What happens if I open a chargeback after getting a refund?',
        a: 'The same money ends up handled twice, which can delay or complicate both. If you’ve already been refunded, tell your bank so it can close the dispute.',
      },
      {
        q: 'When should I call my bank about an eye drop charge?',
        a: 'Right away if your card was stolen or used without permission. Also if you don’t recognize the charge after checking your email and household, or a problem with us hasn’t been resolved.',
      },
    ],
  },
  {
    slug: 'is-there-aloe-vera-in-quell-eye-drops',
    title: 'Is there aloe vera in Quell eye drops?',
    description:
      'No: aloe vera isn’t on Quell’s ingredient list. What the label does list, why aloe gel shouldn’t go in your eyes, and where the natural ingredients come in.',
    category: 'formula',
    addedOn: '2026-11-28',
    body: [
      {
        p: `No. Aloe vera isn’t on Quell’s Drug Facts panel. Its active ingredients are glycerol, polysorbate 80 and light mineral oil, and its inactive list includes emu oil and manuka honey, but no aloe. If you’re looking for aloe specifically, read each product’s label, and don’t put aloe gel or juice meant for skin into your eyes.`,
      },
      { h: 'What Quell’s label lists' },
      {
        p: `The panel names every ingredient in two groups. The active ingredients are {actives}. The inactive ingredients are {inactives}. That’s {inactiveCount} inactive ingredients, and aloe isn’t one of them, under its own name or as aloe barbadensis, the botanical name often printed on skin-care labels.`,
      },
      {
        p: `If you want to see the panel as printed, it’s on our [Drug Facts page](/drug-facts), and our guide to [Quell’s full ingredient list](/guides/quell-eye-drops-ingredients-list) walks through each item.`,
      },
      { h: 'Why people ask about aloe in eye drops' },
      {
        p: `Aloe has a long reputation as a soothing ingredient for sunburned or dry skin, so it’s natural to wonder whether it shows up in drops for dry eyes. Searches for aloe eye drops, aloe eye gel and aloe eye masks are common. Most of the aloe products people find are made for the skin around the eyes, such as cooling gel pads or under-eye gels, not for the eye itself.`,
      },
      { h: 'Can you put aloe vera gel in your eyes?' },
      {
        p: `Don’t. Aloe gel from a leaf isn’t sterile, and bottled aloe gels and juices made for skin or drinking often contain other ingredients, such as preservatives, alcohol or fragrance. None of them comes with directions for the eye. Eye drops are made and labeled for use in the eye; skin products aren’t. If aloe gel or juice gets into your eye by accident, rinse it out with clean, lukewarm running water, and get medical advice if it keeps stinging or your vision blurs.`,
      },
      { h: 'Aloe eye masks and gel pads' },
      {
        p: `Cooling masks and under-eye pads with aloe go on closed lids or the skin beneath the eye, and their own labels say how to use them. Keep them out of the eye itself, take them off before you put in drops, and wash your hands in between. Our guide to [eye drops before or after skincare](/guides/eye-drops-before-or-after-skincare) covers the order of steps.`,
      },
      { h: 'The natural ingredients Quell does use' },
      {
        p: `Quell’s formula leans on a few ingredients from natural sources, listed among its inactives:`,
      },
      {
        list: [
          `Emu oil, which the carton describes this way: {emuOil}`,
          `Manuka honey. See [manuka honey in eye drops](/guides/manuka-honey-in-eye-drops).`,
          `Dead Sea salt, listed as sodium chloride.`,
        ],
      },
      {
        p: `Quell is designed to reinforce the tear film’s oil layer to help reduce moisture loss, and the oils in its formula, light mineral oil as an active and emu oil as an inactive, are part of that design.`,
      },
      { h: 'If you’re sensitive to plants or other ingredients' },
      {
        p: `A missing ingredient isn’t the same as medical clearance. If you react to aloe or other plants, show the full ingredient list to a pharmacist or doctor before you start any new drop. Quell’s own caution is about something else: {warnings}. Our guide to [egg or bird allergies and Quell](/guides/egg-or-bird-allergy-and-quell) explains that line.`,
      },
      { h: 'Why Quell looks milky if there’s no aloe' },
      {
        p: `Some people see Quell’s cloudy color and assume it contains a gel or plant juice. It doesn’t. The carton explains the look this way: {milky}. Drops that contain oils often look cloudy rather than clear, and our note on Quell’s color reads: {appearance} The tear film itself has an oil layer, a water layer and a mucus layer, and a drop with oils in it is meant to support the outer, oily one.`,
      },
      { h: 'Reading any eye drop label for aloe' },
      {
        list: [
          `Turn to the Drug Facts panel on the carton.`,
          `Read the active ingredients first; if aloe were an active, it would be named there with its purpose.`,
          `Read the inactive ingredients all the way down, looking for “aloe” or “aloe barbadensis.”`,
          `Check the Uses statement to make sure the product is meant for the eye, not the skin around it.`,
          `Ask a pharmacist if an ingredient name isn’t clear.`,
        ],
      },
      {
        p: `Whatever drop you choose, use it as its label says. Quell’s directions read: {directions}. The label also says: {stopUse}`,
      },
    ],
    faq: [
      {
        q: 'Does Quell contain aloe vera?',
        a: 'No. Aloe isn’t listed among Quell’s active or inactive ingredients. Its inactive list includes emu oil and manuka honey, but no aloe under any name.',
      },
      {
        q: 'Can you put aloe vera in your eyes?',
        a: 'No. Aloe gel and juice made for skin or drinking aren’t sterile eye products and have no directions for the eye. If some gets in your eye, rinse with clean, lukewarm running water.',
      },
      {
        q: 'Are aloe eye gel pads the same as eye drops?',
        a: 'No. Gel pads and masks go on closed lids or the skin under the eyes, following their own labels. Eye drops go in the eye and carry a Drug Facts panel with directions for that use.',
      },
    ],
  },
  {
    slug: 'keeping-an-eye-drop-gift-order-a-surprise',
    title: 'Keeping an eye drop gift order a surprise',
    description:
      'Buying eye drops as a gift for someone you live with? Where the emails go, what a shared computer remembers, and where to ship so the surprise holds.',
    category: 'ordering',
    addedOn: '2026-11-28',
    body: [
      {
        p: `To keep an eye drop gift a surprise from someone you live with, order with an email only you read, ship it to an address they won’t check, such as your workplace if it accepts personal packages, and clear the saved details if you used a shared computer. On a Quell order, the confirmation and tracking go only to the email on the order, and the box goes to the name in the shipping fields.`,
      },
      { h: 'Who sees what on a Quell order' },
      {
        list: [
          `The confirmation email, the shipping email with tracking and, later, the single reorder reminder all go to the email address entered at checkout.`,
          `The package goes to the name and address in the shipping fields, which don’t have to match the person paying.`,
          `The phone number on the order is for delivery; see [why checkout asks for a phone number](/guides/why-do-you-need-a-phone-number-to-ship).`,
          `The charge shows up on whatever card you used, so a shared card or a joint statement is something to think about.`,
        ],
      },
      {
        p: `There’s no gift-note or gift-wrap option at checkout, and nothing to switch on to mark an order as a gift. A surprise depends on which email, address and device you choose.`,
      },
      { h: 'Use an email only you read' },
      {
        p: `If you and your partner share an email account, or your family reads one inbox on a tablet in the kitchen, the confirmation lands where they’ll see it. Use your own address, or your work email if your employer allows personal use. Our guide to [which email to use when ordering](/guides/which-email-to-use-when-ordering-eye-drops) covers the tradeoffs. Whatever you pick, keep using it for that order; that’s where tracking will arrive.`,
      },
      { h: 'Choose where it ships' },
      {
        list: [
          `Your workplace, if it accepts personal deliveries. See [shipping eye drops to your work address](/guides/shipping-eye-drops-to-your-work-address).`,
          `A friend or relative nearby, with your name and theirs on the label. Our guide to [shipping in care of someone else](/guides/shipping-eye-drops-in-care-of-someone-else) explains how to write it.`,
          `Your own home, timed for a day you’ll be the one to bring in the mail.`,
          `Straight to the recipient’s other address, if they’re away for work or school and you’d rather it arrive there.`,
        ],
      },
      {
        p: `If you ship to work, check whether the office will be open around the holidays; packages to a closed building can sit or be sent back.`,
      },
      { h: 'Shared computers and tablets' },
      {
        p: `If you check out as a guest, your name, address, email and phone number are saved in your own browser, so you don’t have to type them again next time. That’s convenient, and it also means the next person to open the site on that device may see your details filled in. Our [privacy policy](/privacy) explains that those details stay on the device, and you can remove them with “Not you? Clear details” on the cart page. Your cart is also stored in the browser, so empty it once the order is placed. Our guide to [ordering on a shared computer](/guides/ordering-eye-drops-on-a-shared-computer) has more.`,
      },
      { h: 'Tracking without giving it away' },
      {
        p: `Once the order ships, the tracking link comes to the email on the order. Check it there rather than forwarding it to a shared account or saving it on a family tablet. If you’ve shipped it home, tracking also tells you roughly when to watch for it, though no delivery date is promised.`,
      },
      { h: 'Wrapping, cards and handing it over' },
      {
        p: `Shipping it to yourself means you can wrap it, add a card and check the box before it becomes a present. Open the shipping box when nobody’s around, make sure the carton is intact and the seal is unbroken, and keep it somewhere that stays within the label’s storage range: {storage}. A cold garage or a car trunk in December can drop below it. If it arrives damaged or with a broken seal, call {phone} within {returnDays} days for a replacement.`,
      },
      { h: 'Before you give it' },
      {
        p: `A surprise still has to suit the person. Quell is a lubricating eye drop designed to reinforce the tear film’s oil layer to help reduce moisture loss. Read the label’s caution first: {warnings}. If they have an egg or bird allergy, choose another gift. For ideas on what to pair it with, see [gift ideas for someone with dry eyes](/guides/gift-ideas-for-someone-with-dry-eyes).`,
      },
      {
        p: `If it turns out not to be what they wanted, unopened bottles can be refunded within {returnDays} days of delivery without being sent back. Since you placed the order, you’re the one to call with the order number. Shipping is {shipping}, or free on {freeBottles} or more bottles, which can make one order for a few people worth doing.`,
      },
    ],
    faq: [
      {
        q: 'Who gets the emails on an eye drop gift order?',
        a: 'Only the email address entered at checkout. The confirmation, the shipping email with tracking and the later reorder reminder all go there, while the package goes to the name and address in the shipping fields.',
      },
      {
        q: 'Will my family see my order on our shared computer?',
        a: 'Guest checkout saves your name, address, email and phone in that browser. Use “Not you? Clear details” on the cart page and empty the cart after ordering so the next person doesn’t see them.',
      },
      {
        q: 'Can I ship a surprise gift to my work address?',
        a: 'Yes, Quell ships to any complete US address, including workplaces. Check that your office accepts personal packages and will be open when it arrives, especially around the holidays.',
      },
      {
        q: 'Does Quell have a gift option at checkout?',
        a: 'No. Checkout asks for a shipping name, address, phone number and email, with no gift-note or gift-wrap field. Ship it to yourself if you want to wrap it or add a card.',
      },
    ],
  },
  {
    slug: 'what-does-held-at-facility-mean-for-an-eye-drop-order',
    title: 'What ‘held at facility’ means for an eye drop order',
    description:
      '“Held at facility” on eye drop tracking means the package is waiting at a carrier location. Why it happens, how to get it moving, and when to call us.',
    category: 'shipping',
    addedOn: '2026-11-28',
    body: [
      {
        p: `“Held at facility” on your eye drop tracking means the package is sitting at one of the carrier’s locations instead of moving toward you. It can be waiting for a pickup you asked for, a clearer address, a building that reopens or better weather. Read the reason on the tracking page, follow any pickup or redelivery option it shows, and call us with your order number if it stays stuck.`,
      },
      { h: 'Where the message comes from' },
      {
        p: `When your Quell order ships, we email you a tracking link. That link opens the carrier’s own tracking page, where each scan is listed as the box moves from Brentwood, Tennessee, to your address. “Held at facility,” “held at location” and similar wording all mean the same basic thing: the package is safe at a carrier site and isn’t on a truck right now. Different carriers use slightly different phrases, and some add a reason.`,
      },
      { h: 'Why a package gets held' },
      {
        list: [
          `A delivery attempt didn’t work, and the package went back to a local site to wait for pickup or another try.`,
          `Someone asked the carrier to hold it, for example through a hold or pickup option on the tracking page.`,
          `The address needs attention: a missing unit number, a street that doesn’t match the ZIP code, or a name the building doesn’t recognize.`,
          `The destination was closed, such as an office over a holiday or a school during break.`,
          `Weather or road conditions kept trucks from going out on that route.`,
          `Holiday volume meant the package missed a truck and is waiting for the next one.`,
        ],
      },
      { h: 'What to do when tracking says held' },
      {
        list: [
          `Open the tracking link from your shipping email and read the full status line; it often gives the reason.`,
          `Look for options on the carrier’s page, such as scheduling another delivery or picking the package up.`,
          `If pickup is offered, check the location’s hours and what you need to bring before you go.`,
          `Compare the shipping address in your confirmation email with the address you meant to use.`,
          `If it’s been held for several days with no change, call us at {phone} ({hours}) with your order number.`,
        ],
      },
      { h: 'Picking it up yourself' },
      {
        p: `If you go to collect a held package, bring the tracking number and whatever the carrier asks for, which is often photo ID with a name that matches the package. When you ordered for someone else, the package carries their name, so they may need to be the one to pick it up. Carriers hold packages only for a limited time before sending them back, so don’t leave it for long. If it does come back to us, our guide to [a package returned to sender](/guides/eye-drop-package-returned-to-sender) explains what happens to the order.`,
      },
      { h: 'Held because of the address' },
      {
        p: `If the hold seems to be about the address, look at the confirmation email first. A wrong apartment number or a transposed ZIP code is easy to miss when you type quickly on a phone. Call us at {phone} with the order number as soon as you spot a problem. Our guide to [a wrong shipping address](/guides/wrong-shipping-address) covers what can still be fixed once an order has shipped, and [getting the shipping address right](/guides/getting-the-address-right) helps with the next order.`,
      },
      { h: 'Is the bottle okay while it waits?' },
      {
        p: `Carrier facilities are usually indoors, so a short hold isn’t a worry. A long wait in a truck or an unheated building during a hard freeze or a heat wave is worth a look when the box arrives. Quell’s storage line reads: {storage}. The carton notes: {milky}. And the label’s one do-not-use line reads: {doNotUse}. Our guide to [eye drops shipped in hot or cold weather](/guides/eye-drops-shipped-in-hot-or-cold-weather) explains what to check.`,
      },
      {
        p: `If the box is crushed, a bottle has leaked or the seal is broken, we replace damaged, incorrect and broken-seal orders within {returnDays} days. Call with the order number and a description of what you see.`,
      },
      { h: 'Holds in December' },
      {
        p: `December brings more holds than most months: offices and schools close, storms roll through, and every carrier is handling holiday volume. We don’t promise a delivery date at any time of year, so if you need a bottle before a trip or a holiday, order early. If you’re shipping to an address that will be empty for part of the month, our guide to [shipping to an office closed for the holidays](/guides/shipping-eye-drops-to-an-office-closed-for-holidays) has ideas for working around it.`,
      },
      { h: 'When to call us' },
      {
        p: `Call {phone} ({hours}) if tracking has said “held” for several days with no explanation, if the reason points to an address problem, or if the package is being returned. Have the order number from your confirmation email ready. We can’t speed up a carrier, but we can look at the shipment with you and help work out the next step. For other tracking questions, see [eye drop tracking not updating](/guides/eye-drop-tracking-not-updating).`,
      },
      { h: 'While you wait' },
      {
        p: `If a held package leaves you short, use what you have only as the label allows. Quell’s directions read: {directions}. Don’t add extra drops to make up for a gap, and if your eyes hurt or your vision changes in the meantime, the label is clear: {stopUse}`,
      },
    ],
    faq: [
      {
        q: 'What does held at facility mean on my eye drop tracking?',
        a: 'The package is waiting at a carrier location instead of moving toward you, often after a missed delivery, a hold request, an address question, a closed building or bad weather. The tracking page usually gives the reason.',
      },
      {
        q: 'How long will a carrier hold my eye drop package?',
        a: 'Only for a limited time before it’s sent back, and the length varies by carrier. Follow the pickup or redelivery options on the tracking page soon, and call us if you can’t.',
      },
      {
        q: 'Can I pick up a held eye drop package myself?',
        a: 'Often, yes, if the tracking page offers pickup. Bring the tracking number and what the carrier asks for, usually photo ID matching the name on the package.',
      },
      {
        q: 'Who do I call if my Quell order is held at a facility?',
        a: 'Call us at {phone} ({hours}) with the order number from your confirmation email, especially if the hold has lasted several days or points to an address problem.',
      },
    ],
  },
  {
    slug: 'eye-drop-suspension-vs-solution-on-the-label',
    title: 'Eye drop suspension vs. solution: what the label means',
    description:
      'Suspension, solution, emulsion: what each word on an eye drop label tells you about the liquid, whether to shake it, and what Quell’s carton says.',
    category: 'label',
    addedOn: '2026-11-28',
    body: [
      {
        p: `On an eye drop label, “solution” describes a liquid whose ingredients are dissolved, while “suspension” describes one with fine particles spread through it that can settle, which is why suspension labels usually say to shake before use. “Emulsion” means oil droplets mixed through a watery base. Quell’s carton uses the word “solution” in its Other information line, and its directions don’t include a shaking step.`,
      },
      { h: 'Where you’ll see these words' },
      {
        p: `The type of liquid often appears in a product’s name on the front of the box, such as “ophthalmic solution” or “ophthalmic suspension,” and sometimes again on the Drug Facts panel. On Quell’s carton, the word comes up in the Other information section, which reads: {milky}. That line is mostly there to tell you what the drops should look like when you open them. Our guide to [the Other information section](/guides/other-information-section-eye-drop-label) covers the rest of it.`,
      },
      { h: 'What “solution” means' },
      {
        p: `In general use, a solution is a liquid in which the ingredients are dissolved, so each drop carries the same mix from the first to the last. Many solutions are clear, though the word itself is about how the ingredients are carried, not about color. When a label calls a product a solution, it’s telling you there’s nothing that should separate out and sink to the bottom of the bottle as it sits.`,
      },
      { h: 'What is an eye drop suspension?' },
      {
        p: `A suspension holds tiny solid particles spread through a liquid instead of dissolved in it. Left standing, those particles drift down, so the bottle needs a shake to even them out before each drop. That’s why a suspension’s directions typically start with “shake well.” If a label calls a product a suspension, read the directions for the shaking step and follow it every time. If you’re handed a suspension by a doctor, ask the pharmacist to show you how to use it; those products have their own directions.`,
      },
      { h: 'What about emulsions?' },
      {
        p: `An emulsion spreads tiny oil droplets through a watery base. Emulsions often look cloudy or milky because the droplets scatter light. Not every product with oils in it uses the word on its label, and the label’s own wording is the one to go by. Our guide to [emulsion eye drops](/guides/what-are-emulsion-eye-drops) explains the idea in more depth.`,
      },
      { h: 'Do you need to shake a solution?' },
      {
        p: `Only if the directions say so. The label is the instruction sheet, and a shaking step is something it states when the product needs it. Quell’s directions read: {directions}. They don’t mention shaking. Our guide to [whether you need to shake eye drops](/guides/do-you-shake-eye-drops) covers what to do with different kinds of bottles, and a pharmacist can answer for any specific product.`,
      },
      { h: 'Reading the word against what you see' },
      {
        p: `The type word and the appearance line work together. They tell you what to expect so you can notice when something is off. For Quell, the carton gives the appearance in its Other information line, and our own note adds: {appearance} The one appearance rule on the panel is the do-not-use line: {doNotUse}.`,
      },
      {
        list: [
          `Look at the drops in daylight when you first open a new bottle, so you know how yours normally look.`,
          `Compare later bottles to that, not to a different product you’ve used before.`,
          `If the color changes from how the bottle arrived, follow the do-not-use line.`,
          `If you’re unsure whether what you see is normal, call {phone} ({hours}) or ask a pharmacist before using it.`,
        ],
      },
      { h: 'Why the type of liquid matters for storage' },
      {
        p: `Whatever a product is called, extreme heat or cold can change how a liquid behaves. That’s one reason labels print a storage range. Quell’s reads: {storage}. A bottle left in a hot car or a freezing mailbox can move past that range. Our guide to [what temperature eye drops should be stored at](/guides/what-temperature-should-eye-drops-be-stored-at) explains how to read the line.`,
      },
      { h: 'Comparing labels that use different words' },
      {
        p: `If you’re choosing between two drops and one says solution while the other says suspension or emulsion, the word alone doesn’t tell you which suits you. Read each panel’s Uses, active ingredients, warnings and directions side by side. Quell’s Uses read: {uses}. Its active ingredients are {actives}. Its caution reads: {warnings}. For anything the label doesn’t answer, a pharmacist can help you compare, and an eye doctor can find the cause of dryness that keeps coming back and decide what to do.`,
      },
      {
        p: `The label also says when to stop: {stopUse} You can read the full panel on our [Drug Facts page](/drug-facts).`,
      },
    ],
    faq: [
      {
        q: 'What is an eye drop suspension?',
        a: 'A liquid with tiny solid particles spread through it rather than dissolved, so they settle when it sits. Suspension labels usually tell you to shake the bottle well before each use.',
      },
      {
        q: 'What is the difference between an ophthalmic solution and a suspension?',
        a: 'In a solution the ingredients are dissolved, so each drop carries the same mix. In a suspension, fine particles are spread through the liquid and need a shake to even out before use.',
      },
      {
        q: 'Does Quell’s label call it a solution or a suspension?',
        a: 'It says solution. The Other information line reads: {milky}. Its directions, {directions}, include no shaking step.',
      },
      {
        q: 'Should I shake eye drops labeled as a solution?',
        a: 'Follow the directions on the label. A shaking step is printed when a product needs one, and Quell’s directions don’t include it. Ask a pharmacist if you’re unsure about a specific product.',
      },
    ],
  },
]
