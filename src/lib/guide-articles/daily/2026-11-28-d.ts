import type { Guide } from '@/lib/guide-types'
export const DAILY_20261128_D: Guide[] = [
  /*
   * Sources checked 2026-11-28 for dry-eye-relief-terrell-tx:
   * - NOAA Regional Climate Centers ACIS (data.rcc-acis.org), 1991-2020 monthly
   *   normals, SID USW00053911, raw JSON at .daily-job/acis1128/USW00053911.json
   *   (TERRELL MUNICIPAL AP, TX, elev 469 ft. Normal max/min F and precip in:
   *   Jan 57.4/35.7, 2.62; Feb 61.7/39.6, 2.73; Mar 69.2/46.7, 3.69; Apr
   *   76.4/53.8, 3.06; May 84.4/63.4, 4.72 (wettest); Jun 91.6/71.1, 3.40; Jul
   *   95.7/74.3, 2.00 (driest); Aug 96.3/74.0, 2.30; Sep 89.5/67.0, 2.74; Oct
   *   79.3/55.9, 4.54; Nov 67.7/45.3, 3.06; Dec 59.0/37.6, 3.56. Monthly precip
   *   sums to 38.42 in. Snowfall "M": left out.)
   * - County (Kaufman) from src/lib/locations.generated.ts.
   * No humidity or wind figures: the station is not in relhum23.txt or wndspd23.txt.
   * Neighbor dry-eye-relief-greenville-tx (2026-11-27-e) is built on August, the
   * May/October wet months, Dec-Feb heat and the highway to Dallas; this one is
   * built on July as the driest month, warm midsummer nights, the late-fall
   * daily swing and outdoor chores.
   */
  {
    slug: 'dry-eye-relief-terrell-tx',
    title: 'Dry eye relief in Terrell, Texas',
    description:
      'July is Terrell’s driest month, with highs near 96°F and nights around 74°F. NOAA’s numbers for the airport and practical dry eye relief for Kaufman County.',
    category: 'local',
    addedOn: '2026-11-28',
    body: [
      {
        p: `Dry eye relief in Terrell means planning for July and August, when NOAA’s normals at Terrell Municipal Airport put highs around 96°F, nights near 74°F and July’s rain at just 2 inches, and for late fall, when a cold dawn turns into a warm afternoon. Keep air off your face, blink fully at screens, and use a lubricating drop as its label directs. An eye doctor should check pain or vision changes.`,
      },
      { h: 'What the Terrell Municipal Airport station records' },
      {
        p: `NOAA’s 1991–2020 climate normals for Terrell Municipal Airport, which sits at about 470 feet in Kaufman County, give a clear picture of the year. These are the same official normals the National Weather Service publishes through its NOWData pages:`,
      },
      {
        list: [
          `About 38.4 inches of precipitation in a normal year, spread across every month.`,
          `May is the wettest month at 4.72 inches, with October close behind at 4.54.`,
          `July is the driest at 2.00 inches, and August adds only 2.30.`,
          `Normal highs run from 57.4°F in January to 96.3°F in August.`,
          `Normal lows run from 35.7°F in January to 74.3°F in July.`,
        ],
      },
      {
        p: `Rain spread across the calendar doesn’t mean the air near your eyes stays comfortable. What matters day to day is heat, moving air and how long you spend in cooled or heated rooms, and Terrell gives you plenty of all three.`,
      },
      { h: 'July: the driest month of the year' },
      {
        p: `It surprises some people that July, not a winter month, is the low point for rain in Terrell. The normal July high is 95.7°F, and the two inches of rain usually arrive in a few storms rather than a steady supply. In between, hot sun and breezes across open ground pull water from the tear film quickly. That’s when eyes tend to feel scratchy after an afternoon outside, or gritty by the time you come in for supper.`,
      },
      {
        list: [
          `Get the mowing, fence work or garden done in the first hours after sunrise, when it’s coolest.`,
          `Wear wraparound sunglasses or safety glasses outdoors; they block wind and flying grass clippings.`,
          `Rest your eyes in shade every so often with a few slow, complete blinks.`,
          `If dust, a clipping or anything else gets in your eye and doesn’t rinse out with clean water, see an eye doctor or urgent care. That isn’t a job for lubricating drops.`,
        ],
      },
      { h: 'Midsummer nights that barely cool off' },
      {
        p: `Normal lows stay above 74°F in July and right at 74°F in August. When the night is that warm, the air conditioner rarely gets a break, and a bedroom that never stops cycling cool air can leave eyes dry by morning. Air conditioning removes moisture as it cools, and a vent aimed at the bed keeps that air moving across your face for hours.`,
      },
      {
        p: `Point bedroom vents toward the ceiling or the far wall, set the ceiling fan low or off, and keep the thermostat steady instead of very cold. If you wake with eyes that feel stuck, give them a minute and a few blinks before reaching for a screen.`,
      },
      { h: 'Late fall: a heater at dawn, open windows by afternoon' },
      {
        p: `November is a season of swings in Terrell. The normal high is 67.7°F and the normal low 45.3°F, a spread of more than 22 degrees in one day. December narrows it a little, from 59.0°F to 37.6°F. Many households run the heat in the morning, switch it off by lunch, then turn it on again at night. Each round of forced-air heat warms the air without adding moisture, and the relative humidity indoors falls.`,
      },
      {
        list: [
          `Lower the thermostat a few degrees at night and add a blanket instead.`,
          `Keep a chair or recliner out of the direct stream of a floor or wall register.`,
          `Run a clean humidifier in the bedroom during the coldest weeks.`,
          `In the truck, aim the heater at your feet and chest, not your face.`,
        ],
      },
      {
        p: `Our guide to [forced-air heat and dry eyes](/guides/dry-eyes-from-forced-air-heat) goes into the furnace side of this in more detail.`,
      },
      { h: 'Screens, shifts and the drive in' },
      {
        p: `A lot of the dryness people notice has nothing to do with weather. Long stretches at a computer, a phone or a warehouse scanner slow the blink rate, and the tear film dries between blinks. Look away from the screen every so often and finish each blink. On long drives, keep the dash vents angled down. People who commute west toward Dallas can compare notes with our [Dallas guide](/guides/dry-eye-relief-dallas-tx), which covers the city’s highways and office towers.`,
      },
      { h: 'What Quell’s label says' },
      {
        p: `Quell is a lubricating eye drop designed to reinforce the tear film’s oil layer to help reduce moisture loss. Its Drug Facts panel gives the Uses as: {uses}. The directions read: {directions}. And one handling line matters every time: {tip}.`,
      },
      {
        p: `For storage the panel says: {storage}. A Terrell truck cab in July can climb well past the top of that range, and a garage in a January cold snap can drop below the bottom, so keep the bottle in the house or on you. The full panel is on our [Drug Facts page](/drug-facts).`,
      },
      { h: 'Ordering Quell in Terrell' },
      {
        p: `We ship from Brentwood, Tennessee, to Terrell, Forney and every other US address. Checkout is as a guest, shipping is {shipping}, and orders of {freeBottles} or more bottles ship free. A tracking email follows once it ships, but no delivery date is promised, so order before you’re down to the last few drops. Unopened bottles can be refunded within {returnDays} days of delivery without sending them back. See the [Terrell page](/eye-drops/terrell-tx) and the [Texas page](/eye-drops/state/texas), or [order from the home page](/#buy).`,
      },
      { h: 'When to see an eye doctor' },
      {
        p: `A drop eases everyday dryness. It doesn’t explain why your eyes keep bothering you, and that’s where an eye doctor comes in: they can find the cause and decide what to do. The label is plain about its limits: {stopUse} Our list of [eye symptoms that need a doctor](/guides/eye-symptoms-that-need-a-doctor) covers the signs not to wait on.`,
      },
    ],
    faq: [
      {
        q: 'What is the driest month in Terrell, Texas?',
        a: `July. NOAA’s 1991–2020 normals for Terrell Municipal Airport give July 2.00 inches of precipitation, the lowest of any month, with August next at 2.30 inches.`,
      },
      {
        q: 'How warm are summer nights in Terrell, Texas?',
        a: `Warm. The normal July low at Terrell Municipal Airport is 74.3°F and the August low 74.0°F, so air conditioning tends to run through the night in midsummer.`,
      },
      {
        q: 'How cold does Terrell get in winter?',
        a: `January is the coldest month in NOAA’s normals for the airport, with a normal high of 57.4°F and a normal low of 35.7°F. December is close behind, at 59.0°F and 37.6°F.`,
      },
      {
        q: 'Can I get Quell shipped to Terrell, Texas?',
        a: `Yes. Quell ships from Brentwood, Tennessee, to Terrell and the rest of Kaufman County with guest checkout and an emailed tracking number. No arrival date is promised, so reorder before the bottle runs out.`,
      },
    ],
  },
  /*
   * Sources checked 2026-11-28 for dry-eye-relief-deland-fl:
   * - NOAA Regional Climate Centers ACIS (data.rcc-acis.org), 1991-2020 monthly
   *   normals, SID USC00082229, raw JSON at .daily-job/acis1128/USC00082229.json
   *   (DELAND 1 SSE, FL, elev 25 ft. Normal max/min F and precip in: Jan
   *   69.1/44.6, 3.07; Feb 72.1/47.4, 2.44; Mar 76.4/50.7, 3.54; Apr 81.2/57.1,
   *   2.47; May 85.9/63.6, 4.16; Jun 89.2/70.5, 8.20; Jul 90.9/72.2, 8.70
   *   (wettest); Aug 90.4/72.7, 7.05; Sep 87.7/70.8, 6.91; Oct 82.5/63.5, 3.98;
   *   Nov 75.8/54.2, 2.32 (driest); Dec 71.2/48.4, 2.65. Monthly precip sums to
   *   55.49 in; Jun-Sep 30.86 in, more than half. Snowfall normals 0.0: left out,
   *   per the brief.)
   * - "1 SSE" is the cooperative-station naming for a site about a mile
   *   south-southeast of the place named. County (Volusia) from
   *   src/lib/locations.generated.ts.
   * No humidity or wind figures: the station is not in relhum23.txt or wndspd23.txt.
   * Neighbors: Sanford (airport, spring squeeze, river, flying), Daytona Beach
   * (beach wind, races), Orlando (theme parks). This one is built on November as
   * the driest month, cool winter mornings, the four wet months and yard work.
   */
  {
    slug: 'dry-eye-relief-deland-fl',
    title: 'Dry eye relief in DeLand, Florida',
    description:
      'November is DeLand’s driest month, and January mornings average about 45°F. NOAA’s numbers for the DeLand station and everyday dry eye relief through the year.',
    category: 'local',
    addedOn: '2026-11-28',
    body: [
      {
        p: `Dry eye relief in DeLand is mostly a cool-season job. NOAA’s normals for the DeLand station make November the driest month at 2.32 inches, and January mornings average about 45°F, so the heat comes on just as the rain tapers off. Keep vents and fans off your face, blink fully at screens, and use a lubricating drop as its label directs. See an eye doctor for pain or vision changes.`,
      },
      { h: 'The DeLand station, a mile south-southeast of town' },
      {
        p: `The numbers here are NOAA’s 1991–2020 climate normals for the DeLand 1 SSE station, a cooperative weather station whose name means it sits about a mile south-southeast of DeLand, at roughly 25 feet above sea level. These are the same official normals the National Weather Service shows on its NOWData pages. In a normal year the station records:`,
      },
      {
        list: [
          `About 55.5 inches of precipitation.`,
          `July as the wettest month at 8.70 inches, with June at 8.20.`,
          `November as the driest at 2.32 inches, followed by February (2.44) and April (2.47).`,
          `Normal highs from 69.1°F in January to 90.9°F in July.`,
          `Normal lows from 44.6°F in January to 72.7°F in August.`,
        ],
      },
      { h: 'November opens the dry months' },
      {
        p: `Right about now, late November, DeLand is at the dry end of its calendar. From November through February the station averages less than 3.1 inches a month, compared with 7 to 9 inches in each of the summer months. Days are pleasant, with a normal November high of 75.8°F, and windows go up. That’s good for comfort, but drier, moving air outdoors and the first heater runs indoors both speed up evaporation from the tear film.`,
      },
      {
        p: `If your eyes start feeling gritty in late fall when they felt fine all summer, the season change is a likely part of it. Watch for the pattern: more trouble on breezy afternoons, after yard work, or in the evening once the house warms up.`,
      },
      { h: 'Cool mornings and the first heater of the year' },
      {
        p: `January’s normal low at the DeLand station is 44.6°F and December’s is 48.4°F. Many Volusia County homes run a heat pump or a space heater on those mornings and shut it off by midday, when highs return to around 70°F. Heated air holds the same moisture spread across a warmer volume, so its relative humidity drops, and a heater pointed at a breakfast table or a desk dries the eyes of whoever sits there.`,
      },
      {
        list: [
          `Point space heaters at your legs, never toward your face.`,
          `Set the thermostat only as warm as you need, then turn it down when the sun is up.`,
          `Keep a clean humidifier in the bedroom on the coldest nights.`,
          `Read our guide to [dry eyes from a space heater](/guides/dry-eyes-from-a-space-heater) if a portable unit is your main heat.`,
        ],
      },
      { h: 'Four wet months in a closed-up house' },
      {
        p: `June through September bring about 30.9 inches of rain at the station, more than half the year’s total, with normal highs around 90°F. Outside, the air is heavy. Inside, the air conditioner runs from morning until late at night, and that’s where summer dryness usually comes from. Air conditioning pulls moisture out as it cools, and a vent blowing across a couch or a car seat dries the eye surface fast.`,
      },
      {
        p: `Angle home and car vents away from your face, keep the bedroom fan on its lowest setting, and take short breaks outdoors on a long indoor day. Going in and out of the heat many times is harder on comfort than a steady temperature, so try to group errands.`,
      },
      { h: 'Yard work and gardening in the dry season' },
      {
        p: `The cool months are when many DeLand residents catch up on raking, pruning and planting. Bending over beds, running a leaf blower or mowing in a breeze puts dust and debris near your eyes. Wraparound glasses help, and so does stopping every so often to blink slowly a few times. Anything that gets in your eye and won’t rinse out, or a scratch from a branch, belongs with an eye doctor or urgent care, not with drops.`,
      },
      { h: 'What Quell’s label says' },
      {
        p: `Quell is a lubricating eye drop designed to reinforce the tear film’s oil layer to help reduce moisture loss. The Drug Facts panel lists its Uses as: {uses}. The directions say: {directions}. Before each use, keep in mind: {tip}.`,
      },
      {
        p: `The storage line reads: {storage}. A car parked in a sunny DeLand lot in summer can get far hotter than that, so carry the bottle in a bag you bring inside. The [Drug Facts page](/drug-facts) has the rest of the panel, including the warnings.`,
      },
      { h: 'Getting Quell in DeLand' },
      {
        p: `Orders ship from Brentwood, Tennessee, to DeLand, Orange City, DeBary and anywhere else in the US. Checkout is as a guest, shipping is {shipping}, and {freeBottles} or more bottles ship free. You’ll get tracking by email, though no delivery date is promised, so reorder with time to spare. Unopened bottles can be refunded within {returnDays} days of delivery, with nothing to send back. The [DeLand page](/eye-drops/deland-fl) and the [Florida page](/eye-drops/state/florida) have local details, or [order from the home page](/#buy).`,
      },
      { h: 'When to see an eye doctor' },
      {
        p: `Drops are for everyday dryness. When symptoms keep coming back, change, or feel like more than dryness, an eye doctor can find the cause and decide what to do. The label’s own limit is clear: {stopUse} Our page on [eye symptoms that need a doctor](/guides/eye-symptoms-that-need-a-doctor) lists the signs that shouldn’t wait.`,
      },
    ],
    faq: [
      {
        q: 'What is the driest month in DeLand, Florida?',
        a: `November. NOAA’s 1991–2020 normals for the DeLand 1 SSE station give it 2.32 inches of precipitation, just below February at 2.44 and April at 2.47.`,
      },
      {
        q: 'How cold does it get in DeLand in the winter?',
        a: `January has the coolest normals at the DeLand station: a high of 69.1°F and a low of 44.6°F. December’s normal low is 48.4°F, cool enough that many homes run the heat in the morning.`,
      },
      {
        q: 'When is the rainy season in DeLand?',
        a: `June through September. Those four months bring about 30.9 of the station’s 55.5 normal annual inches, with July the wettest at 8.70 inches.`,
      },
      {
        q: 'Does Quell deliver to DeLand, Florida?',
        a: `Yes. Quell ships from Brentwood, Tennessee, to DeLand and the rest of Volusia County, with guest checkout and an emailed tracking number. No delivery date is promised.`,
      },
    ],
  },
  /*
   * Sources checked 2026-11-28 for dry-eye-relief-victorville-ca:
   * - NOAA Regional Climate Centers ACIS (data.rcc-acis.org), 1991-2020 monthly
   *   normals, SID USC00049325, raw JSON at .daily-job/acis1128/USC00049325.json
   *   (VICTORVILLE, CA, elev 2789 ft. Normal max/min F and precip in: Jan
   *   58.4/33.2, 0.97; Feb 61.0/35.9, 1.27 (wettest); Mar 66.8/40.1, 0.78; Apr
   *   73.1/44.2, 0.33; May 81.4/50.9, 0.09; Jun 91.4/58.0, 0.04 (driest); Jul
   *   97.5/64.2, 0.22; Aug 97.0/63.3, 0.11; Sep 91.2/57.6, 0.16; Oct 79.3/47.3,
   *   0.31; Nov 66.9/37.6, 0.35; Dec 56.9/32.5, 0.94. Monthly precip sums to
   *   5.57 in; Dec-Feb 3.18 in. Daily range Jun 33.4, Jul 33.3, Aug 33.7 F.
   *   Snowfall normals 0.0: left out, per the brief.)
   * - Comparison with Lancaster uses the sourced comment of
   *   dry-eye-relief-lancaster-ca (2026-11-18-d): Fox Field, elev 2,338 ft,
   *   annual precip 6.81 in.
   * - County (San Bernardino) from src/lib/locations.generated.ts.
   * No humidity or wind figures: the station is not in relhum23.txt or wndspd23.txt.
   * Lancaster's guide is built on wind, aerospace work and Highway 14; this one
   * is built on near-freezing winter nights, the rainless June, the daily swing
   * and the storage range at both ends.
   */
  {
    slug: 'dry-eye-relief-victorville-ca',
    title: 'Dry eye relief in Victorville, California',
    description:
      'Victorville gets about 5.6 inches of rain a year, and December nights average near freezing. NOAA’s numbers for the station and ways to ease dry eyes.',
    category: 'local',
    addedOn: '2026-11-28',
    body: [
      {
        p: `Dry eye relief in Victorville has to work in two seasons. NOAA’s normals for the Victorville station show about 5.6 inches of precipitation a year, a June with almost none, and December nights near 32°F that keep the heater running. Keep heated and cooled air off your face, wear wraparound glasses outdoors, and use a lubricating drop as its label directs. An eye doctor should look at pain or vision changes.`,
      },
      { h: 'Victorville’s station and its altitude' },
      {
        p: `NOAA’s 1991–2020 climate normals for the Victorville station, at about 2,790 feet, describe a dry, high place with big temperature swings. These are the official normals behind the National Weather Service’s NOWData pages:`,
      },
      {
        list: [
          `About 5.57 inches of precipitation in a normal year.`,
          `February is the wettest month at 1.27 inches; December, January and February together bring about 3.2 inches.`,
          `June averages 0.04 inches, May 0.09 and August 0.11.`,
          `Normal highs run from 56.9°F in December to 97.5°F in July.`,
          `Normal lows run from 32.5°F in December to 64.2°F in July.`,
        ],
      },
      {
        p: `For comparison, the sourced figures in our [Lancaster guide](/guides/dry-eye-relief-lancaster-ca) give Fox Field about 6.81 inches a year at around 2,340 feet. Victorville’s station sits higher and records a little less.`,
      },
      { h: 'Winter nights at the freezing line' },
      {
        p: `December’s normal low at the Victorville station is 32.5°F and January’s is 33.2°F. That puts many winter nights right around freezing, and furnaces run for weeks on end. Cold air holds little moisture to begin with. Warm it to room temperature without adding any and the relative humidity indoors falls even further. That’s why a Victorville house in January can feel drier on the eyes than a July afternoon.`,
      },
      {
        list: [
          `Set the thermostat a few degrees lower at night and use heavier blankets.`,
          `Keep beds, couches and desks out of the direct path of floor and wall registers.`,
          `Run a clean humidifier in the bedroom, and empty and dry it on the schedule its maker gives.`,
          `Change the furnace filter so dust isn’t blown through the house.`,
        ],
      },
      { h: 'June, with almost no rain' },
      {
        p: `A normal June brings 0.04 inches to the station, and the months on either side add only a fraction of an inch more. From late spring into fall, there’s very little moisture in the air or the ground. Normal highs reach 91.4°F in June and 97.5°F in July, and the sun at this altitude is strong. Outdoors, wraparound sunglasses and a brimmed hat cut glare and the breeze across your eyes. Indoors, evaporative coolers and air conditioners each change the air in their own way; whichever you have, keep its outflow away from your face.`,
      },
      { h: 'Thirty-degree swings, every day' },
      {
        p: `Summer days here move a long way between dawn and afternoon. In July the normal high is 97.5°F and the normal low 64.2°F, a range of about 33 degrees. You might start the morning with a jacket and the car heater, then run the air conditioning on the drive home. Each switch puts fresh, dry air through the vents, so set them to blow at your chest or the floor, and use recirculate on long drives once the cabin is comfortable.`,
      },
      { h: 'Keeping the bottle inside its range' },
      {
        p: `Quell’s storage line reads: {storage}. Victorville can push past both ends of that. A car in a summer parking lot climbs far above the top of that range, and an unheated garage or a truck on a December night can fall below the bottom. Keep the bottle in the house, in a bag you carry, or in an inside jacket pocket. Our guide to [how to store eye drops](/guides/how-to-store-eye-drops) has more on this.`,
      },
      { h: 'What Quell’s label says' },
      {
        p: `Quell is a lubricating eye drop designed to reinforce the tear film’s oil layer to help reduce moisture loss. The Uses on its Drug Facts panel: {uses}. The directions: {directions}. And the handling line: {tip}. The whole panel is on our [Drug Facts page](/drug-facts).`,
      },
      { h: 'Ordering Quell to Victorville' },
      {
        p: `We ship from Brentwood, Tennessee, to Victorville, Hesperia, Apple Valley and every other US address. You check out as a guest, shipping is {shipping}, and {freeBottles} or more bottles ship free. Tracking comes by email, but no delivery date is promised, so order before you run low. Unopened bottles can be refunded within {returnDays} days of delivery, and you don’t send them back. Visit the [Victorville page](/eye-drops/victorville-ca) or the [California page](/eye-drops/state/california), or [order from the home page](/#buy).`,
      },
      { h: 'When to see an eye doctor' },
      {
        p: `Dry desert air explains a lot of everyday discomfort, but not all of it. If dryness keeps coming back or feels different, an eye doctor can find the cause and decide what to do. Grit or sand that won’t rinse out needs prompt care too. The label sets its own limit: {stopUse} Our list of [eye symptoms that need a doctor](/guides/eye-symptoms-that-need-a-doctor) has more.`,
      },
    ],
    faq: [
      {
        q: 'How much rain does Victorville, California get a year?',
        a: `About 5.57 inches, according to NOAA’s 1991–2020 normals for the Victorville station. February is the wettest month at 1.27 inches, and June averages only 0.04 inches.`,
      },
      {
        q: 'Does it freeze in Victorville in the winter?',
        a: `Nights come close. The normal December low at the Victorville station is 32.5°F and the January low 33.2°F, so many winter nights sit right around freezing.`,
      },
      {
        q: 'What is the elevation of Victorville, CA?',
        a: `The Victorville weather station NOAA uses for its normals sits at about 2,790 feet. That altitude helps explain the cool nights and the wide gap between daily highs and lows.`,
      },
      {
        q: 'Can I order Quell to Victorville or Apple Valley?',
        a: `Yes. Quell ships from Brentwood, Tennessee, to Victorville, Apple Valley and anywhere else in the US, with guest checkout and an emailed tracking number. No delivery date is promised.`,
      },
    ],
  },
  /*
   * Sources checked 2026-11-28 for dry-eye-relief-bullhead-city-az:
   * - NOAA Regional Climate Centers ACIS (data.rcc-acis.org), 1991-2020 monthly
   *   normals, SID USC00021050, raw JSON at .daily-job/acis1128/USC00021050.json
   *   (BULLHEAD CITY, AZ, elev 531 ft. Normal max/min F and precip in: Jan
   *   65.0/44.8, 1.01; Feb 69.8/46.6, 1.15 (wettest); Mar 78.6/50.6, 0.76; Apr
   *   87.4/56.7, 0.14; May 96.3/65.8, 0.08; Jun 106.7/73.3, 0.01 (driest); Jul
   *   110.7/81.1, 0.23; Aug 109.3/80.8, 0.48; Sep 102.7/72.6, 0.18; Oct
   *   89.4/61.2, 0.50; Nov 74.2/50.5, 0.39; Dec 63.6/43.9, 0.47. Monthly precip
   *   sums to 5.40 in; Apr-Jun 0.23 in. Snowfall "M": left out.)
   * - Elevation comparison uses the sourced comment of dry-eye-relief-kingman-az
   *   (2026-11-20-d): Kingman Airport, elev 3423 ft. 3423 - 531 = 2892.
   * - County (Mohave) from src/lib/locations.generated.ts.
   * No humidity or wind figures: the station is not in relhum23.txt or wndspd23.txt.
   * Neighbors: Kingman (altitude, Route 66), Lake Havasu City (May-June dryness,
   * nights above 80, the lake, bottle in the heat). This one is built on the
   * low elevation, the jump between 110-degree air and cooled rooms, the
   * mild-season outdoor months and the August storm bump.
   */
  {
    slug: 'dry-eye-relief-bullhead-city-az',
    title: 'Dry eye relief in Bullhead City, Arizona',
    description:
      'Bullhead City’s July highs average about 111°F, and June brings a hundredth of an inch of rain. NOAA’s numbers and ways to keep dry eyes comfortable.',
    category: 'local',
    addedOn: '2026-11-28',
    body: [
      {
        p: `Dry eye relief in Bullhead City starts with heat and cooled air. NOAA’s normals for the Bullhead City station put July highs near 111°F, June rain at a hundredth of an inch, and the whole year at about 5.4 inches, so eyes go from scorching outdoor air to chilled indoor air many times a day. Aim vents away from your face, shade your eyes, and use a lubricating drop as its label directs.`,
      },
      { h: 'Low desert, by the numbers' },
      {
        p: `NOAA’s 1991–2020 climate normals for the Bullhead City station, at about 530 feet, describe very hot, very dry low desert. They’re the same normals the National Weather Service publishes through NOWData:`,
      },
      {
        list: [
          `About 5.40 inches of precipitation in a normal year.`,
          `February is the wettest month, at just 1.15 inches.`,
          `April, May and June together average 0.23 inches; June alone is 0.01.`,
          `Normal highs climb from 63.6°F in December to 110.7°F in July.`,
          `Normal lows range from 43.9°F in December to 81.1°F in July.`,
        ],
      },
      {
        p: `Altitude is a big part of the story. The Kingman Airport station in our [Kingman guide](/guides/dry-eye-relief-kingman-az) sits at about 3,420 feet, close to 2,900 feet higher than Bullhead City’s. Down here, there’s no elevation to take the edge off summer.`,
      },
      { h: 'From 110 outside to cooled air inside' },
      {
        p: `From June through September, normal highs stay above 102°F. Nobody spends those afternoons outdoors for long, so the summer routine is a string of short trips between an air-conditioned house, an air-conditioned car and air-conditioned stores. Air conditioning dries the air as it cools it, and the vents in a car are usually only inches from your face. The outdoor air between stops is hot and nearly rainless. Eyes get little relief at either end.`,
      },
      {
        list: [
          `Turn car vents toward your chest or the ceiling, and switch to recirculate once the cabin cools.`,
          `At home, keep the thermostat steady instead of very cold, and angle bedroom vents away from the bed.`,
          `Wear wraparound sunglasses for the walk across a parking lot; they block hot wind and glare together.`,
          `Pause every so often for a few slow, full blinks, especially after coming in from the heat.`,
        ],
      },
      { h: 'June: the driest month in the record' },
      {
        p: `A normal June at the station brings 0.01 inches of rain, and May adds only 0.08. By early summer the ground, the air and the plants have gone weeks without meaningful water. Normal June highs reach 106.7°F. Outdoor chores, boat prep or yard work belong in the first hour or two after sunrise, when the normal June low sits near 73°F. Hats with brims and close-fitting glasses help more than you might expect.`,
      },
      { h: 'The comfortable months: November through March' },
      {
        p: `This is when Bullhead City is easiest to be outside. Normal highs run from 74.2°F in November to 63.6°F in December and back up to 78.6°F in March. Most outdoor plans land in these months. Even then, the air is dry and the sun strong, and the mornings can be cool enough, near 44°F in December and January, for a heater to run inside. Watch for the combination: a warm house in the morning, then hours outdoors in dry, bright air.`,
      },
      { h: 'Late-summer storms and blowing dust' },
      {
        p: `August is the wettest summer month, at 0.48 inches, and the rain usually comes in brief storms. Those storms can stir up dust and grit on the way in. If you’re caught outside, turn your back to the wind, close your eyes when a gust passes, and keep glasses on. Sand or grit that won’t rinse out with clean water calls for an eye doctor or urgent care; rubbing it can scratch the eye.`,
      },
      { h: 'What Quell’s label says' },
      {
        p: `Quell is a lubricating eye drop designed to reinforce the tear film’s oil layer to help reduce moisture loss. Its Drug Facts panel gives these Uses: {uses}. The directions are short: {directions}. Keep the dropper clean: {tip}.`,
      },
      {
        p: `The panel’s storage line reads: {storage}. In Bullhead City, that rules out the glove box from spring through fall. Keep the bottle in the house, or in a bag that comes inside with you. The [Drug Facts page](/drug-facts) shows the full panel.`,
      },
      { h: 'Ordering Quell to Bullhead City' },
      {
        p: `Quell ships from Brentwood, Tennessee, to Bullhead City, Kingman and every other US address. You check out as a guest, shipping is {shipping}, and {freeBottles} or more bottles ship free. A tracking email follows, but no delivery date is promised. In summer, bring the package inside soon after it arrives. Unopened bottles can be refunded within {returnDays} days of delivery without sending them back. See the [Bullhead City page](/eye-drops/bullhead-city-az) and the [Arizona page](/eye-drops/state/arizona), or [order from the home page](/#buy).`,
      },
      { h: 'When to see an eye doctor' },
      {
        p: `A lubricating drop is for everyday dryness. Eyes that keep bothering you, or that feel worse rather than better, deserve an exam: an eye doctor can find the cause and decide what to do. The label puts it this way: {stopUse} Our guide to [eye symptoms that need a doctor](/guides/eye-symptoms-that-need-a-doctor) has the details.`,
      },
    ],
    faq: [
      {
        q: 'How hot does Bullhead City get in the summer?',
        a: `Very hot. NOAA’s 1991–2020 normals for the Bullhead City station give July a normal high of 110.7°F and August 109.3°F, with July nights averaging 81.1°F.`,
      },
      {
        q: 'How much rain does Bullhead City, Arizona get?',
        a: `About 5.40 inches in a normal year at the Bullhead City station. February is the wettest month at 1.15 inches, and June averages just 0.01 inches.`,
      },
      {
        q: 'Why do my eyes feel dry in Bullhead City even indoors?',
        a: `In summer, air conditioning runs nearly nonstop and removes moisture as it cools, and car vents blow that air close to your face. Steering vents away and keeping the thermostat steady often helps.`,
      },
      {
        q: 'Does Quell ship to Bullhead City in the summer?',
        a: `Yes, Quell ships to Bullhead City year-round from Brentwood, Tennessee. Its label says: {storage}. Bring the package in from the heat soon after delivery.`,
      },
    ],
  },
  {
    slug: 'dry-eyes-from-an-electric-blanket',
    title: 'Dry eyes from an electric blanket or heated pad',
    description:
      'An electric blanket warms the bed, not the air, yet eyes can still wake up dry. What’s really drying them at night, and how to set up the bedroom.',
    category: 'using',
    addedOn: '2026-11-28',
    body: [
      {
        p: `An electric blanket or heated mattress pad warms the bed itself and doesn’t blow air at your face, so it’s rarely the main thing drying your eyes. The usual causes are the heated room air around it, a ceiling fan or vent, and blankets pulled up near your eyes. Used well, a heated bed can even help, because it lets you turn the thermostat down.`,
      },
      { h: 'Can an electric blanket dry out your eyes?' },
      {
        p: `Not directly, in most cases. An electric blanket and a heated mattress pad both work by warming wires inside fabric. They don’t pull in room air, heat it and push it out the way a furnace, a heat pump or a space heater does. That matters, because moving warm air across the eye surface is one of the things that speeds evaporation from the tear film.`,
      },
      {
        p: `What a heated bed can do is change how you use the rest of the bedroom. People who sleep warm under a blanket sometimes switch on a ceiling fan for air movement, or burrow down with the covers pulled up around their face. Either of those can leave eyes feeling dry or gritty in the morning, and both are easy to change.`,
      },
      { h: 'Why eyes still wake up dry in a warm bed' },
      {
        list: [
          `The room air. In winter, heated indoor air has low relative humidity, whatever is happening under the covers.`,
          `A ceiling fan. Even on low, a fan moves air across your face for hours while you sleep.`,
          `A vent or register near the bed. Forced-air heat blowing toward the pillow is a common culprit.`,
          `Covers over the face. A warm, enclosed pocket of air around the eyes, plus fabric fibers and lint near the lashes, can feel irritating.`,
          `Lids that don’t fully close. Some people sleep with their eyes slightly open; only an eye doctor can check that.`,
        ],
      },
      { h: 'Using a heated bed to run the house cooler' },
      {
        p: `Here’s the upside. Warming cold indoor air without adding moisture lowers its relative humidity, and the warmer you keep the bedroom, the drier that air tends to feel on the eyes. If a heated pad or blanket keeps you comfortable, you may be able to set the thermostat a few degrees lower at night. Cooler bedroom air, with the warmth coming from the bed instead, is often kinder to the eyes than a hot, dry room.`,
      },
      {
        list: [
          `Warm the bed for a while before getting in, if your blanket’s instructions allow it, so you don’t need the room as hot.`,
          `Lower the thermostat at bedtime and let the blanket do the work.`,
          `Close or redirect the nearest heat register so it doesn’t blow at the pillow.`,
          `Run a clean humidifier in the bedroom on the driest nights, and look after it the way its maker describes.`,
        ],
      },
      {
        p: `Follow the manufacturer’s directions for your blanket or pad on timers, settings and use. This guide is about your eyes, not the device.`,
      },
      { h: 'Ceiling fans, pillows and how you lie' },
      {
        p: `If you like the fan on for the sound or the feel of air, try pointing a small fan at your feet instead, or set the ceiling fan to its lowest speed. Sleeping on your side with your face buried in a pillow can push the lid or let fabric rub the lashes; a smooth pillowcase and a pillow that keeps your face clear help. Keep the blanket’s top edge at your chin or shoulders rather than over your nose and eyes. Our guide to [ceiling fans in winter](/guides/dry-eyes-with-a-ceiling-fan-in-winter) has more on fan settings.`,
      },
      { h: 'A bedtime and morning routine' },
      {
        list: [
          `Put the phone down a while before sleep. Screens slow blinking, and you start the night with drier eyes.`,
          `Use your lubricating drop at bedtime as one of its daily doses, following the label’s directions.`,
          `In the morning, keep your eyes closed for a few seconds after you wake, then blink slowly several times before opening them wide.`,
          `Don’t rub your eyes when they feel stuck; give them a moment and a few blinks first.`,
        ],
      },
      {
        p: `If mornings are the worst part of your day, our guide on [waking up with dry eyes in winter](/guides/waking-up-with-dry-eyes-in-winter) goes further.`,
      },
      { h: 'What Quell’s label says about use' },
      {
        p: `Quell is a lubricating eye drop designed to reinforce the tear film’s oil layer to help reduce moisture loss. Its Drug Facts panel lists the Uses as: {uses}. The directions say: {directions}. One drop at bedtime can be part of that, as long as the daily total stays where the label puts it.`,
      },
      {
        p: `Keep the bottle on a nightstand, not tucked under the covers or on top of a heated pad. The storage line reads: {storage}. A bed warmer can raise the temperature of anything left against it. And before each use: {tip}. The full panel is on our [Drug Facts page](/drug-facts).`,
      },
      { h: 'When dryness at night needs a doctor' },
      {
        p: `Eyes that are dry every morning no matter what you change in the bedroom deserve a closer look. An eye doctor can check whether your lids close fully during sleep and find the cause. The label also sets a clear limit: {stopUse} You can read through our [eye symptoms that need a doctor](/guides/eye-symptoms-that-need-a-doctor) before you call.`,
      },
    ],
    faq: [
      {
        q: 'Can an electric blanket make your eyes dry?',
        a: `Rarely on its own. An electric blanket warms the bed and doesn’t blow air at your face. Dryness at night usually comes from heated room air, a fan or vent, or covers pulled up over the eyes.`,
      },
      {
        q: 'Is a heated mattress pad better than turning up the heat for dry eyes?',
        a: `It can be. Warming the bed lets many people keep the bedroom cooler, and heated room air tends to feel drier on the eyes. An eye doctor is the person to ask if mornings stay uncomfortable.`,
      },
      {
        q: 'Should I keep eye drops on a heated mattress pad?',
        a: `No. Keep the bottle on the nightstand. Quell’s label says: {storage}. A bed warmer can heat whatever sits against it.`,
      },
    ],
  },
  {
    slug: 'dry-eyes-on-a-first-date',
    title: 'Dry eyes on a first date',
    description:
      'Dim lights, a long dinner, a movie and nerves can all leave eyes feeling dry on a first date. Practical ways to stay comfortable, and when to use your drops.',
    category: 'using',
    addedOn: '2026-11-28',
    body: [
      {
        p: `Dry eyes on a first date usually come from the setting, not the company: a dim restaurant where you focus hard, candles and heaters, a movie screen, long stretches of eye contact, and makeup near the lash line. Use your lubricating drop before you leave as one of its labeled doses, carry the bottle, and plan a few small breaks so your eyes can rest.`,
      },
      { h: 'Why your eyes feel dry on a date' },
      {
        p: `A first date asks a lot of your eyes in a short time. You’re paying close attention, so you blink less. Restaurants and bars tend to be dim, which makes you work harder to read a menu or a face. Patio heaters, fireplaces and candles warm the air and move it around. And if the evening ends at a movie, you spend two hours watching a bright screen in the dark, which slows blinking further.`,
      },
      {
        list: [
          `Concentration and steady eye contact cut your blink rate.`,
          `Dim lighting makes you strain to read menus and faces.`,
          `Patio heaters, fireplaces and table candles warm and stir the air.`,
          `Air-conditioned or heated dining rooms often have vents overhead.`,
          `A long day at a screen before the date means you start out tired.`,
        ],
      },
      { h: 'Before you go' },
      {
        p: `Take ten minutes away from your phone and computer before you head out. If one of your daily doses fits the timing, use your drop then rather than at the table. Most people find it easier to apply drops at home, at a mirror, with clean hands and no audience. If you wear makeup, our guide on [eye drops before or after makeup](/guides/eye-drops-before-or-after-makeup) covers the order of things.`,
      },
      {
        list: [
          `Wash your hands, then use your drop as the label directs.`,
          `Give it a minute or two before eyeliner or mascara.`,
          `Pack the bottle with its cap on tight in a pocket or small bag.`,
          `Bring glasses if you have them, in case your eyes get uncomfortable later.`,
        ],
      },
      { h: 'Picking a table and a seat' },
      {
        p: `You can steer the evening a little without anyone noticing. Ask for a booth or a table away from the door, where the cold gusts come in, and away from patio heaters and ceiling vents. A table by a window in daylight is easier on the eyes than a dark corner. If there’s a fireplace, sit beside it rather than facing it. None of this needs explaining; it just makes the night more comfortable.`,
      },
      { h: 'Eye contact, phones and taking a breath' },
      {
        p: `Good eye contact doesn’t mean never looking away. Glancing down at your plate, looking around the room, or turning to the server all give your eyes a natural pause and a chance to blink fully. Keeping your phone in your pocket helps the conversation and your eyes at once. If your eyes start to feel scratchy, a quick trip to the restroom is the easiest moment to close them for a few seconds, blink slowly, and, if it’s time for a dose, use your drop privately.`,
      },
      { h: 'If the date ends at a movie' },
      {
        p: `Theaters are dark, cool and often dry, with a bright screen holding your attention. Sit near the middle rather than right under a vent, and blink deliberately during quiet scenes. Our guide to [dry eyes in a movie theater](/guides/dry-eyes-in-a-movie-theater) has more on seats and timing. If you skip the theater and go for a walk instead, a cold breeze can make eyes water; glasses or a scarf pulled up against the wind help.`,
      },
      { h: 'What not to do with your drops' },
      {
        list: [
          `Don’t share your bottle, even if your date says their eyes are dry too. A dropper tip that touches another eye can carry germs back into the bottle.`,
          `Don’t use more than the label directs because you want your eyes to look a certain way.`,
          `Don’t touch the tip to your lashes or fingers.`,
          `If you wear contact lenses, the label doesn’t cover using drops with them; ask your eye doctor before you try.`,
        ],
      },
      {
        p: `Drops are for comfort. They won’t change how your eyes look in photos, and nothing on the label says they will.`,
      },
      { h: 'What Quell’s label says' },
      {
        p: `Quell is a lubricating eye drop designed to reinforce the tear film’s oil layer to help reduce moisture loss. Its Drug Facts panel gives the Uses as: {uses}. The directions: {directions}. And the handling line: {tip}. The milky look is expected, too: {appearance} You can read the full panel on our [Drug Facts page](/drug-facts) or [order a bottle](/#buy) ahead of a busy week.`,
      },
      { h: 'When it isn’t just a long evening' },
      {
        p: `If dryness keeps coming back on ordinary days, not just big nights out, it’s worth seeing an eye doctor, who can find the cause and decide what to do. The label is specific about when to stop: {stopUse} Our page on [eye symptoms that need a doctor](/guides/eye-symptoms-that-need-a-doctor) lists the signs not to ignore.`,
      },
    ],
    faq: [
      {
        q: 'Why do my eyes get dry when I’m nervous?',
        a: `Nerves often come with intense focus, and concentrating hard tends to slow blinking. On a date, add dim lighting, warm air from heaters or candles, and a long dinner, and the tear film has more time to dry between blinks.`,
      },
      {
        q: 'Can I put in eye drops at a restaurant?',
        a: `You can, but it’s easier in the restroom with clean hands than at the table. Use drops only as their label directs, and keep the tip from touching anything.`,
      },
      {
        q: 'Should I use eye drops before a date?',
        a: `If one of your daily doses fits the timing, using it at home before you leave is simpler than doing it later. Follow the label’s directions, and give drops a minute or two before eye makeup.`,
      },
    ],
  },
  {
    slug: 'dry-eyes-on-jury-duty',
    title: 'Dry eyes on jury duty',
    description:
      'Long waits in the jury room and hours of watching testimony can dry your eyes. How to stay comfortable, what to bring, and what to ask the court before you go.',
    category: 'using',
    addedOn: '2026-11-28',
    body: [
      {
        p: `Dry eyes on jury duty come from long, still hours: waiting in a jury assembly room with your phone, then sitting in a courtroom watching witnesses, lawyers and exhibits with steady focus. Blink fully, look away during pauses, and use your lubricating drop on breaks as its label directs. Check your court’s juror instructions before you bring a bottle through security, and ask court staff if you need a break.`,
      },
      { h: 'Why jury duty is hard on the eyes' },
      {
        p: `Most of a juror’s day is either waiting or paying close attention, and both slow your blinking. In the assembly room, people spend hours reading, scrolling or working on a laptop. Once you’re seated on a jury, you watch faces, read documents on a screen, and follow testimony that you can’t pause or replay. Courtrooms are often kept cool, with ventilation running the whole time. Put that together, and eyes can feel dry and heavy by mid-afternoon.`,
      },
      {
        list: [
          `Concentrating on testimony lowers your blink rate.`,
          `Exhibits may be shown on monitors or a large screen.`,
          `Waiting rooms invite hours on a phone or a book.`,
          `Building ventilation keeps air moving through the room.`,
          `You can’t always step out when you’d like to.`,
        ],
      },
      { h: 'Can you bring eye drops to jury duty?' },
      {
        p: `Courthouses screen visitors, and each court sets its own rules for what can come through security and into the jury room. We can’t tell you what your court allows. The juror summons, the court’s juror information page, or a call to the jury office will settle it. Asking ahead is better than finding out at the metal detector.`,
      },
      {
        p: `If drops are allowed, keep the bottle in its carton or a small clear pouch so it’s easy to show, with the cap on tight. A bottle that stays in your pocket or bag through the day is also kept away from cold car interiors and hot dashboards.`,
      },
      { h: 'In the jury assembly room' },
      {
        p: `The waiting can be the longest part. Bring a paper book or magazine as well as your phone, and switch between them. Every so often, look across the room or out a window for a few seconds and blink slowly. Choose a seat away from air vents and doors if you can. If a dose is due while you wait, that’s an easier moment to use your drop than once you’re in the jury box.`,
      },
      { h: 'In the courtroom' },
      {
        list: [
          `When a witness steps down or the lawyers confer, close your eyes for a moment and blink fully.`,
          `If an exhibit is on a monitor, glance away from it once you’ve taken in what you need.`,
          `Keep your gaze moving naturally between the witness, the lawyers and your notes, if notes are allowed.`,
          `If the room is too cold or a vent blows on you, mention it to the bailiff or clerk at a break.`,
        ],
      },
      {
        p: `Judges and court staff decide when breaks happen. If your eyes become painful or your vision blurs and won’t clear, tell the bailiff or another staff member; that’s a reason to speak up rather than sit through it.`,
      },
      { h: 'Using drops on a break' },
      {
        p: `Recesses and the lunch break are the natural times for drops. Wash your hands first, then use your drop as the label directs. Keep the dropper tip from touching your eye, your fingers or a restroom counter. If the trial runs for several days, keep track of how many doses you’ve used so you stay within the label’s daily directions. Our guide on [how to store eye drops](/guides/how-to-store-eye-drops) covers where the bottle should live the rest of the time.`,
      },
      { h: 'The night before and the drive in' },
      {
        list: [
          `Get off screens early the night before so your eyes start the day rested.`,
          `In the car, aim the heater or air conditioning at your chest, not your face.`,
          `If you take transit, a seat away from the door keeps cold gusts off your eyes.`,
          `Bring glasses if you have them; they’re easier on dry eyes than squinting at a monitor.`,
        ],
      },
      { h: 'What Quell’s label says' },
      {
        p: `Quell is a lubricating eye drop designed to reinforce the tear film’s oil layer to help reduce moisture loss. The Uses on its Drug Facts panel: {uses}. The directions: {directions}. The handling line: {tip}. Quell’s panel also notes: {warnings}. You can read every section on our [Drug Facts page](/drug-facts), or [order a bottle](/#buy) well ahead of your service date, since no delivery date is promised.`,
      },
      { h: 'When to see an eye doctor' },
      {
        p: `A long trial can explain a few days of dry eyes. Dryness that continues afterward, or symptoms that feel like more than dryness, are worth an appointment; an eye doctor can find the cause and decide what to do. The label is clear about when to stop: {stopUse} See our list of [eye symptoms that need a doctor](/guides/eye-symptoms-that-need-a-doctor).`,
      },
    ],
    faq: [
      {
        q: 'Can I bring eye drops to jury duty?',
        a: `It depends on your court, since each courthouse sets its own security rules. Check the juror summons or the court’s juror information, or call the jury office before your service date.`,
      },
      {
        q: 'Why do my eyes get tired on jury duty?',
        a: `Jurors spend hours concentrating on testimony and exhibits, and concentration slows blinking. Waiting rooms add phone and book time, and courtroom ventilation keeps air moving across your eyes.`,
      },
      {
        q: 'Can I ask for a break during jury duty if my eyes hurt?',
        a: `The judge and court staff decide when breaks happen, but you can tell the bailiff or clerk if something is wrong. Eye pain or vision that blurs and won’t clear is a reason to speak up and to see a doctor.`,
      },
    ],
  },
  {
    slug: 'dry-eyes-when-soldering',
    title: 'Dry eyes when soldering or doing electronics work',
    description:
      'Hours over a circuit board under a bright lamp can leave eyes dry and tired. How to set up the bench, handle fumes and splashes, and use drops as labeled.',
    category: 'using',
    addedOn: '2026-11-28',
    body: [
      {
        p: `Dry eyes when soldering usually come from close, unblinking focus on tiny joints under a bright lamp or magnifier, often with a fume fan moving air across the bench. Take short breaks to look away and blink, keep fan airflow off your face, and use your lubricating drop between sessions as its label directs. Smoke that stings, or anything that hits your eye, is a reason to stop and get care.`,
      },
      { h: 'Why soldering dries your eyes' },
      {
        p: `Electronics work is close work. You stare at a pad smaller than a grain of rice, wait for the solder to flow, and hold still while it sets. People concentrating this hard blink less often and less completely, and the tear film thins between blinks. Add a bright task lamp, a magnifier or a microscope, and a fan pulling fumes away, and your eyes spend hours in conditions that speed up drying.`,
      },
      {
        list: [
          `Fixed focus at a short distance for long stretches.`,
          `Bright, hot task lighting close to your face.`,
          `A fume fan or extractor moving air across the bench.`,
          `A heated garage or spare room in winter, with dry indoor air.`,
          `Screens nearby for schematics, datasheets or a scope display.`,
        ],
      },
      { h: 'Setting up the bench for your eyes' },
      {
        list: [
          `Place the fume fan so it draws smoke away from your face without blowing room air into your eyes.`,
          `Use a lamp that lights the board without glaring into your eyes, and keep it far enough away that you don’t feel its heat on your face.`,
          `Raise the work closer to eye level with a board holder, so you aren’t peering down with your eyes wide open.`,
          `Put the schematic or datasheet screen at about the same distance as the board, so your focus doesn’t jump back and forth.`,
          `Keep a clean cloth for your hands nearby, so fingers that touched flux don’t go near your eyes.`,
        ],
      },
      { h: 'Magnifiers, loupes and microscopes' },
      {
        p: `Magnification makes fine work possible, but it also locks your gaze. With a magnifier lamp or a stereo microscope, people often hold their eyes open wide and still for a minute or more. Make a habit of lifting your head after each joint or group of joints, looking at something across the room, and blinking slowly a few times. If you use a head-mounted magnifier, take it off during breaks rather than pushing it up on your forehead and staying put.`,
      },
      { h: 'Smoke, flux and splashes' },
      {
        p: `The smoke from soldering can sting. If it does, step back, let the fan clear it, and air out the room. Lubricating drops are not the answer to fumes in your eyes. If flux, a bit of solder, a clipped wire end or anything else gets into your eye, don’t rub it. Rinse with clean water and get prompt care from an eye doctor or urgent care. If a chemical such as a cleaner or solvent splashes in, contact Poison Control or emergency care right away. Many people wear safety glasses at the bench for that reason; follow the guidance that comes with your tools and materials.`,
      },
      { h: 'Breaks that actually help' },
      {
        list: [
          `Every 20 minutes or so, look at something across the room for 20 seconds and blink fully.`,
          `Stand up between boards or sections of a build.`,
          `Use your drop between sessions, not while the iron is hot in your hand.`,
          `Set the iron in its stand and wash your hands before touching anything near your eyes.`,
        ],
      },
      {
        p: `If the bench lives in a garage or workshop, our guide to [dry eyes in a heated garage or workshop](/guides/dry-eyes-in-a-heated-garage-workshop) covers heaters and winter air.`,
      },
      { h: 'Keeping the bottle away from the bench' },
      {
        p: `A drop bottle on a cluttered bench can pick up flux residue, dust or heat from the iron and lamp. Keep it in a drawer or pocket. Quell’s storage line says: {storage}. An unheated garage in winter can fall below that range, and a bench right under a hot lamp can climb above it. Read more in [how to store eye drops](/guides/how-to-store-eye-drops).`,
      },
      { h: 'What Quell’s label says' },
      {
        p: `Quell is a lubricating eye drop designed to reinforce the tear film’s oil layer to help reduce moisture loss. Its Drug Facts panel gives the Uses as: {uses}. The directions: {directions}. The handling line matters more than usual with dirty hands nearby: {tip}. The full panel is on our [Drug Facts page](/drug-facts).`,
      },
      { h: 'When to see an eye doctor' },
      {
        p: `If close work leaves your eyes sore or blurry every time, an eye doctor can find the cause and decide what to do, including whether your glasses suit the distance you work at. The label’s limit: {stopUse} Our page on [eye symptoms that need a doctor](/guides/eye-symptoms-that-need-a-doctor) covers the signs not to wait on.`,
      },
    ],
    faq: [
      {
        q: 'Why do my eyes get dry when I solder?',
        a: `Soldering means long, close focus on small joints, and concentrating like that slows blinking. A bright lamp, a fume fan moving air, and dry winter air in a garage or spare room all add to it.`,
      },
      {
        q: 'What should I do if solder smoke stings my eyes?',
        a: `Step back, let the fume fan clear the air, and ventilate the room. If anything gets into your eye or the stinging doesn’t settle, rinse with clean water and see an eye doctor or urgent care.`,
      },
      {
        q: 'Can I use eye drops while soldering?',
        a: `Use them between sessions, with the iron in its stand and clean hands, not mid-job. Follow the label’s directions and keep the tip from touching anything.`,
      },
    ],
  },
  {
    slug: 'dry-eyes-at-a-holiday-office-party',
    title: 'Dry eyes at a holiday office party',
    description:
      'A December office party often follows a full day at a screen and runs late in a warm, crowded room. How to keep your eyes comfortable from desk to drive home.',
    category: 'seasonal',
    addedOn: '2026-11-28',
    body: [
      {
        p: `Dry eyes at a holiday office party often start before the party does: a full workday at a screen, then an evening in a warm banquet room or restaurant with heaters, candles and flash photos, then a late drive home in the dark. Give your eyes a screen break before you leave the office, use your drop as its label directs, and carry the bottle with you.`,
      },
      { h: 'Why office parties are hard on the eyes' },
      {
        p: `Most December office parties land on a weeknight or a Friday after work. By the time you arrive, your eyes have already spent hours on a monitor with a slowed blink rate. Event rooms are then heated for a crowd, and a room full of people warms up quickly, so the air handlers keep running. Add candles on the tables, a slideshow or a year-in-review video on a big screen, and a photo booth with bright flashes, and the evening asks more of your eyes than you might expect.`,
      },
      { h: 'Before you leave the office' },
      {
        list: [
          `Take your last 15 minutes off the screen: tidy your desk, make a call, or walk to the party with a coworker.`,
          `If a dose fits the timing, use your drop at your desk or in the restroom with clean hands.`,
          `Put the bottle in a coat pocket or bag, cap on tight.`,
          `If you wear makeup, refresh it after the drop, not before.`,
        ],
      },
      {
        p: `If your office is warm and dry all winter, our guide to [dry eyes in a heated office](/guides/dry-eyes-in-a-heated-office) covers desk setups and vents.`,
      },
      { h: 'At the venue' },
      {
        p: `You can make the evening easier with where you stand and sit. Overhead vents in banquet rooms often sit near the walls and the doors. A spot away from the entrance avoids cold gusts every time someone comes in, and a table away from patio heaters or a fireplace keeps warm air off your face. If there’s a long program of speeches and awards, sit where you can see without staring into a spotlight or a bright screen.`,
      },
      {
        list: [
          `Stand or sit away from doors, heaters and ceiling vents.`,
          `Look away from the slideshow screen now and then and blink fully.`,
          `Step into a hallway or outside for a few minutes during a lull.`,
          `Keep your hands clean before you touch your eyes; buffet lines and shared serving spoons get handled a lot.`,
        ],
      },
      { h: 'Photos, flashes and the group shot' },
      {
        p: `Photo booths and group photos involve bright flashes, and people tend to hold their eyes wide open to avoid blinking in the picture. That’s a lot of staring in a dry room. Blink a few times between shots, and don’t use extra drops to try to change how your eyes look in photos; the label doesn’t make that kind of promise, and the directions don’t change for a camera.`,
      },
      { h: 'The gift exchange and late-evening fatigue' },
      {
        p: `A white elephant swap or a long raffle keeps people in their seats late. Eyes that have been open since early morning often feel heavier as the night goes on. If you notice that, take a short break, close your eyes for a few seconds, and if a dose is due and the label allows it, use your drop in the restroom. Our guide to [dry eyes at a holiday party](/guides/dry-eyes-at-a-holiday-party) covers party rooms in general; this page is about the workday that comes first and the drive after.`,
      },
      { h: 'The drive home in the dark' },
      {
        p: `December evenings are long, and an office party often ends well after dark. Before you start the car, give your eyes a minute, blink slowly, and let the windshield clear. Aim the heater at your feet and the defroster at the glass, not at your face. Oncoming headlights are harder to deal with when your eyes feel dry, so if they’re very uncomfortable, wait a few minutes before driving. Our [winter driving guide](/guides/dry-eyes-when-driving-in-winter) has more.`,
      },
      { h: 'What Quell’s label says' },
      {
        p: `Quell is a lubricating eye drop designed to reinforce the tear film’s oil layer to help reduce moisture loss. Its Drug Facts panel lists its Uses as: {uses}. The directions read: {directions}. Before each use: {tip}.`,
      },
      {
        p: `If you leave your coat in a cold car or a coat check by an outside door, remember the storage line: {storage}. A bottle in an inside pocket stays closer to that range. The complete panel is on our [Drug Facts page](/drug-facts), and you can [order from the home page](/#buy) if you’re running low before the holidays, keeping in mind that no delivery date is promised.`,
      },
      { h: 'When dryness is more than a long day' },
      {
        p: `If your eyes stay uncomfortable for days after the party, or something feels different from ordinary dryness, an eye doctor can find the cause and decide what to do. The label is specific: {stopUse} You’ll find a list of [eye symptoms that need a doctor](/guides/eye-symptoms-that-need-a-doctor) on our site, too. For more December reading, browse our [holiday guides](/guides/topic/seasonal).`,
      },
    ],
    faq: [
      {
        q: 'Why do my eyes get dry at office Christmas parties?',
        a: `Office parties usually follow a full day at a screen, then put you in a warm, crowded room with vents, candles and bright photo flashes. Eyes that are already tired from slowed blinking dry out faster in that setting.`,
      },
      {
        q: 'Can I keep eye drops in my coat at a work party?',
        a: `Yes, an inside coat pocket works well. If the coat goes to a cold coat check or a car, remember the label’s storage line: {storage}.`,
      },
      {
        q: 'How do I keep my eyes comfortable driving home from a holiday party?',
        a: `Give your eyes a minute and a few slow blinks before you pull out, aim the heater at your feet and the defroster at the glass, and wait a little longer if your eyes feel very dry or sore.`,
      },
    ],
  },
  {
    slug: 'dry-eyes-at-a-holiday-fun-run',
    title: 'Dry eyes at a holiday fun run or 5K',
    description:
      'Cold waits at the start, costume glitter and wind on the course can dry your eyes at a December fun run. How to plan race day and the ride home.',
    category: 'seasonal',
    addedOn: '2026-11-28',
    body: [
      {
        p: `Dry eyes at a holiday fun run come from cold air and wind on the course, a long wait at the start, costume pieces like tinsel, beards and glitter near your eyes, and a blasting car heater afterward. Wear close-fitting glasses or sunglasses, keep costume bits away from your face, use your drop before you leave home as its label directs, and carry the bottle in an inside pocket.`,
      },
      { h: 'Why a December 5K is hard on the eyes' },
      {
        p: `A holiday fun run packs a lot into one cold morning or evening. You stand in a crowd at the start line, often for longer than you planned. Once you’re moving, your own speed adds wind across your eyes, and cold air can make them sting and water. Then there’s everything that makes these races fun: Santa hats, antlers, fake beards, tinsel scarves and face glitter, all close to your eyes for an hour or more. Our general guide to [dry eyes when running](/guides/dry-eyes-when-running) covers everyday training runs; this one is about the holiday race itself.`,
      },
      { h: 'The night before and race morning' },
      {
        list: [
          `Lay out your costume and try it on, checking that nothing hangs near your eyes when you move.`,
          `Get off screens earlier than usual so your eyes start rested.`,
          `If one of your daily doses fits the timing, use your drop at home with clean hands rather than in a portable toilet line.`,
          `Pack the bottle, cap tight, in a zip pocket on the inside of your jacket.`,
          `Bring glasses or sunglasses that fit close to your face.`,
        ],
      },
      { h: 'Waiting at the start line' },
      {
        p: `Start corrals can mean 20 or 30 minutes of standing still in the cold. Turn your back to the wind if it’s strong, pull a buff or scarf up over your nose (not your eyes), and blink slowly now and then. If the race starts after dark, staring at bright stage lights or an inflatable arch while you wait strains your eyes before you’ve taken a step. Look away from them, toward the crowd or the street.`,
      },
      { h: 'Costumes: tinsel, beards, antlers and glitter' },
      {
        list: [
          `Keep fake beards and mustaches trimmed or tied so fibers don’t ride up toward your eyes.`,
          `Choose a hat or headband that stays put without sliding down over your brow.`,
          `Skip loose glitter on your face; it travels with sweat and wind.`,
          `If you wear tinsel or garland, keep it around your shoulders, not your forehead.`,
          `Wash your hands after handling costume pieces and before touching your eyes.`,
        ],
      },
      {
        p: `If a piece of glitter, a fiber or anything else gets in your eye, stop at the side of the course. Don’t rub it. Rinse with clean water if you can, and if it doesn’t come out or your eye stays painful, go to the medical tent, an eye doctor or urgent care. That’s not something to fix with drops.`,
      },
      { h: 'On the course' },
      {
        p: `Many holiday runs mix runners, walkers, strollers and dogs, so the pace changes often. When you slow down, blink fully a few times. Close-fitting glasses cut the wind more than you might expect, even on a cloudy morning. If your eyes water heavily in the cold, blot the skin around them with a clean glove or sleeve rather than rubbing the eyes themselves. For an evening run past light displays, glance at the decorations instead of staring at them, and keep your eyes on the road ahead at turns.`,
      },
      { h: 'After the finish' },
      {
        p: `The finish area brings hot drinks, music and photos, then a warm car or a heated building. That sudden change from cold wind to heated air is when many people feel their eyes dry out. In the car, aim the heater at your feet and the defroster at the windshield. Indoors, step away from the heater by the door. If it’s time for a dose, wash up first and use your drop as the label directs.`,
      },
      { h: 'Keeping the bottle warm enough' },
      {
        p: `Quell’s storage line reads: {storage}. A December morning can be colder than that low end, so a bottle in an outer pocket, a gear-check bag left on the grass, or the car while you run can all fall out of range. An inside pocket close to your body is the better spot. Our guide to [eye drops in a cold car](/guides/can-eye-drops-freeze-in-a-cold-car) explains more.`,
      },
      { h: 'What Quell’s label says' },
      {
        p: `Quell is a lubricating eye drop designed to reinforce the tear film’s oil layer to help reduce moisture loss. Its Drug Facts panel gives its Uses as: {uses}. The directions say: {directions}. And: {tip}. You can read the whole panel on our [Drug Facts page](/drug-facts).`,
      },
      { h: 'When to get your eyes checked' },
      {
        p: `Watery, stinging eyes after a cold race usually settle once you’re warm. If they don’t, or if pain or vision changes appear, an eye doctor can find the cause and decide what to do. The label sets the line: {stopUse} Our list of [eye symptoms that need a doctor](/guides/eye-symptoms-that-need-a-doctor) has more, and our [holiday guides](/guides/topic/seasonal) cover the rest of the season.`,
      },
    ],
    faq: [
      {
        q: 'Why do my eyes sting after a cold 5K?',
        a: `Running into cold air adds wind across your eyes, and cold air can make them sting and water. Going straight from that into a heated car or building can make them feel dry afterward.`,
      },
      {
        q: 'What should I do if costume glitter gets in my eye during a race?',
        a: `Stop, don’t rub it, and rinse with clean water if you can. If it doesn’t come out or your eye stays painful, go to the medical tent, an eye doctor or urgent care.`,
      },
      {
        q: 'Where should I keep eye drops during a winter fun run?',
        a: `In a zip pocket inside your jacket, close to your body. Quell’s label says: {storage}. A gear bag on cold ground or a parked car can drop below that.`,
      },
    ],
  },
  {
    slug: 'dry-eyes-on-a-holiday-visit-to-senior-living',
    title: 'Dry eyes on a holiday visit to senior living',
    description:
      'Long holiday visits in a warm senior living building, photo albums, tablets and a December drive can leave a visitor’s eyes dry. How to plan the day.',
    category: 'seasonal',
    addedOn: '2026-11-28',
    body: [
      {
        p: `Dry eyes on a holiday visit to a parent or grandparent in senior living usually come from long hours in a building kept warm for residents, close-up time with photo albums, cards and tablets, and a December drive each way. Sit away from heat registers, take short breaks outdoors, use your own drop as its label directs, and keep your bottle with you rather than leaving it in their room.`,
      },
      { h: 'Why these visits dry your eyes' },
      {
        p: `Senior living buildings are often kept warmer than most homes, and in December the heat runs hard. Heated air without added moisture has low relative humidity. Holiday visits also tend to be long: a meal in the dining room, a program in the common room, an afternoon in a small apartment. Much of that time is spent looking at something close, and close focus slows blinking. None of this is a reason to keep visits short. It just helps to plan for it.`,
      },
      {
        list: [
          `Warm rooms with baseboard heat, wall units or forced air.`,
          `Hours seated in one spot, often near a window unit or radiator.`,
          `Photo albums, greeting cards and small print.`,
          `Helping with a tablet, phone or video call to family far away.`,
          `A holiday concert or slideshow in a common room.`,
        ],
      },
      { h: 'Choosing where to sit' },
      {
        p: `In a resident’s apartment, the most comfortable chair is often closest to the heater. Leave that one for them and take a seat a few feet away, out of the warm draft. In a dining room or activity room, pick a spot away from ceiling vents and the door to the courtyard. If a fireplace or electric fireplace is part of the decorations, sit beside it rather than facing it.`,
      },
      { h: 'Photo albums, cards and tablets' },
      {
        p: `Going through old photos or reading holiday cards aloud is one of the nicest parts of a visit, and it’s close work. Every few pages, look up across the room and blink slowly. If you’re helping a grandparent with a tablet or a video call, set the screen at arm’s length and turn up the text size; that helps both of you. A brighter lamp on the table means less squinting at small print.`,
      },
      { h: 'Holiday programs and common rooms' },
      {
        p: `Many communities host December concerts, choirs or parties for residents and families. Common rooms fill up and warm quickly, and programs can run long. Sit near the side rather than in a corner by the heater, and step into a hallway for a few minutes if your eyes feel scratchy. If there’s a slideshow, glance away from the screen now and then.`,
      },
      { h: 'Your drops, not theirs' },
      {
        p: `Bring your own bottle in a pocket or bag and keep it with you. Don’t leave it on a nightstand in the apartment, where it could be mistaken for the resident’s, and don’t offer it to anyone else. Each person should have their own bottle, and in many communities residents’ medicines and drops go through their own doctors and the care staff. If your relative mentions dry eyes, encourage them to raise it with their doctor or the nurse.`,
      },
      {
        p: `If you’d like to send them a bottle of their own, our guide to [shipping eye drops to a senior living community](/guides/shipping-eye-drops-to-a-senior-living-community) covers addresses and front desks, and [going over an eye drop label with an aging parent](/guides/going-over-an-eye-drop-label-with-an-aging-parent) helps with the conversation.`,
      },
      { h: 'Short breaks and fresh air' },
      {
        list: [
          `Take a short walk outside with your relative if they’re up for it, or on your own while they rest.`,
          `Use a break to wash your hands and, if a dose is due, use your drop as the label directs.`,
          `Step out of the warmest room every hour or so.`,
          `Bring glasses if you have them, for reading small print.`,
        ],
      },
      { h: 'The drive there and back' },
      {
        p: `Holiday visits often mean a long drive in short December daylight. Keep the heater aimed at your feet and the defroster at the glass, take a break at a rest stop, and avoid driving with very dry, sore eyes after dark. Our guide to [visiting family with eye drops](/guides/visiting-family-with-eye-drops) covers packing and storage on longer trips.`,
      },
      { h: 'What Quell’s label says' },
      {
        p: `Quell is a lubricating eye drop designed to reinforce the tear film’s oil layer to help reduce moisture loss. Its Drug Facts panel lists the Uses as: {uses}. The directions: {directions}. The handling line: {tip}. The storage line: {storage}. A car left in a cold parking lot for a long visit can drop below that range, so bring the bottle inside. The full panel is on our [Drug Facts page](/drug-facts).`,
      },
      { h: 'When to see an eye doctor' },
      {
        p: `If your eyes stay dry long after the visit, or something feels different from ordinary dryness, an eye doctor can find the cause and decide what to do. The label says: {stopUse} See our list of [eye symptoms that need a doctor](/guides/eye-symptoms-that-need-a-doctor). For more December reading, browse our [holiday guides](/guides/topic/seasonal).`,
      },
    ],
    faq: [
      {
        q: 'Why are my eyes so dry after visiting my grandmother’s assisted living?',
        a: `Many senior living buildings are kept warm, and heated winter air holds little moisture. Long visits spent looking at photos, cards or a tablet slow blinking, too, so the tear film dries faster.`,
      },
      {
        q: 'Can I leave my eye drops in my parent’s room at senior living?',
        a: `It’s better to keep your bottle with you. A bottle left behind can be mistaken for theirs, and each person should use their own. A resident’s drops are often managed through their doctor and the care staff.`,
      },
      {
        q: 'How can I make a long holiday visit easier on my eyes?',
        a: `Sit a few feet from the heater, look up from photos and screens every few minutes, step outside or into a hallway now and then, and use your own drop on a break as its label directs.`,
      },
    ],
  },
  {
    slug: 'what-to-look-for-in-eye-drops-if-you-live-somewhere-cold',
    title: 'What to look for in eye drops where it’s cold',
    description:
      'In a cold climate, the dryness is mostly indoors. What to check on an eye drop label for winter, from the storage range to the tip, plus habits that help.',
    category: 'choosing',
    addedOn: '2026-11-28',
    body: [
      {
        p: `If you live somewhere cold, look for a lubricating eye drop whose Uses line says it relieves dryness, then check the storage range, because a car or mailbox in winter can fall below it. A preservative-free formula, a cap and tip you can manage with cold hands, and a bottle that rides in an inside pocket all help. Most cold-climate dryness comes from heated indoor air, so habits matter too.`,
      },
      { h: 'The cold-weather problem is mostly indoors' },
      {
        p: `Outdoor winter air in cold places is often damp in relative terms, but it holds very little actual moisture. Bring it inside and heat it, and its relative humidity drops sharply unless something adds water back. That’s why eyes can feel worse in a warm living room than on a snowy sidewalk. Wind and cold outdoors can make eyes sting and water, then the heated car or office dries them out again. Any drop you choose is working against both.`,
      },
      { h: 'Start with the low end of the storage line' },
      {
        p: `Every Drug Facts panel has an Other information section, and on many drops that’s where storage appears. Quell’s reads: {storage}. In a cold climate, the low end is the number to notice. A bottle left in a car, a garage, a gym bag on a porch, or a package sitting in a mailbox can drop below it. When you compare drops, look for the range and ask yourself where the bottle will actually spend its time. Our guide to [eye drops in a cold car](/guides/can-eye-drops-freeze-in-a-cold-car) has more.`,
      },
      { h: 'Read the Uses line for what you actually feel' },
      {
        p: `The Uses section tells you what the drop is for. For winter dryness, you want wording about relieving dryness or irritation. Quell’s Uses: {uses}. If what you feel is something else, such as pain, a change in your vision, or one eye much worse than the other, no lubricating drop’s Uses line covers that, and an eye doctor is the better first stop.`,
      },
      { h: 'Can you use it with cold hands?' },
      {
        p: `This sounds minor until you try it on a ski lift or in a parked car. A small bottle with a cap you can twist off with chilled fingers, and a tip you can aim without touching your eye, makes a difference. Take gloves off and clean your hands first; wool and leather carry dirt and fibers. Read the handling line before you buy; Quell’s is: {tip}.`,
      },
      { h: 'Preservative-free, and what the oil layer does' },
      {
        p: `If you expect to use drops several times a day through a long winter, many people prefer a preservative-free formula. Look in the inactive ingredients list for preservatives you’d rather avoid, or for the words "preservative-free" on the carton. Quell is preservative-free and designed to reinforce the tear film’s oil layer to help reduce moisture loss. The oil layer is the outermost layer of the tear film, the one that slows evaporation, so it’s the layer under the most pressure in heated rooms. Quell’s active ingredients are {actives}.`,
      },
      { h: 'Does the bottle travel well in a coat?' },
      {
        list: [
          `A small, sturdy bottle fits an inside pocket where body heat keeps it warmer.`,
          `A cap that seals tightly won’t loosen against keys or a phone.`,
          `A carton you keep at home lets you check the label, the lot number and the date later.`,
          `If you split time between a cold home and a warm car, the pocket beats the glove box.`,
        ],
      },
      { h: 'Ordering drops in a cold climate' },
      {
        p: `If you buy online in winter, bring the package in soon after it arrives instead of leaving it on the porch or in the mailbox. When you open it, check the bottle against its label: {milky}. And remember the panel’s Do not use line: {doNotUse}. Quell ships from Brentwood, Tennessee, to US addresses only, with tracking by email and no promised delivery date, so order before you run low in the middle of a cold snap. Our page on [eye drops shipped in hot or cold weather](/guides/eye-drops-shipped-in-hot-or-cold-weather) covers deliveries.`,
      },
      { h: 'Winter habits that do more than any bottle' },
      {
        list: [
          `Lower the thermostat at night, and keep beds and chairs out of the path of registers.`,
          `Run a clean humidifier in the bedroom during the coldest months.`,
          `Aim car heater vents at your feet and chest, not your face.`,
          `Wear wraparound glasses or goggles in wind and snow.`,
          `Look away from screens and blink fully every so often.`,
        ],
      },
      {
        p: `If you also spend part of the year somewhere hot, our companion page on [what to look for if you live somewhere hot](/guides/what-to-look-for-in-eye-drops-if-you-live-somewhere-hot) covers the other end of the storage range.`,
      },
      { h: 'When to see an eye doctor' },
      {
        p: `Winter dryness that keeps coming back, or that feels worse each year, is worth an appointment. An eye doctor can find the cause and decide what to do. The label also sets its own limit: {stopUse} You can browse [eye symptoms that need a doctor](/guides/eye-symptoms-that-need-a-doctor) before you call.`,
      },
    ],
    faq: [
      {
        q: 'What should I look for in eye drops for a cold climate?',
        a: `Check the Uses line for relief of dryness, then the storage range on the label, since cars, garages and mailboxes in winter can fall below it. A preservative-free formula and a bottle you can handle with cold hands help too.`,
      },
      {
        q: 'Why are my eyes drier inside in winter than outside?',
        a: `Cold outdoor air holds little moisture. Once it’s heated indoors without anything adding water back, its relative humidity drops sharply, and that drier air pulls moisture from the tear film faster.`,
      },
      {
        q: 'Do I need different eye drops in winter?',
        a: `Not necessarily. What changes in winter is where the bottle is kept and how the air around you behaves. Check that the drop’s Uses line fits what you feel and that you can keep it within its storage range.`,
      },
    ],
  },
  {
    slug: 'what-to-look-for-in-eye-drops-if-you-work-outdoors',
    title: 'What to look for in eye drops if you work outdoors',
    description:
      'Working outside means wind, dust, sun and dirty hands. What to check on an eye drop label when your day is spent outdoors, and what drops can’t do.',
    category: 'choosing',
    addedOn: '2026-11-28',
    body: [
      {
        p: `If you work outdoors, look for a lubricating eye drop whose Uses line covers dryness and irritation, a storage range you can actually keep on a job site, and a bottle and tip you can use without touching. Read what the label leaves out, too: grit, chemicals or a scratch are for an eye doctor or urgent care, not drops. Check the directions against your shift so the doses fit.`,
      },
      { h: 'What outdoor work does to the tear film' },
      {
        p: `Wind, sun and dry air all speed evaporation from the tear film. Outdoor jobs add dust, pollen, sawdust or soil kicked up by equipment, and long stretches of concentration on a task, which slows blinking. Then there’s the cab of a truck or machine, with vents blowing a few inches from your face. Any drop you pick has to fit into that day. Our guide to [dry eyes for outdoor workers](/guides/dry-eyes-for-outdoor-workers) covers the job side; this page is about choosing and reading the label.`,
      },
      { h: 'Read the Uses line, and what it doesn’t cover' },
      {
        p: `The Uses section says what the drop is meant for. A lubricating drop is for dryness and the mild irritation that comes with it. Quell’s reads: {uses}. The word "protectant" there refers to protecting against further irritation, not to blocking dust or debris. Nothing on a lubricating drop’s label covers something stuck in your eye, a chemical splash, a cut or a scratch.`,
      },
      {
        list: [
          `Grit, sawdust or a metal fleck that won’t rinse out with clean water: eye doctor or urgent care.`,
          `A chemical, fuel or cleaner splash: rinse and contact Poison Control or emergency care right away.`,
          `A branch, wire or tool that hits the eye: prompt medical care.`,
          `Pain or vision changes of any kind: stop and see a doctor.`,
        ],
      },
      { h: 'Can you use it with work hands?' },
      {
        p: `Hands that have handled tools, soil, fuel or concrete shouldn’t go near your eyes. Before choosing a drop, think about when you’ll realistically use it: at a break with a place to wash up, at lunch, or after the shift. A bottle you can open and use without touching the tip makes the clean-hands habit easier to keep. Quell’s handling line is: {tip}. If there’s no sink, a hand wipe followed by clean, dry hands is better than nothing, but washing is the goal.`,
      },
      { h: 'Will it keep within its range on the job?' },
      {
        p: `Look for the storage line, usually under Other information. Quell’s: {storage}. A dashboard in summer and a toolbox in winter can both fall outside a range like that. A lunch cooler without ice, an inside jacket pocket, or a bag that goes into the site trailer or break room are better choices. When you compare drops, ask where yours will sit for eight or ten hours.`,
      },
      { h: 'Do the directions fit your shift?' },
      {
        p: `Check the directions for how many doses a day the label gives, then map them onto your schedule. Quell’s directions: {directions}. For a typical day shift, that can mean one dose before you leave home, one at lunch and one in the evening, which keeps most doses away from dirty hands and the job site. If you work long or rotating shifts, our guide on [what “3 times per day” means if you work nights](/guides/what-3-times-per-day-means-if-you-work-nights) may help.`,
      },
      { h: 'Ingredients and preservatives' },
      {
        p: `Many outdoor workers use drops daily, often several times a day. If that’s you, look at the inactive ingredients list and the carton for whether the drop contains a preservative. Quell is preservative-free and is designed to reinforce the tear film’s oil layer to help reduce moisture loss, which is the layer that slows evaporation in wind and sun. Its actives are {actives}. The panel also has a caution worth reading if it applies to you: {warnings}.`,
      },
      { h: 'Habits that matter as much as the drop' },
      {
        list: [
          `Wear wraparound safety glasses or sunglasses; they block wind and debris.`,
          `Point cab and truck vents toward your chest, not your face.`,
          `Use a brimmed hat or hard-hat brim to cut glare.`,
          `Take a few seconds at each break to close your eyes and blink slowly.`,
          `Follow your employer’s eye protection rules; they come first.`,
        ],
      },
      { h: 'Buying for the season' },
      {
        p: `If you rely on drops through a long season, order before you run low; Quell ships from Brentwood, Tennessee, with tracking by email and no promised delivery date. Shipping is {shipping}, and {freeBottles} or more bottles ship free. Keep spares sealed at home, not in the truck. Unopened bottles can be refunded within {returnDays} days of delivery without sending them back. You can [order from the home page](/#buy) or read the full panel on our [Drug Facts page](/drug-facts).`,
      },
      { h: 'When to see an eye doctor' },
      {
        p: `If your eyes bother you at the end of most workdays, an eye doctor can find the cause and decide what to do, including whether your eye protection fits your work. The label’s own limit is: {stopUse} Our page on [eye symptoms that need a doctor](/guides/eye-symptoms-that-need-a-doctor) lists the signs that shouldn’t wait.`,
      },
    ],
    faq: [
      {
        q: 'What should I look for in eye drops if I work outside?',
        a: `Look for a lubricating drop whose Uses line covers dryness, a storage range you can keep on the job, a bottle you can use without touching the tip, and directions that fit your shift. Check whether it contains a preservative if you’ll use it daily.`,
      },
      {
        q: 'Do eye drops help if dust gets in my eye at work?',
        a: `A lubricating drop isn’t meant for that. Rinse with clean water, and if the dust or grit doesn’t come out or your eye stays painful, see an eye doctor or urgent care.`,
      },
      {
        q: 'When should outdoor workers use eye drops during the day?',
        a: `When you have clean hands and a moment to stop, such as before work, at lunch and after the shift. Follow the directions on the label for how many doses a day.`,
      },
    ],
  },
  {
    slug: 'should-i-buy-eye-drops-for-my-husband',
    title: 'Should I buy eye drops for my husband?',
    description:
      'If your husband keeps rubbing his eyes at the screen, a bottle of his own can help. What to ask first, what to check on the label, and how to order two.',
    category: 'ordering',
    addedOn: '2026-11-28',
    body: [
      {
        p: `Buying eye drops for your husband makes sense if he complains of dry, scratchy eyes from screens, driving or heated rooms and isn’t using yours. Ask him first, check the label’s caution and directions with him, and get him his own bottle rather than sharing. If he has pain, vision changes or symptoms that keep returning, the better gift is an eye doctor appointment.`,
      },
      { h: 'Signs he might want drops of his own' },
      {
        p: `Spouses notice things. He rubs his eyes at the end of the workday, squints at the television, borrows your bottle, or says his eyes feel gritty after a long drive. Those are reasons to ask, not conclusions. Dryness from screens, car vents and heated air is common, and a lubricating drop is made for that kind of everyday dryness. Other causes need an eye doctor to sort out.`,
      },
      { h: 'Ask before you order' },
      {
        list: [
          `Does he already use eye drops, or any prescription eye medicine? If so, he should ask his doctor or pharmacist before adding another drop.`,
          `Does he wear contact lenses? Quell’s label doesn’t cover use with contacts; his eye doctor should advise.`,
          `Does he have an egg or bird allergy? Quell’s panel carries a caution about that.`,
          `Would he actually use drops three times a day, or would he rather start with changing his desk setup?`,
        ],
      },
      {
        p: `A short conversation saves you buying a bottle that sits in a drawer. It also puts the decision where it belongs: with him, and with his eye doctor if he has one.`,
      },
      { h: 'What to check on the label together' },
      {
        p: `Go through the Drug Facts panel with him before he opens the bottle. The Uses: {uses}. The caution: {warnings}. The directions: {directions}. And the Do not use line: {doNotUse}. If anything on that list gives him pause, he should ask a pharmacist before using it. The full panel is on our [Drug Facts page](/drug-facts).`,
      },
      { h: 'Why he needs his own bottle' },
      {
        p: `Sharing a bottle seems harmless between spouses, but a dropper tip that touches one person’s eye or lashes can carry germs back into the bottle and then into the other person’s eye. The label’s handling line is: {tip}. Two bottles, one each, is the simple answer. Our guide on [whether couples can share a bottle](/guides/can-couples-use-the-same-bottle-of-eye-drops) covers telling bottles apart and nightstand habits.`,
      },
      { h: 'Helping him fit it into his day' },
      {
        p: `A bottle only helps if it gets used the way the label directs, and three doses a day is easy to forget. Talk through where his doses might land: before he leaves for work, at lunch, and in the evening, for example. If he drives for a living or works outside, the bottle belongs in a jacket or bag rather than the truck, because the storage line reads: {storage}. Small changes help alongside the drop, too: a monitor moved a little lower, car vents turned away from his face, and a break from the screen every so often.`,
      },
      { h: 'Ordering two at once' },
      {
        p: `If you already use Quell, adding his bottle to your next order is the easiest route. You check out as a guest, enter one shipping address, and pay once. Shipping is {shipping} per order, and orders of {freeBottles} or more bottles ship free, so ordering for both of you can bring the order up to that point. The order confirmation, tracking and the one reorder reminder email go to the email address entered at checkout. You can [order from the home page](/#buy).`,
      },
      {
        list: [
          `Add the bottles to your [cart](/cart).`,
          `Enter your shipping address and email at checkout.`,
          `Watch for the confirmation and, later, the tracking email.`,
          `When it arrives, give him his bottle and keep yours separate.`,
        ],
      },
      { h: 'If he doesn’t want it' },
      {
        p: `If he decides drops aren’t for him, an unopened bottle can be refunded within {returnDays} days of delivery, and you don’t need to send it back. Call {phone} ({hours}) with your order number. Opened bottles can’t be refunded. If you order for the household regularly, our page on [ordering eye drops for everyone in your household](/guides/ordering-eye-drops-for-your-household) has more on reorders and storage.`,
      },
      { h: 'When an eye doctor visit is the better idea' },
      {
        p: `Some things a bottle can’t help with. If he has eye pain, blurred vision that doesn’t clear, one eye much worse than the other, or dryness that keeps coming back despite drops, an eye doctor can find the cause and decide what to do. The label says it directly: {stopUse} You can share our list of [eye symptoms that need a doctor](/guides/eye-symptoms-that-need-a-doctor) with him if he’s putting off an appointment.`,
      },
    ],
    faq: [
      {
        q: 'Should I buy my husband his own eye drops?',
        a: `If he has everyday dry, scratchy eyes and has been borrowing yours, yes. One bottle each keeps the dropper tip from carrying germs between you. Ask him first about other eye medicines, contacts and the label’s egg or bird allergy caution.`,
      },
      {
        q: 'Can I order eye drops for my husband and me on one order?',
        a: `Yes. Add both bottles to the cart, enter one shipping address and pay once. Orders of {freeBottles} or more bottles ship free; otherwise shipping is {shipping} per order.`,
      },
      {
        q: 'What if my husband won’t use the eye drops I bought him?',
        a: `If the bottle is still unopened, it can be refunded within {returnDays} days of delivery without sending it back. Call {phone} with your order number.`,
      },
    ],
  },
  {
    slug: 'ordering-eye-drops-for-a-parent-who-doesnt-read-english',
    title: 'Buying eye drops for a parent who doesn’t read English',
    description:
      'If your mom or dad reads another language, you can still order Quell for them. How to place the order, go over the label together, and get a pharmacist’s help.',
    category: 'ordering',
    addedOn: '2026-11-28',
    body: [
      {
        p: `You can order eye drops for a parent who doesn’t read English: place the order yourself with your email, ship it to their address, and then go over the Drug Facts panel with them in their language before they use it. Our site and the label text we show are in English, so for questions about using the drops alongside their other medicines, take the carton to their pharmacist or doctor.`,
      },
      { h: 'Why the label matters more than the order' },
      {
        p: `Placing the order is the easy part. The harder part is making sure your parent understands what the label says before the first drop goes in. A Drug Facts panel is short, but each line has a job: what the product is for, how to use it, when not to use it, and when to stop and see a doctor. If your parent can’t read those lines, someone needs to explain them, and that’s usually you, a pharmacist or their doctor.`,
      },
      { h: 'Placing the order for them' },
      {
        list: [
          `Add the bottle to your [cart](/cart) and check out as a guest.`,
          `Enter your own email, so the confirmation, tracking and reorder reminder come to you.`,
          `Enter your parent’s name and address as the shipping address, with a phone number you can both answer.`,
          `Let them know a package is coming, so they don’t refuse it or leave it outside.`,
        ],
      },
      {
        p: `All of our emails are in English, which is one more reason to keep them coming to you. If you’d rather ship to your own home and hand the bottle over in person, that works too, and it gives you a natural moment to go through the label together. Our guide to [ordering eye drops for a parent without email](/guides/ordering-eye-drops-for-a-parent-without-email) covers the checkout details in more depth.`,
      },
      { h: 'Going over the Drug Facts panel together' },
      {
        p: `Sit down with the carton and go section by section. These are the lines to explain clearly, as they appear on Quell’s panel:`,
      },
      {
        list: [
          `Uses: {uses}.`,
          `Directions: {directions}.`,
          `Warnings: {warnings}.`,
          `When using: {tip}.`,
          `Do not use: {doNotUse}.`,
          `When to stop: {stopUse}`,
          `Storage: {storage}.`,
        ],
      },
      {
        p: `The egg and bird allergy caution deserves extra attention. If your parent has either allergy, they should ask their doctor before using Quell. You can also show them what the drops look like: {milky}, which is expected.`,
      },
      { h: 'Translation apps and written notes' },
      {
        p: `A phone translation app can help with the general idea of a line, but it can miss meaning in medical wording. For anything that matters, such as how a drop fits with their other medicines, ask a person: their pharmacist or doctor. Some families write a short note in the parent’s own language with the dose times, then ask the pharmacist to look it over. Keep the original carton too, because the panel printed on the product controls if it ever differs from what our website shows.`,
      },
      { h: 'Asking their pharmacist' },
      {
        p: `Bring the carton, a list of every medicine and eye drop your parent already uses, and any questions you’ve written down. Good questions include whether Quell fits with their current drops, how long to wait between different drops, and what to watch for. Our list of [questions to ask a pharmacist](/guides/questions-to-ask-your-pharmacist) is a useful starting point. If your parent wears contact lenses, the label doesn’t cover that; their eye doctor should advise.`,
      },
      { h: 'Showing them how to use the bottle' },
      {
        p: `Demonstrations cross language barriers better than words. Wash your hands together, show them how to hold the bottle above the eye without the tip touching anything, and let them practice with you watching. Point out the cap and remind them to close it. If they struggle with their hands or their aim, our guide to [putting eye drops in someone else’s eyes](/guides/how-to-put-eye-drops-in-someone-elses-eyes) may help a caregiver.`,
      },
      { h: 'Help with the order itself' },
      {
        p: `If something goes wrong with the delivery or the bottle arrives damaged, you can call {phone} ({hours}) with the order number from your confirmation email. Damaged, incorrect or broken-seal orders are replaced if you contact us within {returnDays} days. Unopened bottles can be refunded within {returnDays} days of delivery without sending them back. Shipping is {shipping}, and orders of {freeBottles} or more bottles ship free. You can also [order from the home page](/#buy).`,
      },
      { h: 'When your parent should see an eye doctor' },
      {
        p: `If your parent describes eye pain, blurry vision that doesn’t clear, or dryness that keeps coming back, a lubricating drop isn’t the answer. An eye doctor can find the cause and decide what to do; ask about language help when you book. Our list of [eye symptoms that need a doctor](/guides/eye-symptoms-that-need-a-doctor) is worth going through with them.`,
      },
    ],
    faq: [
      {
        q: 'Can I order eye drops for my mom if she doesn’t speak English?',
        a: `Yes. Check out with your own email so the English-language order emails come to you, ship to her address, and go over the Drug Facts panel with her in her language before she uses the drops.`,
      },
      {
        q: 'Is the Quell label available in Spanish?',
        a: `The Drug Facts panel on our site is in English, and we don’t publish a translated version. For help with the label in another language, take the carton to a pharmacist or doctor, and keep the original panel for reference.`,
      },
      {
        q: 'How do I explain eye drop directions to a parent who reads another language?',
        a: `Go through the panel line by line, show them how to hold the bottle without touching the tip, and write the dose times in their language. Ask their pharmacist to check your note.`,
      },
    ],
  },
  {
    slug: 'what-does-delivery-exception-mean-for-eye-drops',
    title: 'What does ‘delivery exception’ mean for eye drops?',
    description:
      'A delivery exception means something interrupted your package on its way. What can cause one, what to check, and when to call about an eye drop order.',
    category: 'shipping',
    addedOn: '2026-11-28',
    body: [
      {
        p: `A delivery exception on your eye drop tracking means the carrier hit an unexpected problem that interrupted the package’s trip, such as an address issue, no access to the building, severe weather or a damaged label. It doesn’t mean the order is lost. Check the address in your shipping email, watch the next scan, and call {phone} with your order number if it doesn’t move.`,
      },
      { h: 'What a delivery exception is' },
      {
        p: `Carriers use the word "exception" when something stops a package from moving the way it was planned. The tracking page usually adds a short note about the reason. Some exceptions clear by themselves within a scan or two, like a weather hold. Others need someone to act, like a missing apartment number. The note on the carrier’s page is your most useful clue to which kind you have.`,
      },
      {
        p: `An exception is also different from two statuses that look similar. “In transit” means the package is moving normally between scans, and “delivered” means the carrier reports it reached the address. An exception sits between them: the package is somewhere in the system, but its route has been interrupted. If you sent the order to someone else, the tracking emails come to you, so you may be the first to see the exception and the one who needs to pass the news along.`,
      },
      { h: 'Common causes' },
      {
        list: [
          `An address problem: a missing unit number, a misspelled street, or an address the carrier can’t match.`,
          `No access: a locked gate, a closed office or a building with no one to receive packages.`,
          `Weather: snow, ice, flooding or storms that close roads.`,
          `A damaged or unreadable shipping label.`,
          `A holiday or local closure that keeps the package at a facility.`,
          `A package that needs a signature or a pickup, if the carrier says so in its note.`,
        ],
      },
      { h: 'Where to look first' },
      {
        p: `Start with the email trail. The shipping email from us shows the address the package is going to and the tracking number, often with a link to the carrier’s own page. Read the address carefully. Then check the [track your order](/orders) page on our site, which shows the status of the order with us using your order number and the email you checked out with. Our guide on [how to track your order](/guides/how-to-track-your-order) explains how the two fit together.`,
      },
      { h: 'If the address is the problem' },
      {
        p: `If the address in the shipping email is wrong or incomplete, call us right away at {phone} ({hours}). The sooner we hear about it, the more options there are. Our page on [entering the wrong shipping address](/guides/wrong-shipping-address) explains what can and can’t be done after an order ships. If the package ends up going back, [package returned to sender](/guides/eye-drop-package-returned-to-sender) covers what happens to the order.`,
      },
      { h: 'If it’s weather or a holiday' },
      {
        p: `Weather and holiday closures are some of the most common reasons for an exception in December and January. Those usually clear once roads reopen or the facility does. You don’t need to do anything but watch for the next scan. Our guide to [whether a winter storm will delay your order](/guides/will-a-winter-storm-delay-my-eye-drop-order) has more on that. Quell doesn’t promise a delivery date, so if you rely on your drops every day, order before your current bottle runs low.`,
      },
      { h: 'If the building couldn’t be reached' },
      {
        list: [
          `Office addresses: check whether the office was closed on the delivery day.`,
          `Gated communities and apartments: make sure the carrier has a way in, or ask the office how packages are handled.`,
          `Rural addresses: confirm the address matches what the carrier expects for your road.`,
          `Shipping to someone else: let them know a package is coming and to watch for a delivery note.`,
        ],
      },
      { h: 'Is the bottle okay after a delay?' },
      {
        p: `A package held at a facility for a few days, in cold or heat, is a fair thing to wonder about. When it arrives, check the box and the seal. Quell’s storage line reads: {storage}. And the label’s Do not use line says: {doNotUse}. If the order arrives damaged or with a broken tamper seal, contact us within {returnDays} days and we’ll replace it. Our page on [what to check when your order arrives](/guides/what-to-check-when-your-order-arrives) walks through it.`,
      },
      { h: 'When to call us' },
      {
        p: `Call {phone} ({hours}) if the exception note mentions the address, if the tracking hasn’t changed for several days after an exception, or if the package seems to be heading back. Have these ready:`,
      },
      {
        list: [
          `Your order number, from the confirmation email.`,
          `The email address you used at checkout.`,
          `The tracking number and the exact wording of the exception.`,
        ],
      },
      { h: 'What we can and can’t promise' },
      {
        p: `Quell ships from Brentwood, Tennessee, to US addresses only. Our terms say delivery estimates are estimates, not promises, and that risk of loss passes on delivery to the address you provide. We can’t speed up a carrier, but we can help sort out an address and replace orders that arrive damaged, incorrect or with a broken seal. You can [order from the home page](/#buy) when you’re ready to restock.`,
      },
    ],
    faq: [
      {
        q: 'What does delivery exception mean on my eye drop tracking?',
        a: `It means something unexpected interrupted the package’s trip, such as an address problem, no access to the building, bad weather or a damaged label. It doesn’t mean the package is lost.`,
      },
      {
        q: 'Will my package still be delivered after a delivery exception?',
        a: `Often, yes. Weather and holiday holds usually clear on their own. Address problems may need someone to act, so check the address in your shipping email and call us if it’s wrong.`,
      },
      {
        q: 'Who should I call about a delivery exception on a Quell order?',
        a: `Call {phone} ({hours}) with your order number, the email you used at checkout, and the exact wording of the exception on the tracking page.`,
      },
    ],
  },
  {
    slug: 'can-i-return-eye-drops-because-they-look-milky',
    title: 'Can I return eye drops because they look milky?',
    description:
      'Quell is supposed to look milky brown. What that means for a refund: unopened bottles within the window, opened ones, and a bottle whose color changed.',
    category: 'returns',
    addedOn: '2026-11-28',
    body: [
      {
        p: `Yes, if the bottle is unopened: you can get a refund on an unopened bottle of Quell within {returnDays} days of delivery for any reason, including not liking how it looks, and you don’t send it back. But the milky brown look is normal for Quell. An opened bottle can’t be refunded. If the color seems to have changed, don’t use it, and call {phone}.`,
      },
      { h: 'Is the milky color normal?' },
      {
        p: `Yes. Quell’s Drug Facts panel says so in its Other information section: {milky}. The site says it too: {appearance} The look comes from the oils and other ingredients in the formula, including emu oil and light mineral oil, which are mixed into the water-based solution. Our guide on [why Quell is milky brown](/guides/why-is-quell-milky-brown) goes into the ingredients behind it.`,
      },
      {
        p: `Many people expect eye drops to be clear, because a lot of drops are. So a milky brown bottle can be surprising the first time. If that was the only worry, the color itself isn’t a reason to think something is wrong.`,
      },
      { h: 'Refunds on unopened bottles' },
      {
        p: `Our terms are simple on this. If you change your mind about an unopened bottle, for any reason, contact us within {returnDays} days of delivery and we’ll refund the product price. You don’t need to send the bottle back. Original shipping isn’t refunded. To start, call {phone} ({hours}) with your order number. Our page on [refunds on unopened bottles](/guides/how-to-return-an-unopened-bottle) has the rest.`,
      },
      {
        list: [
          `Keep the bottle sealed while you decide.`,
          `Find your order number in the confirmation email.`,
          `Call within {returnDays} days of delivery.`,
          `Tell us which bottles are unopened if your order had more than one.`,
        ],
      },
      { h: 'If you already opened it' },
      {
        p: `For health and safety reasons, opened eye drops can’t be refunded, returned or resold. That holds even if you opened it only to look and didn’t use it. A bottle that has left our hands can’t be confirmed to have been stored as its label requires, so it couldn’t go to anyone else. Our page on [why opened eye drops can’t be returned](/guides/why-opened-eye-drops-cannot-be-returned) explains more.`,
      },
      { h: 'When the color has actually changed' },
      {
        p: `There’s a difference between milky brown, which is expected, and a color change. Quell’s panel has a Do not use line for exactly this: {doNotUse}. If your bottle looks noticeably different from the milky brown the label describes, or different from earlier bottles you’ve used, don’t use it.`,
      },
      {
        list: [
          `Set the bottle aside and don’t put any in your eyes.`,
          `Check where it’s been kept against the storage line: {storage}.`,
          `Note the lot number and date printed on the packaging.`,
          `Call {phone} ({hours}) with your order number and describe what you see.`,
        ],
      },
      {
        p: `We’ll tell you what applies to your bottle. Our guide to [“do not use if it changes color”](/guides/do-not-use-if-the-color-changes) explains the label line.`,
      },
      { h: 'Damaged, incorrect or broken-seal orders' },
      {
        p: `A separate rule covers orders that arrive damaged, incorrect or with a broken tamper seal: contact us within {returnDays} days and we’ll replace the order at no charge. A cracked bottle or a leaking box fits here; an unbroken, sealed bottle that simply looks milky does not. See [what to do if your order arrives damaged](/guides/damaged-order) and [what if the tamper seal is broken?](/guides/broken-tamper-seal) for details.`,
      },
      { h: 'Before you decide' },
      {
        p: `If the look was your only hesitation, read the label and give the bottle a fair look first. The milky appearance is part of how Quell is made: it’s designed to reinforce the tear film’s oil layer to help reduce moisture loss, and the oils are what you’re seeing. If you have other concerns, such as the label’s caution ({warnings}), or questions about using it with other drops, ask a pharmacist before opening it. That way, if it isn’t right for you, the bottle is still sealed and still refundable.`,
      },
      { h: 'If something feels wrong after using it' },
      {
        p: `A refund question and a health question are different calls. If your eyes hurt or your vision changes after using any drop, stop and see a doctor. The label says: {stopUse} Our list of [eye symptoms that need a doctor](/guides/eye-symptoms-that-need-a-doctor) can help you decide how soon.`,
      },
    ],
    faq: [
      {
        q: 'Can I get a refund on Quell if I don’t like the milky color?',
        a: `Yes, if the bottle is unopened and you contact us within {returnDays} days of delivery. You don’t need to send it back. Opened bottles can’t be refunded.`,
      },
      {
        q: 'Are milky eye drops defective?',
        a: `Not in Quell’s case. Its label says: {milky}. A milky brown look is expected; a bottle that has changed color from that is a different matter and shouldn’t be used.`,
      },
      {
        q: 'What should I do if my Quell bottle looks a different color than usual?',
        a: `Don’t use it. The label’s Do not use line covers a change in color. Call {phone} ({hours}) with your order number and the lot number, and describe what you see.`,
      },
    ],
  },
  {
    slug: 'does-quell-contain-edta',
    title: 'Does Quell contain EDTA?',
    description:
      'EDTA isn’t on Quell’s inactive ingredients list. How to check any eye drop label for EDTA under its other names, and what each of Quell’s ten inactives is.',
    category: 'formula',
    addedOn: '2026-11-28',
    body: [
      {
        p: `No. EDTA doesn’t appear on Quell’s Drug Facts panel. The active ingredients are {actives}, and the inactive ingredients are {inactives}. None of those is EDTA or one of the names it’s commonly listed under, such as edetate disodium. If a doctor has told you to avoid a specific ingredient, check the carton you receive and ask your pharmacist.`,
      },
      { h: 'Why people ask about EDTA' },
      {
        p: `People usually look for drops without EDTA for one of three reasons: an eye doctor or allergist told them to avoid it, they reacted to a drop before and are trying to work out which ingredient it was, or they simply prefer a shorter, more familiar ingredient list. Whatever the reason, the answer comes from the label, not from a product’s marketing. Our guide to [the inactive ingredients on an eye drop label](/guides/the-inactive-ingredients-section) explains how that section works.`,
      },
      { h: 'Names EDTA can appear under' },
      {
        p: `Ingredient names on labels aren’t always the short form people search for. EDTA is often printed as edetate disodium, disodium EDTA or a similar chemical name. When you check any drop, read the inactive list slowly and look for "edetate" or "EDTA" anywhere in a name. If you see a word you don’t recognize and you’ve been told to avoid an ingredient, ask a pharmacist before buying rather than guessing.`,
      },
      {
        p: `The front of a box rarely helps here. Claims like “gentle” or “preservative-free” describe the product in general terms and don’t list what’s missing. Only the inactive ingredients section on the Drug Facts panel tells you what’s actually in the bottle, which is why it’s worth photographing or keeping the carton for any drop you use regularly.`,
      },
      { h: 'Quell’s ten inactive ingredients, one by one' },
      {
        p: `Quell lists {inactiveCount} inactive ingredients. Here they are with the guide that covers each:`,
      },
      {
        list: [
          `Caprylyl glycol: see [caprylyl glycol in eye drops](/guides/caprylyl-glycol-in-eye-drops).`,
          `Dead Sea salt (sodium chloride): see [Dead Sea salt in eye drops](/guides/dead-sea-salt-in-eye-drops).`,
          `Emu oil: see [emu oil in eye drops](/guides/emu-oil-in-eye-drops).`,
          `Glyceryl laurate and glyceryl undecylenate: see [glyceryl laurate and glyceryl undecylenate](/guides/glyceryl-laurate-in-eye-drops).`,
          `Manuka honey: see [manuka honey in eye drops](/guides/manuka-honey-in-eye-drops).`,
          `The poloxamer and tromethamine: see [poloxamer 188 and tromethamine](/guides/poloxamer-188-and-tromethamine-in-eye-drops).`,
          `Sterile water: see [sterile water in eye drops](/guides/sterile-water-in-eye-drops).`,
          `Terminalia chebula: see [Terminalia chebula in eye drops](/guides/terminalia-chebula-in-eye-drops).`,
        ],
      },
      {
        p: `As printed on the panel, the full list reads: {inactives}. Our page on [the full Quell ingredients list](/guides/quell-eye-drops-ingredients-list) puts the actives and inactives side by side.`,
      },
      { h: 'Preservative-free, and what that tells you' },
      {
        p: `Quell is a preservative-free lubricating eye drop. That tells you the formula doesn’t rely on a traditional preservative, but it’s not a statement about every other ingredient, so it’s still worth reading the whole list for anything you’ve been told to avoid. The formula is designed to reinforce the tear film’s oil layer to help reduce moisture loss, which is where the oils in the list come in.`,
      },
      { h: 'The panel on your carton is the one that counts' },
      {
        p: `Our [Drug Facts page](/drug-facts) transcribes the panel from the carton. Our terms say the panel printed on the product you receive controls if it ever differs from the website. So if avoiding an ingredient matters to you, read the carton when it arrives, before you open the bottle. If anything there worries you, keep the bottle sealed: unopened bottles can be refunded within {returnDays} days of delivery without sending them back.`,
      },
      { h: 'Allergies and other cautions on the label' },
      {
        p: `An ingredient list answers "is it in there?" It can’t tell you whether a drop is right for you. Quell’s panel carries its own caution: {warnings}. If you’ve reacted to eye drops before, or you’re avoiding an ingredient on medical advice, ask your pharmacist or eye doctor before trying Quell. Bring the carton or a photo of the panel.`,
      },
      { h: 'Questions for your pharmacist' },
      {
        list: [
          `Is any ingredient on this list one I should avoid, given what I reacted to before?`,
          `Does this drop fit with the other eye drops or medicines I use?`,
          `How long should I wait between this and my other drops?`,
          `What should I watch for the first few times I use it?`,
        ],
      },
      { h: 'If something goes wrong after using it' },
      {
        p: `Stop using any drop that causes pain or a change in your vision. The label puts it this way: {stopUse} An eye doctor can find the cause and decide what to do. You can [order Quell from the home page](/#buy) if the list works for you.`,
      },
    ],
    faq: [
      {
        q: 'Does Quell contain EDTA?',
        a: `No. EDTA isn’t on Quell’s Drug Facts panel. Its inactive ingredients are {inactives}.`,
      },
      {
        q: 'What is EDTA called on an eye drop label?',
        a: `It’s often printed as edetate disodium, disodium EDTA or a similar chemical name. Look for "edetate" or "EDTA" anywhere in the inactive ingredients list, and ask a pharmacist about any name you don’t recognize.`,
      },
      {
        q: 'How do I find eye drops without EDTA?',
        a: `Read the inactive ingredients on each drop’s Drug Facts panel, not just the front of the box. If you’re avoiding EDTA on a doctor’s advice, check the carton you receive before opening it, and ask your pharmacist.`,
      },
    ],
  },
  {
    slug: 'all-natural-on-quell-emu-oil-panel',
    title: 'What “all natural” means on Quell’s emu oil panel',
    description:
      'Quell’s carton calls emu oil “an all natural oil.” What that panel says, what it describes and what it doesn’t, and how it fits with the rest of the label.',
    category: 'formula',
    addedOn: '2026-11-28',
    body: [
      {
        p: `On Quell’s carton, “all natural” describes one ingredient: the emu oil. The side panel calls emu oil an all natural oil with a long history of traditional use, and says what it’s there to do in the drop. It isn’t a statement about every ingredient in the bottle or about whether Quell suits you. For that, read the full ingredient list and the warnings.`,
      },
      { h: 'What the emu oil panel says' },
      {
        p: `Quell’s carton has a side panel about emu oil. Here it is, as printed: {emuOil}`,
      },
      {
        p: `That panel does two things. It introduces emu oil and its history, and then it says what the oil is meant to do in an artificial tear: support the tear film’s oil layer to reduce moisture loss. That’s consistent with how the whole product is described: Quell is designed to reinforce the tear film’s oil layer to help reduce moisture loss.`,
      },
      { h: 'Which ingredient “all natural” refers to' },
      {
        p: `Read the sentence closely and the words “all natural oil” attach to emu oil alone. The panel doesn’t say the entire formula is all natural, and we don’t say that either. Quell lists three active ingredients, {actives}, and {inactiveCount} inactive ones: {inactives}. Some, like manuka honey, Dead Sea salt and emu oil, come from natural sources. Our guide to [the natural ingredients in Quell](/guides/natural-ingredients-in-quell) covers which ones those are.`,
      },
      { h: 'Where emu oil sits on the Drug Facts panel' },
      {
        p: `Emu oil is an inactive ingredient. It appears in the inactive list, not beside a percentage in the active ingredients section. The active ingredients are the ones the Drug Facts panel credits with the drop’s purpose: two lubricants and an emollient. Inactive doesn’t mean unimportant; it means the ingredient isn’t one of the listed actives. Our page on [active vs. inactive ingredients](/guides/active-vs-inactive-ingredients-in-eye-drops) explains the difference.`,
      },
      { h: 'Natural doesn’t mean right for everyone' },
      {
        p: `An ingredient’s source tells you where it came from, not how your eyes will respond to it. Quell’s Drug Facts panel carries this caution: {warnings}. That line matters most for people with egg or bird allergies, and it applies whatever words appear on the side panel. If you have either allergy, or you’ve reacted to eye drops before, ask your doctor before using Quell.`,
      },
      {
        list: [
          `Read the Warnings section before the side panels.`,
          `Check the inactive list for any ingredient you’ve been told to avoid.`,
          `Ask a pharmacist if you use other eye drops or eye medicines.`,
          `Keep the carton; the panel on the product you receive is the one that counts.`,
        ],
      },
      { h: 'The other panels on the box' },
      {
        p: `The emu oil panel sits alongside other carton art. One shows a before-and-after picture of the tear film: before, {oilBefore}; after, {oilAfter}. Our guide to [the before-and-after picture on the Quell box](/guides/the-before-and-after-picture-on-the-quell-box) explains it. The front of the box carries the product name and the bird, and our page on [what the front of an eye drop box tells you](/guides/what-the-front-of-an-eye-drop-box-tells-you) covers that side.`,
      },
      { h: 'What the color has to do with it' },
      {
        p: `Oils like emu oil and light mineral oil are part of why Quell looks the way it does. The label says: {milky}. That milky brown look is expected. If a bottle ever looks different from that, the label’s Do not use line applies: {doNotUse}.`,
      },
      { h: 'Questions the panel can’t answer' },
      {
        p: `The emu oil panel isn’t a guide to using the drops. For that, the Drug Facts panel is the place to look: the directions say {directions}, and the handling line says {tip}. Whether emu oil or any other ingredient suits your eyes, especially if you use other drops or wear contact lenses, is a question for your eye doctor or pharmacist; the label doesn’t cover contacts. The full panel is on our [Drug Facts page](/drug-facts), and if you have symptoms that keep returning, an eye doctor can find the cause and decide what to do.`,
      },
    ],
    faq: [
      {
        q: 'Is Quell all natural?',
        a: `The carton calls emu oil an all natural oil, but that describes one ingredient, not the whole formula. Quell lists three active and {inactiveCount} inactive ingredients, and some come from natural sources.`,
      },
      {
        q: 'What does the emu oil panel on the Quell box say?',
        a: `It reads: {emuOil}`,
      },
      {
        q: 'Does all natural mean an eye drop won’t cause a reaction?',
        a: `No. Where an ingredient comes from doesn’t tell you how your eyes will respond. Quell’s label carries a caution for people with egg or bird allergies; ask your doctor if that applies to you.`,
      },
    ],
  },
  {
    slug: 'taking-a-photo-of-your-eye-drop-label',
    title: 'Taking a photo of your eye drop label: what to capture',
    description:
      'A clear photo of your eye drop carton helps at the pharmacy, the eye doctor and when you reorder. Which panels to photograph, and why the box still matters.',
    category: 'label',
    addedOn: '2026-11-28',
    body: [
      {
        p: `To photograph an eye drop label usefully, capture the whole Drug Facts panel in one sharp shot, plus the lot number and expiration date on the carton and bottle, and the front of the box with the product name. Those photos help a pharmacist or eye doctor see exactly what you use. Keep the carton too: the panel printed on the product is the one that counts.`,
      },
      { h: 'Why a photo of the label helps' },
      {
        p: `People are often asked, “What drops are you using?” and can only remember the color of the box. A photo answers that precisely. It’s useful at a pharmacy counter, at an eye exam, when a family member asks what to buy for you, or when you want to compare ingredient lists. It also gives you the lot number and date if you ever need to call about a bottle. Our guide on [whether to keep the box](/guides/should-you-keep-the-box-your-eye-drops-came-in) covers the carton itself.`,
      },
      { h: 'The four shots to take' },
      {
        list: [
          `The full Drug Facts panel, flat and in focus, with every section readable.`,
          `The front of the carton, showing the product name and size.`,
          `The lot number and expiration date where they’re printed on the packaging.`,
          `The bottle itself next to the carton, so it’s clear the two belong together.`,
        ],
      },
      { h: 'Getting the Drug Facts panel readable' },
      {
        p: `Drug Facts panels use small type, and a blurry photo is worse than none. Lay the carton flat on a table near a window in daylight. Hold your phone directly above it, not at an angle, and tap the screen to focus on the text. Turn off the flash, which can cause glare on glossy cartons. Zoom in on the photo afterward and check that you can read the smallest line. If the panel wraps around a corner, take two overlapping shots.`,
      },
      { h: 'What a pharmacist or doctor will look for' },
      {
        p: `On Quell’s panel, these are the sections they’ll likely read first:`,
      },
      {
        list: [
          `Active ingredients: {actives}.`,
          `Inactive ingredients: {inactives}.`,
          `Warnings: {warnings}.`,
          `Directions: {directions}.`,
          `Other information: {milky}; {storage}.`,
        ],
      },
      {
        p: `With that in front of them, they can tell you whether the drop fits with your other medicines and eye drops, which the label itself doesn’t cover. Our list of [questions to ask a pharmacist](/guides/questions-to-ask-your-pharmacist) helps you use the time well.`,
      },
      { h: 'The lot number and date' },
      {
        p: `The lot number identifies the batch your bottle came from, and the expiration date tells you when not to use it past. Both are printed on the packaging rather than in the Drug Facts panel. Photograph them clearly; they’re small and easy to smudge. Our guides on [the lot number](/guides/what-the-lot-number-on-eye-drops-means) and [where the expiration date is](/guides/where-is-the-expiration-date-on-eye-drops) show where to look.`,
      },
      { h: 'Organizing the photos' },
      {
        list: [
          `Make an album or folder on your phone named for your eye drops.`,
          `Add a note with the date you opened the bottle.`,
          `Take new photos when you start a new carton, since the lot and date will change.`,
          `Share the album with a family member who helps you reorder.`,
        ],
      },
      { h: 'A photo isn’t a substitute for the carton' },
      {
        p: `A photo is a backup, not the label. Our terms say the panel printed on the product you receive controls if it ever differs from our website, and the same idea applies to a photo you took months ago of a different carton. Before each new bottle, glance at its own panel. And remember the label’s check that applies to every bottle: {doNotUse}. Our [Drug Facts page](/drug-facts) also shows Quell’s panel as transcribed from the carton.`,
      },
      { h: 'Using photos when something is wrong' },
      {
        p: `If a bottle arrives damaged or with a broken seal, photos of the box, the seal and the lot number help when you call {phone} ({hours}). Damaged, incorrect or broken-seal orders are replaced if you contact us within {returnDays} days. If you think a bottle caused a problem, our guide to [reporting a problem with eye drops](/guides/how-to-report-a-problem-with-eye-drops) explains your options. And if your eyes hurt or your vision changes, stop and see a doctor: {stopUse}`,
      },
    ],
    faq: [
      {
        q: 'Should I take a picture of my eye drop label?',
        a: `It’s a good idea. A sharp photo of the Drug Facts panel, the front of the box and the lot number and date lets a pharmacist or eye doctor see exactly what you use, and helps when you reorder.`,
      },
      {
        q: 'What should I show my pharmacist about my eye drops?',
        a: `The full Drug Facts panel, especially the active and inactive ingredients, the warnings and the directions, plus a list of every other drop and medicine you use. The carton or a clear photo of it works.`,
      },
      {
        q: 'Is a photo of the label as good as the box?',
        a: `It’s a helpful backup, but the panel printed on the product you have is the one that counts. Check each new carton’s own panel before you open the bottle.`,
      },
    ],
  },
]
