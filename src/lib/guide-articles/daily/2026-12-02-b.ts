import type { Guide } from '@/lib/guide-types'
export const DAILY_20261202_B: Guide[] = [
  /*
   * Sources fetched 2026-12-02 for dry-eye-relief-brigham-city-ut:
   * - https://data.rcc-acis.org/StnData, sid USC00420928, NOAA 1991-2020 monthly
   *   normals (raw: .daily-job/b1202/USC00420928.json and _extra.json)
   *   (BRIGHAM CITY WASTE PLANT, elev 4,240 ft: Jan max 36.4 F, min 18.1 F;
   *   Jul max 91.0 F, min 57.5 F; Aug max 89.2 F; Dec max 37.6 F, min 19.8 F;
   *   monthly precip sums to 15.49 in, May wettest 2.04, Jul driest 0.39,
   *   Aug 0.61; snowfall sums to 38.3 in, Jan 12.2, Dec 8.6, Feb 7.5)
   * - .daily-job/relhum23.txt (NCEI relhum23), SALT LAKE CITY, UT, WBAN 24127
   *   (no Brigham City row): Jun 53/25, Jul 47/21, Aug 48/23, Dec 77/72,
   *   Jan 78/70, morning/afternoon
   * - .daily-job/wndspd23.txt, SALT LAKE CITY: Jan 2.9 lowest, Apr 4.2 highest
   *   (compared only, no speeds stated)
   * - https://www.fws.gov/refuge/bear-river-migratory-bird (where the Bear River
   *   flows into the northeast arm of the Great Salt Lake; arid desert around
   *   the marshes; tundra swans in the tens of thousands in spring and fall)
   * - https://www.fws.gov/refuge/bear-river-migratory-bird/visit-us (visitor
   *   center off I-15 exit 363; auto tour route open sunrise to sunset)
   */
  {
    slug: 'dry-eye-relief-brigham-city-ut',
    title: 'Dry eye relief in Brigham City, Utah',
    description:
      'Brigham City sits at about 4,240 feet with roughly 15.5 inches of precipitation a year. NOAA’s numbers, and daily habits that ease dry eyes there.',
    category: 'local',
    addedOn: '2026-12-02',
    body: [
      {
        p: `Dry eye relief in Brigham City means planning around thin, dry air. NOAA’s normals put the city’s weather station at about 4,240 feet with roughly 15.5 inches of precipitation a year, and July there barely sees rain. Keep heater and car vents off your face, blink fully at screens, wear wraparound glasses outdoors, and use a lubricating drop as its label directs. Pain or vision changes call for an eye doctor.`,
      },
      { h: 'What NOAA’s numbers say about Brigham City' },
      {
        p: `NOAA’s 1991–2020 climate normals for the Brigham City Waste Plant station, as published through the National Weather Service’s NOWData, describe a high, dry town with a real winter and a hot, nearly rainless midsummer:`,
      },
      {
        list: [
          `Station elevation of about 4,240 feet.`,
          `Monthly precipitation normals that add up to about 15.5 inches a year. May is the wettest month at 2.04 inches.`,
          `July averages just 0.39 inches and August 0.61, the two driest months by far.`,
          `July’s normal high is 91.0°F, with August close behind at 89.2°F.`,
          `January’s normal high is 36.4°F and its normal low 18.1°F. December runs 37.6°F and 19.8°F.`,
          `Snowfall normals add up to about 38 inches, led by January at 12.2 inches and December at 8.6.`,
        ],
      },
      {
        p: `Put together, that’s a year with long dry spells, a hot and nearly rainless midsummer, and months of furnace heat. The tear film’s water layer evaporates faster into dry air, especially when a breeze is moving across the eye.`,
      },
      { h: 'Humidity: the closest NOAA station is Salt Lake City' },
      {
        p: `NOAA’s relative humidity table doesn’t list Brigham City. The nearest station it carries is Salt Lake City, farther south along the Wasatch Front, so read these as Salt Lake figures, not Brigham City’s own. There, July afternoons average 21 percent humidity and August afternoons 23 percent, against mornings in the high 40s. December and January afternoons, by contrast, sit in the low 70s.`,
      },
      {
        p: `If Brigham City follows the same pattern, a summer afternoon is the hardest stretch of the year on the eyes outdoors, and a winter afternoon is damp outside while the furnace dries the air indoors. NOAA’s wind table for Salt Lake City shows January as its calmest month and April as its windiest, which lines up with spring being the season for gritty, gusty days.`,
      },
      { h: 'Summer: the hot, dry stretch from July into August' },
      {
        p: `With July highs near 91°F and well under half an inch of rain, midsummer is when the outdoors takes the most moisture from the eye’s surface. A few habits help:`,
      },
      {
        list: [
          `Do yard work, runs and bike rides in the morning, when humidity is highest.`,
          `Wear wraparound sunglasses; they cut wind and glare together.`,
          `Point the car’s air conditioning at your chest, not your face, on I-15.`,
          `Take a few slow, complete blinks whenever you step into shade.`,
          `Keep a bottle in a bag that comes inside with you, not in a hot glove box.`,
        ],
      },
      { h: 'The bird refuge and the open marsh' },
      {
        p: `West of town, the U.S. Fish and Wildlife Service’s Bear River Migratory Bird Refuge protects the marshes where the Bear River flows into the northeast arm of the Great Salt Lake. The refuge describes arid desert surrounding those wetlands, and its auto tour route is open from sunrise to sunset. Tundra swans can number in the tens of thousands there in spring and fall, which is when birders spend long stretches behind binoculars and camera viewfinders.`,
      },
      {
        p: `Staring through optics cuts blinking, and open flats leave nothing to block the wind. Rest your eyes between sightings, keep the car window up when you’re scanning from the driver’s seat, and blink deliberately when you lower the binoculars. Our guide to [dry eyes when birdwatching](/guides/dry-eyes-when-birdwatching) covers the optics side in more detail.`,
      },
      { h: 'Winter in Box Elder County: cold outside, dry inside' },
      {
        p: `January brings normal highs in the mid-30s and lows around 18°F, so furnaces run for months. Heating cold outdoor air without adding moisture drops its relative humidity, which is why a house can feel parched even when the outdoor air is damp and snowy. Snow days add their own load: clearing the driveway puts cold wind and bright reflected light in your face at once.`,
      },
      {
        list: [
          `Run a bedroom humidifier and clean it as its maker directs.`,
          `Move a reading chair or desk away from the floor register.`,
          `Turn the thermostat down a few degrees at night.`,
          `Wear goggles or wraparound glasses for snow clearing and ski days.`,
        ],
      },
      {
        p: `For the indoor side, [winter heating and dry eyes](/guides/winter-heating-and-dry-eyes) walks through each room.`,
      },
      { h: 'Using a lubricating drop the way the label says' },
      {
        p: `Quell is designed to reinforce the tear film’s oil layer to help reduce moisture loss. Its Drug Facts panel lists its Uses as: {uses}. The directions read: {directions}. Keep the tip clean, as the panel says: {tip}.`,
      },
      {
        p: `The label also carries this line: {warnings}. On storage, it says: {storage}. A car parked at the refuge on a July afternoon or sitting in a January driveway until morning can move outside that range, so bring the bottle inside. The full panel is on our [Drug Facts page](/drug-facts). The label gives no directions for contact lenses, children or use alongside other drops; ask an eye doctor or pharmacist about those.`,
      },
      { h: 'Ordering Quell in Brigham City' },
      {
        p: `We ship from Brentwood, Tennessee, to Brigham City, Perry, Willard and every other US address. Checkout is as a guest, shipping is {shipping}, and orders of {freeBottles} or more bottles ship free. Tracking arrives by email, though no delivery date is promised, so reorder before the bottle runs low. If you change your mind about an unopened bottle, it can be refunded within {returnDays} days of delivery without sending it back. See the [Brigham City page](/eye-drops/brigham-city-ut) and the [Utah page](/eye-drops/state/utah), or [order from the home page](/#buy).`,
      },
      { h: 'When to see an eye doctor in Brigham City' },
      {
        p: `Dry, high-desert air explains a lot of scratchy evenings, but not everything. The label puts it this way: {stopUse} Dryness that returns week after week, light sensitivity or any change in how you see belongs with an optometrist or ophthalmologist, who can examine the eye and sort out the cause. Our list of [eye symptoms that need a doctor](/guides/eye-symptoms-that-need-a-doctor) is a useful starting point.`,
      },
    ],
    faq: [
      {
        q: 'How dry is the air in Brigham City, Utah?',
        a: 'NOAA’s normals for the Brigham City station add up to about 15.5 inches of precipitation a year, with July averaging only 0.39 inches. NOAA has no humidity row for Brigham City; at Salt Lake City, the closest listed station, July afternoons average 21 percent.',
      },
      {
        q: 'How much snow does Brigham City get?',
        a: 'NOAA’s 1991–2020 snowfall normals for the Brigham City Waste Plant station add up to about 38 inches a year. January leads at 12.2 inches, followed by December at 8.6 and February at 7.5.',
      },
      {
        q: 'Why do my eyes feel dry at the Bear River bird refuge?',
        a: 'The refuge’s marshes sit in open, arid country with little to block the wind, and looking through binoculars or a camera slows your blinking. Wraparound glasses, short breaks and deliberate blinks between sightings all help.',
      },
      {
        q: 'Can Quell eye drops be shipped to Brigham City?',
        a: 'Yes. Quell ships from Brentwood, Tennessee, to any US address, including Brigham City and the rest of Box Elder County. Shipping is {shipping}, and orders of {freeBottles} or more bottles ship free.',
      },
    ],
  },

  /*
   * Sources fetched 2026-12-02 for dry-eye-relief-ponca-city-ok:
   * - https://data.rcc-acis.org/StnData, sid USW00013969, NOAA 1991-2020 monthly
   *   normals (raw: .daily-job/b1202/USW00013969.json and _extra.json)
   *   (PONCA CITY MUNICIPAL AP, elev 998 ft: monthly precip sums to 33.57 in;
   *   May 5.10 wettest, Jun 4.70, Apr 3.78; Jan 1.02 driest, Feb 1.10, Dec 1.27;
   *   Jul max 93.3 F, min 71.4 F; Aug max 92.1 F; Jan max 47.2 F, min 24.6 F;
   *   Dec max 48.9 F, min 27.4 F; snowfall missing (M), so not stated)
   * - .daily-job/relhum23.txt: no Ponca City row (WBAN 13969). Named as other
   *   cities: OKLAHOMA CITY (Jul 82/51, Aug 82/50, Jan 78/59) and TULSA
   *   (Jul 82/54, Aug 83/53, Jan 78/60), morning/afternoon
   * - .daily-job/wndspd23.txt: OKLAHOMA CITY Apr 6.0 highest, Mar 5.9, Aug 4.2
   *   lowest; TULSA Apr 4.9 highest, Aug 3.5 lowest (compared only)
   * - https://travelok.com/articles/48-hours-in-ponca-city (Oklahoma's official
   *   tourism site: Marland Mansion, former home of Gov. E.W. Marland, oil;
   *   Pioneer Woman Museum and statue; Kaw Lake, 168 miles of shoreline and
   *   17,000 acres of water; Standing Bear Park)
   */
  {
    slug: 'dry-eye-relief-ponca-city-ok',
    title: 'Dry eye relief in Ponca City, Oklahoma',
    description:
      'Ponca City’s dry winter months and windy springs can leave eyes gritty. NOAA’s normals for the airport, plus everyday ways to ease dry eyes there.',
    category: 'local',
    addedOn: '2026-12-02',
    body: [
      {
        p: `Dry eye relief in Ponca City depends on the season. NOAA’s normals for the municipal airport show winter as the driest time of year, with January averaging about an inch of precipitation, while spring brings the rain and, at the state’s listed wind stations, the windiest months. Shield your eyes from heater vents and gusts, blink fully at screens, and use a lubricating drop as its label directs. See an eye doctor about pain or vision changes.`,
      },
      { h: 'Ponca City’s climate in NOAA’s normals' },
      {
        p: `NOAA’s 1991–2020 climate normals for Ponca City Municipal Airport, which sits at about 998 feet, give the year this shape:`,
      },
      {
        list: [
          `Monthly precipitation normals that add up to about 33.6 inches a year.`,
          `May is the wettest month at 5.10 inches, followed by June at 4.70.`,
          `January (1.02 inches), February (1.10) and December (1.27) are the driest.`,
          `July’s normal high is 93.3°F, and its normal low stays up at 71.4°F.`,
          `January’s normal high is 47.2°F, with a normal low of 24.6°F.`,
        ],
      },
      {
        p: `NOAA’s snowfall normals for this station are listed as missing, so this guide leaves snow totals out rather than guess at them.`,
      },
      { h: 'Is Ponca City humid?' },
      {
        p: `NOAA’s humidity table has no Ponca City row. It does carry two other Oklahoma stations, and they agree with each other closely. Oklahoma City’s July afternoons average 51 percent humidity and Tulsa’s 54 percent, with mornings in the low 80s at both. January afternoons run 59 percent in Oklahoma City and 60 in Tulsa. Those are other cities’ numbers, so read them as the regional pattern, not a Ponca City measurement.`,
      },
      {
        p: `The pattern points to the same lesson as Ponca City’s own rainfall figures. Summer feels sticky in the morning, but by afternoon the air is roughly half saturated and hot, so evaporation from the eye speeds up, especially in a breeze or in front of an air conditioner.`,
      },
      { h: 'Spring wind on the prairie' },
      {
        p: `NOAA’s wind table shows April as the windiest month at both Oklahoma City and Tulsa, with March close behind, and August as the calmest. Wind is one of the quickest ways to thin the tear film. It pulls moisture off the eye’s surface between blinks and carries dust and pollen with it.`,
      },
      {
        list: [
          `Wear wraparound sunglasses on gusty days, even when it’s overcast.`,
          `Turn your back to the wind when you stop to talk outside.`,
          `Keep truck windows up on gravel and county roads.`,
          `Rinse dust from your face and lids with clean water after yard or field work.`,
        ],
      },
      { h: 'Kaw Lake and summer afternoons' },
      {
        p: `TravelOK, Oklahoma’s official tourism site, describes Kaw Lake near Ponca City as having 168 miles of shoreline and 17,000 acres of water, with boating, swimming, fishing and camping. A day on the water combines three things the tear film dislikes: glare, steady wind across the boat, and July highs above 90°F. Polarized wraparound sunglasses, a hat with a brim and shade breaks every hour or so all help. Keep the bottle in a cooler bag in the shade, not on a hot dashboard or deck.`,
      },
      { h: 'Winter indoors: the furnace months' },
      {
        p: `December and January are Ponca City’s driest months on paper, with normal lows in the mid-20s. That means furnaces running and cold air being warmed indoors without added moisture, which pushes indoor humidity down. Touring the Marland Mansion, the former home of Governor E.W. Marland, or the Pioneer Woman Museum on a cold afternoon is a pleasant way to spend a winter weekend, but long days in heated rooms add up for dry eyes.`,
      },
      {
        list: [
          `Run a humidifier in the bedroom and keep it clean.`,
          `Angle heater and car vents away from your face.`,
          `Follow a screen break routine: look across the room and blink fully every so often.`,
        ],
      },
      {
        p: `Our guides to [winter heating and dry eyes](/guides/winter-heating-and-dry-eyes) and [dry eyes when it’s windy](/guides/why-do-my-eyes-feel-dry-when-its-windy) go further on both seasons.`,
      },
      { h: 'What the Quell label covers' },
      {
        p: `Quell is designed to reinforce the tear film’s oil layer to help reduce moisture loss. The Drug Facts panel gives its Uses as: {uses}. For directions it says: {directions}. It adds a care note for the bottle: {tip}.`,
      },
      {
        p: `The panel also includes this line: {warnings}. For storage, it reads: {storage}. A pickup cab in a Ponca City July can climb well past that, so the bottle is happier in a bag that comes inside with you. The label gives no directions for contact lenses, children or other drops, so those questions go to an eye doctor or pharmacist. Every line of the panel is on our [Drug Facts page](/drug-facts).`,
      },
      { h: 'Getting Quell delivered in Ponca City' },
      {
        p: `Quell ships from Brentwood, Tennessee, to Ponca City, Blackwell, Newkirk and every other US address. You check out as a guest, shipping is {shipping}, and {freeBottles} or more bottles ship free. You’ll get tracking by email, but no delivery date is promised, so order before you run out. An unopened bottle can be refunded within {returnDays} days of delivery if you change your mind, and you don’t mail it back. Local details are on the [Ponca City page](/eye-drops/ponca-city-ok) and the [Oklahoma page](/eye-drops/state/oklahoma).`,
      },
      { h: 'When dry eyes need an exam' },
      {
        p: `Wind and furnace air explain plenty, but the label is clear about when to stop and get help: {stopUse} If your eyes ache, your vision blurs and stays blurred, or the dryness keeps coming back no matter the season, book a visit with an optometrist or ophthalmologist. [Eye symptoms that need a doctor](/guides/eye-symptoms-that-need-a-doctor) lists what not to wait on.`,
      },
    ],
    faq: [
      {
        q: 'What is the driest month in Ponca City, Oklahoma?',
        a: 'In NOAA’s 1991–2020 normals for Ponca City Municipal Airport, January is the driest month at 1.02 inches of precipitation, followed by February at 1.10 and December at 1.27. May is the wettest at 5.10 inches.',
      },
      {
        q: 'Is it humid in Ponca City in the summer?',
        a: 'NOAA’s humidity table has no Ponca City station. At Oklahoma City and Tulsa, the state’s two listed cities, July mornings average in the low 80s percent and afternoons about 51 to 54 percent.',
      },
      {
        q: 'Why do my eyes get dry in Oklahoma in the spring?',
        a: 'Spring is Oklahoma’s windy season: NOAA’s wind table shows April as the windiest month at both Oklahoma City and Tulsa. Wind pulls moisture off the eye between blinks, so wraparound sunglasses and fuller blinks help.',
      },
      {
        q: 'Does Quell ship to Ponca City, OK?',
        a: 'Yes. Quell ships from Brentwood, Tennessee, to Ponca City and anywhere else in the United States, with guest checkout and email tracking. No delivery date is promised, so reorder before your bottle runs low.',
      },
    ],
  },

  /*
   * Sources fetched 2026-12-02 for dry-eye-relief-jamestown-ny:
   * - https://data.rcc-acis.org/StnData, sid USC00304207, NOAA 1991-2020 monthly
   *   normals (raw: .daily-job/b1202/USC00304207.json and _extra.json)
   *   (JAMESTOWN 4 ENE, elev 1,250 ft: monthly precip sums to 45.93 in, every
   *   month 2.70 to 4.55, Jul 4.55 wettest, Feb 2.70 driest; snowfall sums to
   *   98.4 in, Jan 29.8, Dec 21.6, Feb 19.3, Mar 15.3, Nov 9.3; Jan max 32.4 F,
   *   min 16.1 F; Feb max 34.6 F, min 15.8 F; Jul max 80.3 F)
   * - .daily-job/relhum23.txt: no Jamestown row. ERIE, PA (WBAN 14860): Jan
   *   78/72, Dec 77/71, Jul 77/63. BUFFALO, NY (14733): Jan 79/72
   * - .daily-job/wndspd23.txt: ERIE Jan 5.3 highest, Jul and Aug 3.6 lowest;
   *   BUFFALO Jan 5.5 highest (compared only)
   * - https://iloveny.com/places-to-go/chautauqua-allegheny/jamestown-spotlight
   *   (New York State tourism: National Comedy Center, Lucy-Desi Museum,
   *   Chautauqua Lake "just three miles from downtown Jamestown")
   * - weather.gov/buf lake-effect storm summaries name Chautauqua County
   *   repeatedly (e.g. weather.gov/buf/lake1516_stormd.html)
   */
  {
    slug: 'dry-eye-relief-jamestown-ny',
    title: 'Dry eye relief in Jamestown, New York',
    description:
      'Jamestown averages about 98 inches of snow a year, so its dry-eye season is mostly indoors. NOAA’s normals and practical habits for heated rooms.',
    category: 'local',
    addedOn: '2026-12-02',
    body: [
      {
        p: `Dry eye relief in Jamestown is mostly about the long heating season. NOAA’s normals for the station just outside the city show about 98 inches of snow a year and January highs near freezing, so furnaces, space heaters and car defrosters run for months. Keep warm air off your face, humidify the bedroom, protect your eyes from wind off the snow, and use a lubricating drop as its label directs.`,
      },
      { h: 'Jamestown weather by the numbers' },
      {
        p: `NOAA’s 1991–2020 climate normals for the Jamestown 4 ENE station, at about 1,250 feet in the hills east-northeast of the city, describe a wet, snowy place:`,
      },
      {
        list: [
          `Monthly precipitation normals that add up to about 45.9 inches a year.`,
          `No month is truly dry: the normals run from 2.70 inches in February to 4.55 in July.`,
          `Snowfall normals add up to about 98 inches, with January at 29.8, December at 21.6 and February at 19.3.`,
          `January’s normal high is 32.4°F, with a normal low of 16.1°F.`,
          `July’s normal high is a mild 80.3°F.`,
        ],
      },
      {
        p: `The National Weather Service office in Buffalo tracks lake-effect snow off Lake Erie, and its storm summaries name Chautauqua County again and again. That snow is the backdrop for most of a Jamestown winter.`,
      },
      { h: 'Why eyes feel dry in a damp, snowy place' },
      {
        p: `NOAA’s humidity table doesn’t include Jamestown, but it does list Erie, Pennsylvania, the closest station on Lake Erie, and Buffalo. Erie’s January afternoons average 72 percent humidity, and Buffalo’s match it. Outdoors, then, the winter air around the lake is moist.`,
      },
      {
        p: `The dryness happens when that air comes inside. Air at 20°F holds very little water vapor in absolute terms. Heat it to 70°F without adding moisture and its relative humidity falls sharply, which is why a Jamestown living room can feel dry while snow piles up outside. A furnace vent blowing across a couch, a space heater by a desk, or a car heater on high all speed evaporation from the tear film.`,
      },
      { h: 'Snow days, wind and bright light' },
      {
        p: `NOAA’s wind table shows January as the windiest month at both Erie and Buffalo, and July and August as Erie’s calmest. Clearing a driveway after a lake-effect band, walking to the car in a gusty squall, or skiing at a resort in the Southern Tier puts cold wind and bright reflected light in your eyes together.`,
      },
      {
        list: [
          `Wear goggles or wraparound glasses for snowblowing and skiing.`,
          `Point the car’s defroster at the windshield and the heat at your feet, not your face.`,
          `Take a few slow, complete blinks once you’re back inside.`,
          `Wait until you’re warm and out of the wind to use a drop.`,
        ],
      },
      {
        p: `More on the shovel side is in [dry eyes when shoveling snow](/guides/dry-eyes-when-shoveling-snow).`,
      },
      { h: 'Indoor days in Jamestown' },
      {
        p: `New York State’s tourism site points visitors to the National Comedy Center and the nearby Lucy-Desi Museum in Jamestown, and to Chautauqua Lake, about three miles from downtown. Museum afternoons are a natural winter outing, and they’re also hours spent in heated rooms reading displays and watching screens. Blink fully, look across the room now and then, and step outside for fresh air between exhibits.`,
      },
      {
        p: `At home, a humidifier in the bedroom, a lower thermostat at night and a reading lamp positioned so you aren’t squinting all help. [Winter heating and dry eyes](/guides/winter-heating-and-dry-eyes) goes room by room.`,
      },
      { h: 'Summer by Chautauqua Lake' },
      {
        p: `July is mild here, with a normal high of 80.3°F and the year’s wettest month at 4.55 inches. Dry-eye trouble in summer usually comes from habits rather than weather: wind across a boat on the lake, glare off the water, and air conditioning in cars and offices. Polarized sunglasses and vents pointed away from your face cover most of it.`,
      },
      { h: 'What Quell’s label says' },
      {
        p: `Quell is designed to reinforce the tear film’s oil layer to help reduce moisture loss. The Drug Facts panel lists its Uses as: {uses}. The directions are: {directions}. The panel also says: {tip}.`,
      },
      {
        p: `It carries this line too: {warnings}. On storage: {storage}. With January lows around 16°F, a bottle left in a parked car through a winter night goes well below that range, so keep it in your coat or bag. The label gives no directions for contact lenses, children or other drops; an eye doctor or pharmacist can answer those. The whole panel is on our [Drug Facts page](/drug-facts).`,
      },
      { h: 'Ordering Quell in Jamestown' },
      {
        p: `Quell ships from Brentwood, Tennessee, to Jamestown, Falconer, Lakewood and any other US address. Checkout is as a guest, shipping is {shipping}, and orders of {freeBottles} or more bottles ship free. You’ll get tracking by email. No delivery date is promised, and lake-effect storms can slow any package, so order before the bottle runs low. Unopened bottles can be refunded within {returnDays} days of delivery if you change your mind, with nothing to send back. See the [Jamestown page](/eye-drops/jamestown-ny) and the [New York page](/eye-drops/state/new-york).`,
      },
      { h: 'When to see an eye doctor' },
      {
        p: `A long winter indoors explains a lot of tired, gritty evenings. The label says when to stop: {stopUse} Eye pain, blurred vision that stays, light sensitivity or dryness that returns every week is worth a visit to an optometrist or ophthalmologist. See [eye symptoms that need a doctor](/guides/eye-symptoms-that-need-a-doctor) for the full list.`,
      },
    ],
    faq: [
      {
        q: 'How much snow does Jamestown, NY get a year?',
        a: 'NOAA’s 1991–2020 snowfall normals for the Jamestown 4 ENE station add up to about 98 inches a year. January brings the most at 29.8 inches, followed by December at 21.6 and February at 19.3.',
      },
      {
        q: 'Why are my eyes dry in winter when it’s snowing outside?',
        a: 'Cold air holds very little water vapor, and heating it indoors without adding moisture drops its relative humidity sharply. A furnace or space heater blowing toward you speeds evaporation from the tear film even while it snows outside.',
      },
      {
        q: 'Is Jamestown, New York humid in winter?',
        a: 'NOAA’s humidity table has no Jamestown row. At Erie, Pennsylvania, the closest listed station, January afternoons average 72 percent humidity, and Buffalo’s are the same, so the outdoor winter air is moist even when indoor air is dry.',
      },
      {
        q: 'Can I get Quell delivered to Jamestown, NY?',
        a: 'Yes. Quell ships from Brentwood, Tennessee, to Jamestown and the rest of Chautauqua County with guest checkout and email tracking. Storms can slow packages, so reorder before the bottle runs out.',
      },
    ],
  },

  {
    slug: 'ordering-eye-drops-when-youre-snowed-in',
    title: 'Ordering eye drops when you’re snowed in',
    description:
      'Snowed in and low on eye drops? Order Quell online as a guest from home, track it at /orders, and keep a spare bottle for the next storm.',
    category: 'ordering',
    addedOn: '2026-12-02',
    body: [
      {
        p: `If snow has you stuck at home and your eye drops are running low, you can order Quell online as a guest from your phone or computer without an account, then follow the package by email or on the order lookup page. Storms can slow deliveries and no date is promised, so order as soon as you notice the bottle getting light, and keep a spare on hand for the next storm.`,
      },
      { h: 'Why order online instead of driving in the snow' },
      {
        p: `A run to the pharmacy on unplowed roads is a lot of risk for one small bottle. Ordering from home means nobody has to scrape the car, back out of a drifted driveway or walk across an icy parking lot. It also helps when the person who needs the drops is an older parent or neighbor who shouldn’t be out at all: anyone can place the order and ship it to that person’s address.`,
      },
      {
        p: `The trade-off is timing. A store has the bottle on the shelf today; an online order has to travel, and winter weather can hold packages up along the way. The answer is to order early, before the bottle is nearly empty, rather than waiting until the storm hits.`,
      },
      { h: 'How to order Quell from home, step by step' },
      {
        list: [
          `Open the [home page](/#buy) on your phone, tablet or computer and choose how many bottles you want.`,
          `Go to the [cart](/cart). Checkout is as a guest; no account or password is needed.`,
          `Enter your email, where the receipt and tracking will go. If it looks like a common misspelling, the page suggests a correction.`,
          `Enter the shipping address, including the apartment or unit line if you have one.`,
          `Continue to the payment provider’s secure page to enter your card and finish the order.`,
          `Watch your inbox for the confirmation email, which shows the order number and the items.`,
        ],
      },
      {
        p: `Shipping is {shipping}, and it’s free once the subtotal reaches {freeThreshold}, which {freeBottles} bottles clear. If you’re ordering anyway while the roads are bad, that’s a natural moment to add the spare. Each bottle holds {size}.`,
      },
      { h: 'Will a snowstorm slow down my order?' },
      {
        p: `It can. We ship from Brentwood, Tennessee, and the package travels with a carrier through whatever weather lies between there and you. Heavy snow, closed roads and backed-up sorting can all add time, and the site doesn’t promise a delivery date in any season. Our guide on [whether a winter storm will delay your order](/guides/will-a-winter-storm-delay-my-eye-drop-order) covers that question on its own.`,
      },
      {
        p: `What you can count on is information. Once the order ships, the shipping email carries a tracking number, and you can check status any time on the [track your order](/orders) page with your order number and the email you used at checkout. [How to track your order](/guides/how-to-track-your-order) explains both routes.`,
      },
      { h: 'When the package arrives in freezing weather' },
      {
        p: `The label’s storage line reads: {storage}. A box that sits on a snowy porch for hours on a bitter day can get colder than that, so bring it in as soon as you can. If someone else is home, ask them to watch for it. If the bottle arrives damaged or leaking, or with a broken seal, that’s covered by a replacement; call {phone} ({hours}) with your order number.`,
      },
      {
        p: `More on cold packages is in [can eye drops freeze in a cold car](/guides/can-eye-drops-freeze-in-a-cold-car), which covers the same temperature range from a different angle.`,
      },
      { h: 'Keep a spare bottle for the next storm' },
      {
        p: `The simplest way to never be caught short is to have one unopened bottle in reserve. When you open it, order the next one. That way a week of snow, a holiday backlog or a slow route never leaves you without drops. [Keeping spare bottles](/guides/keeping-spare-bottles) goes into how many make sense and where to store them, and an [eye drops in a winter storm kit](/guides/eye-drops-for-a-winter-storm-kit) list puts a bottle alongside the flashlight and blankets.`,
      },
      {
        list: [
          `Store the spare indoors, within the label’s range, not in a garage or car.`,
          `Write the date you opened the current bottle on a piece of tape.`,
          `Reorder when you open the spare, not when it’s nearly empty.`,
          `If you change your mind about an unopened bottle, it can be refunded within {returnDays} days of delivery without being sent back.`,
        ],
      },
      { h: 'Dry eyes while you’re stuck inside' },
      {
        p: `Snow days tend to mean the furnace running nonstop, long hours with a laptop or the TV, and maybe a space heater by the couch. All of that dries the eyes. Point heater vents away from where you sit, take screen breaks and blink fully, and run a humidifier in the room you spend the most time in. If you go out to shovel, wraparound glasses keep cold wind off your eyes.`,
      },
      {
        p: `Use your drops as the label directs: {directions}. The panel also reminds you: {tip}. If your eyes hurt or your vision changes, the label says: {stopUse} Snowed in or not, a doctor’s office or telehealth visit is the place for that question, not a store.`,
      },
    ],
    faq: [
      {
        q: 'Can I order eye drops online during a snowstorm?',
        a: 'Yes. You can order Quell as a guest from any phone or computer at any time. The order ships from Brentwood, Tennessee, and storms can slow it along the way, so order early and follow it with the tracking email.',
      },
      {
        q: 'Do I need to leave the house to get Quell?',
        a: 'No. Quell is sold online and shipped to your door anywhere in the United States. Checkout needs only an email, a shipping address and a card entered on the payment provider’s secure page.',
      },
      {
        q: 'How many spare bottles of eye drops should I keep for winter?',
        a: 'One unopened spare is enough for most households: open it when the current bottle runs out, then reorder right away. Keep it indoors, following the label’s storage line: {storage}.',
      },
      {
        q: 'What if my eye drop package sits in the snow?',
        a: 'Bring it inside as soon as you can, since the label asks for storage within a set temperature range. If the bottle arrives damaged, leaking or with a broken seal, call with your order number for a replacement.',
      },
    ],
  },

  {
    slug: 'browser-autofill-on-an-eye-drop-order',
    title: 'Browser autofill filled in the wrong address?',
    description:
      'Autofill can drop an old address, a stale apartment line or a mistyped email into checkout. How to check each field before you pay for Quell.',
    category: 'ordering',
    addedOn: '2026-12-02',
    body: [
      {
        p: `Browser autofill fills Quell’s checkout from whatever your browser has saved, so it can bring back an old street address, a former apartment number or an outdated email. Before you press Continue to payment, read each field: email, name, street, apartment line, city, state and ZIP. If an order already went out with a wrong address, call as soon as you notice, with your order number ready.`,
      },
      { h: 'Why autofill picks the wrong address' },
      {
        p: `Each field on the checkout page tells your browser what it’s for, using standard labels such as email, first name, street address line 1, line 2, city, state and postal code. Your browser or password manager matches those labels to the profiles it has saved and offers one. If you’ve moved, shipped a gift to someone else, or typed an address on this device years ago, more than one profile may be saved, and the one offered first isn’t always your current home.`,
      },
      {
        p: `Phones add another wrinkle. A suggestion bar above the keyboard can fill the whole form with one tap, which is quick but easy to accept without reading. Our guide to [ordering eye drops on your phone](/guides/ordering-eye-drops-on-your-phone) covers the small-screen side.`,
      },
      { h: 'Check each field before you pay' },
      {
        p: `The form is short, so a field-by-field read takes under a minute:`,
      },
      {
        list: [
          `Email: your receipt and tracking go here. Make sure it’s an inbox you still check.`,
          `First and last name: the name the carrier will look for at the door.`,
          `Street address: the line most often filled from an old profile. Read the house number twice.`,
          `Apt, suite: autofill may leave a former unit number here, or leave it blank when you need one.`,
          `City: check it matches the ZIP, especially near a city line.`,
          `State: a two-letter code, such as TN.`,
          `ZIP: five digits; a single swapped number can send a package across town.`,
          `Phone: the carrier asks for a number for delivery updates, so use one you answer.`,
        ],
      },
      { h: 'The apartment line is the easiest one to miss' },
      {
        p: `Autofill handles the second address line as optional, and so does the form. That means an old “Apt 4B” can ride along into a new single-family address, or a needed unit number can be missing entirely. Both cause trouble at the door. If you live in a building, confirm the unit is there and current. [Forgot the apartment number on an order](/guides/forgot-the-apartment-number-on-an-eye-drop-order) covers what happens next if it was left off.`,
      },
      { h: 'A mistyped or outdated email' },
      {
        p: `Autofill sometimes offers an email you typed wrong once and the browser remembered. Quell’s checkout checks for this in two ways. If the address looks like a near miss of a common provider, a “Did you mean” link appears under the field so you can fix it with one tap. And if the email’s domain has no mail server at all, checkout stops with a message asking you to check it, because the receipt couldn’t reach you. Neither check can tell whether an otherwise valid address is one you still use, so that part is up to you. [Mistyped email at checkout](/guides/mistyped-email-at-checkout) has more.`,
      },
      { h: 'This site’s own memory, and how to clear it' },
      {
        p: `Separately from your browser, Quell’s checkout remembers the details from your last order in this browser only, so a returning guest doesn’t retype everything. When the form was filled that way, a “Not you? Clear details” link appears beside the Contact heading. Use it on a shared or family computer, or whenever the remembered address is out of date, and then enter the right one. [Ordering on a shared computer](/guides/ordering-eye-drops-on-a-shared-computer) goes further.`,
      },
      { h: 'What about card autofill?' },
      {
        p: `Card details aren’t typed on Quell’s own page at all. After the address step, you continue to the payment provider’s secure page, and that’s where your browser may offer a saved card. Check the card number’s last digits and the expiration date there. [Why checkout uses a secure payment page](/guides/why-checkout-uses-a-secure-payment-page) explains the hand-off.`,
      },
      { h: 'If an order already went to an old address' },
      {
        p: `Call {phone} ({hours}) with your order number from the confirmation email, or use the details on our [contact section](/about#contact). Once the package is with the carrier, it generally goes where its shipping label says.`,
      },
      {
        p: `Be aware of what the [terms](/terms) say: risk of loss passes on delivery to the address you provide, and the shop isn’t responsible for delays caused by an incorrect address. Replacements cover orders that arrive damaged, incorrect or with a broken seal, which is a different situation from a package sent where checkout told it to go. [What if I entered the wrong shipping address](/guides/wrong-shipping-address) walks through it in full.`,
      },
      { h: 'Tidy your saved addresses for next time' },
      {
        list: [
          `Open your browser’s settings and look for saved addresses or autofill.`,
          `Delete profiles for places you no longer live, or rename them clearly.`,
          `Check your password manager too, if it fills addresses.`,
          `On your phone, review the addresses saved in the keyboard or account settings.`,
        ],
      },
      {
        p: `Once the address is right, the rest of the order is simple: shipping is {shipping}, {freeBottles} or more bottles ship free, and tracking is available at [Track your order](/orders) with your order number and email.`,
      },
    ],
    faq: [
      {
        q: 'Why did my browser autofill an old address at checkout?',
        a: 'Browsers save every address you’ve entered and match them to standard checkout fields. If more than one profile is saved, the one offered first may be an old home or a gift recipient, so read every field before paying.',
      },
      {
        q: 'Does Quell’s checkout remember my address?',
        a: 'Yes, in the browser you used last time only. When the form is filled that way, a “Not you? Clear details” link appears next to the Contact heading so you can clear it and type a new address.',
      },
      {
        q: 'Will Quell catch a typo in my email address?',
        a: 'Partly. Checkout suggests a fix when an address looks like a near miss of a common email provider, and it refuses a domain with no mail server. It can’t tell whether a valid address is one you still check.',
      },
      {
        q: 'What should I do if my eye drops shipped to my old address?',
        a: 'Call {phone} ({hours}) as soon as you notice, with your order number ready. Under the terms, risk of loss passes on delivery to the address entered at checkout, so acting quickly matters.',
      },
    ],
  },

  {
    slug: 'dry-eyes-on-the-winter-solstice',
    title: 'Dry eyes on the winter solstice',
    description:
      'The 2026 winter solstice is December 21, the longest night of the year. Why long dark evenings dry your eyes, and simple habits for the darkest week.',
    category: 'seasonal',
    addedOn: '2026-12-02',
    body: [
      {
        p: `The 2026 December solstice falls on Monday, December 21, at 20:50 Universal Time, according to the U.S. Naval Observatory, which is 3:50 p.m. Eastern. It brings the Northern Hemisphere’s shortest day and longest night. For dry eyes, that means more hours under lamps and screens, rooms heated from late afternoon on, and dark drives home. Light the room well, keep heat off your face and blink fully.`,
      },
      { h: 'When is the winter solstice in 2026?' },
      {
        p: `The U.S. Naval Observatory’s table of Earth’s seasons lists the December solstice at 20:50 UT on December 21, 2026. In US time zones, that’s:`,
      },
      {
        list: [
          `3:50 p.m. Eastern Standard Time`,
          `2:50 p.m. Central Standard Time`,
          `1:50 p.m. Mountain Standard Time`,
          `12:50 p.m. Pacific Standard Time`,
        ],
      },
      {
        p: `The solstice is a moment, not a whole day: it’s when the sun reaches its farthest point south in the sky. For everyone north of the equator, the calendar day around it has the least daylight of the year, and the nights that follow begin, very slowly, to shorten.`,
      },
      { h: 'Why the longest night is hard on dry eyes' },
      {
        p: `Darkness itself doesn’t dry the eye. What changes is how the evening gets spent. With the sun down before dinner in most of the country, the hours between work and bed move indoors, under artificial light, in front of a screen, and in rooms where the heat has been running since late afternoon.`,
      },
      {
        list: [
          `Screens: focusing on a phone, tablet or TV cuts how often you blink, so the tear film has longer to thin between blinks.`,
          `Heated rooms: warming cold winter air without adding moisture lowers its relative humidity, and dry air speeds evaporation from the eye.`,
          `Dim corners: reading in poor light invites squinting and staring, which slows blinking further.`,
          `Late nights: a long evening often runs later than planned, and tired eyes notice dryness more.`,
        ],
      },
      { h: 'Light the room, not just the screen' },
      {
        p: `A bright phone in a dark room makes your eyes work harder than the same phone in a lit one. On the darkest evenings of the year, turn on a lamp behind or beside the screen so the contrast isn’t extreme. Use a reading lamp aimed at the page, not your face. For TV nights, a soft light behind the set helps. [Screens and your tear film](/guides/screens-and-your-tear-film) explains why blinking slows at screens in the first place.`,
      },
      { h: 'The early-dark drive home' },
      {
        p: `Around the solstice, many commutes happen entirely in the dark, both ways. Headlight glare makes people stare and squint, and a car heater on high blows warm, dry air straight across the face. Aim the heat at your feet and the defroster at the windshield, keep the windshield clean inside and out, and take a few full blinks at red lights. If you’re driving tired after a long day, that’s a reason on its own to pull over and rest. [Dry eyes when driving at night](/guides/dry-eyes-when-driving-at-night) covers glare in more depth, and [dry eyes when it gets dark early](/guides/dry-eyes-when-it-gets-dark-early) covers the weeks after the clocks change.`,
      },
      { h: 'Marking the solstice by firelight or candlelight' },
      {
        p: `If you celebrate the longest night with a fire pit, a fireplace or a table full of candles, the eyes get two more things to deal with: warm, dry air rising off the flames and a little smoke. Sit upwind of an outdoor fire, keep a few feet back from the fireplace, and trim candle wicks so they don’t smoke. [Fireplaces, candles and dry eyes](/guides/fireplaces-candles-and-dry-eyes) has more on the indoor side.`,
      },
      { h: 'A routine for the darkest week of the year' },
      {
        list: [
          `Run a humidifier in the room where you spend your evenings, and clean it as its maker directs.`,
          `Move your chair out of the path of the furnace register or space heater.`,
          `Every so often, look across the room and blink fully a few times.`,
          `Get outside for some daylight at midday if you can; it breaks up a day of screens.`,
          `Put your phone down a little before bed instead of scrolling in the dark.`,
        ],
      },
      {
        p: `If you use a lubricating drop, the long evening is a natural time to plan around. Quell’s Drug Facts panel gives the directions as: {directions}. It is designed to reinforce the tear film’s oil layer to help reduce moisture loss, and its Uses read: {uses}. Keep the bottle clean too: {tip}. The [Drug Facts page](/drug-facts) has the whole panel.`,
      },
      { h: 'After the solstice, and when to see a doctor' },
      {
        p: `Days lengthen only a little at first, so the long evenings and heated rooms continue well into January and February. If your eyes still feel gritty or tired by the end of winter, or if you notice eye pain or a change in vision at any point, see an eye doctor. The label itself says: {stopUse} Our list of [eye symptoms that need a doctor](/guides/eye-symptoms-that-need-a-doctor) can help you decide.`,
      },
    ],
    faq: [
      {
        q: 'What time is the winter solstice in 2026?',
        a: 'The U.S. Naval Observatory lists the December solstice at 20:50 Universal Time on Monday, December 21, 2026. That’s 3:50 p.m. Eastern, 2:50 p.m. Central, 1:50 p.m. Mountain and 12:50 p.m. Pacific.',
      },
      {
        q: 'Is the winter solstice the longest night of the year?',
        a: 'Yes, in the Northern Hemisphere the night around the December solstice is the longest of the year and the day is the shortest. After it, days lengthen slowly through January.',
      },
      {
        q: 'Why do my eyes feel drier on long winter nights?',
        a: 'Long nights move more of the day indoors, under lamps, in heated rooms and in front of screens. Heated air is dry, and screens reduce blinking, so the tear film evaporates faster.',
      },
      {
        q: 'Should I keep a lamp on when looking at my phone at night?',
        a: 'It helps. A lamp beside or behind the screen lowers the contrast between a bright display and a dark room, so you’re less likely to stare and squint. Blink fully and look away every so often too.',
      },
    ],
  },

  /*
   * Sources checked 2026-12-02 for dry-eyes-at-a-las-posadas-procession:
   * - https://visitalbuquerque.org/about-abq/culture-heritage/holiday-traditions
   *   (Visit Albuquerque: "a nine-day celebration from December 16th to
   *   December 24th"; carolers dressed as Mary, Joseph and angels sing asking to
   *   be let inside and neighbors sing back; New Mexicans typically celebrate
   *   on Christmas Eve; luminarias/farolitos are brown paper bags with sand and
   *   a single votive candle, lining walkways)
   * - https://www.nps.gov/peco/learn/news/old-and-new-holiday-traditions-farolito-walk-and-las-posadas-at-pecos-national-historical-park.htm
   *   (NPS: las posadas means "inns" or "shelters"; represents Joseph and
   *   Mary's journey to Bethlehem; evening procession; farolitos lining the
   *   trail; hymns and holiday songs in English and Spanish)
   * - https://www.visitsanantonio.com/blog/post/how-to-celebrate-las-posadas-in-san-antonio
   *   (candlelit processions, traditional songs, symbolic stops; dates vary)
   */
  {
    slug: 'dry-eyes-at-a-las-posadas-procession',
    title: 'Dry eyes at a Las Posadas procession',
    description:
      'Las Posadas brings evening walks by candlelight and farolitos, then a warm, crowded house. How to keep dry eyes comfortable from the street to the door.',
    category: 'seasonal',
    addedOn: '2026-12-02',
    body: [
      {
        p: `A Las Posadas procession can be hard on dry eyes because it combines cold evening air, a candle held near your face and, at the end, a warm, crowded room. Wear glasses against the wind, hold your candle low and away from your eyes, blink fully while you sing, and use a lubricating drop as its label directs once you’re indoors with clean hands.`,
      },
      { h: 'What happens at Las Posadas' },
      {
        p: `Las Posadas, which the National Park Service translates as “inns” or “shelters,” represents Joseph and Mary’s journey to Bethlehem in search of a place to stay. Visit Albuquerque describes it as a nine-day celebration from December 16 to December 24, with carolers dressed as Mary, Joseph and angels singing to be let inside and the neighbors singing back in reply. Visit San Antonio describes candlelit processions, traditional songs and symbolic stops along the way.`,
      },
      {
        p: `Customs vary from parish to parish and family to family. Visit Albuquerque notes that New Mexicans today typically celebrate the Posadas on Christmas Eve, and in San Antonio the city’s tourism site says dates vary by event. Whatever form yours takes, the parts that matter for your eyes are the same: walking outdoors after dark, flames close by, and a gathering indoors afterward.`,
      },
      { h: 'Cold air and wind on the walk' },
      {
        p: `December evenings are cold across most of the country, and a procession moves slowly, with stops at each door. Cold wind pulls moisture from the eye’s surface between blinks, and standing still in it for a long song gives it plenty of time.`,
      },
      {
        list: [
          `Wear your regular glasses, or clear wraparound glasses, to block wind.`,
          `A hat with a brim or a scarf pulled up keeps breeze off the lower face and eyes.`,
          `Stand on the side of the group sheltered from the wind when you stop at a door.`,
          `Take a few slow, complete blinks between verses.`,
        ],
      },
      { h: 'Candles, farolitos and smoke' },
      {
        p: `Visit Albuquerque describes luminarias, also called farolitos, as hand-folded brown paper bags filled with sand and a single votive candle, lining walkways. At Pecos National Historical Park, the Park Service has lit thousands of farolitos along the trail for its Las Posadas walk. Those glow at ground level and rarely bother anyone’s eyes. A hand-held candle is a different matter, since it sits right at chest or face height while you walk and sing.`,
      },
      {
        list: [
          `Hold your candle at waist height, with a paper or plastic drip guard, not up by your chin.`,
          `Keep it a little in front of you so warm air and any smoke rise away from your face.`,
          `If a candle smokes, a neighbor can help trim or relight it; don’t lean in close to blow on it.`,
          `Walk beside, not directly behind, someone carrying a candle when the wind picks up.`,
        ],
      },
      {
        p: `If smoke or a flake of ash gets in your eye, step out of the line, blink and let tears do their work. Rinse with clean water if it doesn’t settle. Our guide to [fireplaces, candles and dry eyes](/guides/fireplaces-candles-and-dry-eyes) covers flames indoors.`,
      },
      { h: 'Walking safely after dark' },
      {
        p: `Processions often move along sidewalks and streets at night, sometimes over uneven ground. Dry, tired eyes are more sensitive to glare from headlights and porch lights, which makes it harder to see the curb. Keep your eyes on the path rather than on the flame, wear shoes with good grip, and let children walk with an adult holding the candle. If you drive to the procession, the drive home is in the dark too; [dry eyes when driving at night](/guides/dry-eyes-when-driving-at-night) has tips for headlight glare.`,
      },
      { h: 'The warm house at the end' },
      {
        p: `When the hosts open the door, the group moves from cold air into a warm, full home. Heating, cooking and a crowd in close quarters all make the indoor air feel stuffy and dry. Sit away from heater vents and the fireplace if there is one, and step outside for a minute of fresh air if your eyes start to sting.`,
      },
      {
        p: `If you use drops, wait until you’re indoors and have washed your hands. Quell’s directions read: {directions}. The panel adds: {tip}. It is designed to reinforce the tear film’s oil layer to help reduce moisture loss, and its Uses are: {uses}. A bottle in a coat pocket stays within the label’s storage line better than one in a cold car: {storage}.`,
      },
      { h: 'Planning for nine nights' },
      {
        p: `If your family or parish walks several nights in a row, the cold air, candle smoke and warm rooms repeat each evening. Rest your eyes during the day with screen breaks, keep a humidifier running at home, and keep a spare bottle on hand through Christmas; [keeping spare bottles](/guides/keeping-spare-bottles) explains why. Quell ships from Brentwood, Tennessee, to any US address, with no delivery date promised, so order early in December. If your eyes hurt or your vision changes at any point, see an eye doctor; the label says: {stopUse}`,
      },
    ],
    faq: [
      {
        q: 'What are the dates of Las Posadas?',
        a: 'Visit Albuquerque describes Las Posadas as a nine-day celebration from December 16 to December 24. Some communities hold their procession on a single evening, often Christmas Eve, so check with your parish or city.',
      },
      {
        q: 'What are farolitos made of?',
        a: 'Visit Albuquerque describes luminarias, also called farolitos, as hand-folded brown paper bags filled with sand and a single votive candle. They line walkways at ground level during the holidays.',
      },
      {
        q: 'How do I keep candle smoke out of my eyes during a procession?',
        a: 'Hold the candle at waist height and slightly in front of you, so heat and smoke rise away from your face. Walk beside other candle carriers rather than right behind them when it’s windy.',
      },
      {
        q: 'Can I use eye drops during a Las Posadas walk?',
        a: 'It’s easier to wait until you’re indoors and have washed your hands, since cold, windy streets and a candle in one hand make it awkward. Use the drop as the label directs and keep the tip from touching anything.',
      },
    ],
  },

  {
    slug: 'dry-eyes-for-ice-rink-staff',
    title: 'Dry eyes for ice rink staff',
    description:
      'Resurfacing drivers, skate-rental staff and coaches spend long shifts in cold rink air and warm lobbies. How to keep dry eyes comfortable at work.',
    category: 'using',
    addedOn: '2026-12-02',
    body: [
      {
        p: `Ice rink staff get dry eyes from long shifts that swing between cold, moving rink air and warm, dry lobbies. Resurfacing drivers face air moving past the face on every lap, rental-desk staff sit near doors and heaters, and coaches stand on the ice watching skaters for hours. Wear clear glasses or a visor, take blink breaks, keep heat off your face and use a lubricating drop as its label directs.`,
      },
      { h: 'Why rinks are hard on the eyes' },
      {
        p: `A rink is kept cold so the ice stays hard, and cold air carries very little moisture. Fans and air handlers keep that air moving, and anything moving across an open eye pulls water from the tear film between blinks. Off the ice, the lobby, concession stand and offices are usually heated, and stepping from one to the other many times a shift gives the eyes no steady ground.`,
      },
      {
        p: `Skaters and parents feel some of this in a single session; [dry eyes at an indoor ice rink](/guides/dry-eyes-at-an-indoor-ice-rink) covers their side. Staff feel it for eight or ten hours, often on back-to-back weekend days.`,
      },
      { h: 'Driving the resurfacing machine' },
      {
        p: `The resurfacer driver sits up high, moving in steady laps with air coming across the face the whole time, while watching the ice closely for gouges, missed strips and the edge of the boards. That concentration slows blinking at exactly the moment the moving air speeds evaporation.`,
      },
      {
        list: [
          `Wear clear safety glasses or a visor if your rink allows it; they cut the air hitting your eyes.`,
          `Blink deliberately at each turn at the end of the rink.`,
          `Between floods, rest your eyes by looking across the arena at a far point.`,
          `Use any drop in the equipment room with clean hands, not while driving.`,
        ],
      },
      { h: 'The skate-rental desk and the lobby' },
      {
        p: `Rental staff often sit near the entrance, where cold air rushes in each time the door opens and a heater blows to make up for it. Add a screen for the waiver and point-of-sale system, and the eyes get both dry air and less blinking. If skates are sharpened at the counter, wear the eye protection the shop provides.`,
      },
      {
        list: [
          `Angle space heaters at your legs, not your face.`,
          `Move the register screen so you look slightly down at it, which narrows how wide your eyes open.`,
          `Step away from the counter for a minute between rushes and blink fully.`,
          `Keep the lobby humidifier, if there is one, clean and filled.`,
        ],
      },
      { h: 'Coaches and instructors on the ice' },
      {
        p: `Coaches spend long stretches watching skaters’ edges, jumps or passes, sometimes for several sessions in a row. Watching closely reduces blinking, and the cold air at ice level does the rest. Glasses help here too, and so does building a habit: one full blink every time you call out a correction or a drill change. Between sessions, warm up in the lobby away from the heater vent rather than right in front of it. [Dry eyes for referees and coaches](/guides/dry-eyes-for-referees-and-coaches) covers sideline and field coaching.`,
      },
      { h: 'Long weekend shifts and tournament days' },
      {
        p: `Weekends bring public skate, lessons, figure skating freestyle sessions and hockey games stacked from early morning to late night. On tournament days, the rink may run nonstop. Plan small breaks into the schedule, even five minutes in a quiet office, and take them away from screens when you can.`,
      },
      {
        list: [
          `Keep a small kit in your locker: clear glasses, a lens cloth and your eye drops.`,
          `Use any drop with clean hands; wash after handling skates, pucks or gloves.`,
          `Look across the arena at a far point every so often, especially after paperwork.`,
          `At the end of a long shift, give your eyes a rest before the drive home.`,
        ],
      },
      { h: 'Using Quell at work' },
      {
        p: `Quell is designed to reinforce the tear film’s oil layer to help reduce moisture loss. Its Drug Facts panel gives its Uses as: {uses}. The directions are: {directions}. The panel also says: {tip}.`,
      },
      {
        p: `For storage the label reads: {storage}. The rink itself is often colder than that range, so keep the bottle in a locker or office on the warm side of the building, not in the machine room, the penalty box or a car left in a winter lot. The label gives no directions for contact lenses or use alongside other drops; an eye doctor or pharmacist can help with those. The full panel is on the [Drug Facts page](/drug-facts), and you can [order Quell](/#buy) with guest checkout.`,
      },
      { h: 'When to see an eye doctor' },
      {
        p: `Long, cold shifts explain a lot of end-of-day grittiness, but dryness that stays with you on days off, pain or blurred vision is a reason for an exam. The label says: {stopUse} [Eye symptoms that need a doctor](/guides/eye-symptoms-that-need-a-doctor) lists what not to put off.`,
      },
    ],
    faq: [
      {
        q: 'Why do ice rink workers get dry eyes?',
        a: 'Rinks keep the air cold and moving to protect the ice, and cold, moving air pulls moisture from the tear film. Staff also go back and forth to heated lobbies many times a shift, so their eyes never get steady conditions.',
      },
      {
        q: 'Should resurfacing machine drivers wear glasses?',
        a: 'Clear safety glasses or a visor cut the air hitting your eyes on every lap, which helps with dryness. Check your rink’s own rules and use any eye drop off the machine, with clean hands.',
      },
      {
        q: 'Where should rink staff keep eye drops?',
        a: 'Keep the bottle in a locker or office on the warm side of the building, since the rink can be colder than the label’s storage range. Don’t leave it in a car parked in a winter lot.',
      },
      {
        q: 'How can skating coaches keep their eyes from drying out on the ice?',
        a: 'Wear clear glasses, blink fully each time you give a correction or change drills, and warm up in the lobby away from the heater vent between sessions. Short breaks from close watching help too.',
      },
    ],
  },

  {
    slug: 'dry-eyes-for-voice-actors',
    title: 'Dry eyes for voice actors',
    description:
      'Voice actors read copy on screens in still, closed booths for hours. Why that dries the eyes, and how to set up sessions so your eyes keep up.',
    category: 'using',
    addedOn: '2026-12-02',
    body: [
      {
        p: `Voice actors get dry eyes because the job asks for stillness and focus on a screen in a closed room. Reading copy from a tablet or monitor cuts blinking, booths are often warm and still, and winter heaters in home studios dry the air further. Raise and dim the screen, blink at every line break, take a break between takes, and use a lubricating drop as its label directs.`,
      },
      { h: 'Why voice acting dries out your eyes' },
      {
        p: `Blinking slows when you focus on a screen, and voice work is screen work. You read copy off a tablet or monitor, watch picture for timing, and follow notes from a director in a chat window or video call. On top of that, good mic technique means keeping your head steady and your face a set distance from the microphone, so you aren’t looking around the room the way you might at a desk. Fewer blinks give the tear film longer to thin and evaporate.`,
      },
      {
        p: `Audiobook narration and podcasting share part of this; our guides for [audiobook narrators](/guides/dry-eyes-for-audiobook-narrators) and [podcasters](/guides/dry-eyes-for-podcasters) cover long-form reading and hosting. Voice acting has its own twists: matching lines to picture, character sessions with hundreds of short lines, and auditions recorded at home on tight deadlines.`,
      },
      { h: 'Matching lines to picture' },
      {
        p: `Dubbing, replacing dialogue for film and TV, and animation sessions often have you watching a video loop while you perform, waiting for a visual cue or a mouth movement to land the line. That’s intense looking: your eyes stay open and fixed on the screen through the run-up and the take. Repeating the same loop ten or twenty times stretches it out.`,
      },
      {
        list: [
          `Blink fully as the loop resets, before the cue starts again.`,
          `Ask for a short pause between loops if you’re doing many passes in a row.`,
          `Keep the picture monitor at or slightly below eye level, so you aren’t looking up into it.`,
          `Turn the monitor brightness down to match the booth, rather than a glowing screen in a dark room.`,
        ],
      },
      { h: 'Video game and commercial sessions' },
      {
        p: `Game sessions often run through long lists of short lines and efforts, read from a script on a screen, sometimes for hours. Commercial sessions are shorter but can involve dozens of reads of the same few lines with small changes. Both make it easy to forget to blink, because the next line is always right there. A simple rule helps: one full, slow blink each time you finish a line or the director gives a note.`,
      },
      { h: 'The booth: still air and warm lights' },
      {
        p: `Recording spaces are built to keep sound out, which also tends to keep air in. If your booth’s fan or ventilation is shut off or turned down during takes to keep noise down, the air can get warm and stale over a long session. A bright light aimed at the copy adds warmth and glare.`,
      },
      {
        list: [
          `Open the booth door between takes, or step out for fresh air between sections.`,
          `Use a soft, indirect light on your script rather than a lamp aimed toward your face.`,
          `Keep the script screen tilted slightly back to cut glare.`,
          `If you control the ventilation, run it between takes rather than leaving it off for the whole session.`,
        ],
      },
      { h: 'Home studios in winter' },
      {
        p: `If you record in a closet or a padded corner at home, winter changes the room. That small space may have a space heater, or it may be the warmest room in the house because the furnace vent blows into it. Both dry the air, and a small room dries fast. Turn the heater off for takes (it often adds noise anyway), move furnace vents away from the booth, and run a quiet humidifier outside the booth between sessions. [Winter heating and dry eyes](/guides/winter-heating-and-dry-eyes) has more on rooms that run hot and dry.`,
      },
      { h: 'Auditions and long days' },
      {
        p: `Self-recorded auditions often come in bursts, with several due by the same deadline. Recording, editing and uploading each one keeps you on screens from start to finish. Break up the day: record a batch, then step away and look at something across the room or out a window before editing. When you edit, follow the same blink habit you use in the booth. [Screens and your tear film](/guides/screens-and-your-tear-film) explains why screens slow blinking.`,
      },
      { h: 'Using a lubricating drop around recording' },
      {
        p: `Quell is designed to reinforce the tear film’s oil layer to help reduce moisture loss. The Drug Facts panel lists its Uses as: {uses}. The directions say: {directions}. The panel adds: {tip}. Using a drop at a break, then giving yourself a minute before the next take, keeps it from getting in the way of a read.`,
      },
      {
        p: `For storage the label says: {storage}. A gear bag left in a hot car between sessions in summer, or in a freezing car in winter, can fall outside that range. The label gives no directions for contact lenses or use with other drops; an eye doctor or pharmacist can answer those. The full panel is on our [Drug Facts page](/drug-facts), and you can [order Quell here](/#buy).`,
      },
      { h: 'When to see an eye doctor' },
      {
        p: `Long booth sessions explain plenty of end-of-day grit. If your eyes hurt, your vision changes or the dryness stays on days you don’t record, book an exam with an optometrist or ophthalmologist. The label says: {stopUse} See [eye symptoms that need a doctor](/guides/eye-symptoms-that-need-a-doctor) for more.`,
      },
    ],
    faq: [
      {
        q: 'Why do my eyes get dry during voice over sessions?',
        a: 'Reading copy and watching picture on a screen slows blinking, and holding still at the mic keeps your eyes fixed on one point. Warm, still booth air then speeds evaporation from the tear film.',
      },
      {
        q: 'How can voice actors reduce eye strain when dubbing to picture?',
        a: 'Blink fully each time the loop resets, ask for a short pause between many passes, and set the picture monitor at or slightly below eye level with brightness matched to the room.',
      },
      {
        q: 'Should I turn off the space heater in my home vocal booth?',
        a: 'For takes, yes: a heater dries the air in a small room fast and often adds noise. Warm the room before you record, then switch it off, and keep furnace vents pointed away from the booth.',
      },
      {
        q: 'When should a voice actor use eye drops during a session?',
        a: 'At a break between takes or sections, with clean hands, following the label’s directions. Give yourself a minute before the next read so the drop doesn’t interrupt your performance.',
      },
    ],
  },

  {
    slug: 'dry-eyes-for-church-media-volunteers',
    title: 'Dry eyes for church media volunteers',
    description:
      'Running slides, cameras or the livestream through back-to-back Christmas services is long screen time in a dim room. How to keep your eyes comfortable.',
    category: 'using',
    addedOn: '2026-12-02',
    body: [
      {
        p: `Church media volunteers get dry eyes because running lyrics, cameras or a livestream means staring at bright monitors in a dim sanctuary, often through several services in a row. Every cue needs your full attention, so blinking slows. Lower monitor brightness, keep heater vents off your face, blink fully between songs, and use a lubricating drop as its label directs during breaks.`,
      },
      { h: 'Why the media booth dries your eyes' },
      {
        p: `A booth at the back of the sanctuary usually has a laptop or two for lyrics and slides, a preview monitor for the livestream, and maybe a camera viewfinder or control panel. During worship, the room lights go down while those screens stay bright. Watching for the next cue (a verse change, a scripture reference, a camera cut) holds your eyes wide and still, and blinking slows to match. Over a ninety-minute service, the tear film has a lot of time to thin.`,
      },
      {
        p: `December adds more. Churches often run extra rehearsals, concerts and several Christmas Eve services back to back, and the building’s heat runs hard on cold nights. [Dry eyes for pianists and church musicians](/guides/dry-eyes-for-pianists-and-church-musicians) covers the people on the platform; this guide is for the people running the screens behind them.`,
      },
      { h: 'Running lyrics and slides' },
      {
        p: `The slide operator follows the worship leader closely, watching for repeated choruses or skipped verses, and has to advance each line at the right moment. That means reading lyrics on one screen while glancing at the stage and the main display.`,
      },
      {
        list: [
          `Turn the laptop brightness down to suit the dim room.`,
          `Use a small, shaded task light on your notes, aimed away from your eyes and the congregation.`,
          `Blink fully every time you advance a slide; it becomes a habit within a service or two.`,
          `During the sermon, when slides change less often, look up and across the room for a minute.`,
        ],
      },
      { h: 'Cameras and the livestream' },
      {
        p: `Camera operators watch a viewfinder or monitor to keep shots framed and in focus, and the livestream director watches several feeds at once to choose cuts. Both jobs reward an unbroken stare. If you run a camera, alternate between the viewfinder and looking at the scene itself where you can. If you direct, choose a moment between cuts to close your eyes briefly. For the audio side of the booth, [dry eyes for sound engineers](/guides/dry-eyes-for-sound-engineers) has more.`,
      },
      { h: 'The candlelight moment' },
      {
        p: `If your Christmas Eve service ends with candles and the lights turned down low, then for the media team that’s the most focused minute of the night: the lyrics need to be readable, the livestream needs enough light, and every cue matters. Plan it in rehearsal so you aren’t straining to read your notes in the dark. If candles are passed back to the booth, set yours well away from the laptop and your face. [Dry eyes at a Christmas Eve candlelight service](/guides/dry-eyes-at-a-christmas-eve-candlelight-service) covers the congregation’s side.`,
      },
      { h: 'Heat, long nights and multiple services' },
      {
        p: `Booths are often near the back wall or in a balcony, where warm air collects and a heater vent may blow nearby. Back-to-back services mean several hours in that warm, dry air with little break.`,
      },
      {
        list: [
          `Ask whether the vent nearest the booth can be redirected.`,
          `Step outside or into the lobby between services for a few minutes.`,
          `Share the load: rotate positions so no one stares at the same screen all evening.`,
          `Keep a small kit at the booth: lens cloth, glasses and your eye drops.`,
        ],
      },
      { h: 'Using Quell between services' },
      {
        p: `Quell is designed to reinforce the tear film’s oil layer to help reduce moisture loss. Its Drug Facts panel lists its Uses as: {uses}. The directions read: {directions}. The panel also notes: {tip}. Use a drop between services or during a long sermon when the slides are quiet, with clean hands, and give yourself a moment before the next cue.`,
      },
      {
        p: `The label’s storage line is: {storage}. A booth drawer is fine; a car left in the church lot on a cold Christmas Eve is not. The label gives no directions for contact lenses or use with other drops, so ask an eye doctor or pharmacist about those. The full panel is on our [Drug Facts page](/drug-facts). If your church wants to stock a few bottles for its team, [ordering eye drops for a church or club](/guides/ordering-eye-drops-for-a-church-or-club) explains how.`,
      },
      { h: 'When to see an eye doctor' },
      {
        p: `A long night of services explains tired eyes on the drive home. If they still feel gritty days later, or if you notice pain or a change in your vision, see an eye doctor. The label says: {stopUse} Our guide to [eye symptoms that need a doctor](/guides/eye-symptoms-that-need-a-doctor) can help you decide.`,
      },
    ],
    faq: [
      {
        q: 'Why do my eyes get dry running slides at church?',
        a: 'Watching for every cue keeps your eyes on a bright screen in a dim room, and blinking slows when you focus that hard. Warm air near the back of the sanctuary speeds evaporation from the tear film.',
      },
      {
        q: 'How can a livestream volunteer reduce eye strain during a service?',
        a: 'Lower monitor brightness to suit the room, close your eyes briefly between camera cuts, and look away from the screens during quieter parts of the service. Rotating positions between services helps too.',
      },
      {
        q: 'Can I use eye drops in the church media booth?',
        a: 'Yes, between services or during a long stretch without cues, with clean hands and following the label’s directions. Give yourself a moment before the next cue so the drop doesn’t interrupt your work.',
      },
    ],
  },
]
