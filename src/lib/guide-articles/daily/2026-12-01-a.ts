import type { Guide } from '@/lib/guide-types'
export const DAILY_20261201_A: Guide[] = [
  /*
   * Sources fetched 2026-12-01 for dry-eye-relief-tooele-ut:
   * - NOAA Regional Climate Centers ACIS (data.rcc-acis.org), 1991-2020 monthly normals,
   *   raw JSON saved at .daily-job/acis1201/USC00428771.json
   *   (TOOELE, UT, elev 4944 ft: highs Jan 38.7, Feb 44.3, Mar 54.0, Jun 82.0, Jul 91.4,
   *   Aug 89.6, Sep 79.1, Oct 64.1, Nov 49.3, Dec 38.5 F; lows Jan 20.6, Feb 24.3,
   *   Mar 32.0, Jul 64.1, Aug 62.6, Nov 29.2, Dec 20.6 F; precip May 2.35 and Apr 2.34
   *   highest, Jun 1.05, Jul 0.80, Aug 0.68 lowest; sum of months 18.44 in;
   *   snowfall Jan 14.0, Feb 14.6, Mar 11.1, Apr 5.9, May 0.4, Oct 1.9, Nov 10.2,
   *   Dec 17.2 in, Jun-Sep 0.0; sum 75.3 in)
   * No humidity figure in the source, so none is given. No landmark claims beyond
   * general geography (Tooele Valley, Oquirrh Mountains to the east).
   * Neighbors read first: Spanish Fork (2026-11-30-a), Provo, Salt Lake City. This one
   * is built on the Tooele station only, with the commute and the valley wind.
   */
  {
    slug: 'dry-eye-relief-tooele-ut',
    title: 'Dry eye relief in Tooele, Utah',
    description:
      'Tooele gets about 75 inches of snow, yet August brings under an inch of rain. What NOAA’s normals mean for dry eyes in each season, and what helps.',
    category: 'local',
    addedOn: '2026-12-01',
    body: [
      {
        p: `Dry eye relief in Tooele comes down to handling two dry seasons. NOAA’s normals for the town’s station show July and August with less than an inch of rain each and highs near 90°F, then about 75 inches of snow and a furnace that runs from fall into spring. Keep vents off your face, blink fully at screens, and use a lubricating drop as its label directs. Finding the cause of lasting dryness is an eye doctor’s job.`,
      },
      { h: 'Tooele’s weather in NOAA’s numbers' },
      {
        p: `The weather station named for the town, TOOELE, sits at about 4,944 feet. Its 1991–2020 climate normals, from NOAA’s Regional Climate Centers, describe a high, dry valley town with a real winter:`,
      },
      {
        list: [
          `About 18.4 inches of precipitation in a normal year, counting melted snow.`,
          `August is the driest month at 0.68 inches, with July at 0.80 and June at 1.05.`,
          `May (2.35 inches) and April (2.34) are the wettest months.`,
          `Snowfall adds up to about 75 inches, led by December (17.2), February (14.6) and January (14.0).`,
          `July’s normal high is 91.4°F and its normal low 64.1°F.`,
          `January’s normal high is 38.7°F and its normal low 20.6°F. December is nearly identical at 38.5 and 20.6.`,
        ],
      },
      {
        p: `The station doesn’t publish a humidity figure, so there isn’t one here. The rain gauge tells enough of the story: in three summer months the town gets about two and a half inches combined.`,
      },
      { h: 'Summer: heat, sun and a quiet rain gauge' },
      {
        p: `From late June through August, Tooele afternoons are hot and the air rarely gets a soaking. The eye’s tear film is a thin coat of oil over water over mucus, and the oil on top is what slows evaporation. Warm, dry, moving air works against that layer, so eyes that start the day comfortable can feel scratchy by late afternoon, especially after time outdoors.`,
      },
      {
        list: [
          `Do yard work, hikes and outdoor projects in the cooler morning hours.`,
          `Wear wraparound sunglasses outside. On the valley floor, they block blowing dust as well as glare.`,
          `Point a swamp cooler or air conditioner’s airflow across the room, not at the chair or couch you use most.`,
          `Keep a water bottle at your desk; a glass of water is also a cue to look up and blink.`,
        ],
      },
      { h: 'Winter on the valley floor' },
      {
        p: `Normal lows stay below freezing from November through February, and March only reaches 32.0°F. For roughly five months the furnace does most of the work, and heated winter air is dry air. Cold air from outside carries little water, and warming it inside without adding any leaves rooms feeling parched even while the yard is buried under a December storm.`,
      },
      {
        list: [
          `Close or redirect the floor register nearest your bed, desk or favorite chair.`,
          `Run a clean humidifier in the bedroom, cleaned the way its manual says.`,
          `Turn a space heater toward your feet rather than your face.`,
          `Lower the thermostat a degree or two at night; a slightly cooler bedroom tends to feel less dry.`,
        ],
      },
      {
        p: `Snow brings its own trouble once the clouds clear. Seventeen inches in a normal December means plenty of bright, white ground, and squinting into that glare while shoveling a driveway is tiring for dry eyes. Sunglasses help on the shovel as much as on the road.`,
      },
      { h: 'The commute and the car' },
      {
        p: `A lot of Tooele’s day happens behind a windshield, whether that’s a drive up the valley toward the Salt Lake area or errands across town. A car heater is a small, fast furnace aimed at the front seats. In winter the defroster pushes warm, dry air up the glass and back toward the driver’s face. Once the windshield is clear, move the airflow to the floor and angle the dash vents toward your chest. In summer, do the same with the air conditioning. On a long drive, a stop at a gas station is a good moment to close your eyes for a few seconds.`,
      },
      { h: 'Spring and fall in Tooele' },
      {
        p: `April and May bring the most moisture of the year, and nights finally warm past freezing, so many people feel some relief in spring. The wind can still pick up across the valley, though, and spring cleanup throws dust into the air. Fall runs the other way: October’s normal high is a pleasant 64.1°F, but November’s normal low drops to 29.2°F and 10.2 inches of snow arrive in a normal November. That’s usually when the furnace comes back on for the season, and when people start noticing dry eyes again.`,
      },
      { h: 'What 4,944 feet adds' },
      {
        p: `Altitude matters for dry eyes because sunlight is stronger and evaporation is quicker the higher you go. Tooele sits well above many of the places visitors come from. Our guide to [dry air, wind and altitude](/guides/dry-air-wind-and-altitude) explains why high, dry towns are hard on the eye’s surface and which habits help most.`,
      },
      { h: 'Quell’s label, as printed' },
      {
        p: `Quell is a preservative-free lubricating eye drop designed to reinforce the tear film’s oil layer to help reduce moisture loss. Its Drug Facts panel lists the Uses as {uses}. The Directions read: {directions}. And the panel asks for one habit every time: {tip}.`,
      },
      {
        p: `The label carries this warning: {warnings}. Storage matters in a town where a parked car can sit near 90°F in July and near 20°F on a January night. The label’s storage line reads: {storage}. Carry the bottle in a bag that comes inside with you rather than leaving it in the glove box. The full panel is on our [Drug Facts page](/drug-facts).`,
      },
      { h: 'Getting help for dry eyes in Tooele: a drop or a doctor?' },
      {
        p: `A lubricating drop is for everyday dryness from air, wind and screens. Finding out why your eyes stay dry, and deciding what to do about it, belongs to an eye doctor who can examine them. If dryness keeps coming back each winter or each summer, that pattern is worth describing at your next appointment. The label is direct about when to stop: {stopUse}`,
      },
      {
        p: `If something gets into your eye, such as grit from a windy day or a splash of windshield washer fluid, a lubricating drop isn’t the answer: rinse as the product’s own label directs and get medical help. Our list of [eye symptoms that need a doctor](/guides/eye-symptoms-that-need-a-doctor) covers the ones not to wait on, and the [dry eye self-check](/self-check) helps you put what you feel into words. It’s not a diagnosis.`,
      },
      { h: 'Ordering Quell to Tooele' },
      {
        p: `Quell ships from Brentwood, Tennessee, to Tooele and every other US address. You can check out as a guest, standard shipping is {shipping}, and orders of {freeBottles} or more bottles ship free. A tracking email follows once the package leaves, but no delivery date is promised, so reorder before you’re down to the last few drops. If you change your mind, unopened bottles can be refunded within {returnDays} days of delivery without sending them back. See the [Tooele page](/eye-drops/tooele-ut) and the [Utah page](/eye-drops/state/utah), or order from the [home page](/#buy).`,
      },
    ],
    faq: [
      {
        q: 'How much snow does Tooele, Utah get?',
        a: `NOAA’s 1991–2020 normals for the TOOELE station add up to about 75 inches of snow in a normal year. December is the snowiest month at 17.2 inches, followed by February at 14.6 and January at 14.0.`,
      },
      {
        q: 'What is the driest month in Tooele?',
        a: `August, with 0.68 inches of precipitation in NOAA’s normals for the TOOELE station. July (0.80 inches) and June (1.05) are close behind, which makes summer the town’s dry season.`,
      },
      {
        q: 'How cold does Tooele get in winter?',
        a: `In NOAA’s 1991–2020 normals, both December and January have a normal low of 20.6°F and highs in the upper 30s. Normal lows stay below freezing from November through February.`,
      },
      {
        q: 'Can I get Quell eye drops delivered in Tooele?',
        a: `Yes. Quell ships from Brentwood, Tennessee, to Tooele and anywhere else in the US, with guest checkout and a tracking email once it ships. No delivery date is promised, so order before you run low.`,
      },
    ],
  },
  /*
   * Sources fetched 2026-12-01 for dry-eye-relief-middletown-ny:
   * - NOAA Regional Climate Centers ACIS (data.rcc-acis.org), 1991-2020 monthly normals,
   *   raw JSON saved at .daily-job/acis1201/USC00305310.json
   *   (MIDDLETOWN 2 NW, NY, elev 700 ft: highs Jan 34.1, Feb 37.4, Mar 46.8, Apr 59.6,
   *   Jun 78.0, Jul 82.4, Aug 80.6, Oct 62.3, Nov 50.0, Dec 38.7 F; lows Jan 17.8,
   *   Feb 18.0, Mar 25.6, Jul 62.2, Nov 32.8, Dec 24.1 F; precip Jun 4.62 highest,
   *   Oct 4.55, Aug 4.49, Feb 2.09 lowest, Jan 2.59; sum of months 44.40 in.
   *   Snowfall normals missing (M) for every month, so nothing numeric about snow.)
   * No humidity figure in the source. No landmark claims; Orange County only.
   * Neighbors read first: Poughkeepsie, White Plains, Binghamton. This one is built on
   * the wet-year, dry-house contrast and the Middletown station only.
   */
  {
    slug: 'dry-eye-relief-middletown-ny',
    title: 'Dry eye relief in Middletown, New York',
    description:
      'Middletown gets about 44 inches of rain a year, yet eyes still feel dry indoors. What NOAA’s normals say about the season and what tends to help.',
    category: 'local',
    addedOn: '2026-12-01',
    body: [
      {
        p: `Dry eye relief in Middletown is mostly about the indoors. NOAA’s normals show about 44 inches of precipitation spread across the year, so the outdoor air is rarely parched; the dryness comes from furnace heat in a winter with January lows near 18°F, and from air conditioning and screens the rest of the year. Steer vents away from your face, take blink breaks, and use a lubricating drop as its label directs. An eye doctor can find the cause.`,
      },
      { h: 'Middletown’s climate in NOAA’s numbers' },
      {
        p: `The station used here is MIDDLETOWN 2 NW, in Orange County at about 700 feet. Its 1991–2020 normals, from NOAA’s Regional Climate Centers, show a four-season town where water is rarely scarce:`,
      },
      {
        list: [
          `About 44.4 inches of precipitation in a normal year.`,
          `June is the wettest month at 4.62 inches, with October (4.55) and August (4.49) close behind.`,
          `February is the driest at 2.09 inches, and January brings 2.59.`,
          `January’s normal high is 34.1°F and its normal low 17.8°F. February’s low is about the same, at 18.0°F.`,
          `December averages a high of 38.7°F and a low of 24.1°F.`,
          `July peaks at a normal high of 82.4°F, with a low of 62.2°F.`,
        ],
      },
      {
        p: `The station’s snowfall normals aren’t available, so this guide doesn’t give a snow total. Humidity isn’t part of the source either.`,
      },
      { h: 'Why eyes feel dry in a wet place' },
      {
        p: `A town with more than 40 inches of rain a year can still be a dry place for your eyes, because most people spend most of their hours inside. The tear film has an oil layer on top, a watery middle and a mucus layer against the eye, and it holds up worst in heated, moving air. In winter, cold outdoor air carries little water. Once the furnace warms it, its relative humidity falls sharply, so a living room in January can be far drier than the slushy street outside.`,
      },
      { h: 'The cold months: December through March' },
      {
        p: `Normal lows sit below freezing from December through March, and November’s normal low is just above it at 32.8°F. That’s a long heating season, and February brings the least precipitation of the year on top of it. A few habits make the house easier on the eyes:`,
      },
      {
        list: [
          `Move or close the register or baseboard heat closest to your pillow.`,
          `Put a humidifier in the bedroom and clean it as the maker directs.`,
          `Keep a space heater on the floor, aimed at your legs.`,
          `Take the phone out of bed; reading a bright screen in the dark is a reliable way to stop blinking.`,
          `Crack a window for a few minutes while cooking, rather than standing over a hot oven in a closed kitchen.`,
        ],
      },
      { h: 'Summer: humid outside, air-conditioned inside' },
      {
        p: `July’s normal high of 82.4°F and a wet June and August make Middletown summers feel heavy outdoors. The dry-eye trouble shifts inside again, this time to air conditioning, which removes moisture as it cools. A window unit aimed at the couch, or a car vent blowing on your face at a red light, does more harm than the weather itself. Angle the airflow toward your chest or the ceiling, and give your eyes a break when you come inside from the heat.`,
      },
      { h: 'Commuting and long drives' },
      {
        p: `Many people in Orange County spend real time in the car, whether that’s a drive to work, a run to the train or a trip to see family. Car heaters and air conditioners blow straight at the front seats, and highway driving means long stretches of staring ahead without blinking much. A few changes help: switch the heat to the floor once the windshield clears, keep the dash vents angled away from your eyes, and use rest stops to close your eyes for a moment. On a dark winter commute, oncoming headlights add glare; clean glasses and a clean windshield cut down on it.`,
      },
      { h: 'Screens at work and school' },
      {
        p: `Whether it’s a laptop at an office, homework at the kitchen table or a long shift on a register screen, people blink less while focusing. Every 20 minutes or so, look at something across the room for 20 seconds and blink fully a few times. Lower the monitor slightly, enlarge text, and keep a heater or fan from blowing on your face. Our guide to [dry eyes in a heated office](/guides/dry-eyes-in-a-heated-office) has more ideas for the workday.`,
      },
      { h: 'What the Quell label says' },
      {
        p: `Quell is a preservative-free lubricating drop designed to reinforce the tear film’s oil layer to help reduce moisture loss. The Drug Facts panel gives its Uses as {uses}. Directions: {directions}. And before each use: {tip}.`,
      },
      {
        p: `One caution appears on the panel: {warnings}. Its storage line reads: {storage}. A Middletown car can get very hot in July and very cold in January, so keep the bottle in your coat or bag rather than in the cup holder. The whole panel is on our [Drug Facts page](/drug-facts).`,
      },
      { h: 'Where to get help for dry eyes in Middletown' },
      {
        p: `A drop and a few household changes are for everyday dryness. Working out why your eyes stay dry, and choosing what to do about it, belongs to an eye doctor who can examine them. If dryness keeps returning every heating season, note when it’s worst and bring that to the appointment. The Quell label is plain about when to stop: {stopUse}`,
      },
      {
        p: `Pain, a sudden change in vision, or something stuck in the eye are reasons to get seen promptly. Our list of [eye symptoms that need a doctor](/guides/eye-symptoms-that-need-a-doctor) covers the ones not to wait on. The [dry eye self-check](/self-check) helps you sort out what you’re feeling before a visit; it’s not a diagnosis.`,
      },
      { h: 'Ordering Quell to Middletown' },
      {
        p: `Quell ships from Brentwood, Tennessee, to Middletown and every other address in the United States. Checkout works as a guest, shipping is {shipping}, and {freeBottles} or more bottles ship free. You’ll get a tracking email once the order ships; no delivery date is promised, so order before the bottle runs low. Unopened bottles can be refunded within {returnDays} days of delivery if you change your mind, with no need to send them back. Visit the [Middletown page](/eye-drops/middletown-ny), the [New York page](/eye-drops/state/new-york) or the [home page](/#buy) to order.`,
      },
    ],
    faq: [
      {
        q: 'How much rain does Middletown, NY get a year?',
        a: `About 44.4 inches in NOAA’s 1991–2020 normals for the MIDDLETOWN 2 NW station. It’s spread fairly evenly, with June the wettest month at 4.62 inches and February the driest at 2.09.`,
      },
      {
        q: 'How cold does it get in Middletown, New York in January?',
        a: `NOAA’s normals for the MIDDLETOWN 2 NW station give January a normal high of 34.1°F and a normal low of 17.8°F. Normal lows stay below freezing from December through March.`,
      },
      {
        q: 'Why are my eyes dry in winter in Orange County, NY?',
        a: `Mostly because of indoor heat. Cold air holds little water, and warming it inside lowers its relative humidity, so heated rooms dry the eyes even in a wet climate. Vents off your face and a clean bedroom humidifier help.`,
      },
      {
        q: 'Can I order Quell eye drops to Middletown, NY?',
        a: `Yes. Quell ships from Brentwood, Tennessee, to Middletown and anywhere else in the US. Checkout works as a guest, and a tracking email follows once it ships; no delivery date is promised.`,
      },
    ],
  },
  {
    slug: 'dry-eyes-while-snow-tubing',
    title: 'Dry eyes while snow tubing',
    description:
      'Fast runs into cold wind, bright snow and a hot lodge can leave eyes dry after snow tubing. What to wear, where to keep drops, and how to rest your eyes.',
    category: 'seasonal',
    addedOn: '2026-12-01',
    body: [
      {
        p: `Snow tubing dries the eyes because each run pushes cold wind into your face at speed, the snow throws glare back up at you, and the heated lodge afterward pulls more moisture away. Wear goggles or wraparound sunglasses, blink fully on the ride back up the hill, keep any eye drops in an inside pocket, and give your eyes a rest when you come in to warm up.`,
      },
      { h: 'What makes a tubing hill hard on your eyes' },
      {
        p: `The surface of the eye is covered by a thin tear film: oil on top, water in the middle, and mucus against the eye. Moving air thins that film by speeding up evaporation, and on a tube you make your own wind. A groomed tubing lane is built to be fast, and there’s no way to steer, slow down or turn your face away once you’re moving. Cold air holds little moisture, so the wind hitting your eyes is both quick and dry.`,
      },
      {
        p: `Then there’s the spin. Tubes rotate, so half the run you may be going down backward, with snow spray kicking into your face from the side of the lane. Riding in a linked chain with friends adds more spray and more bumps.`,
      },
      { h: 'Goggles, sunglasses or neither?' },
      {
        list: [
          `Goggles seal around the eyes and block wind from every side. They’re the strongest choice on a fast lane or a windy night session.`,
          `Wraparound sunglasses are lighter and fine on a sunny afternoon, especially for younger kids or anyone who finds goggles fussy.`,
          `Regular glasses help a little against the wind but leave the sides open. A pair of goggles made to fit over glasses solves that.`,
          `Nothing at all is how most people tube, and it’s why so many come back with watery, stinging eyes.`,
        ],
      },
      {
        p: `Goggles fog when you’re breathing hard on a walk back up or standing in line. Push them up onto your hat while you wait and pull them down just before you push off. If a tubing park uses a tow rope or moving carpet to bring riders back up, that ride is a calm moment to lower them again.`,
      },
      { h: 'Glare from the snow' },
      {
        p: `Fresh snow reflects sunlight from below as well as above, and a wide-open tubing hill on a clear afternoon can be bright enough to make everyone squint. Squinting narrows the eye and cuts down on full blinks, which leaves the tear film thinner. Tinted goggles or sunglasses ease the squint. Under the floodlights of a night session, glare is softer but the air is colder, so wind protection matters more than tint.`,
      },
      { h: 'Waiting in line at the top' },
      {
        p: `A busy tubing park often means time spent standing at the top of the lanes, where the wind is strongest and there’s nothing to block it. A few habits make the wait easier on your eyes:`,
      },
      {
        list: [
          `Turn your back to the wind while you wait.`,
          `Pull a hood or a scarf up to shield the side of your face.`,
          `Close your eyes gently for a few seconds, then blink fully a few times before your turn.`,
          `Don’t rub your eyes with snowy gloves.`,
        ],
      },
      { h: 'When snow gets in your eye' },
      {
        p: `A spray of snow in the eye is cold and startling, but usually melts within seconds. Blink and let it wash out. Take off your glove before touching your face, and use a clean, dry tissue around the eye rather than on it. If something still feels stuck, or your eye hurts or your vision isn’t clear after a few minutes, have it looked at by the first-aid staff or a doctor rather than pushing on.`,
      },
      { h: 'Where to keep eye drops on the hill' },
      {
        p: `Eye drops left in a car or in an outside jacket pocket on a cold day can get far colder than the label allows. Quell’s label gives the storage range as: {storage}. Keep the bottle in an inside pocket close to your body, or in a bag you bring into the lodge. If it does get very cold, let it come back to room temperature on its own before use.`,
      },
      {
        p: `Putting in a drop at the top of a windy hill, with gloves and goggles on, is awkward. It’s easier inside, with warm, clean hands. The label’s directions are {directions}, and it asks for one habit every time: {tip}. Our guide to [putting in eye drops with gloves on in the cold](/guides/putting-in-eye-drops-with-gloves-on-in-the-cold) covers the outdoor version if you need it.`,
      },
      { h: 'The heated lodge afterward' },
      {
        p: `After an hour or two outside, the lodge feels wonderful, but the warm, dry air inside is a second round for your eyes. Find a seat away from the heaters and the door that keeps letting in gusts. Hot chocolate is fine; phone scrolling to share videos from the hill is where the blinking stops. Put the phone down for a few minutes and let your eyes adjust. The same goes for the drive home: aim the car heater at the floor once the windshield is clear.`,
      },
      { h: 'Tubing with kids' },
      {
        p: `Children ride tubes too, and many tubing parks set height or age rules for that reason. Quell’s label gives no directions for children, so ask your child’s eye doctor or pharmacist before using any eye drop on them. Goggles, sunglasses and a scarf pulled up against the wind are simple things you can do for kids on the hill.`,
      },
      { h: 'What Quell is and when to see a doctor' },
      {
        p: `Quell is a preservative-free lubricating eye drop designed to reinforce the tear film’s oil layer to help reduce moisture loss. Its label lists the Uses as {uses}. It also carries this caution: {warnings}. The full panel is on the [Drug Facts page](/drug-facts), and you can order from the [home page](/#buy).`,
      },
      {
        p: `If your eyes stay irritated for days after a tubing trip, or you have pain or vision changes, see an eye doctor. Quell’s label lists when to stop: {stopUse}`,
      },
      {
        p: `For other cold-weather days on the snow, see [dry eyes when sledding](/guides/dry-eyes-when-sledding) and [how to protect your eyes from cold wind](/guides/how-to-protect-your-eyes-from-cold-wind).`,
      },
    ],
    faq: [
      {
        q: 'Why do my eyes water and sting after snow tubing?',
        a: `Each run blows cold, dry air into your face, which thins the tear film and can trigger a burst of watery tears. Bright snow and snow spray add to it. Goggles or wraparound sunglasses cut down on the wind.`,
      },
      {
        q: 'Should you wear goggles when snow tubing?',
        a: `Goggles are a good idea on a fast lane or a windy day, because they block wind and snow spray from every side. Wraparound sunglasses help on a sunny afternoon. Push goggles up while you wait so they don’t fog.`,
      },
      {
        q: 'Where should I keep eye drops at a tubing park?',
        a: `In an inside pocket close to your body or in a bag that goes into the lodge, not in the car or an outer pocket. Quell’s label gives a storage range, and a freezing parking lot can fall outside it.`,
      },
      {
        q: 'What should I do if snow sprays into my eye on a tube run?',
        a: `Blink and let the snow melt and wash out, and don’t rub with a snowy glove. If something still feels stuck, or your eye hurts or your vision isn’t clear after a few minutes, get it checked.`,
      },
    ],
  },
  {
    slug: 'shipping-eye-drops-to-a-fire-station',
    title: 'Can I ship eye drops to a fire station?',
    description:
      'Yes, if the station accepts personal packages. How to write the address at checkout, what to ask your captain, and where to keep the bottle on shift.',
    category: 'shipping',
    addedOn: '2026-12-01',
    body: [
      {
        p: `Yes. Quell ships to any US street address you enter at checkout, and a fire station has one. Before you order, check that your department allows personal deliveries to the station, then put your own name on the order, the station’s street address in the address line, and something like the station number or your shift in the “Apt, suite” line. The tracking email tells you when it’s on its way.`,
      },
      { h: 'Why firefighters ship to the station' },
      {
        p: `Long shifts, often a full day or more, make home deliveries awkward. A package can sit on a porch through a hot afternoon or a freezing night while you’re on duty, and some days off are spent catching up on sleep. The station, on the other hand, usually has someone there around the clock. For many people on shift work, that makes it the most dependable place to receive a small box.`,
      },
      { h: 'Ask about the station’s package rules first' },
      {
        p: `Fire departments handle personal mail and packages in different ways. Some are relaxed about it; others ask crews to keep personal deliveries to a minimum, route them through a headquarters building, or not use a station address at all. Quell has no way to know your department’s policy. A quick question to your captain or officer before you order saves an awkward conversation later. Things worth asking:`,
      },
      {
        list: [
          `Are personal packages allowed at the station, or only at a headquarters or administration building?`,
          `Who brings packages in from the apparatus bay door or front step?`,
          `Is there a shelf, mailbox or locker where personal deliveries go?`,
          `Should packages be addressed to a particular shift?`,
        ],
      },
      { h: 'How to write a fire station address at checkout' },
      {
        p: `Quell’s checkout asks for first name, last name, street address, an optional “Apt, suite” line, city, state, ZIP code and a phone number. There’s no separate field for a company or department name, so the address lines carry everything:`,
      },
      {
        list: [
          `First and last name: your own, so the crew knows who it belongs to.`,
          `Street address: the station’s actual street address, not a radio identifier or a map pin.`,
          `Apt, suite: the station number, and your shift if that’s how mail is sorted there (for example, “Station 3, B shift”).`,
          `City, state and ZIP: the station’s own, which may differ from the town the department is named for.`,
          `Phone: your cell, so a delivery driver can reach you rather than the station’s main line.`,
        ],
      },
      {
        p: `Double-check the number and street before you pay. A department with several stations can have addresses that look alike, and the package goes to whatever is typed. Our guide to [getting the shipping address right](/guides/getting-the-address-right) has more on spotting typos.`,
      },
      { h: 'Tracking the order while you’re on shift' },
      {
        p: `When the order ships from Brentwood, Tennessee, you’ll get an email with a tracking link. Quell doesn’t promise a delivery date, so that link is the way to know roughly when to expect it. If the tracking shows delivered and nobody has seen the box, check the bay, the front office and the kitchen before assuming it’s lost. You can look the order up on the [orders page](/orders) with your order number and email.`,
      },
      { h: 'Keeping the bottle in the right temperature range' },
      {
        p: `Apparatus bays aren’t always heated or cooled like living quarters, and a cab parked in summer sun or a winter night gets hotter or colder than you’d think. Quell’s label gives the storage range as: {storage}. Once the box arrives, keep the bottle in your locker, bunk-room bag or another spot inside the living area rather than in a turnout coat pocket or on the dash of a rig.`,
      },
      { h: 'If the package arrives damaged or wrong' },
      {
        p: `If a bottle arrives damaged or leaking, the seal is broken or the order isn’t what you bought, Quell replaces it. Reach us at {phone}, {hours}, or through the [contact page](/about#contact) with your order number. A photo helps. And if you order and then decide you don’t need it, unopened bottles can be refunded within {returnDays} days of delivery without sending them back.`,
      },
      { h: 'Using Quell at the station' },
      {
        p: `Quell is a preservative-free lubricating drop designed to reinforce the tear film’s oil layer to help reduce moisture loss. The label lists the Uses as {uses}. Directions: {directions}. It also asks you to follow one habit each time: {tip}.`,
      },
      {
        p: `Long shifts in dry station air, heat on calls, wind on the road and late nights with screens can all leave eyes feeling dry. Our guide to [dry eyes for firefighters](/guides/dry-eyes-for-firefighters) covers those situations. If smoke, debris or a chemical gets into your eye, follow your department’s first-aid and eye-protection rules and get medical care; that’s not a job for a lubricating drop. The label is clear on when to stop: {stopUse}`,
      },
      { h: 'Ordering for a crew or as a gift' },
      {
        p: `If you’re a family member sending a bottle to someone at the station, put their name on the shipping address, not yours, and check with them about station rules first. Orders of {freeBottles} or more bottles ship free; below that, shipping is {shipping}. Checkout works as a guest, and you can order from the [home page](/#buy).`,
      },
    ],
    faq: [
      {
        q: 'Can I have packages delivered to the fire station I work at?',
        a: `That depends on your department’s rules, so ask your captain or officer first. If personal deliveries are allowed, Quell will ship to the station’s street address like any other US address.`,
      },
      {
        q: 'How do I address a package to a fire station?',
        a: `Put your own name, the station’s street address, and the station number or your shift in the “Apt, suite” line, then the station’s city, state and ZIP. Add your cell phone number so a driver can reach you.`,
      },
      {
        q: 'Can I keep eye drops in my turnout gear?',
        a: `It’s better not to. Gear and apparatus can get much hotter or colder than room temperature, and Quell’s label gives a storage range. Keep the bottle in your locker or a bag in the living quarters.`,
      },
      {
        q: 'Can I send eye drops to my husband at the fire station?',
        a: `Yes, if his department allows personal packages at the station. Put his name and the station’s address on the order, add his station or shift in the second address line, and let him know to watch for it.`,
      },
    ],
  },
  {
    slug: 'shipping-eye-drops-to-a-hunting-camp',
    title: 'Can I ship eye drops to a hunting camp?',
    description:
      'Many hunting camps have no street delivery. Where to send eye drops instead, how to plan around no set delivery date, and how to keep the bottle warm enough.',
    category: 'shipping',
    addedOn: '2026-12-01',
    body: [
      {
        p: `You can if the camp has a street address with a ZIP code that receives deliveries. Many don’t: a lease on a logging road or a tent camp in a national forest usually has no delivery at all. In that case, ship to your home or another address that gets packages before you leave, and carry the bottle in. Quell doesn’t promise a delivery date, so order well ahead of opening day.`,
      },
      { h: 'Does your hunting camp get deliveries?' },
      {
        p: `Quell ships to street addresses within the United States, and the checkout needs a street address, city, state, ZIP code and phone number. A permanent camp with a mailbox on a county road may be fine. A few clues that a camp probably won’t receive a package:`,
      },
      {
        list: [
          `Directions to it are given as “turn at the gate past the second creek” rather than as a house number.`,
          `It’s reached by a seasonal road, a private two-track or a locked gate.`,
          `Mail for the property goes to the owner’s home or a post office box in town.`,
          `Your phone has no signal there, so a delivery driver couldn’t call you either.`,
        ],
      },
      {
        p: `If any of those fit, plan on picking up the bottle somewhere else first. Our guide to [eye drops delivered to a rural address](/guides/eye-drops-delivered-to-a-rural-address) covers house numbers, long driveways and rural routes in more detail.`,
      },
      { h: 'Where to send eye drops instead' },
      {
        list: [
          `Your home, ordered early enough to arrive before you pack the truck.`,
          `A hunting partner’s home on the way to camp, with their permission and your name in the address.`,
          `A lodge or outfitter that accepts guest packages, if they confirm it first. Ask them how to address it and whether they’ll hold it until you arrive.`,
          `A relative’s home in the nearest town, if you pass through it on the drive in.`,
        ],
      },
      {
        p: `Whatever you choose, put your own name on the order so whoever receives it knows who it’s for. If you’re using someone else’s address, our guide to [shipping eye drops in care of someone else](/guides/shipping-eye-drops-in-care-of-someone-else) shows how to write it.`,
      },
      { h: 'Order early: no delivery date is promised' },
      {
        p: `Quell ships from Brentwood, Tennessee, and a tracking email follows once the order leaves, but there’s no promised arrival date. For a trip set around opening day, the safest plan is to order a couple of weeks ahead, then check the tracking link once or twice. If the bottle arrives before you leave, you’re set. If you usually run out partway through a season, ordering an extra bottle along with the first one avoids a scramble.`,
      },
      { h: 'Keeping eye drops in the right range at camp' },
      {
        p: `Hunting season and deer camp often mean freezing mornings, a wood stove at night and a truck parked outside for days. Quell’s label states its storage range as: {storage}. A bottle tossed in the glove box or an outer coat pocket can easily fall outside that range on a November night.`,
      },
      {
        list: [
          `Keep the bottle in an inside jacket pocket while you’re out in the stand.`,
          `At night, put it in your duffel or a kit bag inside the cabin or tent, not in the truck.`,
          `Don’t set it on a shelf next to the stove or a lantern.`,
          `If it gets very cold anyway, let it warm up to room temperature on its own before using it.`,
        ],
      },
      { h: 'Why eyes dry out on a hunting trip' },
      {
        p: `Hours of glassing a field or staring at a tree line cut down on blinking, cold wind in a stand pulls moisture from the eye, and a wood-stove cabin at night is dry air on top of smoke. The tear film has an oil layer that slows evaporation; long stares and moving air both wear on it. Glasses or shooting glasses block wind, and closing your eyes for a few seconds between scans of the field gives them a break. Our guide to [dry eyes on a hunting trip](/guides/dry-eyes-on-a-hunting-trip) goes through the whole day.`,
      },
      { h: 'Using Quell at camp' },
      {
        p: `Quell is a preservative-free lubricating eye drop designed to reinforce the tear film’s oil layer to help reduce moisture loss. Its label lists the Uses as {uses}. The directions read: {directions}. Washing hands with soap isn’t always easy at camp, so be extra careful with the label’s habit: {tip}.`,
      },
      {
        p: `The label also carries this caution: {warnings}. If something gets into your eye, such as a twig, sawdust or powder residue, a lubricating drop isn’t the answer: get it rinsed out and seen by a doctor. Quell’s label says: {stopUse}`,
      },
      { h: 'If something goes wrong with the order' },
      {
        p: `If a package arrives damaged, with a broken seal or with the wrong contents, we replace it. Call {phone}, {hours}, or use the [contact page](/about#contact) with your order number. Unopened bottles can be refunded within {returnDays} days of delivery if your plans change, with no need to send them back. You can order from the [home page](/#buy).`,
      },
    ],
    faq: [
      {
        q: 'Can you get packages delivered to a hunting lease?',
        a: `Only if the property has a street address with a ZIP code that the delivering carrier serves. Many leases and backcountry camps don’t, so ship to your home or a nearby address and bring the package with you.`,
      },
      {
        q: 'How early should I order eye drops before hunting season?',
        a: `Quell doesn’t promise a delivery date, so order a couple of weeks before you leave and watch the tracking email. Ordering an extra bottle at the same time saves a scramble later in the season.`,
      },
      {
        q: 'Can I leave eye drops in my truck at deer camp?',
        a: `It’s better to keep them in your coat or a bag inside the cabin or tent. A truck parked outside on a cold night can fall below the storage range printed on Quell’s label.`,
      },
      {
        q: 'Can I ship eye drops to an outfitter or hunting lodge?',
        a: `Yes, if the lodge has a deliverable street address and agrees to hold packages for guests. Ask them first how to address it, and put your own name on the order.`,
      },
    ],
  },
  /*
   * ordering-eye-drops-during-an-airport-layover: swapped in for the assigned
   * "ordering-eye-drops-on-christmas-day", which already exists as
   * can-i-order-eye-drops-on-christmas-day (2026-11-27).
   * TSA 3-1-1 liquids rule (3.4 oz / 100 mL per container, one quart-size bag) as
   * already stated in 2026-11-20-d and -e.
   */
  {
    slug: 'ordering-eye-drops-during-an-airport-layover',
    title: 'Ordering eye drops during an airport layover',
    description:
      'Ran low on eye drops mid-trip? You can order Quell from your phone at the gate. What to enter, where to ship it, and what to do until you get home.',
    category: 'ordering',
    addedOn: '2026-12-01',
    body: [
      {
        p: `Yes, you can order eye drops from your phone during a layover. Quell’s checkout works as a guest in a mobile browser, takes a few minutes, and ships to any US address you enter, usually your home so the box is there when you get back. No delivery date is promised, so it won’t reach you mid-trip. Use cellular data rather than open airport Wi-Fi if you can.`,
      },
      { h: 'Why a layover is a good time to reorder' },
      {
        p: `A long wait at the gate is often when people notice the bottle in their bag is almost empty. Dry cabin air, a heated terminal and hours of reading a phone all pull moisture from the eyes, and a near-empty bottle feels smaller when you have a connecting flight ahead. Ordering then means one less errand once you’re home, and the confirmation email is a reminder you already took care of it.`,
      },
      { h: 'How to order from your phone at the gate' },
      {
        list: [
          `Open the [Quell home page](/#buy) in your phone’s browser and choose a quantity.`,
          `Go to the cart and check out as a guest. No account or password is needed.`,
          `Enter your email, name, the US street address you want it sent to, and a phone number.`,
          `Card details go into the payment provider’s own page, not Quell’s form.`,
          `Watch for the order confirmation email before you board.`,
        ],
      },
      {
        p: `If boarding is called mid-checkout, nothing is charged until you submit the order. Our guide to [ordering eye drops on your phone](/guides/ordering-eye-drops-on-your-phone) covers autofill and small-screen typing in more detail.`,
      },
      { h: 'Airport Wi-Fi or cellular data?' },
      {
        p: `Open airport networks are shared with thousands of strangers. Quell’s pages load over an encrypted connection, but a fake hotspot with an official-sounding name is a common trick in busy terminals. Using your phone’s cellular data for checkout avoids that question entirely. If you have to use Wi-Fi, choose the network the airport itself names on its signs. [Is it safe to order eye drops on public Wi-Fi?](/guides/is-it-safe-to-order-eye-drops-on-public-wifi) explains the risks and the habits that help.`,
      },
      { h: 'Where to ship it' },
      {
        p: `Quell ships within the United States only, so the address has to be a US one wherever you happen to be changing planes. For most travelers, home is the obvious choice: the box can wait there while you finish the trip. A few other options:`,
      },
      {
        list: [
          `A workplace address, if your employer accepts personal packages and you’re heading straight back to the office.`,
          `A relative’s home, if you’re traveling to stay with them for a few weeks. Put your own name on the order.`,
          `A neighbor’s address, if your building leaves packages outside and you’ll be away a while.`,
        ],
      },
      {
        p: `Shipping it to a hotel you’ll leave in two days rarely works, because Quell doesn’t promise a delivery date and the package may arrive after you check out.`,
      },
      { h: 'What it costs and what to expect' },
      {
        p: `Shipping is {shipping}, and orders of {freeBottles} or more bottles ship free. There are no promo codes to hunt for at the gate and no subscription to sign up for. When the order leaves Brentwood, Tennessee, a tracking email follows. Quell also sends one reminder email later on, timed for when a bottle might be running low; it’s the only reorder email you’ll get.`,
      },
      { h: 'Getting through the rest of the trip' },
      {
        p: `If there’s still some left in the bottle, it can travel with you. TSA’s liquids rule for carry-on bags allows containers of 3.4 ounces (100 milliliters) or less, packed together in one quart-size bag, and a Quell bottle holds {size}. Our guide on whether [eye drops are TSA compliant](/guides/are-eye-drops-tsa-compliant) covers the security line.`,
      },
      {
        list: [
          `On board, close the overhead air vent or turn it away from your face.`,
          `Set the phone down for part of the flight and close your eyes for a few minutes.`,
          `Drink water through the trip.`,
          `Keep the bottle in your personal item, not a checked bag, so it stays with you and out of the cold hold.`,
        ],
      },
      {
        p: `If you’re facing a long wait between flights, [dry eyes on a long airport layover](/guides/dry-eyes-on-a-long-airport-layover) has ideas for the terminal itself.`,
      },
      { h: 'What the label asks of every bottle' },
      {
        p: `Quell is a preservative-free lubricating eye drop designed to reinforce the tear film’s oil layer to help reduce moisture loss. Its label lists the Uses as {uses}. The directions read: {directions}. A tray table and a terminal bench aren’t clean surfaces, so the label’s tip matters on travel days: {tip}. Its caution reads: {warnings}. The full panel is on the [Drug Facts page](/drug-facts).`,
      },
      { h: 'If plans change after you order' },
      {
        p: `If you get home and decide you don’t need the new bottles after all, unopened bottles can be refunded within {returnDays} days of delivery, with no need to send them back. If the box arrives damaged or the order is wrong, Quell replaces it. Call {phone}, {hours}, or reach us through the [contact page](/about#contact), with your order number handy.`,
      },
    ],
    faq: [
      {
        q: 'Can I order eye drops from the airport?',
        a: `Yes. Quell’s checkout works in a phone browser as a guest, so you can order from the gate and have the bottle shipped to your home or any other US address.`,
      },
      {
        q: 'Will eye drops I order on a layover reach me before my next flight?',
        a: `No. Quell doesn’t promise a delivery date, so order to an address where the package can wait for you, such as home, and use what you have left in the meantime.`,
      },
      {
        q: 'Is it OK to use airport Wi-Fi to buy eye drops?',
        a: `Cellular data is the more cautious choice, because fake hotspots are common in busy terminals. If you use Wi-Fi, pick the network the airport names on its own signs.`,
      },
      {
        q: 'Can I ship eye drops to my home while I’m traveling abroad?',
        a: `Yes, as long as the shipping address is in the United States. Quell ships only to US addresses, so where you place the order from doesn’t change where it can go.`,
      },
    ],
  },
  /*
   * signing-in-to-quell-with-an-emailed-code: swapped in for the assigned
   * "using-an-hsa-for-eye-drops-after-you-retire", which is already answered by
   * can-i-use-my-hsa-after-65-for-eye-drops and by the Medicare guide's FAQ
   * "Can I use my HSA after I go on Medicare?".
   * Facts from the code, 2026-12-01: AuthForm.tsx links "Email me a code instead"
   * beside "Forgot your password?"; CodeSignInForm.tsx: "We’ll email you a code
   * instead of asking for your password. Codes go to accounts that have placed an
   * order.", 6-digit code, "Send another code", "Sign in with your password instead";
   * lib/signin-code.ts: code lives ten minutes, five wrong guesses burn it, per-inbox
   * cap (number not stated); account page lists "Your orders".
   */
  {
    slug: 'signing-in-to-quell-with-an-emailed-code',
    title: 'Can I sign in to Quell without a password?',
    description:
      'Yes: Quell can email a 6-digit sign-in code to accounts that have placed an order. How it works, how long a code lasts, and when you don’t need to sign in.',
    category: 'ordering',
    addedOn: '2026-12-01',
    body: [
      {
        p: `Yes. On Quell’s sign-in page, choose “Email me a code instead,” enter the email on your account, and Quell sends a 6-digit code that works for ten minutes. Codes go only to accounts that have placed an order. And for buying eye drops you don’t need to sign in at all: checkout works as a guest, and you can look up an order with its number and email.`,
      },
      { h: 'Do I need an account to buy eye drops?' },
      {
        p: `No. Most people who order Quell never create one. Guest checkout asks for your email, name, shipping address and phone number, and that’s it. After you order, you can check on it from the [orders page](/orders) with your order number and the email you used. An account is a convenience for people who like to see their orders listed in one place. Our guide on [whether you need an account to order](/guides/do-i-need-an-account-to-order) covers the difference.`,
      },
      { h: 'How to sign in with an emailed code' },
      {
        list: [
          `Go to the sign-in page and pick “Email me a code instead,” next to “Forgot your password?”.`,
          `Type the email address on your account.`,
          `Complete the quick check that you’re a person, if the page shows one, and choose “Email me a code.”`,
          `Open the email and type the 6-digit code into the box on the sign-in page.`,
          `Choose “Sign in,” and you’ll land on your account page with your orders listed.`,
        ],
      },
      {
        p: `If you’d rather use your password after all, the code page has a “Sign in with your password instead” link at the bottom.`,
      },
      { h: 'How long does a Quell sign-in code last?' },
      {
        p: `Ten minutes from when it’s sent. After that it stops working and you’ll need a new one. Each code also allows only a handful of wrong tries; after five incorrect entries it can’t be used, and you request another. That’s deliberate: a six-digit number is short, so it only stays secure if it expires quickly and can’t be guessed over and over.`,
      },
      { h: 'Why didn’t my sign-in code arrive?' },
      {
        p: `A few things to check, in order:`,
      },
      {
        list: [
          `Spam, junk and promotions folders. Mail from a store you’ve rarely heard from sometimes lands there first.`,
          `The address you typed. A small typo sends the request to an inbox that doesn’t match any account.`,
          `Whether that email has placed an order. Codes go only to accounts with an order on them.`,
          `Time. Give it a couple of minutes, then use “Send another code” on the same page.`,
        ],
      },
      {
        p: `There’s also a limit on how many codes one inbox can receive in a day, so tapping “Send another code” over and over won’t help. If you’re stuck, sign in with your password or use the [orders page](/orders), which doesn’t need an account. Our guide to [the address Quell emails come from](/guides/what-email-address-do-quell-emails-come-from) can help you search your inbox.`,
      },
      { h: 'Why only accounts that have ordered?' },
      {
        p: `Sending sign-in emails to any address typed into a form would let anyone fill strangers’ inboxes with codes they never asked for. Limiting codes to accounts that have bought something keeps them going to real customers. It’s the same reason a sign-in code or reset email you didn’t ask for is worth a second look. If one shows up, don’t share the code with anyone; [what to do about a reset email you didn’t request](/guides/quell-password-reset-email-you-didnt-request) walks through it.`,
      },
      { h: 'Keeping a sign-in code private' },
      {
        list: [
          `Don’t read a code aloud or forward it to anyone who calls, texts or emails asking for it.`,
          `Type the code only into the sign-in page on Quell’s own site, reached by typing the address yourself.`,
          `If a code arrives that you didn’t request, ignore it. It expires on its own in ten minutes.`,
        ],
      },
      { h: 'What you can do once you’re signed in' },
      {
        p: `The account page lists your orders with their status. From there, reordering is the same as any other purchase: pick a quantity on the [home page](/#buy), check the cart and pay. Shipping is {shipping}, or free on {freeBottles} or more bottles, and there are no promo codes or subscriptions to manage. If you change your mind about an order, unopened bottles can be refunded within {returnDays} days of delivery without sending them back. [How to reorder Quell](/guides/how-to-reorder-quell) covers the rest.`,
      },
      { h: 'Questions about an order' },
      {
        p: `For anything about an order, call {phone}, {hours}, or reach us through the [contact page](/about#contact). Have the order number from your confirmation email ready. Questions about using the drops themselves start with the label’s [Drug Facts](/drug-facts), and anything about your eyes belongs with your eye doctor or pharmacist.`,
      },
    ],
    faq: [
      {
        q: 'How do I get a sign-in code from Quell?',
        a: `On the sign-in page, choose “Email me a code instead,” enter the email on your account, and request a code. It arrives as a 6-digit number by email. Codes go only to accounts that have placed an order.`,
      },
      {
        q: 'How long is a Quell sign-in code good for?',
        a: `Ten minutes. After that, or after five wrong tries, it stops working and you can request another from the same page.`,
      },
      {
        q: 'Why can’t I get a sign-in code for my Quell account?',
        a: `Check spam folders and the spelling of your email first. Codes go only to accounts that have placed an order, and there’s a daily limit on how many one inbox can receive. You can still sign in with your password.`,
      },
      {
        q: 'Do I have to sign in to check my eye drop order?',
        a: `No. The orders page looks up an order with its order number and the email used at checkout, with no account needed.`,
      },
    ],
  },
  /*
   * dry-eyes-for-maple-syrup-makers: swapped in for the assigned
   * "dry-eyes-for-airport-deicing-crews", which is already covered by
   * dry-eyes-for-airport-ground-crews (incl. its FAQ "What should I do if de-icing
   * fluid gets in my eyes?"). A first swap, dry-eyes-for-chimney-sweeps, collided
   * with writer B's file the same day, so it was replaced with this one.
   */
  {
    slug: 'dry-eyes-for-maple-syrup-makers',
    title: 'Dry eyes for maple syrup makers',
    description:
      'Cold woods, snow glare, wood smoke and long nights over the evaporator can leave sugarmakers’ eyes dry. Habits for the woods and the sugarhouse.',
    category: 'using',
    addedOn: '2026-12-01',
    body: [
      {
        p: `Maple syrup makers get dry eyes from a season that swings between extremes: cold wind and bright snow while tapping and checking lines in the woods, then heat, wood smoke and long hours staring at the evaporator pan in the sugarhouse. Wear glasses or sunglasses in the woods, keep your face out of the smoke, rest your eyes between draw-offs, and use a lubricating drop as its label directs, with clean hands.`,
      },
      { h: 'Why sugaring season is hard on the eyes' },
      {
        p: `Sap runs when nights freeze and days thaw, so the work happens in late winter and early spring, when the air outside is cold and dry. The tear film on each eye has an oil layer on top that slows evaporation, a watery middle and a mucus layer against the eye. Cold wind thins it, smoke irritates it, and long, focused stares at a pan or a hydrometer cut down on blinking. A sugarmaker’s day hits all three.`,
      },
      { h: 'In the sugarbush: tapping and checking lines' },
      {
        p: `Tapping trees, walking tubing lines to find leaks and hauling buckets all happen in snowy woods, often on windy hillsides. Snow on the ground bounces sunlight back up, and a clear late-winter day can be glaring. A few habits help out there:`,
      },
      {
        list: [
          `Wear sunglasses or safety glasses with side shields; they cut glare and block both wind and twigs.`,
          `Turn your back to the wind when you stop to work on a line.`,
          `Watch for branches at eye level when you’re looking down at the snow or the tubing.`,
          `Blink fully a few times when you stop between trees, especially after a long stare up a trunk.`,
        ],
      },
      { h: 'In the sugarhouse: steam, heat and smoke' },
      {
        p: `Boiling is where the long hours pile up. A wood-fired arch throws heat at the face every time the firebox door opens, and a gust of smoke can roll out when you stoke it. The evaporator sends up clouds of steam that feel moist on the skin, but stepping from that steam into cold night air outside the door is a sharp change for the eyes. And watching the pan for the moment to draw off syrup means a lot of steady staring.`,
      },
      {
        list: [
          `Stand to the side, not in front, when you open the firebox door, and let the first rush of heat and smoke pass.`,
          `Keep vents and stack drafts working so smoke goes up rather than into the room.`,
          `Step away from the pan for a minute between draw-offs, look across the room, and blink.`,
          `Use a work light aimed at the pan, not at your eyes, during night boils.`,
        ],
      },
      { h: 'Hot syrup and eye protection' },
      {
        p: `Finished syrup boils at a higher temperature than water, and a splash near the face is a burn risk. Follow the safety guidance for your equipment and any eye-protection rules where you work, which may mean safety glasses at the finishing pan and the filter press. If hot syrup, ash, a splinter or a cleaning solution gets into your eye, follow first-aid steps for the situation and get medical care. A lubricating drop is for use in the eyes for everyday dryness; it isn’t a rinse or a first-aid product.`,
      },
      { h: 'Late nights and tired eyes' },
      {
        p: `When the sap is running hard, boils can go late into the night and start again early. Short sleep on its own can leave eyes feeling gritty the next morning. Trading off the night shift at the pan with someone else, if you can, gives your eyes a break. At home, keep the bedroom heat off your face and the phone out of bed, so your eyes get a full rest before the next run.`,
      },
      { h: 'Putting in drops at the sugarhouse' },
      {
        p: `Sticky hands and a dusty, smoky room aren’t ideal for eye drops. Pick a clean moment: after washing up, before heading out to the woods or once the fire is banked. Then:`,
      },
      {
        list: [
          `Wash your hands with soap and warm water; syrup residue is sticky and hard to see.`,
          `Step out of the smoke and steam, into the house or a clean truck cab.`,
          `Follow the label’s directions: {directions}.`,
          `Keep the tip clean, as the label asks: {tip}.`,
        ],
      },
      { h: 'Where to keep the bottle during the season' },
      {
        p: `Sugaring season puts a lot of temperature swings in one place: a sugarhouse can be hot near the arch and freezing by the door after the fire is out, and a truck parked in the woods gets cold at night. Quell’s label gives the storage range as: {storage}. Keep the bottle in an inside pocket or a bag in the house, not on a shelf beside the evaporator or in the truck’s door pocket.`,
      },
      { h: 'What Quell is' },
      {
        p: `Quell is a preservative-free lubricating eye drop designed to reinforce the tear film’s oil layer to help reduce moisture loss. Its label lists the Uses as {uses}. It carries one caution: {warnings}. The full panel is on our [Drug Facts page](/drug-facts). Shipping is {shipping}, or free on {freeBottles} or more bottles, and you can order from the [home page](/#buy). A rural sugarhouse address works if it gets deliveries; our guide to [eye drops delivered to a rural address](/guides/eye-drops-delivered-to-a-rural-address) covers the details.`,
      },
      { h: 'When to see an eye doctor' },
      {
        p: `If dryness lingers after the season ends, or keeps coming back each spring, an eye doctor can examine your eyes and work out why. Pain, blurred vision or something that feels stuck needs attention sooner. The label lists when to stop: {stopUse}`,
      },
      {
        p: `For the rest of the year, our guides to [dry eyes from a wood stove](/guides/dry-eyes-from-a-wood-stove) and [how to protect your eyes from cold wind](/guides/how-to-protect-your-eyes-from-cold-wind) cover the same two forces in everyday life.`,
      },
    ],
    faq: [
      {
        q: 'Why do my eyes burn in the sugarhouse?',
        a: `Wood smoke from the arch, waves of heat when the firebox door opens, and long stares at the boiling pan all irritate or dry the eyes. Standing to the side when stoking and stepping away between draw-offs can help.`,
      },
      {
        q: 'Should I wear safety glasses when boiling maple syrup?',
        a: `Follow the safety guidance for your equipment. Syrup boils hotter than water, so many sugarmakers wear safety glasses at the finishing pan. If anything splashes into your eye, use first aid and get medical care.`,
      },
      {
        q: 'Why do my eyes get dry tapping maple trees?',
        a: `Tapping happens in cold, often windy woods, with snow reflecting sunlight back up at you. Cold, moving air thins the tear film, and glare makes you squint. Sunglasses or safety glasses with side shields help.`,
      },
      {
        q: 'Where should I keep eye drops during sugaring season?',
        a: `In an inside pocket or a bag kept in the house. A sugarhouse can be hot near the arch and freezing after the fire is out, and Quell’s label gives a storage range to stay within.`,
      },
    ],
  },
  /*
   * putting-in-eye-drops-in-a-moving-car: swapped in for the assigned
   * "can-you-use-eye-drops-after-your-eyes-are-dilated", already answered by the
   * FAQ "Can I use my eye drops after my eyes are dilated?" in
   * using-eye-drops-before-an-eye-exam.
   */
  {
    slug: 'putting-in-eye-drops-in-a-moving-car',
    title: 'Can you put in eye drops in a moving car?',
    description:
      'As a passenger, yes, with a little care. Drivers should pull over first. How to steady your hand on a bumpy road and keep the bottle tip clean on the go.',
    category: 'using',
    addedOn: '2026-12-01',
    body: [
      {
        p: `A passenger can put in eye drops in a moving car, but it’s easier on a smooth, straight stretch, with your head tipped back against the headrest and your hand braced on your cheek. If you’re driving, pull over and park first: a drop blurs vision for a moment and both hands come off the wheel. Follow the label’s directions, and keep the tip from touching anything.`,
      },
      { h: 'Why your eyes dry out on the road' },
      {
        p: `A car is a small room with strong fans. In winter the heater and defroster push warm, dry air toward the front seats; in summer the air conditioning removes moisture as it cools. Watching the road, a map or a phone cuts down on blinking. Together, those thin the tear film, the coat of oil, water and mucus that keeps the eye’s surface comfortable. On a long drive, many people notice their eyes feel scratchy within the first hour.`,
      },
      { h: 'If you’re the driver: pull over first' },
      {
        p: `Putting in a drop takes both hands and leaves your vision briefly blurry, and even a few seconds of that is too long at highway speed. Wait for a rest stop, a parking lot or a safe place to pull fully off the road, then put the car in park. If your eyes are bothering you enough to need a drop right now, that’s a sign a short break would help anyway. Close your eyes for a minute after the drop, then blink a few times before pulling back out.`,
      },
      { h: 'How to put in eye drops as a passenger' },
      {
        list: [
          `Clean your hands first. A hand wipe or sanitizer that has fully dried is better than nothing in the car.`,
          `Wait for a smooth, straight stretch of road. Avoid curves, rough pavement and stop-and-go traffic.`,
          `Lean your head back against the headrest so it can’t bounce.`,
          `Rest the heel of the hand holding the bottle on your cheek or forehead. If the car hits a bump, your hand moves with your head instead of toward your eye.`,
          `Pull your lower lid down gently with the other hand and look up.`,
          `Follow the label’s directions: {directions}.`,
          `Close your eyes for a moment and let the drop spread before looking at a screen again.`,
        ],
      },
      {
        p: `If you miss, don’t chase it with a second drop right away while the car is moving. Wait for a better stretch. Our guide to [eye drops with shaky hands](/guides/eye-drops-with-shaky-hands) has more bracing ideas that work in a bumpy seat too.`,
      },
      { h: 'Keeping the tip clean in a car' },
      {
        p: `Cars aren’t clean places: cup holders, door pockets and seats collect crumbs and dust. The label puts it simply: {tip}. Hold the cap in your hand or set it on a clean napkin rather than on the console, and recap the bottle as soon as you’re done. If the tip brushes your eyelid or skin, the label’s instruction still applies, so don’t try to wipe it clean on your sleeve.`,
      },
      { h: 'Can you put in eye drops at a red light?' },
      {
        p: `It’s not a good idea for the driver. A light can change while your head is tipped back and your vision is blurry, and traffic behind you won’t wait. Most red lights are too short for the drop and the moment of closed eyes afterward. A gas station, a rest area or your destination’s parking lot gives you time to do it calmly.`,
      },
      { h: 'Lying back in the passenger seat' },
      {
        p: `Some people find it easier to recline the passenger seat partway, which steadies the head and makes looking up more natural. If that works for you, recline only when it’s safe and the seat belt still fits correctly across your body. Our guide on [whether it’s easier to put drops in lying down](/guides/is-it-better-to-put-eye-drops-in-lying-down) compares positions.`,
      },
      { h: 'Making the drive easier on your eyes' },
      {
        list: [
          `Aim the dash vents at your chest or the windshield, not your face.`,
          `Use the floor setting for heat once the windshield is clear.`,
          `Wear sunglasses against low winter sun and snow glare.`,
          `As a passenger, look up from your phone and out at the horizon now and then.`,
          `Stop every couple of hours so the driver can rest their eyes too.`,
        ],
      },
      {
        p: `[Why do my eyes feel dry in the car?](/guides/why-do-my-eyes-feel-dry-in-the-car) goes deeper into vent settings, and [eye drops for a winter road trip](/guides/eye-drops-for-a-winter-road-trip) covers packing for a long drive.`,
      },
      { h: 'Where to keep the bottle on a trip' },
      {
        p: `Glove boxes and dashboards swing from hot to cold with the weather. Quell’s storage line reads: {storage}. Keep the bottle in a bag or coat pocket that comes inside with you at each stop rather than leaving it in a parked car.`,
      },
      { h: 'About Quell' },
      {
        p: `Quell is a lubricating eye drop without preservatives, designed to reinforce the tear film’s oil layer to help reduce moisture loss. The label names its Uses: {uses}. The panel also lists this caution: {warnings}. You’ll find every line of the panel on the [Drug Facts page](/drug-facts), and bottles are on the [home page](/#buy).`,
      },
      {
        p: `If your eyes hurt or your vision changes, stop and have them checked rather than pushing on with the drive. The label lists when to stop: {stopUse}`,
      },
    ],
    faq: [
      {
        q: 'Can a passenger put in eye drops while the car is moving?',
        a: `Yes, with some care. Wait for a smooth, straight stretch, lean your head against the headrest and brace your hand on your cheek. The driver is a different story: pull over and park first.`,
      },
      {
        q: 'How do you put eye drops in on a bumpy road?',
        a: `Lean your head against the headrest and rest the hand holding the bottle on your cheek, so it moves with your head. Wait for a smoother stretch if you can, and don’t let the tip touch anything.`,
      },
      {
        q: 'Can I use eye drops at a red light?',
        a: `It’s better not to if you’re driving. A light can change while your eyes are closed or blurry. Wait for a parking lot, a gas station or a rest area.`,
      },
      {
        q: 'Where should I keep eye drops on a road trip?',
        a: `In a bag or coat pocket that comes inside with you at each stop. Glove boxes and dashboards get too hot or cold for the storage range printed on Quell’s label.`,
      },
    ],
  },
  /*
   * why-do-my-eyes-feel-dry-in-the-grocery-store: swapped in for the assigned
   * "why-are-my-eyes-still-dry-after-using-eye-drops", which already exists as
   * why-do-my-eyes-still-feel-dry-after-eye-drops.
   */
  {
    slug: 'why-do-my-eyes-feel-dry-in-the-grocery-store',
    title: 'Why do my eyes feel dry in the grocery store?',
    description:
      'Freezer aisles, bright lights, strong air vents and small print all dry the eyes while you shop. Why it happens, and what helps on the next grocery run.',
    category: 'choosing',
    addedOn: '2026-12-01',
    body: [
      {
        p: `Grocery stores dry the eyes because they combine cold, moving air from open freezer and dairy cases, strong overhead vents, bright lighting and a lot of squinting at small print on labels and price tags. Each of those either speeds up evaporation or cuts down on blinking. Shopping with a list, blinking fully as you move between aisles, and pausing away from the cold cases usually helps.`,
      },
      { h: 'Cold air from the open cases' },
      {
        p: `Open refrigerated cases for milk, meat and produce keep food cold with a steady curtain of chilled air that spills into the aisle. Freezer doors release a cold, very dry blast every time someone opens them. Cold air holds little moisture, and moving air pulls water from the tear film faster. Lingering in front of the yogurt or the frozen vegetables while comparing options is a few minutes of cold breeze straight on the face.`,
      },
      { h: 'Ceiling vents and the front entrance' },
      {
        p: `Large stores move a lot of air to keep temperatures steady, and in winter that air is heated and dry. Near the entrance, automatic doors let in gusts of cold outside air, and some stores run a heater or air curtain over the doorway. Checkout lanes are often right in that zone, so the wait in line can be the driest part of the trip.`,
      },
      { h: 'Bright lights and small print' },
      {
        p: `Store lighting is designed to make products look appealing, which means it’s bright and even. Reading ingredient lists, unit prices on shelf tags and expiration dates involves close focus, and people blink less while they concentrate. A long session comparing labels can leave eyes tired and scratchy. If you wear reading glasses, bringing them makes small print easier and cuts down on squinting. Many people also use a phone list or coupon app in the store, which adds more screen time to the trip.`,
      },
      { h: 'Why it’s worse in winter' },
      {
        p: `Winter stacks up: you arrive with eyes already dried by a heated car and a cold parking lot, walk through a blast of door heat, then spend half an hour near open coolers. Holiday shopping adds crowds and longer lines. If your eyes feel fine at home but always bother you on grocery runs between November and March, the store’s air is a likely reason. Our guide to [dry eyes from cold air](/guides/dry-eyes-from-cold-air) explains the winter side.`,
      },
      { h: 'What helps on your next grocery run' },
      {
        list: [
          `Shop with a list, so less time goes to standing at the cold cases deciding.`,
          `Get frozen and refrigerated items last, so you spend less time in cold air.`,
          `Step back from an open freezer door while you read the label, or take the item out and read it at the cart.`,
          `Blink fully a few times each time you turn into a new aisle.`,
          `Wear glasses if you have them; they block some of the moving air.`,
          `Turn the car vents away from your face on the drive there and back.`,
          `Shop at a quieter time when lines and waits are shorter.`,
        ],
      },
      { h: 'Do you need eye drops for shopping trips?' },
      {
        p: `Many people manage store dryness with the habits above. Others like to use a lubricating eye drop as directed and keep a bottle in their bag for long errand days. If you’re weighing whether a drop makes sense, the right one is a lubricating drop whose label covers dryness and irritation from wind and dry air. Quell is a preservative-free lubricating drop designed to reinforce the tear film’s oil layer to help reduce moisture loss, and its label lists the Uses as {uses}.`,
      },
      {
        p: `The label directions read: {directions}. If you use it while out, wait until you can clean your hands, such as in the car before driving off, and follow the label’s tip: {tip}. It also carries this caution: {warnings}. [How do I know which eye drops to use?](/guides/how-do-i-know-which-eye-drops-to-use) walks through what to look for on any label.`,
      },
      { h: 'Working in a grocery store' },
      {
        p: `If your eyes feel dry because you spend whole shifts in the store, the same factors apply, only for eight hours instead of thirty minutes. Cashiers sit near the doors and stare at a scanner screen; stockers work in and out of walk-in coolers and freezers; deli and bakery staff stand near ovens and slicers. Our guide to [dry eyes for grocery cashiers](/guides/dry-eyes-for-grocery-cashiers) has ideas for the register.`,
      },
      { h: 'Keeping a bottle in your bag' },
      {
        p: `A purse or tote that goes from a warm house to a cold car to a heated store is usually fine, but a bottle left in a car in summer heat or a winter freeze may not be. The label gives the storage range as: {storage}. Keep it with you rather than in the glove box.`,
      },
      { h: 'When it isn’t just the store' },
      {
        p: `If your eyes stay dry after you’re home again, feel dry in every setting, or you have pain or changes in vision, an eye doctor is the person to see. They can look at your eyes and figure out what’s going on. The Quell label is clear about when to stop and ask a doctor: {stopUse}`,
      },
      {
        p: `Our [dry eye self-check](/self-check) can help you describe what you’re noticing before an appointment; it’s not a diagnosis. You can read the full [Drug Facts](/drug-facts) panel or order from the [home page](/#buy).`,
      },
    ],
    faq: [
      {
        q: 'Why do my eyes burn in the freezer aisle?',
        a: `Freezer doors and open cases release cold, very dry air that pulls moisture from the eye’s surface. Stepping back from the door to read labels and grabbing frozen items last can help.`,
      },
      {
        q: 'Why do my eyes get tired when I go shopping?',
        a: `Reading small labels and price tags under bright lights takes close focus, and people blink less while they concentrate. Moving air from vents and cold cases adds to it.`,
      },
      {
        q: 'Can store lighting make your eyes feel dry?',
        a: `Bright lighting can make you squint, which narrows the eye and reduces full blinks. Glasses for small print and regular full blinks as you shop make it easier.`,
      },
      {
        q: 'Should I keep eye drops in my purse for errands?',
        a: `Many people do. A bag that stays with you keeps the bottle closer to room temperature than a car would, and Quell’s label gives the storage range to follow.`,
      },
    ],
  },
]
