import type { Guide } from '@/lib/guide-types'
export const DAILY_20261130_B: Guide[] = [
  /*
   * Sources fetched 2026-11-30 for dry-eye-relief-plainfield-nj:
   * - NOAA Regional Climate Centers ACIS, 1991-2020 monthly normals for
   *   PLAINFIELD (USC00287079), saved at .daily-job/acis1130/USC00287079.json
   *   (elev 78 ft; rows month, normal max F, precip in, normal min F, snow in):
   *   Jan 40.7/3.79/23.8/5.1, Feb 44.2/3.14/25.7/8.3, Mar 52.9/4.27/32.1/5.3,
   *   Apr 65.7/3.60/41.7/0.1, May 74.9/4.01/51.3/0.0, Jun 83.7/4.33/60.3/0.0,
   *   Jul 88.1/5.34/66.0/0.0, Aug 86.0/3.99/64.0/0.0, Sep 79.4/4.27/57.5/0.0,
   *   Oct 66.3/4.31/45.7/0.0, Nov 55.7/3.48/35.9/0.2, Dec 45.7/4.19/29.4/2.4.
   *   Sums computed here: precip 48.72 in, snow 21.4 in.
   * - https://njtransit.com/station/netherwood-station (Netherwood station,
   *   "South and Belvidere Ave., Plainfield, NJ", Raritan Valley Line).
   * Station not in relhum23.txt or wndspd23.txt: no humidity or wind numbers.
   */
  {
    slug: 'dry-eye-relief-plainfield-nj',
    title: 'Dry eye relief in Plainfield, New Jersey',
    description:
      'Plainfield averages about 48.7 inches of rain and snow a year, yet February is its driest month. NOAA’s numbers and everyday dry eye relief.',
    category: 'local',
    addedOn: '2026-11-30',
    body: [
      {
        p: `Dry eye relief in Plainfield comes down to heated winter rooms and cold platform wind, not a dry landscape. NOAA’s 1991–2020 normals for the Plainfield station show about 48.7 inches of precipitation a year, yet February, the snowiest month, is also the driest. Keep heat vents off your face, blink fully at screens, use a lubricating drop exactly as its label directs, and see an eye doctor for pain, vision changes or dryness that keeps returning.`,
      },
      { h: 'Plainfield’s weather station and its numbers' },
      {
        p: `NOAA’s 1991–2020 climate normals for the Plainfield station, as served through NOAA’s Regional Climate Centers (the same data behind the National Weather Service’s NOWData pages), describe a town at about 80 feet above sea level where water arrives every month of the year:`,
      },
      {
        list: [
          `About 48.7 inches of precipitation in a normal year, with no month below 3.1 inches.`,
          `July is the wettest month at 5.34 inches. February is the driest at 3.14.`,
          `Normal snowfall adds up to about 21.4 inches, led by February at 8.3, then March at 5.3 and January at 5.1.`,
          `January’s normal high is 40.7°F and its normal low 23.8°F. July runs from a 66.0°F low to an 88.1°F high.`,
          `Normal lows sit below freezing in December, January and February.`,
        ],
      },
      {
        p: `Those numbers rule out the obvious explanation. Plainfield isn’t a dry place on paper, so when your eyes sting here, look at the air you actually spend the day in: a heated living room, a train car, an office, a car with the fan on high.`,
      },
      { h: 'Why are my eyes dry in Plainfield in February?' },
      {
        p: `February is the month where the station’s numbers line up against your eyes. It brings the most snow of the year and the least precipitation, and its normal low of 25.7°F keeps boilers and furnaces cycling for most of the day. Cold outdoor air holds very little water. Warm it to 68°F indoors without adding moisture and its relative humidity drops sharply, which is why a house can feel parched while snow still covers the yard. Snow days add hours at a laptop or phone, and staring at a screen slows blinking, so the tear film has longer to thin between blinks.`,
      },
      {
        list: [
          `Run a bedroom humidifier through the heating months and clean it the way its maker says.`,
          `Move your reading chair or desk so no register or radiator blows warm air across your face.`,
          `Lower the thermostat a few degrees at night; cooler air leaves the room a little less dry.`,
          `Every 20 minutes at a screen, look across the room for a moment and blink slowly, all the way closed.`,
        ],
      },
      { h: 'Platform waits and train commutes' },
      {
        p: `NJ Transit lists its Netherwood station, at South and Belvidere Avenues, as a Plainfield stop on the Raritan Valley Line. A winter commute from here swings between extremes: an open platform in a January wind at about 24°F, then a heated car, then a heated office, and back again after dark. Wind speeds evaporation from the eye’s surface, and the warm, dry car air finishes the job while you read your phone with half-blinks.`,
      },
      {
        list: [
          `Wait on the side of the shelter that blocks the wind, and turn your face away from gusts when a train pulls in.`,
          `Glasses or sunglasses act as a small windbreak on the walk to the station.`,
          `On the train, put the phone down for a few stops and look out the window at something far off.`,
          `Keep the bottle in an inside pocket so it stays close to body temperature on the platform.`,
        ],
      },
      { h: 'Shoveling and the walk to the car' },
      {
        p: `About 21 inches of snow a season means mornings with a shovel. Cold wind on wet eyes can make them water, which feels odd when the complaint is dryness, but watery eyes in wind are common when the tear film is irritated. Bright, low winter sun off fresh snow adds glare that makes you squint. Sunglasses help with both. Then the car: the defroster pushes hot, dry air up the windshield and often into your face, so angle the side vents toward the glass or your feet once the windshield clears.`,
      },
      {
        p: `If a chip of ice, grit from a salted sidewalk or a splash of slush gets in your eye and won’t rinse out with your own tears, don’t rub it and don’t reach for drops. An eye doctor or urgent care should look at it.`,
      },
      { h: 'Summer: the wettest month, the coldest offices' },
      {
        p: `July is both the hottest month at the Plainfield station, with a normal high of 88.1°F, and the wettest, at 5.34 inches. Outdoors in July is rarely the problem. Air conditioning is. An office or a car that cools and dries the air for eight hours, with a vent aimed at your desk, can leave eyes feeling gritty by late afternoon. Redirect the vent, take short breaks outside, and use the same screen habits you use in winter.`,
      },
      { h: 'What Quell’s label says' },
      {
        p: `Quell is a lubricating eye drop designed to reinforce the tear film’s oil layer to help reduce moisture loss. Its Drug Facts panel gives its Uses as: {uses}. The directions read: {directions}. Keep the dropper clean too: {tip}.`,
      },
      {
        p: `The panel’s caution reads: {warnings}. For storage it says: {storage}. A car left out until morning in a February driveway can drop below that range, and a July dashboard can climb past it, so carry the bottle with you rather than leaving it in the glove box. The whole panel is on our [Drug Facts page](/drug-facts).`,
      },
      { h: 'Ordering Quell to Plainfield' },
      {
        p: `We ship from Brentwood, Tennessee, to Plainfield and every other US address. Checkout works as a guest, shipping is {shipping}, and orders of {freeBottles} or more bottles ship free. You’ll get tracking by email, though no delivery date is promised, so order before the last bottle runs low. Unopened bottles can be refunded within {returnDays} days of delivery, and you don’t send them back. See the [Plainfield page](/eye-drops/plainfield-nj), the [New Jersey page](/eye-drops/state/new-jersey), or [order from the home page](/#buy).`,
      },
      { h: 'When to see an eye doctor' },
      {
        p: `The label is clear about when drops are no longer the answer. {stopUse} Dryness that keeps coming back every winter is also worth a visit, because an eye doctor can find the cause and decide what to do. Our guide to [eye symptoms that need a doctor](/guides/eye-symptoms-that-need-a-doctor) lists the signs, and [optometrist or ophthalmologist](/guides/optometrist-or-ophthalmologist) explains who does what.`,
      },
    ],
    faq: [
      {
        q: 'What is the driest month in Plainfield, New Jersey?',
        a: `February, at 3.14 inches of precipitation in NOAA’s 1991–2020 normals for the Plainfield station. It is also the snowiest month there, at about 8.3 inches.`,
      },
      {
        q: 'How much snow does Plainfield, NJ get in a year?',
        a: `About 21.4 inches in a normal season, adding up NOAA’s monthly normals for the Plainfield station. February leads with 8.3 inches, followed by March and January.`,
      },
      {
        q: 'Why do my eyes feel dry on a train platform in winter?',
        a: `Cold wind speeds evaporation from the surface of the eye, and the heated train car that follows is dry too. Standing out of the wind, wearing glasses and blinking fully on the ride all help.`,
      },
      {
        q: 'Can I order Quell to Plainfield, NJ?',
        a: `Yes. Quell ships from Brentwood, Tennessee, to any US address, including Plainfield, with guest checkout and tracking by email. Shipping is {shipping}, or free on {freeBottles} or more bottles.`,
      },
    ],
  },

  /*
   * Sources fetched 2026-11-30 for dry-eye-relief-bartlesville-ok:
   * - NOAA Regional Climate Centers ACIS, 1991-2020 monthly normals for
   *   BARTLESVILLE MUNICIPAL AP (USW00003959), saved at
   *   .daily-job/acis1130/USW00003959.json (elev 690 ft; rows month, normal
   *   max F, precip in, normal min F, snow in):
   *   Jan 47.1/1.53/22.3/1.9, Feb 52.4/1.88/26.4/1.6, Mar 62.0/3.00/35.4/1.5,
   *   Apr 71.0/4.29/45.1/0.0, May 78.8/5.68/55.3/0.0, Jun 87.5/5.29/64.6/0.0,
   *   Jul 92.7/3.65/68.5/0.0, Aug 92.2/3.39/66.4/0.0, Sep 84.2/3.43/57.7/0.0,
   *   Oct 72.7/3.63/45.3/0.0, Nov 60.3/2.36/34.1/0.2, Dec 49.2/2.12/25.3/3.0.
   *   Sums computed here: precip 40.25 in; Nov-Feb 7.89 in; May+Jun 10.97 in;
   *   snow 8.2 in.
   * - https://npgallery.nps.gov/AssetDetail/NRIS/74001670 (National Park
   *   Service record: Price Tower, Frank Lloyd Wright, 510 Dewey Ave.,
   *   Bartlesville, Washington County, Oklahoma).
   * Station not in relhum23.txt or wndspd23.txt: no humidity or wind numbers.
   */
  {
    slug: 'dry-eye-relief-bartlesville-ok',
    title: 'Dry eye relief in Bartlesville, Oklahoma',
    description:
      'Bartlesville’s January averages just 1.53 inches of precipitation and July highs reach 92.7°F. NOAA’s normals and dry eye relief for both seasons.',
    category: 'local',
    addedOn: '2026-11-30',
    body: [
      {
        p: `Dry eye relief in Bartlesville means planning for two hard stretches: a dry, heated winter and a long air-conditioned summer. NOAA’s 1991–2020 normals for Bartlesville Municipal Airport put January, the driest month, at 1.53 inches of precipitation with nights near 22°F, and July afternoons at 92.7°F. Keep furnace and car vents off your face, blink fully at screens, use a lubricating drop as its label directs, and see an eye doctor for pain or vision changes.`,
      },
      { h: 'What the airport normals show' },
      {
        p: `NOAA’s 1991–2020 climate normals for Bartlesville Municipal Airport, which sits at about 690 feet, show a year split into a dry cold half and a wet warm half:`,
      },
      {
        list: [
          `About 40.25 inches of precipitation in a normal year.`,
          `May is the wettest month at 5.68 inches, with June close behind at 5.29.`,
          `January is the driest at 1.53 inches, then February at 1.88 and December at 2.12.`,
          `November through February together average about 7.89 inches, less than May and June combined (about 10.97).`,
          `Normal snowfall is about 8.2 inches a season, with December the largest month at 3.0.`,
          `July and August highs average 92.7°F and 92.2°F, and September still reaches 84.2°F.`,
          `January’s normal low is 22.3°F.`,
        ],
      },
      { h: 'The dry half of the year' },
      {
        p: `From November into March, the airport records its smallest precipitation totals at the same time furnaces run hardest. That overlap is what most people in Bartlesville feel in their eyes. Cold air carries little moisture to begin with, and once a furnace warms it to room temperature the relative humidity inside falls further. Mornings are the sharpest: you wake after hours of heated air, with eyes that have been partly exposed to it if a ceiling fan or vent runs over the bed.`,
      },
      {
        list: [
          `Point floor registers and space heaters away from where you sit and sleep.`,
          `Turn the ceiling fan off in winter, or reverse it to its slow setting if you need it at all.`,
          `Try a humidifier in the bedroom and keep it clean as its instructions say.`,
          `Give your eyes a minute after waking before reading your phone: a few slow, full blinks first.`,
        ],
      },
      { h: 'Spring: the wet months and the yard' },
      {
        p: `April, May and June bring nearly 15.3 inches between them, the bulk of the year’s rain. Wet months still have dry afternoons, and they bring yard work: mowing, edging and blowing leaves stir up grass bits and fine dust right at eye level. Wear wraparound sunglasses or safety glasses for the mower and blower, and work with the breeze at your back so debris moves away from your face.`,
      },
      {
        p: `If grass, dirt or anything else gets into your eye and doesn’t wash out with your own tears, leave the drops in your pocket and don’t rub. An eye doctor or urgent care should check it. Garden or pool chemicals splashed into the eye are a call to Poison Control right away.`,
      },
      { h: 'Ninety-degree summers in the car and the office' },
      {
        p: `June averages 87.5°F at the airport, July 92.7°F, August 92.2°F, and September 84.2°F. That makes four months of steady air conditioning at home, at work and in the car. Air conditioning cools by pulling moisture out of the air and pushing it around, and a dash vent aimed at your face does more harm than the heat outside. A drive to Tulsa and back with the fan on high is a common way to end up with gritty eyes.`,
      },
      {
        list: [
          `Aim dash vents at your chest or the windshield, not your eyes.`,
          `Turn the fan down a notch once the cabin has cooled; less airflow across your face means less evaporation.`,
          `At the office, ask to have a ceiling diffuser redirected if it blows straight onto your desk.`,
          `Don’t leave eye drops in a parked car in July or August.`,
        ],
      },
      { h: 'Offices, screens and a famous tower' },
      {
        p: `Downtown Bartlesville has one office building with a national profile: Frank Lloyd Wright’s Price Tower on Dewey Avenue, which appears in the National Park Service’s historic property records. Whether you work in a tower like that, a plant office or at a kitchen table, the screen problem is the same. People blink less when they focus on a monitor, and many blinks only half close the lids, so the tear film thins faster in a room that is already heated or cooled. Set the screen slightly below eye level, take a short look-away break every 20 minutes, and finish each blink.`,
      },
      { h: 'What Quell’s label says' },
      {
        p: `Quell is a lubricating eye drop designed to reinforce the tear film’s oil layer to help reduce moisture loss. Its Drug Facts panel lists its Uses as: {uses}. Directions: {directions}. And one line on handling: {tip}.`,
      },
      {
        p: `The warnings section reads: {warnings}. The panel also says not to use it in one case: {doNotUse}. For storage: {storage}. A truck in an August parking lot or a January driveway can go outside that range, so keep the bottle indoors or with you. Read the full panel on the [Drug Facts page](/drug-facts).`,
      },
      { h: 'Ordering Quell to Bartlesville' },
      {
        p: `We ship from Brentwood, Tennessee, to Bartlesville and every other US address, from downtown to the rural routes outside town. Guest checkout is the default, shipping is {shipping}, and {freeBottles} or more bottles ship free. Tracking comes by email, but no delivery date is promised, so reorder before you’re down to the last few days. Unopened bottles can be refunded within {returnDays} days of delivery without sending them back. The [Bartlesville page](/eye-drops/bartlesville-ok) and the [Oklahoma page](/eye-drops/state/oklahoma) have local details, or [order from the home page](/#buy).`,
      },
      { h: 'Finding an eye doctor around Bartlesville' },
      {
        p: `A lubricating drop is for dryness, not for working out why it happens. {stopUse} If dry spells return every winter or every summer, book a visit with an optometrist or ophthalmologist; our guide to [choosing between them](/guides/optometrist-or-ophthalmologist) explains the difference. Bring the drops you use and a note of when your eyes feel worst, and ask what might be behind the pattern. Finding the cause and deciding what to do belong to them. The [eye symptoms that need a doctor](/guides/eye-symptoms-that-need-a-doctor) guide lists signs that shouldn’t wait.`,
      },
    ],
    faq: [
      {
        q: 'What is the driest month in Bartlesville, Oklahoma?',
        a: `January, at 1.53 inches of precipitation in NOAA’s 1991–2020 normals for Bartlesville Municipal Airport. February (1.88 inches) and December (2.12 inches) are next.`,
      },
      {
        q: 'How hot does Bartlesville get in the summer?',
        a: `July’s normal high at Bartlesville Municipal Airport is 92.7°F and August’s is 92.2°F, in NOAA’s 1991–2020 normals. June averages 87.5°F and September 84.2°F.`,
      },
      {
        q: 'Why are my eyes drier in Bartlesville in winter?',
        a: `The months from November through February bring the year’s smallest precipitation totals while furnaces run most. Heated indoor air is dry, so keep vents off your face and blink fully at screens.`,
      },
      {
        q: 'Does Quell ship to Bartlesville, OK?',
        a: `Yes. Quell ships from Brentwood, Tennessee, to any US address, Bartlesville included. Checkout works as a guest, and shipping is {shipping} or free on {freeBottles} or more bottles.`,
      },
    ],
  },

  {
    slug: 'dry-eyes-on-moving-day-in-winter',
    title: 'Dry eyes on moving day in winter',
    description:
      'A propped-open door, box dust, a truck heater and an unfamiliar furnace: why a winter move dries your eyes, and how to get through the day.',
    category: 'seasonal',
    addedOn: '2026-11-30',
    body: [
      {
        p: `Moving day in winter dries your eyes because the front door stays open to cold wind for hours, packing dust hangs in heated rooms, a truck cab heater blows at your face, and the new place’s furnace runs on settings you haven’t learned yet. Keep eye drops in your coat pocket rather than a sealed box, wear glasses outside, aim vents away from your face, and let a doctor handle anything that gets into your eye.`,
      },
      { h: 'Why a winter move is harder on the eyes' },
      {
        p: `A summer move is hot and sweaty. A winter move is a long series of quick temperature swings. Each trip to the truck takes you from a heated room into cold, often windy air and back. Cold wind speeds evaporation from the surface of the eye, and heated indoor air is dry because warming cold air lowers its relative humidity. Repeat that fifty times while lifting, squinting and concentrating, and the tear film never settles.`,
      },
      {
        p: `There’s also the dust. Boxes that have sat in a basement, closets that haven’t been emptied in years, and the space under the bed all give up fine particles once you start pulling things out. With the heat on and the door opening and closing, that dust moves around the room at face height.`,
      },
      { h: 'Packing week: dust, tape and late nights' },
      {
        p: `Most of the eye strain starts before the truck arrives. Packing means hours of looking down at boxes in a dry, heated house, often late into the evening, and short nights leave tired eyes feeling worse by morning. A few habits help:`,
      },
      {
        list: [
          `Pack the dustiest areas (attic, garage, basement shelves) first, while you’re fresh, and wipe items down before they go in the box.`,
          `Open a window for a few minutes after a dusty session to clear the air, then close it before the room gets cold.`,
          `Shake out drop cloths and moving blankets outdoors, downwind of you.`,
          `Stop for a minute every half hour, look across the room and blink slowly a few times.`,
          `Pack the humidifier last, or keep it out until moving day itself.`,
        ],
      },
      { h: 'The door that never closes' },
      {
        p: `On the day itself, the open door is the biggest factor you can control. Every minute it stands open, heated air goes out and cold air comes in, and the people carrying boxes walk straight through the draft.`,
      },
      {
        list: [
          `Stage boxes near the door inside, then carry them out in batches so the door can close between runs.`,
          `If there are two doors, use one and keep the other shut to stop a cross-draft through the house.`,
          `Wear glasses or sunglasses on the trips outside; they block some wind and the glare off snow.`,
          `A hat with a brim keeps blowing snow and sleet off your face.`,
          `Turn the thermostat down a few degrees while loading so the furnace isn’t blasting dry air at an open doorway.`,
        ],
      },
      { h: 'In the truck cab' },
      {
        p: `Rental truck cabs and packed cars both tend to end up with the heater on high, aimed at whoever is driving. Hot, dry air across the eyes for an hour or more is one of the quickest routes to stinging eyes. Point the vents at the windshield and your feet, use the defroster only as long as the glass needs it, and take the fan down a notch once the cab is warm. A long drive between homes also means staring at the road with fewer blinks. If your eyes need a drop, wait for a rest stop or another safe place to park before putting it in.`,
      },
      { h: 'The first night in the new place' },
      {
        p: `A new house or apartment comes with a heating system you don’t know yet. Furnaces that haven’t run in a while can send a dusty smell through the vents when they start, and a vacant home may have been kept cool, then gets turned up fast on move-in day. Expect the air to feel drier than you’re used to for the first few nights.`,
      },
      {
        list: [
          `Label one box “open first” and put the humidifier, a towel, your glasses and your eye drops in it, or keep them in a bag that rides in your car.`,
          `Find the bedroom registers before bed and close or redirect any that blow across the pillow.`,
          `Set the thermostat a little lower for sleep than you might be tempted to.`,
          `Leave unpacking the dusty boxes for daylight with a window cracked, not the first evening.`,
        ],
      },
      { h: 'Where to keep eye drops on moving day' },
      {
        p: `Not in a taped box, and not in the truck. A bottle packed with the bathroom things can end up at the bottom of a stack for days, and a truck or car left outside on a freezing night between homes can drop well below the storage range on Quell’s label, which reads: {storage}. Keep the bottle in an inside coat pocket, where body heat holds it near room temperature. The panel’s do-not-use line reads: {doNotUse}. The label adds: {milky}.`,
      },
      {
        p: `For dryness, the directions are the same on moving day as any other: {directions}. Don’t touch the tip to your fingers, a box or a dusty counter: {tip}. Wash your hands first if you’ve been handling cardboard. The [Drug Facts page](/drug-facts) has the full panel.`,
      },
      { h: 'If something gets in your eye' },
      {
        p: `Moving stirs up more than dust. Insulation fibers from an attic, a splinter of wood from furniture, a flake of drywall or grit from a salted walkway can all land in an eye. Don’t rub it, and don’t try to wash it out with lubricating drops, because that isn’t what they’re for. If it doesn’t come out with your own tears in a moment, see an eye doctor or go to urgent care. If a cleaning product splashes into your eye while you scrub the old place for the walkthrough, call Poison Control and get medical help.`,
      },
      { h: 'Ordering drops to the new address' },
      {
        p: `If you’ll run low during the move, have a bottle sent to wherever you’ll actually be. We ship to any US address, with guest checkout and tracking by email, though we don’t promise a delivery date, so order before you need it. Our guides on [ordering after you move](/guides/ordering-eye-drops-after-you-move) and [sending drops to someone who is moving](/guides/shipping-eye-drops-to-someone-who-is-moving) cover the address details. Moving somewhere with a drier climate? [Moving to a dry climate with dry eyes](/guides/moving-to-a-dry-climate-with-dry-eyes) covers the longer adjustment, and professional crews have their own guide in [dry eyes for movers](/guides/dry-eyes-for-movers).`,
      },
      { h: 'When it’s more than a long day' },
      {
        p: `Tired, scratchy eyes after a move usually ease once life is back to normal. If they don’t, or if anything on this list shows up, stop and get help. {stopUse} An eye doctor can find the cause and decide what to do. If you’ve just moved, finding a new eye doctor early saves a scramble later; see [eye symptoms that need a doctor](/guides/eye-symptoms-that-need-a-doctor) for the signs.`,
      },
    ],
    faq: [
      {
        q: 'Why do my eyes sting after moving in the cold?',
        a: `Each trip between a heated room and cold wind speeds evaporation from the eye, and packing dust and a hot truck heater add to it. Closing the door between loads and aiming vents away from your face help.`,
      },
      {
        q: 'Can eye drops freeze in a moving truck?',
        a: `A truck parked outside on a winter night can fall below the storage range printed on the label. Keep the bottle in your coat pocket or in the car with you, not in a box in the truck.`,
      },
      {
        q: 'Why are my eyes dry in my new house?',
        a: `A new home’s furnace and thermostat settings take time to learn, and a heater turned up fast after sitting idle makes the air dry. Redirect bedroom vents, run a humidifier and keep screen breaks going while you unpack.`,
      },
      {
        q: 'What should I do if dust gets in my eye while moving?',
        a: `Don’t rub it, and don’t rely on lubricating drops to flush it out. If your own tears don’t clear it quickly, see an eye doctor or go to urgent care.`,
      },
    ],
  },

  {
    slug: 'do-dry-eyes-get-worse-when-the-weather-changes',
    title: 'Do dry eyes get worse when the weather changes?',
    description:
      'Yes, they often do. Here is what a cold front, a dry wind, a heat wave or the first heating day does to the tear film, and how to plan around it.',
    category: 'choosing',
    addedOn: '2026-11-30',
    body: [
      {
        p: `Yes, dry eyes often feel worse when the weather changes, because the tear film responds to the air around it. A cold front can bring drier, windier air; the first cold snap turns the furnace on; a heat wave turns the air conditioning up. Each speeds evaporation from the eye. Watch for those shifts, adjust your indoor air and habits, and use a lubricating drop as its label directs. Dryness that persists through every season needs an eye doctor.`,
      },
      { h: 'Can weather cause dry eyes?' },
      {
        p: `Weather doesn’t create a tear film problem on its own, but it changes how fast tears evaporate. The tear film has three layers: a thin oily layer on top that slows evaporation, a watery middle layer, and a mucus layer that helps it cling to the eye. Blinking spreads a fresh film every few seconds. Between blinks, that film loses water to the air, and it loses it faster when the air is dry, moving or warmed. When the weather swings, the air you live in swings too, and your eyes feel the difference before you’ve noticed the forecast.`,
      },
      { h: 'The changes that matter most' },
      {
        list: [
          `A cold front passing through. The air behind a front is often colder and drier than the air ahead of it, and the wind tends to pick up as it arrives.`,
          `The first real cold snap of the season. This is usually the day the heat comes on for good, and heated indoor air is the dry air most people actually breathe in winter.`,
          `A sunny, breezy day after a storm. Bright sun, glare off wet roads or snow, and a steady wind make you squint and dry the eye surface.`,
          `A heat wave. Outdoor humidity might be high, but you spend the day in air-conditioned rooms and cars with vents running hard.`,
          `A sudden thaw or warm spell in winter. People open windows, then shut them and crank the heat when the cold returns.`,
        ],
      },
      { h: 'Does cold weather make dry eyes worse?' },
      {
        p: `For many people it does, mostly through the indoor air that comes with it. Cold air holds very little moisture. Warm that same air to room temperature without adding water and its relative humidity falls a long way, which is why a heated living room in January can feel parched while snow sits outside. Outdoors, cold wind on the eye causes a second problem: eyes often water in the cold and then feel dry once you’re back inside. Our guides to [dry eyes from cold air](/guides/dry-eyes-from-cold-air) and [winter heating and dry eyes](/guides/winter-heating-and-dry-eyes) go deeper on each.`,
      },
      { h: 'Does hot weather make dry eyes worse?' },
      {
        p: `Heat itself is less of a factor than what you do about it. Air conditioning dries and moves air, a car vent can blow straight across your eyes for an hour, and long summer days add sun and glare. In dry, hot places the outdoor air is a problem too, especially in the afternoon. In humid places, the outdoor air is usually kinder than the office. If summer is your bad season, the fixes are the same as winter’s: redirect vents, take screen breaks, and wear sunglasses outside.`,
      },
      { h: 'Can dry eye be seasonal?' },
      {
        p: `Plenty of people notice a pattern: worse when the heat comes on in fall, better in spring, worse again in a hot, air-conditioned July. A seasonal pattern points at the air and your routine rather than the calendar itself. For a season-by-season breakdown, see [are dry eyes worse in summer or winter?](/guides/are-dry-eyes-worse-in-summer-or-winter). If your eyes feel dry in every season, or the pattern keeps getting worse, that’s the point to stop guessing and see an eye doctor, who can find the cause and decide what to do.`,
      },
      { h: 'What about barometric pressure?' },
      {
        p: `Some people say their eyes feel different when the pressure drops before a storm. What we can explain from the facts this site relies on is the air itself: changes in humidity, wind and temperature affect how fast tears evaporate, and those usually change along with the pressure. If you notice a strong link between storms and eye discomfort, mention it to your eye doctor rather than relying on drops to manage it.`,
      },
      { h: 'How to plan around a weather change' },
      {
        p: `You can see most of these shifts coming. The National Weather Service forecast on weather.gov shows temperature, wind and humidity by the hour, and our guide to [checking the humidity forecast](/guides/checking-the-humidity-forecast-for-dry-eye-days) explains which numbers to watch. When a front, a cold snap or a heat wave is on the way:`,
      },
      {
        list: [
          `Fill and clean the humidifier before the heat comes on, not after your eyes start stinging.`,
          `Check where the vents point in your bedroom, office and car.`,
          `Keep sunglasses or glasses by the door for windy, bright days.`,
          `Plan screen breaks on days you’ll be stuck inside.`,
          `Keep your eye drops in a pocket or bag, not a car that will get very cold or very hot.`,
        ],
      },
      { h: 'Where a lubricating drop fits' },
      {
        p: `A lubricating drop doesn’t change the weather, but it can add moisture to a tear film that’s losing it. Quell is designed to reinforce the tear film’s oil layer to help reduce moisture loss. Its Drug Facts panel lists its Uses as: {uses}. The directions are the same in any season: {directions}. Storage matters more when the weather is extreme: {storage}. Read the rest on the [Drug Facts page](/drug-facts).`,
      },
      { h: 'When weather isn’t the explanation' },
      {
        p: `If your eyes feel dry no matter what the forecast says, or if drops don’t help, the weather is probably not the whole story. The label is specific about when to stop: {stopUse} Any sudden change in vision, pain or light sensitivity deserves prompt attention whatever the weather. [Why do my eyes feel dry some days and not others?](/guides/why-do-my-eyes-feel-dry-some-days-and-not-others) can help you track a pattern to bring to the appointment.`,
      },
    ],
    faq: [
      {
        q: 'Can weather changes cause dry eyes?',
        a: `Weather changes the air around your eyes: colder, drier, windier or more heated and air-conditioned. That speeds evaporation from the tear film, so dry eyes often feel worse when the weather shifts.`,
      },
      {
        q: 'Does hot weather make dry eyes worse?',
        a: `It can, mostly because of air conditioning, car vents, sun and glare. In dry climates the afternoon air outside adds to it. Redirect vents and take screen breaks in summer as you would in winter.`,
      },
      {
        q: 'Can dry eye be seasonal?',
        a: `Many people notice a seasonal pattern, often worse once the heat comes on in fall and winter. If your eyes feel dry in every season or keep getting worse, see an eye doctor.`,
      },
      {
        q: 'Does barometric pressure affect dry eyes?',
        a: `Pressure usually changes along with humidity, wind and temperature, and those are what speed tear evaporation. If you notice a strong link between storms and eye discomfort, bring it up with your eye doctor.`,
      },
    ],
  },

  /*
   * Site facts for eye-drop-refund-policies-what-to-check, read 2026-11-30:
   * - src/app/terms/page.tsx section 7: unopened bottles refunded (product
   *   price) within 30 days of delivery, not sent back, original shipping not
   *   refunded; opened bottles cannot be refunded, returned or resold;
   *   damaged, incorrect or broken-seal orders replaced at no charge within 30
   *   days; call the phone number with the order number.
   */
  {
    slug: 'eye-drop-refund-policies-what-to-check',
    title: 'Eye drop refund policies: what to check before buying',
    description:
      'Six questions to ask of any eye drop refund policy before you pay, from opened bottles to shipping costs, with Quell’s answer to each one.',
    category: 'returns',
    addedOn: '2026-11-30',
    body: [
      {
        p: `Before you buy eye drops, check six things in the seller’s refund policy: whether opened bottles qualify, how many days you get and when the clock starts, whether you must mail the bottle back, whether shipping is refunded, what happens if the order arrives damaged or wrong, and how you ask. Quell’s answers: unopened bottles only, {returnDays} days from delivery, nothing to send back, and shipping isn’t refunded.`,
      },
      { h: 'Why eye drop refunds work differently' },
      {
        p: `Most things you buy online can be boxed up and resold if you change your mind. Eye drops can’t. A bottle that has left the seller’s hands can’t be confirmed to have been stored the way its label requires, and an opened bottle has been exposed to the air and possibly to fingers or lashes. So eye drop policies tend to be narrower than a clothing store’s, and the details matter more. Reading them before checkout takes two minutes and saves a frustrating phone call later.`,
      },
      { h: '1. Are opened bottles refundable?' },
      {
        p: `Usually not, and for good reason: an opened bottle can’t be checked or sold again. Quell’s [terms](/terms) say opened eye drops can’t be refunded, returned or resold, for health and safety reasons. If a policy doesn’t mention opened bottles at all, ask before buying. Also look for how the seller defines “opened.” For Quell, our guide to [what counts as an unopened bottle](/guides/what-counts-as-an-unopened-bottle-for-a-refund) spells it out.`,
      },
      { h: '2. How long is the window, and when does it start?' },
      {
        p: `A 30-day window that starts on the order date is shorter than one that starts on delivery, especially at a busy time of year. Check which date the policy uses. Quell’s window is {returnDays} days from delivery, so the days in transit don’t count against you. [When the refund window starts](/guides/when-does-the-eye-drop-refund-window-start) walks through examples, including gifts.`,
      },
      { h: '3. Do you have to send it back, and who pays postage?' },
      {
        p: `Some sellers want the bottle returned before they refund, which means packing it, printing a label and sometimes paying postage yourself. Others don’t take bottles back at all. Since a returned bottle of eye drops can’t be resold, Quell doesn’t ask for unopened bottles back: you contact us within the window, and the product price is refunded while you keep the bottle. If another seller’s policy requires a return, find out who pays the shipping before you buy.`,
      },
      { h: '4. Is shipping refunded?' },
      {
        p: `Many policies refund the product but not the original shipping. Quell’s terms work that way: the product price is refunded and original shipping is not. Shipping is {shipping} on smaller orders and free on {freeBottles} or more bottles, so on a free-shipping order there’s nothing to lose there. If you’re unsure how many bottles you’ll use, starting smaller can make more sense than ordering a stack you might refund.`,
      },
      { h: '5. What if it arrives damaged, wrong or with a broken seal?' },
      {
        p: `This is often a separate rule from a change-of-mind refund, and it should be. Look for what the seller does when a box is crushed, a bottle leaks, the wrong item arrives or the tamper seal is broken. Quell replaces damaged, incorrect or broken-seal orders at no charge if you contact us within {returnDays} days. Don’t use a bottle whose seal was broken when it arrived. [Refund or replacement: which applies?](/guides/eye-drop-refund-or-replacement-which-applies) sorts out the difference.`,
      },
      { h: '6. How do you actually ask?' },
      {
        p: `A good policy tells you exactly who to contact and what to have ready. Some sellers use a web form, some an email address, some a returns portal. For Quell, call {phone} during {hours} with your order number. You don’t need to give a reason for an unopened bottle. If you can’t find the order number, the [order lookup page](/orders) or your confirmation email will have it.`,
      },
      { h: 'A quick checklist before you pay' },
      {
        list: [
          `Find the policy. On most sites it’s linked in the footer; on Quell it’s section 7 of the terms.`,
          `Read the opened-bottle rule first, since it’s the one most likely to affect you.`,
          `Note the number of days and whether they count from the order or the delivery.`,
          `Check whether anything has to be mailed back, and at whose cost.`,
          `See whether shipping comes back with the refund.`,
          `Make sure damaged and wrong orders are covered, and how fast you need to report them.`,
          `Write down how to reach the seller, then keep your confirmation email.`,
        ],
      },
      { h: 'Buying in a store instead' },
      {
        p: `If you buy eye drops in a pharmacy or supermarket, the store sets its own rules, and they can differ from one chain to the next. Ask at the counter or check the receipt before you open the box. Quell is ordered on this site rather than picked up at a counter, so its refunds go through the phone number above.`,
      },
      { h: 'What a refund policy can’t tell you' },
      {
        p: `A generous refund policy makes buying less risky, but it says nothing about whether a drop suits your eyes. For that, read the label before you buy: Quell’s Uses are {uses}, and its warnings include: {warnings}. If you have an egg or bird allergy, read that line carefully before ordering, not after. The [Drug Facts page](/drug-facts) has the whole panel, and if you have questions about your eyes rather than your order, an eye doctor or pharmacist is the right person to ask.`,
      },
    ],
    faq: [
      {
        q: 'What should I look for in an eye drop return policy?',
        a: `Check whether opened bottles qualify, how many days you have and when they start, whether you must mail anything back, whether shipping is refunded, and how damaged or wrong orders are handled.`,
      },
      {
        q: 'Why won’t stores take back opened eye drops?',
        a: `An opened bottle can’t be checked or sold again, because there’s no way to confirm how it was stored or handled. Quell’s terms say opened eye drops can’t be refunded, returned or resold.`,
      },
      {
        q: 'Do eye drop refunds include the shipping cost?',
        a: `It depends on the seller. Quell refunds the product price on unopened bottles within {returnDays} days of delivery, but original shipping isn’t refunded.`,
      },
      {
        q: 'Does Quell want unopened bottles mailed back?',
        a: `No. A returned bottle couldn’t be resold, so Quell refunds unopened bottles without asking for them back. Call {phone} during {hours} with your order number.`,
      },
    ],
  },

  /*
   * Site facts for ordering-eye-drops-online-with-low-vision, read 2026-11-30:
   * - src/components/CartView.tsx: every checkout field is wrapped in a
   *   <label> with visible text (Email, First name, Last name, Street address,
   *   "Apt, suite (optional)", City, State, ZIP, Phone) and carries an
   *   autocomplete attribute; quantity controls have aria-labels; "Not you?
   *   Clear details" appears when details were restored; button reads
   *   "Continue to payment" with the total.
   * - src/lib/shipping.ts: DEFAULT_BOTTLES = 2 (a default, not a minimum).
   * - src/app/terms/page.tsx: payment processed on the provider's hosted page.
   */
  {
    slug: 'ordering-eye-drops-online-with-low-vision',
    title: 'Ordering eye drops online with low vision',
    description:
      'Zoom, screen readers, autofill and a second pair of eyes: how to order eye drops online with low vision, and what to double-check before you pay.',
    category: 'ordering',
    addedOn: '2026-11-30',
    body: [
      {
        p: `You can order eye drops online with low vision by enlarging the page with your browser or phone’s zoom, letting autofill or a screen reader handle the checkout form, and checking three things before you pay: the quantity, the shipping address and the total. On Quell, every checkout field has a written label, guest checkout needs no password, and the receipt arrives by email. If your vision has recently changed, see an eye doctor first.`,
      },
      { h: 'Make the page bigger first' },
      {
        p: `Every modern browser can enlarge a page, and the text reflows rather than turning into a blur. On a Windows computer, hold Ctrl and press the plus key; on a Mac, hold Command and press plus. Ctrl or Command with zero puts it back. On a phone, spread two fingers on the screen, or raise the text size in the phone’s display or accessibility settings so every app follows it. Turning the screen brightness up and reading in a well-lit room helps more than most people expect.`,
      },
      {
        p: `If enlarging still isn’t enough, try a bigger screen. A tablet or a laptop connected to a TV gives the same page at a much larger size, and a cart started on one device doesn’t carry to another, so pick the device before you begin.`,
      },
      { h: 'Using a screen reader at checkout' },
      {
        p: `Phones and computers come with built-in screen readers that speak what’s on the page. They work most smoothly when each form box has a real label, and Quell’s checkout does: the fields are named Email, First name, Last name, Street address, “Apt, suite (optional),” City, State, ZIP and Phone, so the reader announces each one as you move through. The buttons that change or remove the bottle count in the cart are labeled too. After the form, you continue to the payment provider’s secure page to enter your card, which is a separate site with its own layout.`,
      },
      { h: 'Let autofill do the typing' },
      {
        p: `Small type makes typos easy, and an address typo is the costliest mistake in an online order. Saved addresses in your browser or phone can fill the whole shipping form in one tap, because Quell’s fields tell the browser what each box is for. If you’ve ordered as a guest on that browser before, checkout also fills in your last details for you. Either way, read the filled-in address back slowly, enlarged, before you go on. A “Not you? Clear details” link appears when old details are filled in, if they belong to someone else.`,
      },
      { h: 'Three things to check before you pay' },
      {
        list: [
          `The quantity. Quell’s buy panel starts at two bottles, which is a default, not a minimum. If you want one, change it before adding to the cart.`,
          `The address, including the apartment or suite line and the ZIP code. Zoom in on it rather than skimming.`,
          `The total. The checkout button shows the amount before you continue, and the cart shows shipping: {shipping}, or free on {freeBottles} or more bottles.`,
        ],
      },
      { h: 'When someone else helps' },
      {
        p: `Plenty of people have a family member or friend sit beside them for the checkout, and that’s fine. Use your own email so the receipt and tracking reach you, and your own name and address so the package is yours. If they’re ordering for you from their own device, they can put your address in the shipping fields and their email for the receipt. [Ordering eye drops for someone else](/guides/ordering-eye-drops-for-someone-else) covers that setup. You don’t need an account either way; checkout works as a guest.`,
      },
      { h: 'After you order' },
      {
        p: `Your confirmation and tracking come by email, so it helps to have your email app’s text enlarged too. To check on an order later, use the [order lookup page](/orders) with your order number and email, or call {phone} during {hours}; staff can answer order questions over the phone. Write the order number somewhere large and easy to find if you think you’ll call. We don’t promise a delivery date, so order before you run out. One reorder reminder email may follow later; it doesn’t start a subscription.`,
      },
      { h: 'Reading the label once it arrives' },
      {
        p: `The carton’s Drug Facts panel is small print, like nearly every drug label. You don’t have to squint at it: the same panel is on our [Drug Facts page](/drug-facts), where zoom and screen readers work. The lines to find first are the Uses ({uses}), the directions ({directions}) and the caution: {warnings}. [Eye drop label too small to read?](/guides/eye-drop-label-too-small-to-read) has more ways to get a large-print copy. A pharmacist can also read the label with you.`,
      },
      { h: 'When low vision means a doctor visit first' },
      {
        p: `Ordering drops is the easy part. If your sight has gotten worse lately, or one eye sees differently from the other, that’s a reason to see an eye doctor before buying anything, because a lubricating drop isn’t meant to address changes in vision. Quell’s label says it directly: {stopUse} If you already see an eye doctor for low vision, ask them whether a lubricating drop fits with the rest of your care.`,
      },
      { h: 'Putting the drops in' },
      {
        p: `Once the bottle arrives, a mirror, good light and a steady surface for your elbow make it easier. Wash your hands first, and keep the tip away from your eye, lashes and fingers: {tip}. Our guide on [using eye drops with shaky hands](/guides/eye-drops-with-shaky-hands) has positioning tips that help when it’s hard to see the tip clearly, too.`,
      },
    ],
    faq: [
      {
        q: 'How can I make a checkout page bigger to read?',
        a: `Use your browser’s zoom: Ctrl and the plus key on Windows, Command and plus on a Mac, or spread two fingers on a phone screen. The page reflows so the text stays readable.`,
      },
      {
        q: 'Can I use a screen reader to order Quell?',
        a: `Quell’s checkout fields each have a written label, such as First name, Street address and ZIP, so screen readers can announce them. Card details are entered on the payment provider’s secure page.`,
      },
      {
        q: 'Can a family member help me order eye drops online?',
        a: `Yes. They can sit with you, or order from their own device with your name and address in the shipping fields. Use your own email if you want the receipt and tracking to reach you.`,
      },
    ],
  },

  /*
   * Site facts for forgot-the-apartment-number-on-an-eye-drop-order, read
   * 2026-11-30: src/components/CartView.tsx ("Apt, suite (optional)" field;
   * guest details restored from the browser); src/app/terms/page.tsx section 6
   * (risk of loss passes on delivery to the address provided; not responsible
   * for delays caused by an incorrect address) and section 7 (contact by
   * phone with the order number).
   */
  {
    slug: 'forgot-the-apartment-number-on-an-eye-drop-order',
    title: 'Forgot the apartment number on your eye drop order?',
    description:
      'Left the unit number off an eye drop order? Call with your order number right away, warn the front desk, watch tracking, and what to do if it misses you.',
    category: 'shipping',
    addedOn: '2026-11-30',
    body: [
      {
        p: `If you forgot the apartment number on an eye drop order, call {phone} during {hours} with your order number as soon as you notice; the sooner it’s raised, the better the chance of catching it before it ships. Then tell your building’s office or front desk that a package is coming with your name but no unit, and watch the tracking email. Quell can’t promise a fix once the package has left.`,
      },
      { h: 'Check what you actually entered' },
      {
        p: `Before you worry, open the order confirmation email. It shows the shipping address exactly as it was submitted. Sometimes the unit number made it in after all, typed at the end of the street line rather than on the separate “Apt, suite (optional)” line. That’s usually fine for delivery. If it really is missing, note your order number from the same email; you’ll need it for the call.`,
      },
      { h: 'Call quickly, with the order number' },
      {
        p: `Phone {phone} during {hours} and say the order number, then the complete address with the unit. Calling is the route the [terms](/terms) give for order problems. Have your building name ready too, if it has one. Once an order is handed to the carrier, it goes where the label says, so speed is what matters here. If you notice on a weekend or late at night, call when the line next opens rather than placing a second order.`,
      },
      { h: 'Warn the people who sort mail in your building' },
      {
        p: `In many buildings, packages without a unit number aren’t lost; they just sit unclaimed. Whoever handles deliveries in yours can often match a name to a unit if they know to look:`,
      },
      {
        list: [
          `A leasing or management office: call or stop by, give your name and unit, and mention the package is coming without a unit number.`,
          `A front desk or concierge: same thing, and ask them to hold anything with your name.`,
          `A package room or locker system: ask management whether unaddressed packages go to a shelf or get sent back.`,
          `A small building with shared mailboxes: a note to neighbors, or a quick word with the person who usually brings packages in, can help.`,
        ],
      },
      { h: 'Watch the tracking email' },
      {
        p: `The shipping email includes a tracking link. Check it daily once the package is moving. “Out for delivery” is your cue to keep an eye on the lobby, the mailroom and your door. If tracking shows a delivery attempt that couldn’t be finished, or an address problem, the carrier’s own tracking page usually explains what it needs, and you can contact the carrier from there.`,
      },
      { h: 'If it shows delivered but you don’t have it' },
      {
        p: `Look in the places a driver leaves packages for a building: the leasing office, the package room, a shared entry, the mailbox area. Ask the neighbors on your floor and the units with numbers close to yours, since a driver may have guessed. Our guides on [packages delivered to a neighbor by mistake](/guides/eye-drops-delivered-to-a-neighbor-by-mistake) and [tracking that says delivered with no package](/guides/tracking-says-delivered-but-no-parcel) go through the next steps. Then call us with what you’ve found.`,
      },
      { h: 'If the package goes back' },
      {
        p: `An address the carrier can’t complete may be returned to us. The terms don’t set a fixed outcome for that, so the next step is a call. Call {phone} with your order number so we can see what can be done; [package returned to sender](/guides/eye-drop-package-returned-to-sender) explains how that usually goes. The [terms](/terms) note that the shop isn’t responsible for delays caused by an incorrect address, which is one more reason to call early.`,
      },
      { h: 'Check the bottle when it reaches you' },
      {
        p: `A package that took a detour may have spent time in a cold lobby or a warm mailroom. Bring it inside and look the bottle over before first use. The label’s storage line reads: {storage}. It also says: {doNotUse}. A damaged, incorrect or broken-seal order is replaced if you contact us within {returnDays} days of delivery; see [what to check when your order arrives](/guides/what-to-check-when-your-order-arrives).`,
      },
      { h: 'Getting it right next time' },
      {
        list: [
          `Put the unit number on the “Apt, suite (optional)” line, not squeezed after the street, so it prints clearly.`,
          `If guest details are filled in from a past order, read them again; a saved address missing a unit will repeat the mistake.`,
          `For a back unit, garage apartment or duplex, add a short description such as “Unit B, rear.” [Shipping to a duplex or back unit](/guides/shipping-eye-drops-to-a-duplex-or-back-unit) has examples.`,
          `Enter a phone number you answer, since the carrier asks for one.`,
          `Read the confirmation email the minute it arrives, while there’s still time to call.`,
        ],
      },
      {
        p: `Our full guide to [eye drops delivered to an apartment](/guides/eye-drops-delivered-to-an-apartment) covers package rooms, lockers and leasing offices in more detail.`,
      },
    ],
    faq: [
      {
        q: 'What happens if I forget my apartment number on a package?',
        a: `It may still reach you if building staff can match your name to a unit, or the carrier may hold it or send it back. Call the seller with your order number right away and tell your building office to watch for it.`,
      },
      {
        q: 'Can I add an apartment number after ordering eye drops?',
        a: `Call {phone} during {hours} with your order number as soon as you notice. Quell can’t promise a change, especially once the package has shipped, so the earlier you call the better.`,
      },
      {
        q: 'Where do I put my apartment number at checkout?',
        a: `On Quell’s checkout, use the line labeled “Apt, suite (optional)” under the street address. It keeps the unit number separate so it prints clearly on the shipping label.`,
      },
    ],
  },

  {
    slug: 'dry-eyes-after-a-double-shift',
    title: 'Dry eyes after a double shift',
    description:
      'Sixteen hours of the same air, screens and lights leave eyes dry and sore. Why it happens on a double shift, and how to get through the second half.',
    category: 'using',
    addedOn: '2026-11-30',
    body: [
      {
        p: `Your eyes feel dry after a double shift because you’ve spent up to sixteen hours in the same heated or air-conditioned air, often focused on screens, registers or close work that slows blinking, with little sleep before and less after. Step outside between shifts, re-aim fans and vents, take short look-away breaks, use a lubricating drop exactly as its label directs, and see an eye doctor if dryness lingers after days off.`,
      },
      { h: 'Why the second shift feels worse' },
      {
        p: `The first eight hours use up the easy part. By the second shift your eyes have been exposed to the same dry, moving air since morning, and the tear film has had little chance to recover. Concentration makes it worse: when you focus hard, you blink less often and many blinks stop short of closing fully, so patches of the eye’s surface go longer without a fresh coat of tears. Fatigue piles on, and tired eyes tend to feel gritty even when nothing else has changed. The result is that hour twelve feels very different from hour four, even in the same room.`,
      },
      { h: 'Where double shifts happen, and what the air is like' },
      {
        list: [
          `Restaurants and kitchens: heat from the line, fans and hoods pulling air past your face, then a cold walk-in.`,
          `Warehouses and plants: big open spaces with heaters or fans, dust from cardboard and pallets, and long stretches of scanning labels.`,
          `Hospitals and care homes: dry, filtered air, masks, and charting screens at the end of a long day.`,
          `Retail and grocery: bright overhead lights, doors opening to winter air, and register screens.`,
          `Call centers and offices: hours at two monitors under a ceiling vent.`,
        ],
      },
      {
        p: `If any of that includes dust, fumes or chemicals that could reach your eyes, follow your workplace’s rules for eye protection. And if something does get in, rinse as your workplace’s first-aid steps say and get it checked by an eye doctor or urgent care; for chemicals, call Poison Control. Lubricating drops aren’t meant for that.`,
      },
      { h: 'What to do in the break between shifts' },
      {
        p: `The gap between shifts, even if it’s only thirty minutes, is the longest rest your eyes get from start to finish. Use it on purpose:`,
      },
      {
        list: [
          `Get outside or near a window for a few minutes and look at something far away. Distance relaxes the focusing effort that close work demands.`,
          `Close your eyes for a minute or two. Not to nap, just to let the tear film rest under the lids.`,
          `Skip the phone scroll. Ten more minutes at a small screen is more of what tired your eyes in the first place.`,
          `Wash your hands and use your eye drop here if it fits your label schedule, rather than in the middle of a rush.`,
        ],
      },
      { h: 'Small changes during the shift' },
      {
        list: [
          `Move out of the path of a fan, heater or vent if your station allows it, or ask to have the airflow redirected.`,
          `Every 20 minutes of screen or detail work, look up and across the room and blink slowly a few times, closing all the way.`,
          `Lower a monitor slightly below eye level so your lids cover more of the eye while you work.`,
          `If you wear glasses for close work, wear them; squinting adds strain.`,
        ],
      },
      { h: 'Fitting a drop into sixteen hours' },
      {
        p: `Quell is a lubricating eye drop designed to reinforce the tear film’s oil layer to help reduce moisture loss. Its Drug Facts panel lists its Uses as: {uses}. The directions read: {directions}. A double shift doesn’t change that number. The label doesn’t say how to space the three drops across a long workday, so if you want a schedule that matches your hours, ask a pharmacist; our guide to [what “3 times per day” means if you work nights](/guides/what-3-times-per-day-means-if-you-work-nights) explains how people think about it.`,
      },
      {
        p: `Handle the bottle with clean hands and keep the tip clear of fingers and counters: {tip}. Keep it in a pocket or locker, not next to a fryer, a heater or a cold loading dock; the label’s storage line is {storage}. The full panel is on the [Drug Facts page](/drug-facts).`,
      },
      { h: 'The drive home' },
      {
        p: `The end of a double shift is often late, dark and tired, which is a rough mix for dry eyes. Before you pull out, give your eyes a minute: close them, then blink fully a few times. Point the heater or air conditioning vents at the windshield or your feet, not your face. If you need to put a drop in, do it before you start driving or once you’ve parked somewhere safe. If you’re too tired to keep your eyes comfortably open, that’s a reason not to drive at all.`,
      },
      { h: 'Recovering on your day off' },
      {
        p: `Sleep is the first fix, since short nights make eyes feel worse the following day. Keep the bedroom air from getting too dry, aim any fan away from the pillow, and give yourself some hours away from screens. Our [night shift guide](/guides/dry-eyes-on-the-night-shift) covers sleeping in the daytime if your doubles run late.`,
      },
      { h: 'When it’s more than tired eyes' },
      {
        p: `Dry eyes after a long day should ease with rest. If they don’t, or they’re getting worse week by week, see an eye doctor; finding the cause and deciding what to do belong to them. The label sets out when to stop and ask: {stopUse} [Eye symptoms that need a doctor](/guides/eye-symptoms-that-need-a-doctor) lists the signs that shouldn’t wait until your schedule clears.`,
      },
    ],
    faq: [
      {
        q: 'Why do my eyes hurt after working a double?',
        a: `Up to sixteen hours in the same dry, moving air, plus focused work that slows blinking and not enough sleep, leaves the tear film thin and the eyes tired. Breaks outside and screen pauses help.`,
      },
      {
        q: 'Can I use more eye drops on a 16-hour shift?',
        a: `Quell’s label directions read: {directions}. A longer workday doesn’t change that, and the label doesn’t say how to space them across a long shift, so ask a pharmacist for a schedule that fits your hours.`,
      },
      {
        q: 'How do I rest my eyes between back-to-back shifts?',
        a: `Step outside or to a window and look at something far away, close your eyes for a minute or two, and skip the phone. If your eye drop fits your label schedule, the break is a calm time to use it.`,
      },
    ],
  },

  {
    slug: 'dry-eyes-for-notary-signing-agents',
    title: 'Dry eyes for notary signing agents',
    description:
      'Fine-print loan packages, dim kitchen tables, evening drives and a home printer: why signing agents get dry eyes, and habits that help between signings.',
    category: 'using',
    addedOn: '2026-11-30',
    body: [
      {
        p: `Notary signing agents get dry eyes from long stretches of fine print: checking every page, initial and date in a loan package, often at a dim kitchen table in the evening, after hours of downloading and printing documents and driving with the car heater on. Bring your own light, take a short look-away break between sections, aim car vents away from your face, and use a lubricating drop as its label directs.`,
      },
      { h: 'Why the work dries your eyes' },
      {
        p: `A signing appointment is focused reading, start to finish. You scan each page for signature lines, initials, dates and notarial certificates, and you double-check names against identification. That kind of concentration slows your blink rate, and many blinks don’t fully close, so the tear film breaks up between them. Before the appointment you did the same thing on a screen, and after it you’ll do it again checking the package before it goes back. A busy day can mean several of these in a row, with a drive between each.`,
      },
      { h: 'Printing and checking packages at home' },
      {
        p: `Most of the screen time comes before you leave: opening documents, checking the page count, printing two sets, and reviewing them for blank pages or missing sheets. Long print runs also mean standing over a printer that puts out warm air.`,
      },
      {
        list: [
          `Enlarge documents on screen rather than leaning in to read them.`,
          `Set the monitor slightly below eye level and an arm’s length away.`,
          `Every 20 minutes, look out a window or across the room and blink slowly a few times.`,
          `Keep the desk out of the path of a heating vent or fan.`,
        ],
      },
      { h: 'At the signing table' },
      {
        p: `You don’t pick the room. Signings happen at kitchen tables, dining rooms, hospital rooms, offices and coffee shops, under whatever light is there, often in the evening after the signers get home from work. Dim light makes you squint and lean closer, and a home in winter may have the heat running hard.`,
      },
      {
        list: [
          `Carry a small, bright desk lamp or a clip light for dim tables.`,
          `Sit so a ceiling fan or floor vent isn’t blowing across your face, if the host lets you choose a chair.`,
          `Use the moments while signers read or sign to look up from the paper and rest your focus on something across the room.`,
          `Bring reading glasses if you use them; fine print at a low table is where they earn their place.`,
        ],
      },
      { h: 'Driving between appointments' },
      {
        p: `Signing agents drive a lot, and car air is some of the driest air in your day: heater in winter, air conditioning in summer, both pushed through vents that often aim at the driver’s face. Point vents at the windshield and your feet, and lower the fan once the car is comfortable. Wear sunglasses for low winter sun. If you want to use an eye drop, do it parked, before you set out or after you arrive, not while driving.`,
      },
      { h: 'Late evenings and long days' },
      {
        p: `Evening signings mean your eyes do their most demanding reading at the end of the day, when they’re already tired. If you can, schedule the paperwork-heavy prep for the morning and keep at least a short gap between back-to-back appointments. That gap, five minutes in the parked car with your eyes closed, does more than another cup of coffee. Our guide on [dry eyes in the evening](/guides/dry-eyes-in-the-evening) explains why late hours feel worse.`,
      },
      { h: 'What Quell’s label says' },
      {
        p: `Quell is a lubricating eye drop designed to reinforce the tear film’s oil layer to help reduce moisture loss. Its Drug Facts panel lists its Uses as: {uses}. The directions are: {directions}. Wash or sanitize your hands first, since you’ve been handling paper and pens, and remember: {tip}.`,
      },
      {
        p: `Keep the bottle in your bag rather than the car, which can go well past the label’s storage range in summer and below it in winter: {storage}. Before using it, look at it; the panel says: {doNotUse}. And its caution reads: {warnings}. The whole panel is on the [Drug Facts page](/drug-facts).`,
      },
      { h: 'Ordering for a busy schedule' },
      {
        p: `Quell ships from Brentwood, Tennessee, to any US address, with guest checkout and tracking by email. Shipping is {shipping}, or free on {freeBottles} or more bottles, which suits keeping one at home and one in your signing bag. No delivery date is promised, so reorder before you’re on the last one; [how many bottles to order](/guides/how-many-bottles-to-order) helps with the math. If you also run a business account for supplies, [buying eye drops with a company card](/guides/buying-eye-drops-with-a-company-card) covers that.`,
      },
      { h: 'When to see an eye doctor' },
      {
        p: `Fine print getting harder to read, or eyes that stay dry after a weekend off, are reasons for a visit. The label lists when to stop using the drop and ask a doctor: {stopUse} An eye doctor can check your vision for close work and find what’s behind the dryness. [Eye symptoms that need a doctor](/guides/eye-symptoms-that-need-a-doctor) covers the urgent signs.`,
      },
    ],
    faq: [
      {
        q: 'Why do my eyes get tired at loan signings?',
        a: `Checking every page, signature line and date takes steady focus, which slows blinking, often under dim evening light at a signer’s table. A portable lamp and short look-away breaks help.`,
      },
      {
        q: 'What light should a signing agent bring to appointments?',
        a: `A small, bright desk lamp or clip light lets you read fine print without squinting or leaning close at a dim kitchen table. It also helps signers find the right lines.`,
      },
      {
        q: 'Can I keep eye drops in my car as a signing agent?',
        a: `A parked car can get hotter or colder than the storage range on the label. Keep the bottle in your signing bag and bring it inside with you.`,
      },
    ],
  },

  /*
   * Sources fetched 2026-11-30 for how-to-read-an-eye-drop-prescription-label:
   * - https://info.ncdhhs.gov/DHSR/ACLS/training/5hour/handouts/handout1a.pdf
   *   (NC DHHS, Division of Health Service Regulation, Adult Care Licensure
   *   Section, "Handout #1A Abbreviations", Medication Administration 5 Hour
   *   Course for Adult Care Homes): gtt = drop; OD = right eye; OS = left eye;
   *   OU = both eyes; QD = every day; BID = twice a day; TID = three times a
   *   day; QID = four times a day; q_h = every __ hours; qhs = at bedtime;
   *   PRN = as needed; QOD = every other day; OTC = over the counter.
   *   Text extracted with a local script; raw PDF at .daily-job/b/ncdhhs.pdf.
   */
  {
    slug: 'how-to-read-an-eye-drop-prescription-label',
    title: 'How to read an eye drop prescription label',
    description:
      'What gtt, OD, OS, OU, BID and TID mean on a prescription eye drop label, how it differs from an OTC Drug Facts panel, and who to ask when unsure.',
    category: 'label',
    addedOn: '2026-11-30',
    body: [
      {
        p: `To read an eye drop prescription label, find the directions line and decode its shorthand: “gtt” means drop, “OD” the right eye, “OS” the left eye, “OU” both eyes, and “BID,” “TID” and “QID” mean two, three and four times a day. Many pharmacies print the directions in plain words, but the shorthand still appears on prescriptions and some labels. If any part is unclear, ask the pharmacist before your first dose.`,
      },
      { h: 'The abbreviations, decoded' },
      {
        p: `A medication-abbreviations handout from North Carolina’s Department of Health and Human Services, written for its course on giving medications in adult care homes, lists the terms you’re most likely to see with eye drops:`,
      },
      {
        list: [
          `gtt: drop (you’ll also see “gtts” for drops).`,
          `OD: right eye. OS: left eye. OU: both eyes.`,
          `QD: every day. QOD: every other day.`,
          `BID: twice a day. TID: three times a day. QID: four times a day.`,
          `q_h: every so many hours, with the number filled in, as in “q4h” for every four hours.`,
          `qhs: at bedtime. PRN: as needed.`,
          `OTC: over the counter, meaning sold without a prescription.`,
        ],
      },
      {
        p: `Put together, a line like “1 gtt OS BID” reads as one drop in the left eye twice a day. The eye abbreviations are the ones most worth double-checking, because OD, OS and OU look alike at a glance and the difference between them is which eye gets the drop.`,
      },
      { h: 'Other parts of a pharmacy label' },
      {
        p: `Pharmacy labels vary by store and state, but most carry the same basic pieces. Look for:`,
      },
      {
        list: [
          `Your name. Make sure it’s yours, especially in a home where more than one person uses eye drops.`,
          `The medicine’s name and strength, which should match what your doctor told you.`,
          `The directions, in plain words or shorthand.`,
          `The prescription number and the pharmacy’s phone number, for refills and questions.`,
          `The prescriber’s name and the date filled.`,
          `Any small colored stickers the pharmacy adds with extra instructions. Read those too.`,
        ],
      },
      {
        p: `If a line on your label doesn’t match what you were told in the exam room, don’t guess which one is right. Call the pharmacy or the prescriber’s office and ask.`,
      },
      { h: 'How an over-the-counter label is different' },
      {
        p: `Eye drops sold without a prescription don’t carry a pharmacy sticker with your name on it. Instead they have a Drug Facts panel printed on the carton, in a standard order: active ingredients and their purpose, uses, warnings, directions, other information, then inactive ingredients. The wording is plain English, with no Latin shorthand to decode. Quell’s panel, for example, gives its directions as: {directions}. In prescription shorthand that would be written “1 gtt OU TID,” but the carton never asks you to translate. Our guide on [reading a Drug Facts label](/guides/how-to-read-an-eye-drop-drug-facts-label) walks through each section.`,
      },
      { h: 'Uses and warnings on an OTC panel' },
      {
        p: `A prescription label assumes your doctor has explained why you’re using the drop. An over-the-counter panel has to say it on the box. Quell’s Uses line reads: {uses}. Its warnings read: {warnings}. It lists one reason not to use the product at all: {doNotUse}. And it tells you when to stop: {stopUse}`,
      },
      { h: 'If you use a prescription drop and an OTC drop' },
      {
        p: `Plenty of people have a prescription eye drop and also want a lubricating drop for dryness. Quell’s label doesn’t give directions for using it alongside other eye drops, so this is a question for the doctor who wrote your prescription or for your pharmacist. Ask them which drop goes first, how long to wait between them and whether the lubricating drop fits with the rest of your care at all. If their instructions differ from what an OTC label says, our guide on [a doctor’s directions that differ from the label](/guides/what-if-a-doctor-gives-different-eye-drop-directions) explains how to sort it out.`,
      },
      { h: 'Questions to ask at the pharmacy counter' },
      {
        list: [
          `Which eye, or both? Say it back in plain words: “left eye only.”`,
          `How many drops, and how many times a day?`,
          `Should I shake the bottle first?`,
          `How should I store it, and is there a date after opening to throw it out?`,
          `What should I do about my other eye drops?`,
          `What should I watch for that means I should call you or my doctor?`,
        ],
      },
      { h: 'Keeping track of several bottles' },
      {
        p: `When a household has more than one bottle, or one person has drops for each eye, mix-ups happen. Keep each bottle in its own carton, write the eye and the times on the box in large marker if that helps, and store them where you’ll see the labels. For over-the-counter drops, our guide on [taking your eye drop label to a doctor visit](/guides/taking-your-eye-drop-label-to-a-doctor-visit) shows what to bring so your doctor sees everything you use.`,
      },
      { h: 'When the label isn’t enough' },
      {
        p: `A label is a summary, not a conversation. If you can’t read it, can’t remember the instructions, or aren’t sure the medicine is right, call the pharmacy; that’s part of their job. For questions about Quell’s label in particular, call {phone} during {hours}, or read the full panel on our [Drug Facts page](/drug-facts). Questions about your eyes themselves belong with your eye doctor.`,
      },
    ],
    faq: [
      {
        q: 'What does OU mean on an eye drop prescription?',
        a: `OU means both eyes. OD means the right eye and OS the left eye, as listed in North Carolina’s state medication-abbreviations handout for adult care homes.`,
      },
      {
        q: 'What does gtt mean on eye drops?',
        a: `“gtt” is shorthand for drop, and “gtts” for drops. A direction like “1 gtt OU BID” means one drop in both eyes twice a day.`,
      },
      {
        q: 'What does TID mean on an eye drop label?',
        a: `TID means three times a day. BID means twice a day and QID four times a day. Over-the-counter Drug Facts panels spell these out in plain words instead.`,
      },
      {
        q: 'Why doesn’t my over-the-counter eye drop have a pharmacy label?',
        a: `OTC eye drops are sold without a prescription, so there’s no pharmacy sticker with your name. The directions, uses and warnings are printed on the carton’s Drug Facts panel instead.`,
      },
    ],
  },
]
