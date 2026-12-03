import type { Guide } from '@/lib/guide-types'
export const DAILY_20261203_B: Guide[] = [
  /*
   * Sources fetched 2026-12-03 for dry-eye-relief-lockport-ny:
   * - https://data.rcc-acis.org/StnData, sid USC00304844, NOAA 1991-2020 monthly
   *   normals (raw: .daily-job/b1203/USC00304844.json and _extra.json)
   *   (LOCKPORT 2SE, elev 642 ft: Jan max 32.7 F, min 18.1 F; Feb max 35.0 F,
   *   min 19.2 F; Jul max 82.3 F, min 61.3 F; Dec max 38.3 F, min 23.8 F;
   *   monthly precip sums to 37.86 in, Jul wettest 3.76, Feb driest 2.25,
   *   Oct 3.70; snowfall normals missing ("M"), so no snowfall is stated)
   * - .daily-job/relhum23.txt (NCEI relhum23), BUFFALO, NY, WBAN 14733 (no
   *   Lockport row): Jan 79/72, Dec 80/71, Nov 79/67, May 74/55, Jul 78/55,
   *   Sep 83/59, morning/afternoon
   * - .daily-job/wndspd23.txt, BUFFALO: Jan 5.5 highest, Aug 3.7 lowest
   *   (compared only, no speeds stated)
   * - https://www.canals.ny.gov/News/2018/Locks-District-Meseum-in-Lockport-to-be-Formally-Dedicated-this-Weekend
   *   (NYS Canal Corporation: the Flight of Five locks carried the Erie Canal
   *   over the Niagara Escarpment, ascending 60 feet in 550 feet; vessels
   *   today use Locks E-34 and E-35, the westernmost locks on the Erie Canal)
   */
  {
    slug: 'dry-eye-relief-lockport-ny',
    title: 'Dry eye relief in Lockport, New York',
    description:
      'Lockport’s winters hover near freezing, and January is the windiest month nearby. NOAA’s numbers for the town, and habits that keep dry eyes comfortable.',
    category: 'local',
    addedOn: '2026-12-03',
    body: [
      {
        p: `Dry eye relief in Lockport comes down to handling a long heating season and a windy winter. NOAA’s normals put January highs at the Lockport station near 33°F, so furnaces run for months, and Buffalo’s wind records make January the windiest month of the year. Keep heat vents off your face, blink fully at screens, shield your eyes outdoors, and use a lubricating drop as the label directs. See an eye doctor for pain or vision changes.`,
      },
      { h: 'Lockport’s climate, from NOAA’s normals' },
      {
        p: `NOAA’s 1991–2020 climate normals for the Lockport 2SE station, a cooperative weather station just southeast of the city, as published through the National Weather Service’s NOWData, sketch a cold, evenly wet year:`,
      },
      {
        list: [
          `The station sits at about 642 feet above sea level.`,
          `January’s normal high is 32.7°F and its normal low 18.1°F, the coldest nights of the year.`,
          `February is barely warmer, with a 35.0°F high and a 19.2°F low.`,
          `July peaks at a normal high of 82.3°F, with lows around 61°F.`,
          `December averages a 38.3°F high and a 23.8°F low.`,
          `Precipitation adds up to roughly 37.9 inches a year. July is the wettest month at 3.76 inches, October close behind at 3.70, and February the driest at 2.25.`,
        ],
      },
      {
        p: `NOAA’s station record has no snowfall normals for Lockport 2SE, so this page doesn’t quote a snow total. What the numbers do show is that from late November into March the average high hovers around or below 40°F. That is the stretch when indoor air is heated hardest, and heated air is where most Lockport dryness starts.`,
      },
      { h: 'Humidity and wind: what the Buffalo station shows' },
      {
        p: `NOAA’s humidity and wind tables don’t carry a Lockport row. Buffalo, south of the county line in Erie County, is the closest station they list, so read its figures as a regional guide rather than Lockport’s own.`,
      },
      {
        list: [
          `Buffalo’s afternoon relative humidity is highest in winter: 72 percent in January and 71 percent in December.`,
          `Its driest afternoons come in May and July, both at 55 percent.`,
          `Mornings stay humid across the year, from 74 percent in May to 83 percent in September.`,
          `In NOAA’s wind table, January is Buffalo’s windiest month and August its calmest.`,
        ],
      },
      {
        p: `Damp winter air outdoors can be misleading. When the furnace warms that cold air without adding water, its relative humidity indoors drops sharply, and the water layer of the tear film evaporates faster into it. Step outside into a January wind and the moving air does the same thing from the other direction. Our page on [what humidity is good for dry eyes](/guides/what-humidity-is-good-for-dry-eyes) explains the indoor side in more depth.`,
      },
      { h: 'Winter in Niagara County: furnace season' },
      {
        p: `A Lockport winter tends to keep people indoors in forced-air heat for long hours. A few changes at home make the biggest difference:`,
      },
      {
        list: [
          `Run a humidifier in the bedroom and the room where you spend evenings, and clean it on the schedule its maker gives.`,
          `Angle floor registers so warm air doesn’t blow across the couch, the desk or the bed.`,
          `Lower the thermostat a little at night; cooler heated air is less drying than hot heated air.`,
          `Keep a hat with a brim or a pair of wraparound glasses by the door for errands on windy days.`,
          `In the car, send the heat to the floor and windshield rather than the dash vents aimed at your face.`,
        ],
      },
      { h: 'Walking the canal locks in the cold' },
      {
        p: `The New York State Canal Corporation describes Lockport as home to the historic Flight of Five locks, which carried the Erie Canal over the Niagara Escarpment and climbed 60 feet in just 550 feet of canal. Boats today pass through Locks E-34 and E-35, which the Canal Corporation lists as the westernmost locks on the Erie Canal.`,
      },
      {
        p: `A walk along the locks or the canal path puts open water and a long, exposed channel in front of you, and the escarpment edge offers little shelter from wind. On cold days, wear wraparound sunglasses or clear safety-style glasses, turn your back to gusts when you stop to look, and take a few complete blinks once you’re back in the car. If you’re photographing the locks, our guide for [photographers](/guides/dry-eyes-for-photographers) covers the viewfinder habit.`,
      },
      { h: 'Spring and summer around Lockport' },
      {
        p: `The Buffalo humidity table shows afternoons drying out from April through July, with May and July the lowest. Spring is also when gardens get turned over and yards raked, both of which put dust and plant debris in the air. Wraparound glasses outdoors and a rinse of the face and lids after yard work help. Through July, with highs in the low 80s, the bigger issue indoors is air conditioning: aim the vents away from your face and keep a desk fan from blowing straight at your eyes.`,
      },
      { h: 'Screens, commutes and the workday' },
      {
        p: `Whether the commute is a drive toward Buffalo or a few minutes across town, a winter workday usually ends up in a heated building in front of a screen. Screens cut the blink rate, and heated office air makes each missed blink count for more. Set the monitor slightly below eye level, look across the room every 20 minutes or so, and blink fully a few times when you do. Our guide to [dry eyes in a heated office](/guides/dry-eyes-in-a-heated-office) goes through desk setups.`,
      },
      { h: 'What Quell’s label says' },
      {
        p: `Quell is designed to reinforce the tear film’s oil layer to help reduce moisture loss. Its Drug Facts panel gives its Uses as: {uses}. Directions on the panel: {directions}. The panel also reminds users: {tip}.`,
      },
      {
        p: `The label’s warning line reads: {warnings}. Its storage line reads: {storage}. A bottle left in a parked car through a Lockport January night will get colder than that, so keep it in a coat pocket or bring it inside. The full panel is on our [Drug Facts page](/drug-facts). The label has no directions for contact lenses, children or pairing with other drops; an eye doctor or pharmacist can answer those questions.`,
      },
      { h: 'Ordering Quell in Lockport' },
      {
        p: `Quell ships from Brentwood, Tennessee, to Lockport and every other US address. You can check out as a guest, shipping is {shipping}, and orders of {freeBottles} or more bottles ship free. Tracking comes by email, but no delivery date is promised, so order before your bottle runs low. An unopened bottle can be refunded within {returnDays} days of delivery if you change your mind, with no need to send it back. See the [Lockport page](/eye-drops/lockport-ny) and the [New York page](/eye-drops/state/new-york), or [order from the home page](/#buy).`,
      },
      { h: 'When to see an eye doctor' },
      {
        p: `A dry house and a cold wind explain a lot of gritty winter evenings, but an eye doctor is the one to sort out dryness that keeps returning. The label says: {stopUse} Light sensitivity, discharge or any blur that doesn’t clear with blinking are also reasons to book an exam. Our list of [eye symptoms that need a doctor](/guides/eye-symptoms-that-need-a-doctor) can help you decide how soon.`,
      },
    ],
    faq: [
      {
        q: 'How cold does Lockport, NY get in winter?',
        a: 'NOAA’s 1991–2020 normals for the Lockport 2SE station give January a normal high of 32.7°F and a normal low of 18.1°F. February is close behind, at 35.0°F and 19.2°F.',
      },
      {
        q: 'Why do my eyes feel dry in Lockport in January?',
        a: 'Furnace heat lowers indoor humidity, and NOAA’s wind table for nearby Buffalo makes January the windiest month of the year. Dry indoor air and moving outdoor air both speed evaporation from the tear film.',
      },
      {
        q: 'Is Lockport humid?',
        a: 'NOAA has no humidity row for Lockport itself. At Buffalo, the nearest listed station, mornings average 74 to 83 percent humidity across the year, and afternoons range from 55 percent in May and July to 72 percent in January.',
      },
      {
        q: 'Can I get Quell eye drops delivered to Lockport, New York?',
        a: 'Yes. Quell ships from Brentwood, Tennessee, to any US address, Lockport included. Shipping is {shipping}, and orders of {freeBottles} or more bottles ship free.',
      },
    ],
  },
  /*
   * Sources fetched 2026-12-03 for dry-eye-relief-claremore-ok:
   * - https://data.rcc-acis.org/StnData, sid USC00341828, NOAA 1991-2020 monthly
   *   normals (raw: .daily-job/b1203/USC00341828.json and _extra.json)
   *   (CLAREMORE 2 ENE, elev 588 ft: Jan max 47.1 F, min 24.4 F; Jul and Aug
   *   max 91.7 F, Jul min 70.2 F; Dec max 50.0 F, min 28.1 F; monthly precip
   *   sums to 45.92 in, May wettest 6.07, Jun 4.97, Apr 4.93, Jan driest 1.80;
   *   snowfall normals missing ("M"), so no snowfall is stated)
   * - .daily-job/relhum23.txt (NCEI relhum23), TULSA, OK, WBAN 13968 (no
   *   Claremore row): Apr 78/52, Mar 76/53, Aug 83/53, Oct 82/53, May 85/58,
   *   Jun 85/58, Jan 78/60, morning/afternoon
   * - .daily-job/wndspd23.txt, TULSA: Apr 4.9 highest, Mar 4.8, Aug 3.5 lowest
   *   (compared only, no speeds stated)
   * - https://www.travelok.com/listings/view.profile/id.8558 (Will Rogers
   *   Memorial Museum, 1720 W Will Rogers Blvd, Claremore: 12 galleries; the
   *   grounds were a site Rogers bought for a retirement home; his tomb is there)
   */
  {
    slug: 'dry-eye-relief-claremore-ok',
    title: 'Dry eye relief in Claremore, Oklahoma',
    description:
      'Claremore gets windy, drying spring afternoons and summer highs near 92°F. NOAA’s figures for the town and simple ways to keep dry eyes comfortable there.',
    category: 'local',
    addedOn: '2026-12-03',
    body: [
      {
        p: `Dry eye relief in Claremore means planning for three different seasons of drying air: gusty spring afternoons, months of air conditioning when July and August highs reach about 92°F, and furnace heat through winter. Shield your eyes from wind outdoors, keep vents off your face indoors, blink fully at screens, and use a lubricating drop as its label directs. Eye pain or vision changes are for an eye doctor.`,
      },
      { h: 'Claremore’s climate in NOAA’s numbers' },
      {
        p: `NOAA’s 1991–2020 climate normals for the Claremore 2 ENE station, a cooperative station just east-northeast of town, as published through the National Weather Service’s NOWData, describe a warm, fairly wet year with a hot summer:`,
      },
      {
        list: [
          `Station elevation is about 588 feet.`,
          `July and August share a normal high of 91.7°F, and July nights average about 70°F.`,
          `January’s normal high is 47.1°F with a normal low of 24.4°F.`,
          `December runs a 50.0°F high and a 28.1°F low.`,
          `Precipitation adds up to about 45.9 inches a year, with May the wettest month at 6.07 inches.`,
          `January is the driest month at 1.80 inches.`,
        ],
      },
      {
        p: `The station’s record has no snowfall normals, so no snow total is given here. A wet year overall doesn’t mean a moist eye every day. Rain arrives in bursts, mostly in spring, and in between come dry, windy afternoons and long stretches indoors under air conditioning or heat.`,
      },
      { h: 'Humidity and wind, using Tulsa’s station' },
      {
        p: `NOAA’s humidity and wind tables list Tulsa but not Claremore. Tulsa is the closest station they carry, so read its figures as a regional stand-in, not Claremore’s own:`,
      },
      {
        list: [
          `Tulsa’s driest afternoons come in April at 52 percent relative humidity, with March, August and October all at 53.`,
          `Mornings are humid nearly all year, peaking at 85 percent in May, June and September.`,
          `January afternoons are among the more humid of the year at 60 percent, though furnaces dry the air indoors.`,
          `NOAA’s wind table makes April Tulsa’s windiest month, March a close second, and August the calmest.`,
        ],
      },
      {
        p: `That pairing of the lowest afternoon humidity with the strongest winds in March and April is what makes spring the roughest season outdoors for the tear film around Claremore. Moving, drier air pulls water off the eye’s surface faster than still air does.`,
      },
      { h: 'Spring in Rogers County: wind and open ground' },
      {
        p: `Spring in Rogers County brings gusty afternoons over open fields, ballfields and freshly worked ground. Some ways to handle it:`,
      },
      {
        list: [
          `Wear wraparound sunglasses for mowing, gardening and ballgames; they block wind as well as glare.`,
          `Schedule outdoor chores for the morning, when Tulsa’s numbers show humidity is highest.`,
          `Keep car windows up on windy drives and switch the fan to recirculated air.`,
          `Wash your face and rinse around your eyes after yard work to clear dust and pollen off the lids and lashes.`,
        ],
      },
      { h: 'Summer: air conditioning from June to September' },
      {
        p: `With normal highs above 90°F in both July and August, Claremore summers are spent moving between heat outdoors and cold, dry air conditioning indoors. Air conditioners pull moisture from the air as they cool it, and a vent blowing toward your face speeds evaporation from the eye. Turn car vents toward your chest, move a desk out of a ceiling vent’s path, and keep fans from blowing straight across your eyes at night. Our guide to [dry air, wind and altitude](/guides/dry-air-wind-and-altitude) explains why moving air matters.`,
      },
      { h: 'A museum visit and other indoor days' },
      {
        p: `TravelOK, Oklahoma’s official travel site, lists the Will Rogers Memorial Museum on West Will Rogers Boulevard in Claremore, with 12 galleries on grounds that Rogers once bought as the site for a retirement home; his tomb is there too. Reading exhibit labels, watching film clips and studying photographs all involve the steady, close looking that slows blinking, often in a climate-controlled building.`,
      },
      {
        p: `During a long visit, pause between galleries, look across a room or out a window for a few seconds, and blink fully. The same goes for workdays at a screen in Claremore or on the commute to Tulsa: look away every 20 minutes or so and blink on purpose.`,
      },
      { h: 'Winter: heat on, humidity down' },
      {
        p: `January lows near 24°F mean furnaces and space heaters are running from December into February. Heated air loses relative humidity even when the outdoor air is moist. A bedroom humidifier, a lower thermostat at night and a chair set away from floor registers all help. Our guide to [winter heating and dry eyes](/guides/winter-heating-and-dry-eyes) walks through each room of the house.`,
      },
      { h: 'Quell’s label, in its own words' },
      {
        p: `Quell is designed to reinforce the tear film’s oil layer to help reduce moisture loss. Its Uses, as printed on the Drug Facts panel: {uses}. Its directions: {directions}. And from the same panel: {tip}.`,
      },
      {
        p: `The panel’s warning reads: {warnings}. For storage it says: {storage}. A parked car on an August afternoon can run warmer than that range, so carry the bottle with you instead of leaving it in the glove box. Read the complete panel on our [Drug Facts page](/drug-facts). The label doesn’t give directions for contact lenses, children or use with other drops; ask an eye doctor or pharmacist about those.`,
      },
      { h: 'Ordering Quell in Claremore' },
      {
        p: `Quell ships from Brentwood, Tennessee, to Claremore, the rest of Rogers County and every other US address. Guest checkout works without an account, shipping is {shipping}, and orders of {freeBottles} or more bottles ship free. You’ll get tracking by email, though there’s no promised delivery date, so reorder with some room to spare. If you change your mind about an unopened bottle, it can be refunded within {returnDays} days of delivery without being sent back. See the [Claremore page](/eye-drops/claremore-ok), the [Oklahoma page](/eye-drops/state/oklahoma), or [order from the home page](/#buy).`,
      },
      { h: 'When dryness needs an eye exam' },
      {
        p: `Spring wind and summer air conditioning account for plenty of irritated afternoons, yet only an eye exam can tell you why dryness keeps coming back. From the label: {stopUse} Sudden light sensitivity or blurred vision that doesn’t clear also call for an optometrist or ophthalmologist. Our list of [eye symptoms that need a doctor](/guides/eye-symptoms-that-need-a-doctor) can help you judge the timing.`,
      },
    ],
    faq: [
      {
        q: 'How hot does Claremore, Oklahoma get in summer?',
        a: 'NOAA’s 1991–2020 normals for the Claremore 2 ENE station give both July and August a normal high of 91.7°F. July’s normal low is about 70°F.',
      },
      {
        q: 'What is the windiest month in the Claremore area?',
        a: 'NOAA has no wind row for Claremore, but at Tulsa, the nearest listed station, April is the windiest month, March is close behind and August is the calmest.',
      },
      {
        q: 'Why do my eyes feel dry in Claremore in spring?',
        a: 'At nearby Tulsa, NOAA’s tables put the lowest afternoon humidity and the strongest winds in March and April. Drier moving air speeds evaporation from the tear film, so wraparound glasses outdoors and morning chores help.',
      },
      {
        q: 'Does Quell ship to Claremore, OK?',
        a: 'Yes. Quell ships from Brentwood, Tennessee, to any US address, Claremore and the rest of Rogers County included. Shipping is {shipping}, and orders of {freeBottles} or more bottles ship free.',
      },
    ],
  },
  /*
   * Sources fetched 2026-12-03 for dry-eyes-lighting-hanukkah-candles:
   * - https://www.hebcal.com/holidays/hanukkah-2026 (Chanukah 2026 begins at
   *   sundown on Friday, December 4, 2026 and ends at nightfall on Saturday,
   *   December 12; eight nights; one candle the first night, one more each
   *   night; the page gives a lighting time for each night)
   */
  {
    slug: 'dry-eyes-lighting-hanukkah-candles',
    title: 'Dry eyes lighting Hanukkah candles',
    description:
      'Eight nights of candle lighting in warm, heated rooms can leave eyes dry. Simple ways to enjoy the lights in comfort, plus Hanukkah 2026’s dates from Hebcal.',
    category: 'seasonal',
    addedOn: '2026-12-03',
    body: [
      {
        p: `Lighting Hanukkah candles can leave your eyes dry because it stacks three things: furnace-heated winter air, a dim room where you watch small bright flames without blinking much, and warm currents with a little smoke rising off the candles. Sit a short distance back, blink fully while the lights burn, keep heat vents off your face, and use a lubricating drop as its label directs.`,
      },
      { h: 'When Hanukkah 2026 begins' },
      {
        p: `Hebcal’s Jewish calendar lists Hanukkah 2026 as beginning at sundown on Friday, December 4, and ending at nightfall on Saturday, December 12. Hebcal describes eight nights, with one candle lit the first night and one more added each night until all eight burn on the last. Its holiday page also gives a lighting time for each evening, so you can check your own city’s times there.`,
      },
      {
        p: `For your eyes, that adds up to eight evenings in a row of sitting near open flames in the darkest, most heated part of the year. The routine is predictable, which makes it easy to plan around.`,
      },
      { h: 'Why watching candle flames dries your eyes' },
      {
        p: `The tear film has three layers: mucus against the eye, water in the middle, and a thin oil layer on top that slows evaporation. Each blink spreads a fresh coat. When you focus on something small and bright, such as a row of flames in a darkened room, blinking slows, and the water layer has longer to evaporate between blinks.`,
      },
      {
        p: `Candles also add warm, rising air right in front of you. If you lean in close to watch the last candle catch or to take a photo, that heat and any wisp of smoke reach your eyes directly. On the later nights, with more candles lit, there’s more of both.`,
      },
      { h: 'Setting up the menorah with your eyes in mind' },
      {
        p: `Where the menorah sits is up to your family and your tradition. Wherever it goes, a few practical details help:`,
      },
      {
        list: [
          `Keep it away from a heat register or a drafty spot. Moving air makes flames flicker and smoke more, and it carries that smoke toward the people sitting nearby.`,
          `Choose seats a little back from the candles instead of right beside them, especially for anyone whose eyes already feel dry by evening.`,
          `Leave a lamp on somewhere in the room. A pitch-dark room makes the flames the only thing to look at, and eyes tend to lock on them.`,
          `Trim or straighten a candle that’s smoking, rather than leaning over it repeatedly to check.`,
        ],
      },
      { h: 'Night by night: a routine that fits eight evenings' },
      {
        p: `Because the holiday repeats each evening, a small routine works better than reacting once your eyes already sting:`,
      },
      {
        list: [
          `Before lighting, step away from screens for a few minutes. An afternoon at a laptop already lowers the blink rate, and the candles add to that.`,
          `While the candles burn, look around the room now and then: at family, at the table, out a window. Each shift of gaze tends to bring a blink.`,
          `After the lights are lit, take three or four slow, complete blinks, letting the lids meet fully.`,
          `If you photograph the menorah each night, take the picture and lower the phone. Our guide to [holiday family photos](/guides/dry-eyes-in-holiday-family-photos) covers the camera habit.`,
          `On the last few nights, when the most candles burn, sit back a little farther than on the first night.`,
        ],
      },
      { h: 'Hanukkah parties in warm, crowded rooms' },
      {
        p: `A party night adds guests, a kitchen running hot, and the furnace working against the cold outside. A full room warms quickly, and people often turn the heat up before guests arrive anyway. Hosts can lower the thermostat a degree or two once the house fills, run a humidifier in the main room, and keep the frying station ventilated. For the kitchen side of the evening, see [frying latkes for a Hanukkah party](/guides/dry-eyes-frying-latkes-for-a-hanukkah-party). Our guide to [fireplaces, candles and dry eyes](/guides/fireplaces-candles-and-dry-eyes) covers open flames around the house in general.`,
      },
      { h: 'Games, gifts and screens over the eight days' },
      {
        p: `Hanukkah often runs right through a school and work week, so evenings combine candle lighting with homework, laptops and video calls to relatives far away. Video calls are a particular strain: you stare at faces on a small screen and blink less. Keep calls near a lamp instead of in the dark, put the device at or slightly below eye level, and look away from the screen between conversations. If you’re choosing presents for someone whose eyes trouble them, our [Hanukkah gift ideas](/guides/hanukkah-gifts-for-someone-with-dry-eyes) page has suggestions.`,
      },
      { h: 'Using Quell during the holiday' },
      {
        p: `Quell is designed to reinforce the tear film’s oil layer to help reduce moisture loss. The Drug Facts panel lists its Uses: {uses}. Directions: {directions}. If you want a dose to land around candle lighting, plan it into those directions rather than adding extra.`,
      },
      {
        p: `Wash your hands after handling candles, wax or matches before you reach for the bottle, and follow the panel’s reminder: {tip}. Its warning reads: {warnings}. Storage: {storage}. A shelf near the menorah or above a radiator can run warmer than you’d think, so keep the bottle elsewhere. The label has no directions for contact lenses, for children or for use alongside other drops; an eye doctor or pharmacist can answer those. The full panel is on our [Drug Facts page](/drug-facts).`,
      },
      { h: 'Ordering before or during Hanukkah' },
      {
        p: `Quell ships from Brentwood, Tennessee, to any US address, and checkout works as a guest. Shipping is {shipping}, and orders of {freeBottles} or more bottles ship free. No delivery date is promised, so if you want a bottle in hand for the holiday or as a gift, order early. If you change your mind about an unopened bottle, you can get a refund within {returnDays} days of delivery without sending it back. You can [order from the home page](/#buy).`,
      },
      { h: 'When to call an eye doctor' },
      {
        p: `A smoky moment or a long evening of staring at candlelight can leave eyes feeling scratchy until bedtime, and that usually settles. If something got into your eye, or the discomfort persists, the label is clear: {stopUse} An optometrist or ophthalmologist can look at the eye directly. Our page on [eye symptoms that need a doctor](/guides/eye-symptoms-that-need-a-doctor) lists the signs worth acting on.`,
      },
    ],
    faq: [
      {
        q: 'What night is the first candle lit for Hanukkah 2026?',
        a: 'Hebcal’s calendar lists Hanukkah 2026 as beginning at sundown on Friday, December 4, and ending at nightfall on Saturday, December 12, for eight nights of candle lighting.',
      },
      {
        q: 'Why do my eyes get dry watching candles?',
        a: 'Watching small bright flames in a dim room slows your blinking, and the warm air rising off candles speeds evaporation from the tear film. Sitting back and blinking fully while the candles burn helps.',
      },
      {
        q: 'Where should I sit when the Hanukkah candles are lit if my eyes are dry?',
        a: 'Sit a little back from the menorah rather than right beside it, and out of any draft that pushes warm air or smoke toward you. On the last nights, when the most candles burn, move back a bit farther.',
      },
      {
        q: 'Can I use Quell before lighting the menorah?',
        a: 'You can time a dose around candle lighting as long as you stay within the label’s directions: {directions}. Wash wax and match residue off your hands first.',
      },
    ],
  },
  /*
   * Sources fetched 2026-12-03 for does-wind-chill-dry-out-your-eyes:
   * - https://www.weather.gov/safety/cold-wind-chill-chart (NWS: wind chill
   *   temperature is how cold people and animals feel when outside; based on
   *   the rate of heat loss from exposed skin caused by wind and cold; the
   *   index calculates wind speed at an average height of 5 feet, the typical
   *   height of an adult human face; example: 0 F air with a 15 mph wind gives
   *   a -19 F wind chill, at which exposed skin can freeze in 30 minutes)
   */
  {
    slug: 'does-wind-chill-dry-out-your-eyes',
    title: 'Does wind chill dry out your eyes?',
    description:
      'Wind chill measures heat loss from skin, but the wind behind it also pulls moisture off your eyes. What the number means and how to protect your eyes outside.',
    category: 'seasonal',
    addedOn: '2026-12-03',
    body: [
      {
        p: `Wind chill itself doesn’t dry your eyes; it’s a number for how cold exposed skin feels. The wind that drives the number does dry them, though. Moving air pulls water from the tear film faster, and cold winter air holds little moisture to begin with. On a day with a low wind chill, wear wraparound eyewear, turn away from gusts, and keep outdoor stretches short.`,
      },
      { h: 'What wind chill means, according to the National Weather Service' },
      {
        p: `The National Weather Service describes the wind chill temperature as how cold people and animals feel when outside, based on the rate of heat loss from exposed skin caused by wind and cold. Its index calculates wind speed at an average height of 5 feet, which the Weather Service notes is the typical height of an adult’s face. In other words, the number is built around what your face feels.`,
      },
      {
        p: `The Weather Service gives an example on its wind chill chart: with an air temperature of 0°F and a 15 mph wind, the wind chill is -19°F, and at that level exposed skin can freeze in 30 minutes. The number is about skin and heat. It doesn’t measure moisture, and it doesn’t say anything directly about eyes.`,
      },
      { h: 'Why the wind behind the number dries your eyes' },
      {
        p: `Your eyes are one of the few parts of your face you can’t cover with a scarf. The tear film over them is thin: a mucus layer against the eye, a water layer in the middle and a thin oil layer on top that slows evaporation. Several things about a low wind chill day work against it:`,
      },
      {
        list: [
          `Moving air carries water vapor away from the eye’s surface as soon as it forms, so the water layer evaporates faster than in still air.`,
          `Cold air holds very little moisture. Even when the relative humidity outdoors looks high, the actual amount of water in freezing air is small.`,
          `Squinting into the wind changes how fully you blink, so the tear film gets spread less evenly.`,
          `Coming back inside to forced-air heat swaps cold, moving air for warm, dry air, so the drying continues.`,
        ],
      },
      {
        p: `That’s why a calm 10°F morning can feel easier on the eyes than a windy 30°F afternoon, even though the thermometer favors the afternoon. Our guide to [why your eyes feel dry when it’s windy](/guides/why-do-my-eyes-feel-dry-when-its-windy) explains the effect of wind in any season.`,
      },
      { h: 'Why your eyes water in cold wind' },
      {
        p: `Streaming eyes on a windy day can seem like the opposite of dryness. Often it’s a response to it: when the surface of the eye gets irritated, the eye produces a rush of watery reflex tears. Those tears are mostly water and run off quickly, so they don’t replace a balanced tear film, and your eyes can feel dry again soon after the watering stops. Wiping them with a cold glove adds friction, so dab with something soft instead.`,
      },
      { h: 'How to protect your eyes on a low wind chill day' },
      {
        list: [
          `Wear wraparound sunglasses or clear wraparound glasses. Frames that curve around the side block wind coming from an angle.`,
          `For long exposure, such as snow clearing, winter sports or outdoor work, consider goggles. Our guide on [protecting your eyes from cold wind](/guides/how-to-protect-your-eyes-from-cold-wind) compares options.`,
          `Turn your back or side to the wind when you stop to talk, wait for a bus or check your phone.`,
          `Pull a hood or hat brim forward; it breaks some of the air flowing over your eyes.`,
          `Walk on the sheltered side of buildings when you have a choice.`,
          `Keep outdoor stretches short when the forecast wind chill is low, and plan errands for the calmest part of the day.`,
        ],
      },
      { h: 'Drops before heading out, or after?' },
      {
        p: `Some people find it easier to put in a drop before going outside, so the tear film is in good shape before the wind hits, rather than trying to manage a bottle with cold hands on a sidewalk. Others wait until they’re back inside. Our guide on whether to use [eye drops before or after going out in the cold](/guides/eye-drops-before-or-after-going-out-in-the-cold) covers both approaches. Either way, stay within the label’s schedule.`,
      },
      {
        p: `If you do need a drop outside, step out of the wind first, take off one glove, and steady your hand against your cheek. Our guide to [putting in eye drops with gloves on in the cold](/guides/putting-in-eye-drops-with-gloves-on-in-the-cold) has step-by-step tips.`,
      },
      { h: 'Reading the forecast for eye-friendly timing' },
      {
        p: `When a forecast mentions wind chill, read past the headline number to the wind speed itself: a forecast of light winds with a cold temperature is often easier on your eyes than a milder day with strong gusts. Hourly forecasts can show when winds are expected to drop, which helps you time a dog walk, a run or a drive with the windows cracked to clear fog.`,
      },
      { h: 'What Quell’s label says' },
      {
        p: `Quell is designed to reinforce the tear film’s oil layer to help reduce moisture loss, which is the layer wind works hardest against. Its Uses on the Drug Facts panel: {uses}. Directions: {directions}. The panel adds: {tip}.`,
      },
      {
        p: `The warning reads: {warnings}. Storage: {storage}. A bottle left in a car on a day with a low wind chill can get colder than that range, so keep it in an inside pocket. The label gives no directions for contact lenses, children or combining with other drops; ask an eye doctor or pharmacist. See the full panel on our [Drug Facts page](/drug-facts), or [order from the home page](/#buy).`,
      },
      { h: 'When to see an eye doctor' },
      {
        p: `A gritty feeling after a walk in the wind usually eases once you’re indoors and blinking normally. If it doesn’t, or if something blew into your eye and you still feel it, follow the label: {stopUse} Our list of [eye symptoms that need a doctor](/guides/eye-symptoms-that-need-a-doctor) can help you decide whether to call today.`,
      },
    ],
    faq: [
      {
        q: 'How does the National Weather Service define wind chill?',
        a: 'The National Weather Service describes wind chill as how cold people and animals feel when outside, based on the rate of heat loss from exposed skin caused by wind and cold. It measures wind at about 5 feet, the typical height of an adult’s face.',
      },
      {
        q: 'Can cold wind dry out your eyes?',
        a: 'Yes. Moving air speeds evaporation from the tear film, and cold air holds little moisture. Wraparound glasses and turning away from gusts reduce how much air flows across your eyes.',
      },
      {
        q: 'Why do my eyes water when the wind chill is low?',
        a: 'When wind irritates the eye’s surface, the eye produces watery reflex tears. They run off quickly and don’t replace a balanced tear film, so your eyes can feel dry again afterward.',
      },
      {
        q: 'Should I wear sunglasses on a cold, windy day?',
        a: 'Wraparound sunglasses help on cold, windy days because they block wind from the front and sides. On gray days, clear wraparound glasses do the same job without darkening your view.',
      },
    ],
  },
  /*
   * Sources fetched 2026-12-03 for dry-eyes-on-a-christmas-bird-count:
   * - https://www.audubon.org/community-science/christmas-bird-count/join-christmas-bird-count
   *   (counts take place between December 14 and January 5 each year; all count
   *   activities must fall within the 24-hour period that is the circle's count
   *   day; roles include compilers and sector leaders; find a circle to join)
   */
  {
    slug: 'dry-eyes-on-a-christmas-bird-count',
    title: 'Dry eyes on a Christmas Bird Count',
    description:
      'A Christmas Bird Count means hours behind binoculars in cold, windy air. How to keep dry eyes comfortable from the first light of count day to the tally.',
    category: 'seasonal',
    addedOn: '2026-12-03',
    body: [
      {
        p: `A Christmas Bird Count can leave your eyes dry because count day packs hours of binocular scanning, cold and often windy air, and phone or paper tallies into one long outing. Wear wraparound glasses between sightings, blink fully each time you lower the binoculars, warm up in a car with vents aimed away from your face, and use a lubricating drop as its label directs.`,
      },
      { h: 'When the Christmas Bird Count happens' },
      {
        p: `The National Audubon Society says counts take place between December 14 and January 5 each year. Each count circle picks one day in that window, and Audubon says all count activities must fall within the 24-hour period that makes up that circle’s count day. Volunteers join a circle through its compiler or a sector leader, so your exact date depends on the circle you join.`,
      },
      {
        p: `Because the window lands in the coldest stretch of the year for most of the country, count day often means early starts, short daylight and whatever weather that date brings. You won’t get to pick a calm, mild day.`,
      },
      { h: 'Why counting birds is hard on the eyes' },
      {
        p: `Birdwatching on a normal weekend already involves long stares through optics. A count adds the pressure to see and tally everything in your sector, so you keep looking longer and rest less. Here’s what adds up:`,
      },
      {
        list: [
          `Scanning through binoculars or a spotting scope slows blinking, and each slow blink leaves the tear film exposed longer.`,
          `Cold air holds little moisture, and open fields, shorelines and reservoirs give wind nothing to break against.`,
          `Low winter sun and snow or water glare lead to squinting, which changes how fully you blink.`,
          `Recording counts on a phone puts a bright screen in front of tired eyes, often in cold hands.`,
          `Car heaters between stops dry the air inside the car quickly.`,
        ],
      },
      {
        p: `Our guide to [dry eyes when birdwatching](/guides/dry-eyes-when-birdwatching) covers optics, eyecups and everyday birding in more detail. What follows is specific to a long count day.`,
      },
      { h: 'Before count day' },
      {
        list: [
          `Check the forecast wind speed, not just the temperature. A calm, cold morning is easier on the eyes than a mild, gusty one.`,
          `Pack wraparound sunglasses and a clear wraparound pair for gray mornings and dusk.`,
          `Adjust your binocular eyecups at home so you aren’t pressing them hard against your brow in the field.`,
          `Load your tally app or sheet the night before, so you aren’t squinting at setup menus at dawn.`,
          `Put your bottle of drops in an inside pocket, where body heat keeps it in the label’s storage range.`,
        ],
      },
      { h: 'In the field: a rhythm for long scanning' },
      {
        p: `Count leaders usually work a sector stop by stop, which gives you natural breaks. Use them:`,
      },
      {
        list: [
          `Lower the binoculars between birds and blink slowly and fully three or four times.`,
          `Close your eyes for a few seconds while someone else calls out a species or checks a field guide.`,
          `Stand with your back or side to the wind while you scan, when the birds allow it.`,
          `Wear your glasses between looks; take them off only when you raise the binoculars, if your optics require it.`,
          `Switch who holds the scope at long stops, so nobody stares through it for half an hour.`,
        ],
      },
      { h: 'Tallying on a phone in the cold' },
      {
        p: `Phone tallies are fast, but entering dozens of species in cold wind means staring at a small, bright screen while squinting. Turn the brightness down to a comfortable level, enter counts in the car or out of the wind when you can, and look up across the landscape after each entry. A paper tally sheet on a clipboard is an alternative some counters prefer in the field, with the totals entered later indoors.`,
      },
      { h: 'Car stops, warm-ups and the compilation dinner' },
      {
        p: `Driving routes alternate cold air with blasts of car heat. Aim dash vents at your chest or the windshield, not your face, and drop the fan speed once the car is warm. Our guide to [dry eyes when driving in winter](/guides/dry-eyes-when-driving-in-winter) covers the heater side. If your circle ends the day with an indoor tally gathering, that usually means a warm room full of people and screens. Blink fully as you read through the checklist, and sit away from heat registers.`,
      },
      { h: 'Using Quell on count day' },
      {
        p: `Quell is designed to reinforce the tear film’s oil layer to help reduce moisture loss. Its Drug Facts panel gives its Uses as: {uses}. The directions are: {directions}. Plan doses around count day within that schedule.`,
      },
      {
        p: `Before using a drop, step out of the wind, take off a glove and wipe your hand clean, and remember the panel’s reminder: {tip}. The warning line reads: {warnings}. Storage: {storage}. A bottle left in a parked car on a December morning can fall below that range, so carry it on you. The label has no directions for contact lenses, children or use with other drops; ask an eye doctor or pharmacist about those. Our guide to [putting in eye drops with gloves on](/guides/putting-in-eye-drops-with-gloves-on-in-the-cold) has more on handling a bottle in the cold. The full panel is on our [Drug Facts page](/drug-facts).`,
      },
      { h: 'Getting Quell before your count' },
      {
        p: `Quell ships from Brentwood, Tennessee, to any US address, with guest checkout. Shipping is {shipping}, and orders of {freeBottles} or more bottles ship free. There’s no promised delivery date, so order with time to spare if you want a bottle before count day. If you change your mind about an unopened bottle, it can be refunded within {returnDays} days of delivery without sending it back. [Order from the home page](/#buy).`,
      },
      { h: 'When an eye needs a doctor' },
      {
        p: `Dry, tired eyes after a long day in the field usually feel better after an evening indoors. Something different, such as debris you can still feel, sudden blur or pain, needs attention. The label says: {stopUse} Our list of [eye symptoms that need a doctor](/guides/eye-symptoms-that-need-a-doctor) can help you decide how soon to call.`,
      },
    ],
    faq: [
      {
        q: 'When is the Christmas Bird Count?',
        a: 'The National Audubon Society says counts take place between December 14 and January 5 each year. Each circle holds its count on one day in that window, so check with your circle’s compiler for its date.',
      },
      {
        q: 'Why do my eyes get dry using binoculars in winter?',
        a: 'Looking through binoculars slows blinking, and cold, windy air speeds evaporation from the tear film. Lowering the binoculars to blink fully between birds and wearing wraparound glasses help.',
      },
      {
        q: 'What should I bring for my eyes on a Christmas Bird Count?',
        a: 'Bring wraparound sunglasses, a clear wraparound pair for gray light, a soft cloth, and your eye drops in an inside pocket. Keep the bottle out of a cold parked car.',
      },
    ],
  },
  {
    slug: 'are-dry-eyes-seasonal',
    title: 'Are dry eyes seasonal?',
    description:
      'Dry eyes often shift with the seasons: heat in winter, wind in spring, air conditioning in summer. A month-by-month routine that adjusts across the year.',
    category: 'using',
    addedOn: '2026-12-03',
    body: [
      {
        p: `Dry eyes are often seasonal, though not tied to just one season. Winter brings furnace heat that lowers indoor humidity, spring brings wind and airborne pollen and dust, summer brings air conditioning, sun and fans, and fall brings gusty days and the first heating nights. The pattern depends on where you live and how you spend your days, so a routine that shifts with the calendar works better than one fixed habit.`,
      },
      { h: 'Are dry eyes seasonal, or does it just feel that way?' },
      {
        p: `The tear film is a thin coat of three layers: mucus closest to the eye, water in the middle, and oil on top that slows evaporation. Anything that speeds evaporation, such as dry air, moving air, heat or long screen sessions that cut blinking, makes the eye’s surface feel drier. Each season changes some of those factors, which is why many people notice their eyes feel different in March than in August.`,
      },
      {
        p: `What changes is the air and your routine, not the eye itself. That’s useful, because air and routines are things you can adjust. A season-by-season view also helps you notice when dryness doesn’t follow any pattern at all, which is a reason to see an eye doctor rather than wait for the weather to turn.`,
      },
      { h: 'The year in humidity: two NOAA examples' },
      {
        p: `NOAA’s relative humidity tables for US weather stations show how much the driest part of the year depends on location. Two examples:`,
      },
      {
        list: [
          `At Tulsa, Oklahoma, NOAA’s figures put the lowest afternoon humidity in April, at 52 percent, with March, August and October close behind. Its wind table makes April the windiest month too.`,
          `At Buffalo, New York, afternoons are most humid in winter, at 72 percent in January, and driest in May and July, at 55 percent. January is Buffalo’s windiest month in NOAA’s wind table.`,
        ],
      },
      {
        p: `Neither table measures indoor air, which is where winter dryness mostly happens. Still, they show that “dry season” means spring in one city and a different stretch in another. Our guide to [checking the humidity forecast for dry-eye days](/guides/checking-the-humidity-forecast-for-dry-eye-days) explains how to read your own local numbers day to day.`,
      },
      { h: 'Dry eyes in winter: heated air indoors' },
      {
        p: `When cold outdoor air is warmed by a furnace, a space heater or a radiator, its relative humidity falls, and indoor air can get very dry. Add shorter days spent indoors at screens, and winter is when many people notice dryness most. A winter routine:`,
      },
      {
        list: [
          `Run a humidifier in the bedroom and clean it as the manufacturer directs.`,
          `Point floor registers and car vents away from your face.`,
          `Turn the thermostat down a little at night.`,
          `Wear wraparound glasses outside on windy, cold days.`,
        ],
      },
      {
        p: `For the cold months alone, [winter heating and dry eyes](/guides/winter-heating-and-dry-eyes) takes each room of the house in turn.`,
      },
      { h: 'Dry eyes in spring: wind, pollen and dust' },
      {
        p: `Spring is often windy, and in many places it’s also when trees and grasses release pollen and yard work stirs up dust. Wind speeds evaporation, and airborne particles can make dry eyes feel gritty and irritated. Spring habits:`,
      },
      {
        list: [
          `Wear wraparound sunglasses for yard work, walks and outdoor sports.`,
          `Keep car windows closed on windy days and run the fan on recirculate.`,
          `Rinse your face and lashes after time outdoors, and change out of clothes you gardened in.`,
          `Run a home air filter if you have one, and keep it out of a direct line with your face.`,
          `Plan outdoor tasks for calmer hours if your forecast shows wind picking up in the afternoon.`,
        ],
      },
      {
        p: `If spring brings itching, sneezing or watery eyes along with dryness, mention it to your doctor or pharmacist; they can sort out what’s behind it.`,
      },
      { h: 'Dry eyes in summer: air conditioning and sun' },
      {
        p: `Summer air outdoors is often humid, yet many people spend the hot months in air conditioning, which removes moisture as it cools, and under ceiling fans that move air across the face. Bright sun leads to squinting, pools and beaches add glare and wind, and long drives put a dash vent at eye level. Summer habits:`,
      },
      {
        list: [
          `Aim car and office vents at your chest, not your face.`,
          `Set ceiling fans to a lower speed or move your seat out from directly underneath.`,
          `Wear sunglasses with wraparound frames at the beach, the pool and on the water.`,
          `Keep your bottle out of a hot car; the label says: {storage}.`,
        ],
      },
      {
        p: `Our guide to [whether dry eyes are worse in summer or winter](/guides/are-dry-eyes-worse-in-summer-or-winter) compares the two extremes in more detail.`,
      },
      { h: 'Dry eyes in fall: wind and the first heating days' },
      {
        p: `Fall is a transition. Gusty days return, leaves and dust blow around, and the first chilly nights bring the furnace back on after months off. Those first heating days can catch people off guard, since nobody has set up a humidifier yet. Fall is a good time to clean and restart the humidifier, check furnace filters, and move a desk or bed away from registers before the cold arrives in earnest. Our guide to [dry eyes in fall](/guides/dry-eyes-in-fall) covers autumn on its own.`,
      },
      { h: 'Dry eyes in December and other year-round factors' },
      {
        p: `December combines winter heat with holiday travel, late nights, extra screen time for shopping and planning, and crowded warm rooms. Some factors never take a season off, though:`,
      },
      {
        list: [
          `Screens: looking at a screen cuts your blink rate in any month. Look away every 20 minutes or so and blink fully.`,
          `Flights: cabin air is dry year-round.`,
          `Workplaces: offices, stores and warehouses run heat or air conditioning most of the year.`,
          `Sleep: a fan or vent blowing across the bed dries eyes in any season.`,
        ],
      },
      { h: 'Using Quell through the year' },
      {
        p: `Quell is designed to reinforce the tear film’s oil layer to help reduce moisture loss. The Drug Facts panel lists its Uses as: {uses}. Directions: {directions}. The directions are the same in every season; what changes is the setting around you.`,
      },
      {
        p: `The panel also reminds users: {tip}. Its warning line reads: {warnings}. The label has no directions for contact lenses, children or use with other drops, so ask an eye doctor or pharmacist about those. You can read the whole panel on our [Drug Facts page](/drug-facts). Orders ship from Brentwood, Tennessee, to any US address for {shipping}, or free at {freeBottles} or more bottles, and there’s no subscription, so you can order when the season calls for it. [Order from the home page](/#buy).`,
      },
      { h: 'When a seasonal pattern needs a doctor' },
      {
        p: `If your eyes feel dry in every season, or dryness gets worse each year, an eye exam can find out why. The label says: {stopUse} Our [self-check](/self-check) can help you organize what you’ve noticed before an appointment, though it’s not a diagnosis. See also our list of [eye symptoms that need a doctor](/guides/eye-symptoms-that-need-a-doctor).`,
      },
    ],
    faq: [
      {
        q: 'Are dry eyes seasonal?',
        a: 'They often are. Winter heat, spring wind and airborne particles, summer air conditioning and fall’s first heating days each change how fast the tear film evaporates, so many people notice their eyes feel different from season to season.',
      },
      {
        q: 'What season are dry eyes worst?',
        a: 'It depends on where and how you live. Winter heating is the most common culprit indoors, but NOAA’s tables show some cities, such as Tulsa, with their driest, windiest afternoons in spring.',
      },
      {
        q: 'Why do my eyes feel dry every spring?',
        a: 'Spring is often windy, and wind speeds evaporation from the tear film. Pollen and dust in the air can add to the irritation. Wraparound glasses outdoors and rinsing your face after yard work help.',
      },
      {
        q: 'Should I change my eye drop routine with the seasons?',
        a: 'The label’s directions stay the same all year: {directions}. What can change with the seasons is your environment, such as humidifiers in winter, sunglasses in spring and vent positions in summer.',
      },
    ],
  },
  {
    slug: 'dry-eyes-building-model-trains-or-miniatures',
    title: 'Dry eyes building model trains or miniatures',
    description:
      'Laying track, wiring a holiday layout and detailing tiny figures all slow your blinking. How model railroaders and miniature builders can keep eyes comfortable.',
    category: 'using',
    addedOn: '2026-12-03',
    body: [
      {
        p: `Building model trains or miniatures dries your eyes because the work is close, bright and absorbing: you stare at rail joints, couplers and tiny parts under a lamp and forget to blink. Scenery dust, soldering smoke and a basement furnace add to it. Take a blink break every time you put a tool down, keep heat and fumes away from your face, and use a lubricating drop as its label directs.`,
      },
      { h: 'Why a train layout is hard on the eyes' },
      {
        p: `The tear film needs regular blinking to stay spread across the eye. Concentrated close work slows blinking, and the oil layer on top of the tear film can’t slow evaporation if the eye stays open too long between blinks. Model railroading has a few habits of its own that make that worse:`,
      },
      {
        list: [
          `Gauging rail joints, aligning turnouts and checking coupler heights all mean holding your eyes on one tiny spot.`,
          `Detailing in N or Z scale often happens through a magnifier visor or under a bright task lamp.`,
          `Layouts tend to live in basements, spare rooms and garages, often near a furnace or a space heater.`,
          `Operating sessions can run for hours, with your eyes tracking a train around the layout or reading switch lists under dim room light.`,
        ],
      },
      {
        p: `For painting figures, airbrushing and kit assembly, our guide to [dry eyes when building models or painting minis](/guides/dry-eyes-when-building-models) covers the bench side in detail. The rest of this page focuses on layouts, track and holiday trains.`,
      },
      { h: 'The holiday layout around the tree' },
      {
        p: `December is when many families set up a train loop under the tree or a village display on a table. Setting it up means hours on the floor in a heated living room, often next to a register, threading track sections and testing locomotives. Then come evenings of watching the train circle in a dim room lit by string lights. A few changes help:`,
      },
      {
        list: [
          `Close or redirect the nearest floor register while you work on the floor; warm air flows right across your face at that height.`,
          `Turn on a room lamp while you lay track rather than working by tree lights alone.`,
          `Get up every half hour or so, stretch and look across the room.`,
          `When the train is running, watch for a few laps, then look away and blink fully.`,
        ],
      },
      { h: 'Track work, wiring and soldering' },
      {
        p: `Soldering feeder wires and rail joiners puts a small plume of flux smoke right in front of your face, at the exact moment you’re staring hardest. Fumes like that can irritate eyes that are already dry. Practical steps:`,
      },
      {
        list: [
          `Use a small fan to pull smoke sideways, away from you, rather than blowing it toward your face.`,
          `Ventilate the room, and follow the ventilation directions on the solder and flux labels.`,
          `Wear safety glasses for soldering; they also help with clipped wire ends.`,
          `Pause and blink after each joint instead of running down a whole line of feeders in one go.`,
        ],
      },
      {
        p: `Track cleaning fluids have their own labels with handling directions; follow them and keep the fluid well away from your eyes.`,
      },
      { h: 'Scenery: ballast, foam and plaster dust' },
      {
        p: `Scenery work is where dust comes in. Sifting ballast, sprinkling ground foam, carving foam board and sanding plaster rock castings all put fine particles in the air at face level. Wear safety glasses for carving and sanding, use a shop vacuum rather than blowing dust off, and work with a window cracked or an exhaust fan running if the space allows. Glue-and-water mixes and spray adhesives call for the same ventilation advice their labels give. If something gets in your eye, stop and rinse it out before you go back to work.`,
      },
      { h: 'Basements, garages and the furnace' },
      {
        p: `A basement layout often shares space with the furnace, and a garage layout may depend on a space heater all winter. Both dry the air. A humidifier in the layout room helps, as does keeping the heater aimed at your legs rather than your upper body. If you work under the benchwork to wire it, you’re lying on your back with a light shining into your eyes in the warmest, dustiest part of the room, so take breaks out from under it. Our guide to [dry eyes in a heated garage or workshop](/guides/dry-eyes-in-a-heated-garage-workshop) covers heater placement.`,
      },
      { h: 'Screens on the workbench' },
      {
        p: `Many hobbyists now program decoders on a laptop, run layouts from a phone or tablet app, or follow build videos while they work. Each screen glance is more time with reduced blinking. Put the tablet at or slightly below eye level, raise the font size so you aren’t leaning in, and let the screen go dark between steps rather than leaving it glowing beside your work.`,
      },
      { h: 'A blink routine for long sessions' },
      {
        list: [
          `Every time you put down a tool, look at the far wall and blink slowly three or four times.`,
          `Set a timer for 20 minutes and use it as a cue to look away from your work.`,
          `Close your eyes for a few seconds while glue sets or paint dries.`,
          `Stop for the night when your eyes start to sting; the layout will still be there tomorrow.`,
        ],
      },
      { h: 'Using Quell at the workbench' },
      {
        p: `Quell is designed to reinforce the tear film’s oil layer to help reduce moisture loss. Its Uses on the Drug Facts panel: {uses}. Directions: {directions}.`,
      },
      {
        p: `Wash solder, flux, glue and scenery dust off your hands before you handle the bottle, and follow the panel: {tip}. The warning line reads: {warnings}. Storage: {storage}. An unheated garage or a shelf above a furnace can fall outside that range, so store the bottle in the house. The label has no directions for contact lenses, children or combining with other drops; ask an eye doctor or pharmacist. The full panel is on our [Drug Facts page](/drug-facts). Quell ships from Brentwood, Tennessee, to any US address, and you can [order from the home page](/#buy).`,
      },
      { h: 'When to see an eye doctor' },
      {
        p: `If dust, a wire clipping or a splash of fluid got into your eye and you can still feel it after rinsing, or if your vision changes, get it checked. For ongoing dryness, the label says: {stopUse} Our list of [eye symptoms that need a doctor](/guides/eye-symptoms-that-need-a-doctor) can help you decide how quickly.`,
      },
    ],
    faq: [
      {
        q: 'Why do my eyes get tired working on my model railroad?',
        a: 'Close detail work on track, couplers and scenery slows your blinking, and layout rooms are often warm and dry from a furnace or heater. Regular look-away breaks and a humidifier in the room help.',
      },
      {
        q: 'Can soldering fumes bother my eyes?',
        a: 'Flux smoke rises right in front of your face while you work and can irritate eyes, especially dry ones. A small fan pulling the smoke sideways, good ventilation and safety glasses help.',
      },
      {
        q: 'How can I keep my eyes comfortable setting up a Christmas train?',
        a: 'Redirect any floor register near where you’re working, use a room lamp instead of tree lights alone, and take a break every half hour to stand up, look across the room and blink fully.',
      },
    ],
  },
  {
    slug: 'dry-eyes-for-photo-retouchers',
    title: 'Dry eyes for photo editors and retouchers',
    description:
      'Pixel-level zoom, dim editing rooms and the December portrait rush all slow blinking. Practical habits that help photo editors and retouchers with dry eyes.',
    category: 'using',
    addedOn: '2026-12-03',
    body: [
      {
        p: `Photo editors and retouchers get dry eyes because the job is hours of unblinking, close inspection: zoomed in to individual pixels, cleaning skin and stray hairs, judging subtle color in a dim room. December makes it worse, with holiday portraits and card orders piling up while the furnace runs. Build blink breaks into your edit, keep the room’s air moving away from you, and use a lubricating drop as its label directs.`,
      },
      { h: 'Why retouching is harder on the eyes than shooting' },
      {
        p: `Behind the camera you move, look around and change focus distance. At the retouching desk you hold one distance and one tiny area for long stretches. The tear film relies on blinking to spread its water and oil layers across the eye, and staring at a screen slows blinking noticeably. Retouching adds a few things of its own:`,
      },
      {
        list: [
          `Pixel-level zoom, at 200 or 400 percent, keeps your gaze locked on a small patch of screen.`,
          `Spot removal, dodging and burning, and cleaning backdrops are repetitive, so you enter a steady rhythm and stop noticing your eyes.`,
          `Color-critical work is often done in a dim room with neutral gray walls, where the monitor is the brightest thing in view.`,
          `Pen tablets keep your head still for long periods, so you don’t naturally look away as you would reaching for a mouse.`,
        ],
      },
      {
        p: `If you shoot as well as edit, our guide for [photographers](/guides/dry-eyes-for-photographers) covers viewfinders and location days. For timeline and playback work, see [dry eyes for video editors](/guides/dry-eyes-for-video-editors).`,
      },
      { h: 'The December portrait and holiday-card rush' },
      {
        p: `For many studios, late November through December brings holiday portrait sessions, family photos for cards, school and team pictures, and year-end albums. Deadlines tighten while turnaround promises stay fixed. That combination of longer edit sessions, later nights and a heated studio is exactly what dries eyes. A few ways to plan for it:`,
      },
      {
        list: [
          `Cull in short rounds. Flagging a thousand frames in one sitting means a thousand frames without much blinking.`,
          `Batch similar images and apply settings across a set, so fewer images need full pixel-level work.`,
          `Schedule fine retouching for the start of a session, when your eyes are freshest, and leave exports and uploads for the end.`,
          `Block out short breaks in your calendar as firmly as client deadlines.`,
        ],
      },
      { h: 'Setting up the editing room' },
      {
        p: `A calibrated workspace doesn’t have to be a dry one. Keep your monitor calibrated and the room dim enough for accurate color, and change what you can around it:`,
      },
      {
        list: [
          `Put the monitor slightly below eye level, so your lids cover more of the eye while you work.`,
          `Use a bias light behind the monitor at a neutral color temperature, so the screen isn’t the only bright thing in a dark room.`,
          `Turn heating vents away from your chair and keep a desk fan from blowing across your face.`,
          `Run a humidifier in the room during the heating season. Keep it away from the computer and printer, and clean it as its maker directs.`,
        ],
      },
      {
        p: `If you work across two screens, with the image on one and panels on the other, our guide to [dry eyes with multiple monitors](/guides/dry-eyes-with-multiple-monitors) covers positioning.`,
      },
      { h: 'A blink routine that fits the edit' },
      {
        p: `Retouching has natural pauses: a filter renders, an export runs, a batch syncs. Use them:`,
      },
      {
        list: [
          `Each time the progress bar appears, look away from the screen to something across the room and blink fully three or four times.`,
          `Zoom out to fit-to-screen every few minutes, both to check the whole image and to give your eyes a different view.`,
          `Every 20 minutes or so, look at something 20 feet away for about 20 seconds.`,
          `Close your eyes for a few seconds after finishing each image before opening the next.`,
        ],
      },
      { h: 'Proofing prints and client reviews' },
      {
        p: `Checking prints under a viewing light and walking through galleries with clients are both longer, steady looks. Hold proofs at a comfortable distance rather than leaning in, and blink between images. During online client reviews, you’re watching a shared screen and a video call at once, which slows blinking again. Turn the call’s window down in size and look away while the client is talking.`,
      },
      { h: 'Using Quell during a long edit' },
      {
        p: `Quell is designed to reinforce the tear film’s oil layer to help reduce moisture loss. The Drug Facts panel gives its Uses as: {uses}. Directions: {directions}. Plan your doses around a session within those directions.`,
      },
      {
        p: `The panel reminds users: {tip}. Its warning reads: {warnings}. Storage: {storage}. The label has no directions for contact lenses, children or use with other drops; ask an eye doctor or pharmacist about those. Read the full panel on our [Drug Facts page](/drug-facts).`,
      },
      { h: 'Ordering for a busy season' },
      {
        p: `Quell ships from Brentwood, Tennessee, to any US address, including a studio, and guest checkout needs no account. Shipping is {shipping}, and orders of {freeBottles} or more bottles ship free. With no promised delivery date, order before the December rush rather than during it. An unopened bottle can be refunded within {returnDays} days of delivery if you change your mind, without sending it back. [Order from the home page](/#buy).`,
      },
      { h: 'When to see an eye doctor' },
      {
        p: `If tired eyes after a long edit don’t recover with a night’s sleep, or if your color judgment or focus seems to change, an eye exam is the right step. The label says: {stopUse} Our [self-check](/self-check) can help you note what you’ve been feeling, though it is not a diagnosis, and our list of [eye symptoms that need a doctor](/guides/eye-symptoms-that-need-a-doctor) covers when to call.`,
      },
    ],
    faq: [
      {
        q: 'Why do my eyes get dry when editing photos?',
        a: 'Zooming in to retouch small areas keeps your eyes fixed on one spot, which slows blinking, and editing rooms are often dim and heated. Looking away during renders and exports gives the tear film a chance to recover.',
      },
      {
        q: 'How can photo retouchers reduce eye strain?',
        a: 'Set the monitor slightly below eye level, use a bias light so the screen isn’t the only light, zoom out regularly, and take a 20-second look across the room every 20 minutes or so.',
      },
      {
        q: 'Why are my eyes so tired after culling a big photo shoot?',
        a: 'Culling means flicking through hundreds or thousands of frames while judging focus and expression, so you barely blink. Splitting the cull into short rounds with look-away breaks between them helps.',
      },
    ],
  },
  {
    slug: 'dry-eyes-for-quilters',
    title: 'Dry eyes for quilters',
    description:
      'Rotary cutting, piecing and hours of machine or hand quilting slow your blinking, and lint adds grit. Practical ways for quilters to keep dry eyes comfortable.',
    category: 'using',
    addedOn: '2026-12-03',
    body: [
      {
        p: `Quilters get dry eyes because every stage of a quilt asks for focused, close attention: lining up a ruler for a rotary cut, matching seams at the machine, following a quilting line stitch by stitch, hand-sewing binding in the evening. Focus slows blinking, cotton lint adds grit, and winter sewing rooms run dry. Blink breaks between steps, lint control and a humidifier help, along with a lubricating drop used as its label directs.`,
      },
      { h: 'Why quilting dries your eyes' },
      {
        p: `The tear film stays healthy when you blink regularly and fully. Concentrating on a small target slows blinking, and the water layer evaporates between blinks. Quilting stacks hours of that kind of focus, often in the cold months when furnace heat makes indoor air dry. Our general guide to [dry eyes when sewing or knitting](/guides/dry-eyes-when-sewing-or-knitting) covers needlework broadly; this page follows a quilt from cutting table to binding.`,
      },
      { h: 'Rotary cutting: focus on the blade line' },
      {
        p: `Cutting strips and squares means holding your eyes on the edge of an acrylic ruler and the blade for many cuts in a row. It’s precise work that doesn’t allow a glance away mid-cut. Instead:`,
      },
      {
        list: [
          `Close the blade guard and look up after each strip, blinking fully before you reposition the ruler.`,
          `Cut at a table high enough that you’re not bending far over the mat; standing upright keeps your lids in a more natural position.`,
          `Light the cutting table from above or the side so you aren’t squinting at ruler markings.`,
          `Break a big cutting job into sessions instead of cutting a whole quilt’s pieces at once.`,
        ],
      },
      { h: 'Piecing at the machine' },
      {
        p: `Chain piecing is efficient, and it can also mean feeding dozens of units through the machine without looking up. The machine light shines on the needle area and your gaze rarely moves. After each chain, clip the threads, sit back and look across the room. A slightly lower chair or a machine set into a cabinet can help your eyes look slightly down at the work, which keeps more of the eye’s surface covered.`,
      },
      { h: 'Lint, batting and thread fibers' },
      {
        p: `Cotton fabric, batting and thread shed fine fibers, especially when you trim, clip and press. Lint collects around the machine, floats in the air and can land near your eyes, where it feels gritty, particularly on dry eyes. To keep it down:`,
      },
      {
        list: [
          `Clean lint from the machine’s bobbin area as its manual directs, using a brush or a small vacuum attachment rather than blowing it out toward your face.`,
          `Keep a lint roller or a damp cloth on the table and clean up trimmings as you go.`,
          `Run an air filter in the sewing room if you have one, set so it doesn’t blow toward your chair.`,
          `Wash your hands after trimming batting before you touch your face or eyes.`,
        ],
      },
      { h: 'Pressing and steam' },
      {
        p: `Pressing seams puts a hot iron and puffs of steam just below your face, many times in a session. Steam moisture doesn’t help a dry eye; a blast of hot air close to the eye is uncomfortable instead. Keep your face back from the iron, let steam rise before leaning in to check a seam, and consider using steam only where you need it.`,
      },
      { h: 'Machine quilting and long-arm sessions' },
      {
        p: `Free-motion and long-arm quilting ask you to watch the needle and the planned path at once, often for an hour or more. Your eyes follow a moving point, and blinking drops. Plan stops at the end of each row or section, look away and blink, and stretch your shoulders. If you’re renting time on a long-arm at a shop, build breaks into your booked hours rather than pushing through.`,
      },
      { h: 'Hand quilting, binding and holiday deadlines' },
      {
        p: `Hand quilting in a hoop or frame and hand-stitching binding are often evening jobs, done in a chair with a lamp, sometimes while watching television. Small stitches and dim light mean steady staring. Use a bright lamp aimed at the work, not into your eyes, and stop at the end of each length of thread to look up. Holiday gift quilts tend to pile up in December, which is when late nights at the frame and furnace heat combine. Starting gift projects earlier in the fall is the simplest fix. If you’re shopping for a quilter, see [Christmas gifts for a knitter or quilter](/guides/christmas-gifts-for-a-knitter-or-quilter).`,
      },
      { h: 'The sewing room itself' },
      {
        list: [
          `Run a humidifier during the heating season and clean it as directed.`,
          `Point heating vents away from the machine and the chair.`,
          `Use good overhead and task lighting so you don’t lean in.`,
          `Keep pattern instructions on a tablet at eye level, with the font large enough to read from your seat.`,
        ],
      },
      { h: 'Using Quell between quilting sessions' },
      {
        p: `Quell is designed to reinforce the tear film’s oil layer to help reduce moisture loss. The Drug Facts panel lists its Uses: {uses}. Directions: {directions}.`,
      },
      {
        p: `Clear lint and thread from your fingers before handling the bottle, and follow the panel: {tip}. The warning reads: {warnings}. Storage: {storage}. Keep the bottle away from the iron and a sunny windowsill. The label has no directions for contact lenses, children or use with other drops; ask an eye doctor or pharmacist about those. See the full panel on our [Drug Facts page](/drug-facts). Quell ships from Brentwood, Tennessee, to any US address, and you can [order from the home page](/#buy).`,
      },
      { h: 'When an eye needs attention' },
      {
        p: `A fiber that won’t blink out, a scratch from a thread end, or eye pain all need an eye doctor’s attention. For ongoing dryness, the label says: {stopUse} Our list of [eye symptoms that need a doctor](/guides/eye-symptoms-that-need-a-doctor) can help you decide how soon to call.`,
      },
    ],
    faq: [
      {
        q: 'Why do my eyes get dry when I quilt?',
        a: 'Cutting, piecing and quilting all hold your eyes on small, precise targets, which slows blinking. Lint from fabric and batting and dry winter air in the sewing room add to the gritty feeling.',
      },
      {
        q: 'Can quilting lint irritate your eyes?',
        a: 'Fine fibers from cotton fabric, batting and thread can float near your face and feel gritty on dry eyes. Brushing or vacuuming lint instead of blowing it, and cleaning trimmings as you go, cuts down on it.',
      },
      {
        q: 'How often should I take a break when machine quilting?',
        a: 'Stopping at the end of each row or section works well: look away from the needle, blink fully a few times and stretch your shoulders before you start the next pass.',
      },
    ],
  },
  {
    slug: 'dry-eyes-for-gis-and-mapping-analysts',
    title: 'Dry eyes for GIS and mapping analysts',
    description:
      'Dual monitors, dense map layers and satellite imagery keep GIS analysts staring for hours, and field days add sun and wind. How to keep dry eyes comfortable.',
    category: 'using',
    addedOn: '2026-12-03',
    body: [
      {
        p: `GIS and mapping analysts get dry eyes because the work alternates between two hard settings: office days spent digitizing and checking map layers across two monitors, and field days collecting data in sun and wind. Screen focus slows blinking, office air is heated or air-conditioned, and outdoor wind speeds evaporation. Pace your screen time, protect your eyes outside, and use a lubricating drop as its label directs.`,
      },
      { h: 'Office days: layers, imagery and two screens' },
      {
        p: `The tear film needs regular blinking to stay spread over the eye, and steady screen work cuts the blink rate. GIS work has some particular habits that make long screen sessions even more absorbing:`,
      },
      {
        list: [
          `Digitizing features by hand means zooming in and tracing edges of parcels, roads or streams vertex by vertex.`,
          `Satellite and aerial imagery is bright and detailed, and scanning it for change or features keeps your eyes fixed.`,
          `Busy map layouts with many layers and labels require close reading of small text and symbols.`,
          `Attribute tables and quality checks involve rows of numbers and codes on a second monitor.`,
          `Long geoprocessing runs encourage you to watch progress bars instead of looking away.`,
        ],
      },
      { h: 'Setting up dual monitors' },
      {
        p: `Most GIS workstations use two screens, often with the map on one and tables or tools on the other. Turning your head and eyes between them is fine; the trouble is when the main screen sits too high, which opens your eyes wider. Our guide to [dry eyes with multiple monitors](/guides/dry-eyes-with-multiple-monitors) covers layouts in detail. For mapping specifically:`,
      },
      {
        list: [
          `Center the map monitor in front of you and slightly below eye level; put the secondary screen at the same height.`,
          `Use a dark basemap or reduce brightness when working with bright imagery for hours.`,
          `Increase label and interface font size rather than leaning in.`,
          `Keep vents in the office aimed away from your face, especially in a heavily air-conditioned room.`,
        ],
      },
      { h: 'A blink routine for digitizing and QA' },
      {
        list: [
          `After finishing each feature or tile, look across the room and blink fully three or four times.`,
          `Use geoprocessing time as a break: look away from the screen until the tool finishes.`,
          `Every 20 minutes, look at something about 20 feet away for about 20 seconds.`,
          `Switch tasks during the day, from imagery review to report writing to meetings, so no single kind of staring runs for hours.`,
        ],
      },
      { h: 'Field days: wind, sun and a bright screen outside' },
      {
        p: `Collecting points with a GPS unit or a tablet, checking ground truth for an imagery classification, or walking a site for a utility survey all mean long stretches outdoors. Wind speeds evaporation from the eyes, sun makes you squint, and reading a data collector in bright light means turning the screen up and staring hard. The work overlaps with what [land surveyors](/guides/dry-eyes-for-land-surveyors) and [field geologists](/guides/dry-eyes-for-field-geologists) face. For field days:`,
      },
      {
        list: [
          `Wear wraparound sunglasses that block side wind; polarized lenses can make some screens hard to read, so test yours with your device before heading out.`,
          `Stand with your back to the wind while recording points.`,
          `Shade your data collector’s screen with your body or a hood rather than turning brightness all the way up.`,
          `Take short breaks in the vehicle out of the wind, and keep the dash vents off your face on the drive.`,
          `Carry your drops in an inside pocket; the label says: {storage}.`,
        ],
      },
      { h: 'Drone imagery and long review sessions' },
      {
        p: `If your team flies drones for mapping, the processing day afterward is another long screen session: reviewing hundreds of overlapping images and checking orthomosaics for gaps. Break processing into chunks, review at a reasonable zoom level and step away while products build. When you’re out flying, follow the same eye protection as any other field day.`,
      },
      { h: 'Deadlines and busy seasons' },
      {
        p: `Year-end reports, grant deadlines and project deliveries can stretch workdays. December adds a heated office and darker afternoons. During crunch periods, protect the basics: monitor height, vents away from your face, a humidifier at your desk if your workplace allows one, and regular look-away breaks. Our guide to [dry eyes in a heated office](/guides/dry-eyes-in-a-heated-office) has more on winter workplaces.`,
      },
      { h: 'Using Quell at work and in the field' },
      {
        p: `Quell is designed to reinforce the tear film’s oil layer to help reduce moisture loss. The Drug Facts panel lists its Uses as: {uses}. Directions: {directions}.`,
      },
      {
        p: `In the field, step out of the wind and wipe your hands clean first, then follow the panel: {tip}. The warning reads: {warnings}. The label has no directions for contact lenses, children or use with other drops; ask an eye doctor or pharmacist about those. See the full panel on our [Drug Facts page](/drug-facts). Quell ships from Brentwood, Tennessee, to any US address, including an office, for {shipping}, or free at {freeBottles} or more bottles. [Order from the home page](/#buy).`,
      },
      { h: 'When to see an eye doctor' },
      {
        p: `If dryness keeps coming back after office days, if dust blew into your eye in the field and you still feel it, or if your vision changes, see an eye doctor. The label says: {stopUse} Our list of [eye symptoms that need a doctor](/guides/eye-symptoms-that-need-a-doctor) can help you decide how soon.`,
      },
    ],
    faq: [
      {
        q: 'Why do GIS analysts get dry eyes?',
        a: 'Digitizing, scanning imagery and checking attribute tables keep your eyes fixed on screens, which slows blinking. Field days add wind and sun, which speed evaporation from the tear film.',
      },
      {
        q: 'How should I set up dual monitors for GIS work to reduce dry eyes?',
        a: 'Put the main map monitor directly in front of you and slightly below eye level, with the secondary screen at the same height. Raise font sizes rather than leaning in, and keep vents off your face.',
      },
      {
        q: 'How do I protect my eyes doing GIS fieldwork?',
        a: 'Wear wraparound sunglasses that block side wind, stand with your back to the wind while recording, and shade your data collector instead of turning its brightness all the way up.',
      },
    ],
  },
]
