import type { Guide } from '@/lib/guide-types'

export const DAILY_20261129_E: Guide[] = [
  /*
   * Sources fetched 2026-11-29 for dry-eye-relief-hanford-ca:
   * - NOAA Regional Climate Centers ACIS (data.rcc-acis.org), 1991-2020 monthly
   *   normals for USW00053119, HANFORD MUNICIPAL AP, CA, elev 249 ft
   *   (saved: .daily-job/acis1129/USW00053119.json). Rows: month, normal max F,
   *   normal precip in, normal min F; snowfall M (left out).
   *   Jan 56.6/1.56/37.0, Feb 63.0/1.44/38.9, Mar 69.8/1.49/43.5, Apr 76.3/0.72/47.2,
   *   May 84.6/0.35/53.8, Jun 92.5/0.07/59.5, Jul 98.2/0.02/64.0, Aug 97.4/0.00/62.4,
   *   Sep 92.1/0.04/57.4, Oct 80.7/0.46/48.5, Nov 66.6/0.62/39.8, Dec 56.7/1.36/35.3.
   *   Monthly precip sums to 8.13 in; Jun-Sep 0.13 in; Dec-Feb 4.36 in.
   * No humidity or wind numbers: the station is not in relhum23/wndspd23.
   */
  {
    slug: 'dry-eye-relief-hanford-ca',
    title: 'Dry eye relief in Hanford, California',
    description:
      'Hanford’s airport gets about 8 inches of rain a year and almost none from June to September. NOAA’s numbers and everyday dry eye relief for the valley.',
    category: 'local',
    addedOn: '2026-11-29',
    body: [
      {
        p: `Dry eye relief in Hanford starts with a long, nearly rainless summer and a cool winter spent mostly indoors with the heat on. NOAA’s normals for Hanford Municipal Airport show July highs near 98°F and barely a tenth of an inch of rain from June through September. Keep vents off your face, take screen breaks, use a lubricating drop exactly as labeled, and see an eye doctor for pain or vision changes.`,
      },
      { h: 'Hanford’s weather in NOAA’s records' },
      {
        p: `NOAA’s 1991–2020 climate normals for Hanford Municipal Airport, which sits at about 250 feet on the valley floor, describe a hot, dry summer and a short wet season. As published through the National Weather Service’s NOWData, the station’s monthly numbers look like this:`,
      },
      {
        list: [
          `Monthly rain normals add up to about 8.1 inches a year.`,
          `January is the wettest month at 1.56 inches, with February (1.44) and March (1.49) close behind.`,
          `August’s normal is listed as 0.00 inches, and July’s is 0.02.`,
          `The normal July high is 98.2°F, and August follows at 97.4°F.`,
          `December is the coldest month, with a normal low of 35.3°F and a high of 56.7°F.`,
        ],
      },
      {
        p: `Put simply, Hanford has a wet season and a dry season, and the dry one is very dry. From December through February the station averages about 4.4 inches, more than half of the whole year. From June through September it averages about 0.13 inches combined.`,
      },
      { h: 'Four nearly rainless months' },
      {
        p: `Summer in Hanford is not just hot. It’s hot day after day with almost nothing to break it up. A July afternoon at 98°F followed by a normal low of 64°F means a swing of about 34 degrees between dawn and the hottest part of the day. Mornings are the gentle part. By mid-afternoon the air is at its warmest, and warm air pulls water off the eye’s surface faster between blinks.`,
      },
      {
        p: `People who work outside learn to front-load the day. That habit helps the eyes too:`,
      },
      {
        list: [
          `Do yard work, errands on foot and dog walks before about 10 a.m. in July and August.`,
          `Wear wraparound sunglasses outdoors; they cut glare and block moving air from the sides.`,
          `Park in shade when you can, so the car’s air conditioning doesn’t have to blast at full speed when you get in.`,
          `Step inside and close your eyes gently for a minute after a long stretch in the sun.`,
        ],
      },
      { h: 'Six months of air conditioning' },
      {
        p: `NOAA’s normal highs top 80°F every month from May (84.6°F) through October (80.7°F). That’s half the year with the air conditioner doing a lot of work in houses, offices, stores and cars. Cooled air moving across your face is one of the most common reasons eyes feel dry indoors, even when you never set foot outside in the heat.`,
      },
      {
        list: [
          `Aim dashboard vents at your chest or the windshield, not your eyes.`,
          `Move a desk away from a ceiling vent, or angle the vent’s louvers away from where you sit.`,
          `Set a ceiling fan to its lowest speed at night, or switch it off once the room has cooled.`,
          `Look away from your phone or monitor every so often and blink fully; concentration on a screen slows blinking.`,
        ],
      },
      {
        p: `Our guide to [dry eyes in the car](/guides/why-do-my-eyes-feel-dry-in-the-car) goes vent by vent, which matters on long valley drives for work and errands.`,
      },
      { h: 'Dust on dry ground' },
      {
        p: `By late summer, months without rain leave dirt roads, unplanted ground and road shoulders loose and powdery. Wind, trucks and equipment lift that dust easily. A lubricating drop is for everyday dryness. It is not for grit, chaff or anything else that has landed in the eye. If something gets in your eye and blinking doesn’t clear it, or if it scratches, burns or blurs your sight, get it checked by an eye doctor or urgent care instead of reaching for a bottle.`,
      },
      { h: 'Winter: the rain returns, and so does the heater' },
      {
        p: `December and January lows in the mid-30s send most households to the thermostat. Heating cool air without adding moisture lowers its relative humidity, which is why a living room can feel parched even in the one stretch of the year when it actually rains. A small humidifier in the bedroom, a chair moved away from the floor register, and a thermostat set a little lower at night all help. Our page on [whether a humidifier helps dry eyes](/guides/does-a-humidifier-help-dry-eyes) covers sizes and cleaning.`,
      },
      {
        p: `If you’ve read our [Visalia guide](/guides/dry-eye-relief-visalia-ca) or our [Fresno guide](/guides/dry-eye-relief-fresno-ca), you’ll recognize the valley pattern. Hanford’s own station is the one that matters here, and its numbers are what this page uses.`,
      },
      { h: 'What Quell’s label covers in valley heat' },
      {
        p: `Quell is a lubricating eye drop designed to reinforce the tear film’s oil layer to help reduce moisture loss. The Drug Facts panel lists its Uses as: {uses}. The directions read: {directions}. Every time you open it, follow the handling line: {tip}.`,
      },
      {
        p: `Storage needs real attention in Hanford. The label says: {storage}. A July high of 98°F outdoors means a closed car or a mailbox in the sun climbs well past the top of that range, so carry the bottle with you instead of leaving it in the glove box. The caution line reads: {warnings}. The whole panel is on the [Drug Facts page](/drug-facts).`,
      },
      { h: 'Getting Quell in Hanford' },
      {
        p: `We ship from Brentwood, Tennessee, to Hanford and every other US address. You check out as a guest, shipping is {shipping} on smaller orders, and {freeBottles} or more bottles ship free. Tracking arrives by email once the order ships; no delivery date is promised, so order before you’re down to your last bottle. In summer, bring the package in soon after it arrives. Unopened bottles can be refunded within {returnDays} days of delivery without being sent back. See the [Hanford page](/eye-drops/hanford-ca) or the [California page](/eye-drops/state/california), or [order from the home page](/#buy).`,
      },
      { h: 'Finding an eye doctor in or near Hanford' },
      {
        p: `A drop is for everyday dryness. Finding out why your eyes keep feeling dry, and deciding what to do about it, belongs to an eye doctor. Either an optometrist or an ophthalmologist can examine dry, irritated eyes; our guide to [choosing between them](/guides/optometrist-or-ophthalmologist) explains the difference. Bring the drops you use, a note of when your eyes feel worst (a July afternoon, a winter evening by the heater), and any medicines you take.`,
      },
      {
        p: `Don’t wait for an appointment if something is wrong. The label spells it out: {stopUse} Our list of [eye symptoms that need a doctor](/guides/eye-symptoms-that-need-a-doctor) covers the signs that shouldn’t wait.`,
      },
    ],
    faq: [
      {
        q: 'How much rain does Hanford, California get a year?',
        a: `NOAA’s 1991–2020 monthly normals for Hanford Municipal Airport add up to about 8.1 inches a year. January is the wettest month at 1.56 inches, and June through September together average about 0.13 inches.`,
      },
      {
        q: 'How hot does Hanford get in July?',
        a: `The normal July high at Hanford Municipal Airport is 98.2°F, with a normal low of 64.0°F. August is close behind at 97.4°F.`,
      },
      {
        q: 'Why do my eyes feel dry in Hanford in the summer?',
        a: `Hanford’s summers are hot and nearly rainless, and air conditioning runs from May into October. Warm, moving air speeds up tear evaporation, and long screen sessions indoors slow blinking.`,
      },
      {
        q: 'Can I order Quell eye drops to Hanford, CA?',
        a: `Yes. Quell ships from Brentwood, Tennessee, to US addresses, including Hanford. No delivery date is promised, and in hot months it’s worth bringing the package inside soon after delivery.`,
      },
    ],
  },
  /*
   * Sources fetched 2026-11-29 for dry-eye-relief-watertown-ny:
   * - NOAA Regional Climate Centers ACIS (data.rcc-acis.org), 1991-2020 monthly
   *   normals for USW00094790, WATERTOWN INTERNATIONAL AIRPORT, NY, elev 311 ft
   *   (saved: .daily-job/acis1129/USW00094790.json). Rows: month, normal max F,
   *   normal precip in, normal min F; snowfall M (left out).
   *   Jan 29.8/2.86/10.0, Feb 31.4/2.18/10.7, Mar 40.0/2.37/20.7, Apr 53.7/3.07/32.5,
   *   May 66.2/2.97/43.7, Jun 74.5/3.09/53.1, Jul 79.2/3.01/58.8, Aug 78.2/3.20/56.7,
   *   Sep 71.2/3.56/48.8, Oct 58.4/4.22/39.2, Nov 46.6/3.40/29.5, Dec 35.5/3.14/19.0.
   *   Monthly precip sums to 37.07 in; every month above 2 in; Oct wettest, Feb driest.
   * No humidity or wind numbers: the station is not in relhum23/wndspd23.
   */
  {
    slug: 'dry-eye-relief-watertown-ny',
    title: 'Dry eye relief in Watertown, New York',
    description:
      'Watertown’s airport averages January highs below 30°F and lows near 10°F. NOAA’s numbers on its long cold season and how to keep eyes comfortable indoors.',
    category: 'local',
    addedOn: '2026-11-29',
    body: [
      {
        p: `Dry eye relief in Watertown is mostly a winter job. NOAA’s normals for Watertown International Airport put January highs below 30°F and lows near 10°F, so furnaces, car heaters and space heaters run for months, and heated indoor air dries the tear film between blinks. Add moisture at home, keep heat vents off your face, blink fully at screens, use a lubricating drop as labeled, and see an eye doctor for pain or vision changes.`,
      },
      { h: 'Watertown in NOAA’s 1991–2020 normals' },
      {
        p: `NOAA’s climate normals for Watertown International Airport, at about 310 feet, are the official long-term averages for the area, the same figures the National Weather Service publishes through NOWData. A few stand out:`,
      },
      {
        list: [
          `January’s normal high is 29.8°F and its normal low is 10.0°F. February is barely warmer, at 31.4°F and 10.7°F.`,
          `From November through March, every month’s normal low is below freezing.`,
          `July is the warmest month, with a normal high of 79.2°F.`,
          `Monthly precipitation normals add up to about 37 inches a year, and every month averages more than 2 inches.`,
          `October is the wettest month at 4.22 inches; February is the driest at 2.18.`,
        ],
      },
      { h: 'Two months that stay below freezing' },
      {
        p: `When a month’s normal high is under 32°F, as January’s and February’s are, an ordinary day doesn’t thaw. Cold air carries very little water even when it feels raw and damp. That matters the moment you bring it indoors: warming January air to 68°F without adding moisture drops its relative humidity sharply. The outside looks wet and white; the air in the kitchen is anything but.`,
      },
      {
        p: `Outdoors, cold wind on the face makes the eyes water, and that watering can leave them feeling scratchier once you’re back inside. A scarf pulled up, a hat brim, and glasses or sunglasses that block wind from the sides all help on the walk from the parking lot.`,
      },
      { h: 'Five months of furnace weather' },
      {
        p: `With normal lows below freezing from November into March, heating season in Watertown is long. A few changes help the air your eyes sit in for most of the day:`,
      },
      {
        list: [
          `Run a cool-mist humidifier in the bedroom, and clean it as its maker directs.`,
          `Move your favorite chair away from radiators, baseboard units and floor registers.`,
          `Lower the thermostat a few degrees at night; cooler air holds on to more of its relative humidity.`,
          `Keep a space heater pointed at your feet, not your face.`,
        ],
      },
      {
        p: `Our guides to [radiator heat](/guides/dry-eyes-from-radiator-heat) and [baseboard heat](/guides/dry-eyes-from-baseboard-heat) cover two systems common in older houses.`,
      },
      { h: 'Wet all year, dry at the eye' },
      {
        p: `It’s fair to ask how a place with rain or snow in every month can be hard on the eyes. The answer is that the weather outside and the air you breathe for most of the day are not the same thing. In summer, the windows are open and the air is mild. From late fall on, most of life happens in heated rooms, cars and stores, and that’s where tears evaporate fastest.`,
      },
      {
        p: `Screens make it worse in any season. People blink less while they focus on a monitor or phone, and each skipped blink leaves the eye exposed a little longer. Look across the room now and then, and finish each blink.`,
      },
      { h: 'Cold mornings in the car' },
      {
        p: `A January morning near 10°F means scraping the windshield and running the defroster at full blast. That stream of hot, dry air is aimed right at the driver. Once the glass is clear, turn the fan down and point the vents toward your chest or feet. On long drives, heated seats can warm you without blowing anything at your face. Our guide to [driving in winter with dry eyes](/guides/dry-eyes-when-driving-in-winter) has more.`,
      },
      { h: 'Short, mild summers' },
      {
        p: `Watertown’s warm season is brief and gentle by most standards. June averages a high of 74.5°F and July 79.2°F, so many homes run little or no air conditioning. Summer is a good time to spend more of the day outdoors, with sunglasses for glare. Late September brings normal highs back down to 71°F, and by October, the wettest month, the furnace is often back on.`,
      },
      { h: 'What Quell’s label says' },
      {
        p: `Quell is a lubricating eye drop designed to reinforce the tear film’s oil layer to help reduce moisture loss. Its Uses line reads: {uses}. The directions say: {directions}. One handling rule applies every time: {tip}.`,
      },
      {
        p: `Cold matters for storage here. The label says: {storage}. A car parked outside on a January night near 10°F falls far below that range, so keep the bottle in an inside pocket or bring it in with you. The caution line reads: {warnings}. The full panel is on our [Drug Facts page](/drug-facts), and our guide on [eye drops in a cold car](/guides/can-eye-drops-freeze-in-a-cold-car) covers what to do if a bottle was left out.`,
      },
      { h: 'Ordering Quell to Watertown' },
      {
        p: `We ship from Brentwood, Tennessee, to Watertown like any other US address. Checkout is as a guest, shipping is {shipping}, and orders of {freeBottles} or more bottles ship free. Tracking comes by email; there’s no promised delivery date, and winter storms can slow packages, so reorder with time to spare. Bring a delivered package inside promptly in cold weather. The [Watertown page](/eye-drops/watertown-ny) and the [New York page](/eye-drops/state/new-york) have local details, and our [Syracuse guide](/guides/dry-eye-relief-syracuse-ny) covers the city to the south.`,
      },
      { h: 'When to see an eye doctor in Watertown' },
      {
        p: `Dryness that hangs on through the whole heating season, or comes back every winter, is worth an exam. An optometrist or an ophthalmologist can look for the cause and decide what to do; our guide to [which kind of eye doctor to see](/guides/optometrist-or-ophthalmologist) explains the difference. Bring your drops and a short note of when your eyes feel worst.`,
      },
      {
        p: `Some signs shouldn’t wait for an appointment. The label says: {stopUse} Our page of [eye symptoms that need a doctor](/guides/eye-symptoms-that-need-a-doctor) lists the rest.`,
      },
    ],
    faq: [
      {
        q: 'How cold does Watertown, NY get in January?',
        a: `NOAA’s 1991–2020 normals for Watertown International Airport list a January high of 29.8°F and a low of 10.0°F. February is nearly as cold, at 31.4°F and 10.7°F.`,
      },
      {
        q: 'What is the wettest month in Watertown, New York?',
        a: `October, at 4.22 inches in NOAA’s normals for the airport. February is the driest at 2.18 inches, and every month averages more than 2 inches.`,
      },
      {
        q: 'Why are my eyes so dry in a Watertown winter?',
        a: `From November through March, normal lows are below freezing, so heat runs for months. Warming cold air without adding moisture lowers its relative humidity, which dries the tear film faster indoors.`,
      },
      {
        q: 'Does Quell ship to Watertown, New York?',
        a: `Yes. Quell ships from Brentwood, Tennessee, to US addresses, including Watertown. No delivery date is promised, so in winter it helps to reorder early and bring the package in soon after it arrives.`,
      },
    ],
  },
  /*
   * Sources fetched 2026-11-29 for dry-eye-relief-muskogee-ok:
   * - NOAA Regional Climate Centers ACIS (data.rcc-acis.org), 1991-2020 monthly
   *   normals for USW00093953, MUSKOGEE DAVIS FIELD, OK, elev 602 ft
   *   (saved: .daily-job/acis1129/USW00093953.json). Rows: month, normal max F,
   *   normal precip in, normal min F; snowfall M (left out).
   *   Jan 49.5/2.33/28.2, Feb 54.4/2.17/32.0, Mar 63.6/3.36/40.7, Apr 72.0/4.11/48.9,
   *   May 78.9/5.49/58.4, Jun 87.1/4.42/67.0, Jul 92.3/3.60/70.9, Aug 92.3/3.09/69.6,
   *   Sep 84.6/4.33/61.8, Oct 74.1/4.12/49.9, Nov 61.9/3.35/38.9, Dec 51.6/2.86/31.0.
   *   Monthly precip sums to 43.23 in; May wettest, Feb driest.
   * No humidity or wind numbers: the station is not in relhum23/wndspd23.
   */
  {
    slug: 'dry-eye-relief-muskogee-ok',
    title: 'Dry eye relief in Muskogee, Oklahoma',
    description:
      'Muskogee averages about 43 inches of rain a year, yet eyes still feel dry. NOAA’s Davis Field numbers, the AC and heater seasons, and simple relief.',
    category: 'local',
    addedOn: '2026-11-29',
    body: [
      {
        p: `Dry eye relief in Muskogee isn’t about a dry climate. NOAA’s normals for Davis Field show about 43 inches of rain a year, but July and August highs of 92°F keep air conditioning running for months, and winter lows near freezing bring out the heaters. Both dry the air your eyes sit in. Aim vents away from your face, take screen breaks, use a lubricating drop as labeled, and see an eye doctor for pain or vision changes.`,
      },
      { h: 'What NOAA’s Davis Field normals show' },
      {
        p: `Muskogee’s official weather station is Davis Field, the city’s airport, at about 600 feet. NOAA’s 1991–2020 climate normals for it, the same figures the National Weather Service publishes through NOWData, describe a wet, warm place with a real winter:`,
      },
      {
        list: [
          `Monthly precipitation normals add up to about 43.2 inches a year.`,
          `May is the wettest month at 5.49 inches. June (4.42), September (4.33) and October (4.12) are also wet.`,
          `February is the driest month at 2.17 inches, followed by January at 2.33.`,
          `July and August share a normal high of 92.3°F, with lows near 70°F.`,
          `January’s normal low is 28.2°F, and December’s is 31.0°F.`,
        ],
      },
      { h: 'Why do my eyes feel dry in such a wet place?' },
      {
        p: `Rain falls outside; most of the day happens inside. In Muskogee, normal highs pass 84°F every month from June through September, which means about four months when homes, cars, stores and offices keep the air conditioning running. Then, from December through February, normal lows sit at or below freezing and the furnace takes over. In both seasons, air moving through a vent and across your face speeds up tear evaporation.`,
      },
      {
        p: `There’s also the screen factor. People blink less while reading, scrolling or watching, so a long evening on the couch with a phone can leave eyes gritty no matter what the weather is doing.`,
      },
      { h: 'May storms and spring yard work' },
      {
        p: `May’s 5.49 inches usually arrive in bursts, and the days in between are when everyone gets outside to mow, trim and plant. That work kicks up dust, grass clippings and pollen around the face. A few habits keep it from turning into a long evening of rubbing your eyes:`,
      },
      {
        list: [
          `Wear wraparound sunglasses or safety glasses while mowing or using a trimmer.`,
          `Wash your face and hands after yard work and before touching your eyes.`,
          `If grit or a clipping gets in your eye and blinking doesn’t clear it, see an eye doctor or urgent care. A lubricating drop isn’t for something stuck in the eye.`,
        ],
      },
      { h: 'July and August at 92 degrees' },
      {
        p: `Midsummer in Muskogee means ceiling fans, window units and central air working hard. The heat itself is outdoors, but the dry, cool air is indoors, and you spend hours in it. Small changes help:`,
      },
      {
        list: [
          `Turn the bedroom ceiling fan to low, or off, once the room cools at night.`,
          `Point the car’s vents at your chest, and use the recirculate setting less on long highway drives.`,
          `Keep a desk fan aimed at your body rather than your face.`,
          `Plan outdoor chores for the morning, before the afternoon heat peaks.`,
        ],
      },
      { h: 'Fall rain and Friday nights' },
      {
        p: `September and October bring a second wet season, with more than 4 inches each, and evenings cool off fast. October’s normal low is 49.9°F, so a high school football game or a late soccer practice starts warm and ends with cold air on the face. A cap with a brim, glasses that block wind from the sides, and a few slow blinks during timeouts help. Keep the bottle in a pocket rather than a cold car.`,
      },
      { h: 'Winter nights near freezing' },
      {
        p: `Muskogee’s winters are short but real. January and February are the driest months on the station’s record as well as the coldest, and that’s when heated rooms feel the most parched. A humidifier in the bedroom helps, and so does sitting away from floor registers and space heaters. Our guide to [winter heating and dry eyes](/guides/winter-heating-and-dry-eyes) walks through each kind of heat.`,
      },
      { h: 'Quell’s label, line by line' },
      {
        p: `Quell is a lubricating eye drop designed to reinforce the tear film’s oil layer to help reduce moisture loss. Its Uses read: {uses}. The directions: {directions}. The handling line: {tip}. And the caution: {warnings}.`,
      },
      {
        p: `For storage, the label says: {storage}. A parked car on a July afternoon in Muskogee climbs well past the top of that range, and a January night can drop below the bottom, so carry the bottle with you. If it ever looks off, the panel is clear: {doNotUse}. Everything else is on the [Drug Facts page](/drug-facts).`,
      },
      { h: 'Ordering Quell to Muskogee' },
      {
        p: `We ship from Brentwood, Tennessee, to Muskogee and every other US address. Checkout is as a guest, shipping is {shipping}, and orders of {freeBottles} or more bottles ship free. You’ll get tracking by email; there’s no promised delivery date, so order before you run out. Unopened bottles can be refunded within {returnDays} days of delivery, and you don’t send them back. See the [Muskogee page](/eye-drops/muskogee-ok) and the [Oklahoma page](/eye-drops/state/oklahoma), or our [Tulsa guide](/guides/dry-eye-relief-tulsa-ok) for the city up the road.`,
      },
      { h: 'Finding an eye doctor around Muskogee' },
      {
        p: `If your eyes feel dry most weeks of the year, an exam is the next step. Both optometrists and ophthalmologists see people for dry, irritated eyes, and finding the cause and deciding what to do is their call. Our guide to [optometrists and ophthalmologists](/guides/optometrist-or-ophthalmologist) explains who does what. Bring your drops, a list of medicines, and notes on when it’s worst: AC season, heater season, or both.`,
      },
      {
        p: `Some symptoms need a doctor sooner. The label says: {stopUse} Our page of [eye symptoms that need a doctor](/guides/eye-symptoms-that-need-a-doctor) has the full list.`,
      },
    ],
    faq: [
      {
        q: 'What is the wettest month in Muskogee, Oklahoma?',
        a: `May, at 5.49 inches in NOAA’s 1991–2020 normals for Davis Field. February is the driest at 2.17 inches, and the year adds up to about 43 inches.`,
      },
      {
        q: 'How hot does Muskogee get in the summer?',
        a: `July and August both have a normal high of 92.3°F at Davis Field, with lows near 70°F. Normal highs stay above 84°F from June through September.`,
      },
      {
        q: 'Why do my eyes feel dry in Muskogee when it rains so much?',
        a: `Most of the day is spent indoors, where air conditioning runs from June through September and heat runs in winter. Air moving through vents speeds up tear evaporation, whatever the weather outside.`,
      },
      {
        q: 'Can I get Quell delivered to Muskogee, OK?',
        a: `Yes. Quell ships from Brentwood, Tennessee, to US addresses, including Muskogee. Tracking arrives by email, and no delivery date is promised.`,
      },
    ],
  },
  /*
   * Sources fetched 2026-11-29 for dry-eye-relief-bountiful-ut:
   * - NOAA Regional Climate Centers ACIS (data.rcc-acis.org), 1991-2020 monthly
   *   normals for USC00420819, BOUNTIFUL BENCH, UT, elev 4950 ft
   *   (saved: .daily-job/acis1129/USC00420819.json). Rows: month, normal max F,
   *   normal precip in, normal min F, normal snowfall in.
   *   Jan 36.0/2.85/22.8/25.0, Feb 41.1/2.61/26.7/21.4, Mar 50.7/3.22/33.9/17.8,
   *   Apr 56.9/3.74/39.2/10.7, May 66.9/2.96/48.2/1.1, Jun 77.7/1.43/57.2/0.0,
   *   Jul 86.6/0.73/66.3/0.0, Aug 84.3/0.97/64.5/0.0, Sep 74.1/1.60/54.9/0.1,
   *   Oct 60.1/2.22/42.5/2.8, Nov 46.4/2.50/31.4/16.2, Dec 36.4/2.75/23.4/23.8.
   *   Monthly precip sums to 27.58 in; snowfall sums to 118.9 in; Jun-Aug precip 3.13 in.
   * - bountiful.gov home page, fetched 2026-11-29 (checked; no landmark from it is used).
   * No humidity or wind numbers: the station is not in relhum23/wndspd23.
   */
  {
    slug: 'dry-eye-relief-bountiful-ut',
    title: 'Dry eye relief in Bountiful, Utah',
    description:
      'Bountiful’s bench station sits near 4,950 feet and averages about 119 inches of snow. NOAA’s numbers, dry Julys, and dry eye relief at home.',
    category: 'local',
    addedOn: '2026-11-29',
    body: [
      {
        p: `Dry eye relief in Bountiful means handling two very different seasons. NOAA’s normals for the Bountiful Bench station, at about 4,950 feet, show roughly 119 inches of snow a year and a July with only 0.73 inches of rain. Snow glare and furnace heat dry the eyes in winter; dry summer air does it in July. Wear sunglasses, add moisture indoors, use a lubricating drop as labeled, and see an eye doctor for pain or vision changes.`,
      },
      { h: 'Bountiful Bench: a station near 5,000 feet' },
      {
        p: `NOAA’s 1991–2020 climate normals for the Bountiful Bench station come from a station whose name places it on the bench. As published through the National Weather Service’s NOWData, the station’s numbers include:`,
      },
      {
        list: [
          `About 27.6 inches of precipitation in a normal year, with April the wettest month at 3.74 inches.`,
          `July is the driest month at 0.73 inches, and June through August together average about 3.1 inches.`,
          `Normal snowfall adds up to about 119 inches, led by January (25.0), December (23.8) and February (21.4).`,
          `July’s normal high is 86.6°F; January’s normal low is 22.8°F.`,
        ],
      },
      {
        p: `Elevation shapes all of it. Air at nearly a mile up is thinner and often clearer, sunlight is strong, and the snow that piles up from November to April reflects much of that light back toward your face.`,
      },
      { h: 'About 119 inches of snow' },
      {
        p: `Snow is the defining feature of a Bountiful winter on the bench. November averages 16.2 inches, December 23.8, January 25.0, February 21.4, March 17.8 and even April 10.7. That adds up to a lot of time with a shovel, a snowblower or a scraper in your hand, and a lot of bright, reflected light.`,
      },
      {
        list: [
          `Wear sunglasses when you shovel on a sunny morning after a storm; squinting into glare turns full blinks into partial ones.`,
          `Turn your face away from blowing snow, and wear goggles when you run a snowblower into the wind.`,
          `Come inside every so often and close your eyes gently for a minute.`,
          `If snow, ice or grit gets in your eye and blinking doesn’t clear it, see an eye doctor or urgent care.`,
        ],
      },
      {
        p: `Our guide to [dry eyes when shoveling snow](/guides/dry-eyes-when-shoveling-snow) has more on cold, glare and effort together.`,
      },
      { h: 'July: the driest month on the bench' },
      {
        p: `After April’s rain and spring snowmelt, the year turns dry quickly. June averages 1.43 inches, July 0.73 and August 0.97, while normal highs climb to 86.6°F in July. Summer days are warm and bright, and the yard, the garden and the trails get most of the attention. Wraparound sunglasses, a hat with a brim, and outdoor work early in the morning all spare your eyes the harshest part of the afternoon.`,
      },
      {
        p: `Indoors, air conditioning moves a lot of air. Keep vents and fans aimed away from where you sit, and turn the bedroom fan down at night.`,
      },
      { h: 'Four months of nights below freezing' },
      {
        p: `From November through February, every month’s normal low on the bench is below freezing, with January at 22.8°F. Furnaces run most of the time, and heated air can feel parched even on a gray day with snow falling outside. A bedroom humidifier, a slightly lower thermostat at night, and a chair moved away from the heat register help. Our guide to [winter heating and dry eyes](/guides/winter-heating-and-dry-eyes) covers each kind of system.`,
      },
      { h: 'Commutes, screens and the drive down the hill' },
      {
        p: `Many Bountiful residents drive toward Salt Lake City or north toward Ogden for work. On a cold morning that means defroster air blowing straight at the driver. Once the windshield clears, turn the fan down and aim the vents at your chest. At a desk, look away from the screen every so often and finish your blinks; focusing on a monitor slows blinking. Our [Salt Lake City guide](/guides/dry-eyes-in-salt-lake-city) and [Ogden guide](/guides/dry-eye-relief-ogden-ut) cover the cities on either side.`,
      },
      { h: 'Reading Quell’s label' },
      {
        p: `Quell is a lubricating eye drop designed to reinforce the tear film’s oil layer to help reduce moisture loss. The label’s Uses: {uses}. Its directions: {directions}. And before every use: {tip}.`,
      },
      {
        p: `Storage cuts both ways here. The label says: {storage}. A car parked on the bench on a January night near 23°F falls below that range, and a dashboard in July can climb above it, so keep the bottle with you. The caution line reads: {warnings}. The full panel is on the [Drug Facts page](/drug-facts).`,
      },
      { h: 'Getting Quell delivered to Bountiful' },
      {
        p: `We ship from Brentwood, Tennessee, to Bountiful and every other US address. Checkout is as a guest, shipping is {shipping}, and {freeBottles} or more bottles ship free. Tracking arrives by email; no delivery date is promised, and snowstorms can slow deliveries, so reorder early in winter and bring the package in from the porch soon after it arrives. Unopened bottles can be refunded within {returnDays} days of delivery without being sent back. See the [Bountiful page](/eye-drops/bountiful-ut) and the [Utah page](/eye-drops/state/utah), or [order from the home page](/#buy).`,
      },
      { h: 'Finding a dry eye doctor in Bountiful' },
      {
        p: `Dryness that comes back every winter, or every July, is worth an exam. An optometrist or an ophthalmologist can examine your eyes, look for the cause, and decide what to do. Our guide to [choosing between the two](/guides/optometrist-or-ophthalmologist) explains the difference. Bring your drops and a note of when your eyes bother you most: shoveling days, furnace evenings or summer afternoons.`,
      },
      {
        p: `Some symptoms shouldn’t wait. The label says: {stopUse} Our list of [eye symptoms that need a doctor](/guides/eye-symptoms-that-need-a-doctor) covers the rest.`,
      },
    ],
    faq: [
      {
        q: 'How much snow does Bountiful, Utah get?',
        a: `NOAA’s 1991–2020 normals for the Bountiful Bench station add up to about 119 inches of snow a year. January averages 25.0 inches and December 23.8.`,
      },
      {
        q: 'What is the driest month in Bountiful, Utah?',
        a: `July, at 0.73 inches in NOAA’s normals for the Bountiful Bench station. June through August together average about 3.1 inches.`,
      },
      {
        q: 'Why do my eyes get dry in Bountiful in winter?',
        a: `Furnaces run for months, since normal lows on the bench stay below freezing from November through February. Snow glare outdoors makes people squint, and squinting replaces full blinks with partial ones.`,
      },
      {
        q: 'Does Quell ship to Bountiful, UT?',
        a: `Yes. Quell ships from Brentwood, Tennessee, to US addresses, including Bountiful. No delivery date is promised, so in snowy months it helps to reorder early.`,
      },
    ],
  },
  {
    slug: 'dry-eyes-after-a-day-at-an-amusement-park',
    title: 'Dry eyes after a day at an amusement park',
    description:
      'Wind on fast rides, hours of sun, long lines on your phone and fireworks at closing: why a park day leaves eyes dry, and what to pack and do.',
    category: 'using',
    addedOn: '2026-11-29',
    body: [
      {
        p: `A day at an amusement park dries your eyes through wind on fast rides, hours of sun and glare, long lines spent looking at a phone, and smoke or wind at an evening fireworks show. Wear sunglasses with a strap, close your eyes on the fastest drops, blink fully in line, and keep your eye drops in a bag in the shade. See an eye doctor for pain, vision changes or anything stuck in the eye.`,
      },
      { h: 'Why do my eyes feel dry after a theme park?' },
      {
        p: `Each part of a park day is mild on its own. A day of ten or twelve hours puts them back to back:`,
      },
      {
        list: [
          `Speed: a coaster or drop ride pushes air straight into open eyes, and most riders keep them wide open.`,
          `Sun: walking paths, water features and pale pavement reflect light, and squinting replaces full blinks with partial ones.`,
          `Screens: wait-time apps, photos and group texts keep eyes on a phone for much of the time in line.`,
          `Air conditioning: indoor rides, shows and restaurants are often cold and breezy after a hot walk.`,
          `Night: fireworks, smoke and cooler evening wind arrive just as you’re most worn out.`,
        ],
      },
      { h: 'On the rides' },
      {
        p: `Wind at speed is the most direct cause of dry, stinging eyes at a park. You can’t slow the ride, but you can shield your eyes:`,
      },
      {
        list: [
          `Wear sunglasses with a strap or a snug fit, if the ride allows them; many require loose items to be stowed, so follow posted rules.`,
          `Close your eyes for the fastest stretch of a drop or launch, then open them and blink a few times.`,
          `Sit away from the front row on very windy rides if your eyes bother you.`,
          `After a water ride, wait for splashing to stop before opening your eyes wide, and pat your face dry with a clean towel rather than rubbing.`,
        ],
      },
      {
        p: `If water, sand, a bug or anything else gets in your eye and blinking doesn’t clear it, find the park’s first aid station. If your eye still hurts, waters heavily or blurs, see an eye doctor or urgent care. A lubricating drop isn’t for something caught in the eye.`,
      },
      { h: 'Long lines and phone screens' },
      {
        p: `Lines can run an hour or more, and most people spend that time looking down at a phone. Close focus slows blinking, and a bright phone outdoors makes people squint at the same time. Try this in line:`,
      },
      {
        list: [
          `Look up from your phone each time the line moves, and find something far away to focus on.`,
          `Turn up the phone’s brightness rather than squinting at a dim screen in the sun.`,
          `Take a few slow, complete blinks every few minutes.`,
          `Stand in shade where the line allows it.`,
        ],
      },
      { h: 'Sunscreen, sweat and hats' },
      {
        p: `Sunscreen on the forehead runs into the eyes with sweat, and it stings. Apply it carefully around the eyes, let it set before getting on a ride, and wear a hat with a brim. A brim also shades your eyes in line, which cuts squinting. Wipe your forehead with a clean cloth before sweat drips.`,
      },
      { h: 'Fireworks and the evening show' },
      {
        p: `Many park days end with fireworks. Standing downwind means drifting smoke, and the evening air has often turned cooler and breezier. Choose a spot upwind if you can see which way the smoke drifts, or move back from the front of the crowd. If smoke leaves your eyes burning after you leave, an eye doctor is the right call; a drop isn’t meant for smoke in the eye.`,
      },
      { h: 'Packing for a park day' },
      {
        list: [
          `Your eye drops, in a bag you carry, not in a hot locker or car.`,
          `Sunglasses with a strap, plus a case for when you stow them.`,
          `A hat with a brim.`,
          `A small clean towel or tissues.`,
          `A portable charger, so a dying phone doesn’t keep you staring at it to save battery.`,
        ],
      },
      {
        p: `Heat is a real issue for the bottle. Quell’s label says: {storage}. A car in a sunny lot can run far past that by midday, and so can a locker in direct sun. Keep the bottle in a bag in the shade with you. Our guide to [eye drops in hot weather](/guides/eye-drops-shipped-in-hot-or-cold-weather) has more.`,
      },
      { h: 'Using Quell on a long day out' },
      {
        p: `Quell is a lubricating eye drop designed to reinforce the tear film’s oil layer to help reduce moisture loss. The Drug Facts panel gives its Uses as: {uses}. The directions say: {directions}. Park hands touch a lot of railings, so wash or sanitize your hands and let them dry before use, and follow the handling line: {tip}.`,
      },
      {
        p: `The panel’s caution reads: {warnings}. The label doesn’t give directions for children, contact lenses, or use with other eye drops; for any of those, ask an eye doctor or pharmacist before the trip. The full label is on our [Drug Facts page](/drug-facts). If you’re flying to the park, our guide to [dry eyes after flying](/guides/dry-eyes-after-flying) covers the plane.`,
      },
      { h: 'The drive home' },
      {
        p: `By the time you reach the car, your eyes have had a long day. If you’re driving, rest for a few minutes before you leave, blink fully, and point the vents away from your face. If your vision is blurry or your eyes hurt, let someone else drive or wait until it settles.`,
      },
      { h: 'When to see an eye doctor' },
      {
        p: `Dryness after a long day outdoors usually eases with rest. If it keeps coming back, or something feels wrong, an eye doctor can find the cause and decide what to do. The label spells out when to stop: {stopUse} Our list of [eye symptoms that need a doctor](/guides/eye-symptoms-that-need-a-doctor) covers the urgent ones, and you can [order Quell from the home page](/#buy) before your next trip.`,
      },
    ],
    faq: [
      {
        q: 'Why do my eyes hurt after riding roller coasters?',
        a: `Fast rides push wind straight into open eyes, and most riders keep them wide open the whole time. Wind speeds up tear evaporation, so eyes can sting or feel dry afterward. Pain that doesn’t ease with rest is a reason to see an eye doctor.`,
      },
      {
        q: 'Can I wear sunglasses on amusement park rides?',
        a: `Some rides allow sunglasses with a strap, and many require loose items to be stowed. Follow the posted rules for each ride, and close your eyes on the fastest stretch if you can’t wear them.`,
      },
      {
        q: 'Should I bring eye drops to a theme park?',
        a: `If your eyes tend to feel dry, bring them in a bag you carry. Quell’s label gives a storage range, and a hot car or a locker in the sun can go past it.`,
      },
      {
        q: 'What should I do if something gets in my eye on a ride?',
        a: `Blink gently and see if it clears. If it doesn’t, go to the park’s first aid station, and see an eye doctor or urgent care if it still hurts, waters heavily or blurs your vision.`,
      },
    ],
  },
  {
    slug: 'dry-eyes-at-a-rodeo',
    title: 'Dry eyes at a rodeo',
    description:
      'Arena dirt, sun or bright night lights, wind across the stands and hours of watching: why a rodeo leaves eyes dry, and how spectators can stay comfortable.',
    category: 'using',
    addedOn: '2026-11-29',
    body: [
      {
        p: `A rodeo dries your eyes with arena dirt kicked up by every run, wind across open stands, sun on afternoon shows or bright lights at night, and hours of watching fast action without blinking much. Sit higher and upwind if you can, wear sunglasses or clear glasses, look away and blink between events, and keep eye drops in your pocket. Dirt stuck in the eye is for a doctor, not a drop.`,
      },
      { h: 'Why do my eyes get dry at a rodeo?' },
      {
        p: `Rodeo arenas are built on soft dirt, and every bronc, bull, barrel run and roping run throws some of it into the air. Outdoor arenas add wind and sun; indoor arenas add heating or cooling systems and bright overhead lights. On top of that, rodeo events are short and fast, so spectators tend to stare without blinking for the eight seconds of a ride or the few seconds of a run, then do it again.`,
      },
      {
        list: [
          `Fine dirt drifting from the arena floor toward the stands.`,
          `Wind across open bleachers, often stronger higher up.`,
          `Afternoon sun in the face, or evening lights shining toward you.`,
          `Fewer blinks during each run, for hours.`,
          `Air conditioning or heat in the truck on the drive there and back.`,
        ],
      },
      { h: 'Choosing a seat' },
      {
        p: `Where you sit makes a difference. Front rows are close to the action and close to the dust. Higher seats get more wind but less dirt. If there’s a breeze, the side of the arena it blows toward usually gets more drifting dirt, so sitting on the side it comes from helps. In the afternoon, a seat with the sun behind you spares you hours of squinting.`,
      },
      { h: 'Sunglasses, brims and bandanas' },
      {
        p: `A good hat brim shades the eyes and cuts glare, which is one reason it’s standard rodeo wear. Sunglasses help in the afternoon. At a night rodeo under lights, clear glasses or your regular glasses still block some dust and breeze. Wraparound styles cover the sides, where wind comes in. A bandana over the nose and mouth won’t protect your eyes, but it keeps you from wiping your face with dusty hands.`,
      },
      { h: 'Between events' },
      {
        p: `Use the breaks. A rodeo moves in short bursts with pauses for gates, scores and arena work. Each pause is a chance to rest your eyes:`,
      },
      {
        list: [
          `Look away from the arena and focus on something far off.`,
          `Take a few slow, complete blinks.`,
          `Close your eyes for a few seconds while the tractor drags the arena, since that’s when the most dirt is in the air.`,
          `Keep your hands away from your eyes until you’ve washed or wiped them.`,
        ],
      },
      { h: 'When arena dirt gets in your eye' },
      {
        p: `It happens. A gust carries dirt into the stands, or a run ends near the fence. Don’t rub. Blink gently, and let tears do the work. If you still feel something there, or if your eye is scratchy, painful or blurry, see an eye doctor or urgent care. A lubricating drop isn’t meant for dirt, grit or anything else caught in the eye, and rubbing can make a scratch worse.`,
      },
      { h: 'Indoor arenas and winter rodeos' },
      {
        p: `Indoor rodeos have their own pattern. The dirt is still there, but the air is heated in winter and cooled in summer, and it’s moved by large fans and vents. Bright lights point down at the arena, and the stands can feel stuffy. Take a walk to the concourse between sections for a break from the light and dust, and blink fully when you come back.`,
      },
      { h: 'If you compete or work the arena' },
      {
        p: `Contestants, pickup riders, gate crews and arena staff spend much more time in the dirt than spectators do. The same basics apply: eye protection that fits under a hat, clean hands before touching the eyes, and a quick exam for anything that hits the eye hard or won’t clear. Anything that strikes the eye, whether a clod of dirt, a rope or a horn, is a reason to get checked right away. Our guide on [dry eyes for stable hands and farriers](/guides/dry-eyes-for-stable-hands-and-farriers) covers barn work.`,
      },
      { h: 'Using Quell after the rodeo' },
      {
        p: `Quell is a lubricating eye drop designed to reinforce the tear film’s oil layer to help reduce moisture loss. Its Drug Facts panel lists the Uses as: {uses}. The directions say: {directions}. Hands get dusty at a rodeo, so wash them first and follow the handling line: {tip}.`,
      },
      {
        p: `For storage, the label says: {storage}. A truck parked outside a summer rodeo can heat up far past that, so keep the bottle in your pocket or bag. The caution line reads: {warnings}. The label doesn’t cover contact lenses or other eye drops; ask an eye doctor or pharmacist. The full panel is on the [Drug Facts page](/drug-facts).`,
      },
      { h: 'The drive home' },
      {
        p: `Many rodeo nights end with a long drive. Point the dashboard vents away from your face, and if your eyes are blurry or sore, wait a few minutes before you start. Our guide to [why eyes feel dry in the car](/guides/why-do-my-eyes-feel-dry-in-the-car) has more.`,
      },
      { h: 'When to see an eye doctor' },
      {
        p: `Eyes that feel dry after a dusty evening usually settle by morning. If yours don’t, or if they’re painful, an eye doctor can find the cause and decide what to do. The label says: {stopUse} Our list of [eye symptoms that need a doctor](/guides/eye-symptoms-that-need-a-doctor) covers the rest. Ready to stock up? [Order Quell here](/#buy).`,
      },
    ],
    faq: [
      {
        q: 'Why do my eyes burn after watching a rodeo?',
        a: `Rodeo arenas send fine dirt into the air with every run, and open stands add wind and sun. Spectators also blink less while watching fast action, so the tear film dries faster.`,
      },
      {
        q: 'Where should I sit at a rodeo to avoid dust?',
        a: `Seats farther from the arena floor get less dirt, and sitting on the side the wind comes from helps. In the afternoon, a seat with the sun behind you cuts squinting.`,
      },
      {
        q: 'What should I do if arena dirt gets in my eye?',
        a: `Don’t rub it. Blink gently and let your tears flush it. If you still feel it, or your eye hurts or blurs, see an eye doctor or urgent care instead of using a lubricating drop.`,
      },
    ],
  },
  {
    slug: 'dry-eyes-in-after-christmas-return-lines',
    title: 'Dry eyes in after-Christmas return lines',
    description:
      'Long return lines in heated stores, doors opening to cold air and receipts on your phone: why returns day dries your eyes, and how to plan it.',
    category: 'seasonal',
    addedOn: '2026-11-29',
    body: [
      {
        p: `Returning gifts after Christmas dries the eyes through long waits in heated stores, cold blasts each time the doors open, bright lighting, and time spent scrolling for receipts and order numbers on a phone. In 2026 the day after Christmas is Saturday, December 26. Have receipts ready, stand away from the door heaters, blink fully while you wait, and keep eye drops in a pocket rather than a cold car.`,
      },
      { h: 'Why returns day is different from holiday shopping' },
      {
        p: `Shopping before Christmas means moving around: aisles, stores, parking lots. Returns day mostly means standing still. Lines at customer service desks can be long, and many people stand in them near the store’s entrance, where the air changes every time the doors slide open. The combination is hard on eyes that already feel dry in winter.`,
      },
      {
        list: [
          `Door heaters and air curtains blow warm, dry air down at the entrance.`,
          `Every opening of the door lets cold outside air rush past the line.`,
          `Overhead lighting in big stores is bright and even, with no break.`,
          `Waiting people stare at phones, which slows blinking.`,
          `Malls and stores are heated for shoppers in coats, so they can feel warm and stuffy.`,
        ],
      },
      { h: 'Get your receipts ready before you leave home' },
      {
        p: `The fastest way to spend less time in line, and less time staring at a phone in a bright store, is to organize returns at home. Check each store’s return policy and hours online before you go; they vary. Then:`,
      },
      {
        list: [
          `Put printed receipts or gift receipts in a single envelope.`,
          `Find order confirmation emails for online purchases and star or flag them.`,
          `Write down order numbers on paper or in one note, so you aren’t scrolling at the counter.`,
          `Bring the card you paid with, if it was yours.`,
        ],
      },
      { h: 'Where to stand in a long line' },
      {
        p: `If the line allows it, step a few feet back from the entrance, out of the stream from the door heater. If the line winds past a heat vent, you’ll usually feel it. Turn your face away from it, or stand so the air hits your back. Look away from your phone every few minutes, focus on something across the store, and take a few full blinks.`,
      },
      { h: 'Parking lots and cold wind' },
      {
        p: `Stores are often busiest in the days after Christmas, so parking can be far from the door. A long walk in cold wind makes eyes water, and then the warm store dries them. A scarf, a hat with a brim and glasses help on the walk. Don’t leave your eye drops in the car: Quell’s label says: {storage}. A December parking lot can fall below that range. Keep the bottle in an inside coat pocket.`,
      },
      { h: 'Returning online orders from home' },
      {
        p: `Many returns can be handled from a couch, but that has its own catch: an hour of filling out forms, printing labels and searching inboxes. Take a break from the screen every so often, and blink fully. Our guide to [holiday screen time and dry eyes](/guides/holiday-screen-time-and-dry-eyes) covers the screen side.`,
      },
      { h: 'If the gift was Quell' },
      {
        p: `If someone gave you Quell and you’d rather not keep it, you don’t need to stand in any line. Unopened bottles can be refunded within {returnDays} days of delivery, and nothing is sent back. Because the refund is tied to the original order, the person who ordered usually makes the call to {phone} during {hours} with the order number. Opened bottles can’t be refunded. Our guide to [returning a Quell gift after Christmas](/guides/returning-a-quell-gift-after-christmas) has the details, and the [terms](/terms) are the full policy.`,
      },
      {
        p: `If you keep it, read the carton’s Drug Facts first. Quell is a lubricating eye drop designed to reinforce the tear film’s oil layer to help reduce moisture loss. Its Uses: {uses}. Its directions: {directions}. The caution line: {warnings}. And the handling line: {tip}.`,
      },
      { h: 'A plan for returns day' },
      {
        list: [
          `Sort receipts and order numbers at home.`,
          `Go early or late in the day, when lines may be shorter.`,
          `Dress for both the cold lot and the warm store, with a layer you can take off.`,
          `Stand away from door heaters and vents.`,
          `Look up from your phone between steps in line.`,
          `Keep your eye drops in a pocket, not the car.`,
        ],
      },
      { h: 'When to see an eye doctor' },
      {
        p: `A long day in heated stores can leave eyes dry, but it should ease with rest. If dryness keeps coming back through the winter, an eye doctor can find the cause and decide what to do. The label is specific about when to stop: {stopUse} See our list of [eye symptoms that need a doctor](/guides/eye-symptoms-that-need-a-doctor), or read the full [Drug Facts](/drug-facts).`,
      },
    ],
    faq: [
      {
        q: 'What day is the day after Christmas in 2026?',
        a: `Christmas Day 2026 is Friday, December 25, so the day after Christmas is Saturday, December 26. Store hours and return policies vary, so check each store before you go.`,
      },
      {
        q: 'Why do my eyes get dry waiting in line at stores in winter?',
        a: `Lines near store entrances sit in the path of door heaters and cold air from outside, and the air inside is heated and dry. Standing still while looking at a phone also slows blinking.`,
      },
      {
        q: 'Can I return a Quell gift without going to a store?',
        a: `Yes. Quell isn’t returned in person: unopened bottles are refunded within {returnDays} days of delivery without being sent back. The order is handled by calling {phone} with the order number.`,
      },
    ],
  },
  {
    slug: 'dry-eyes-at-a-flea-market',
    title: 'Dry eyes at a flea market or swap meet',
    description:
      'Dusty aisles, hours of sun or wind, and close-up digging through boxes of small things: why a flea market dries your eyes, and how to shop comfortably.',
    category: 'using',
    addedOn: '2026-11-29',
    body: [
      {
        p: `A flea market or swap meet dries the eyes through dust from gravel lots and old boxes, hours of sun or wind in open rows, and long stretches of close-up looking at coins, jewelry, tools and tiny print. Wear sunglasses or a brimmed hat, wash dusty hands before touching your face, look up and blink between tables, and carry eye drops in a pocket. Grit stuck in the eye needs a doctor, not a drop.`,
      },
      { h: 'Why do my eyes feel dry after a flea market?' },
      {
        p: `Flea markets are built for wandering, and wandering means hours outdoors or in big, open sheds. Most of what wears on the eyes comes from the setting and from how people shop:`,
      },
      {
        list: [
          `Dust from dirt or gravel lots, stirred by foot traffic and wind.`,
          `Old dust from boxes, books, linens and furniture that have sat in attics and garages.`,
          `Sun and glare across open rows, or wind funneling between booths.`,
          `Close focus on small items, price tags and maker’s marks, which slows blinking.`,
          `Heat or cold in metal buildings and open-sided sheds.`,
        ],
      },
      { h: 'Digging through boxes and bins' },
      {
        p: `Half the fun is the box under the table. The catch is that boxes, old books and stacks of fabric release fine dust when you lift and sort them. A few habits keep that dust away from your eyes:`,
      },
      {
        list: [
          `Lift lids and flaps away from your face, not toward it.`,
          `Sort through bins at arm’s length rather than leaning in close.`,
          `Don’t blow dust off an item to read a label; wipe it with a cloth instead.`,
          `Keep hand wipes in your bag, and clean your hands before touching your eyes.`,
        ],
      },
      { h: 'Reading tiny marks and price tags' },
      {
        p: `Collectors spend long stretches studying hallmarks on silver, dates on coins, signatures on pottery and tiny print on records. That kind of looking is intense: you stare, you squint and you barely blink. After every close look, glance down the aisle at something far away and take a few slow, full blinks. A small magnifier can save some squinting. Our guide to [why eyes get dry when you focus](/guides/why-do-my-eyes-get-dry-when-i-focus) explains what close focus does to blinking.`,
      },
      { h: 'Outdoor rows: sun, wind and glare' },
      {
        p: `Open-air markets put you in sun and wind for hours, often in the brightest part of the day. A hat with a brim and wraparound sunglasses do most of the work. Walk with the wind at your back when you can, and step under a booth’s canopy now and then to rest your eyes. In hot weather, arrive early; the first hours are usually cooler, and dealers have the most out on their tables.`,
      },
      { h: 'Indoor markets and metal buildings' },
      {
        p: `Indoor flea markets and swap meets in big metal buildings have their own air. In summer, large fans move hot air around; in winter, overhead heaters warm a cold space. Either way, air is moving across your face as you browse. If a booth sits under a heater or beside a big fan, move along and come back.`,
      },
      { h: 'If something gets in your eye' },
      {
        p: `Dust, a bit of rust, a splinter from an old crate or lint from a stack of linens can end up in your eye. Don’t rub it. Blink gently and let your tears work. If the feeling doesn’t go away, or if your eye scratches, hurts, waters heavily or blurs, see an eye doctor or urgent care. A lubricating drop isn’t meant for something stuck in the eye, and rubbing a speck of grit can scratch the surface.`,
      },
      { h: 'What to carry' },
      {
        list: [
          `Sunglasses and a brimmed hat for outdoor rows.`,
          `Hand wipes or a small bottle of sanitizer.`,
          `A soft cloth for wiping dust off finds.`,
          `Your eye drops, in a pocket or a bag you carry.`,
          `Cash and a tote, so your hands aren’t full when you need to rub away sweat or dust.`,
        ],
      },
      {
        p: `If your drops ride along, keep them out of a hot car. Quell’s label says: {storage}. A car parked in an open lot on a summer weekend can climb well past that. Our guide to [eye drops in hot or cold weather](/guides/eye-drops-shipped-in-hot-or-cold-weather) has more.`,
      },
      { h: 'If you’re a dealer' },
      {
        p: `Sellers spend whole weekends in the same dust and sun, plus early-morning setup with flashlights and long hours watching the crowd. Set up a canopy that shades your face as well as your goods, keep a clean cloth at the table, and wash up before touching your eyes. Pack your drops with your cash box so they stay with you rather than in the van.`,
      },
      { h: 'Using Quell after a dusty morning' },
      {
        p: `Quell is a lubricating eye drop designed to reinforce the tear film’s oil layer to help reduce moisture loss. Its Uses read: {uses}. The directions say: {directions}. Clean hands matter here, and the label says: {tip}.`,
      },
      {
        p: `The caution line reads: {warnings}. The label doesn’t give directions for contact lenses or other drops; ask an eye doctor or pharmacist about either. The full panel is on our [Drug Facts page](/drug-facts), and you can [order Quell from the home page](/#buy).`,
      },
      { h: 'When to see an eye doctor' },
      {
        p: `Dry, gritty eyes after a dusty day should settle once you’re home. If yours don’t, or if they keep bothering you week after week, an eye doctor can find the cause and decide what to do. The label tells you when to stop: {stopUse} Our list of [eye symptoms that need a doctor](/guides/eye-symptoms-that-need-a-doctor) covers the signs that shouldn’t wait.`,
      },
    ],
    faq: [
      {
        q: 'Why do my eyes itch after going through old boxes?',
        a: `Old boxes, books and linens release fine dust when you open and sort them. Dust near the face and dusty hands near the eyes can leave them dry and irritated. Itching that doesn’t ease, or comes with pain or swelling, is a reason to see a doctor.`,
      },
      {
        q: 'How can I keep dust out of my eyes at a flea market?',
        a: `Wear sunglasses or glasses, lift box flaps away from your face, wipe dust off items instead of blowing it, and clean your hands before touching your eyes.`,
      },
      {
        q: 'What should I do if a splinter or grit gets in my eye?',
        a: `Don’t rub it. Blink gently, and if it doesn’t clear or your eye hurts, waters heavily or blurs, see an eye doctor or urgent care rather than using a lubricating drop.`,
      },
    ],
  },
  {
    slug: 'dry-eyes-taking-down-christmas-decorations',
    title: 'Dry eyes taking down Christmas decorations',
    description:
      'Dry tree needles, dusty storage bins, ladders and attic trips: why taking down Christmas decorations dries your eyes, and a plan to make it easier.',
    category: 'seasonal',
    addedOn: '2026-11-29',
    body: [
      {
        p: `Taking down Christmas decorations dries the eyes through needles and dust shaken off a dry tree, storage bins and attic air, and a long afternoon of looking up at lights and gutters. Wear glasses when you handle the tree and work overhead, move boxes away from your face, take breaks from the heater-dried living room, and keep eye drops handy. Anything stuck in the eye is for an eye doctor, not a drop.`,
      },
      { h: 'Why does taking down the tree bother my eyes?' },
      {
        p: `By the time decorations come down, often between New Year’s Day and mid-January, a real tree has spent weeks in a heated room. It sheds needles at a touch, and every branch you move shakes loose dust and bits of bark. An artificial tree has collected its own dust since it went up. Either way, much of that lands near your face as you unwind lights and lift ornaments off high branches.`,
      },
      {
        list: [
          `Loose needles and bark flakes from a dry real tree.`,
          `Dust from an artificial tree, garland and wreaths.`,
          `Old dust in storage bins and boxes from the attic, basement or garage.`,
          `Hours of looking up while reaching for high ornaments and roof lights.`,
          `A living room still heated and dry from weeks of winter.`,
        ],
      },
      { h: 'Handling a dry real tree' },
      {
        p: `A tree that’s been up for weeks is at its driest. Unwinding the lights shakes it, and pulling it through the door shakes it more. A few steps keep needles out of your eyes:`,
      },
      {
        list: [
          `Wear glasses or safety glasses while you remove lights and haul the tree out.`,
          `Turn your face away as you lift branches above head height.`,
          `Use a tree bag or an old sheet to wrap it before dragging it outside.`,
          `Sweep needles rather than blowing them with a leaf blower indoors.`,
        ],
      },
      {
        p: `If a needle or bit of bark gets in your eye and blinking doesn’t clear it, stop and see an eye doctor or urgent care, especially if your eye scratches, hurts or blurs. A lubricating drop isn’t for something stuck in the eye.`,
      },
      { h: 'Bins, boxes and the attic' },
      {
        p: `Storage containers are where a year of dust lives. Opening them, filling them and carrying them back up the stairs puts that dust near your face. Lift lids away from you, and wipe bins down with a damp cloth before you pack them. If your decorations live in an attic, the trip up and down means stale, dusty air and often a dim light that makes you squint. Bring a work light, wear glasses, and hand boxes up rather than climbing with them against your chest.`,
      },
      { h: 'Ladders, gutters and roof lights' },
      {
        p: `Outdoor lights mean time on a ladder in January, looking up into a pale sky with wind in your face. Sunglasses help with the glare, and a clear day with less wind is easier on the eyes than a gusty one. Work in shorter stretches, look down at the ground now and then, and blink fully. If a clip or a bit of debris falls into your eye, climb down before you try to deal with it. Our guide to [dry eyes while hanging Christmas lights](/guides/dry-eyes-while-hanging-christmas-lights) covers the same job in reverse.`,
      },
      { h: 'The living room after weeks of heat' },
      {
        p: `By January, the furnace has been running for weeks. Heated indoor air dries the tear film between blinks, and sorting ornaments and untangling lights is close, focused work that slows blinking. Take a break every half hour or so: step away, look out a window, and close your eyes gently for a minute. A humidifier in the room helps too. Our guide to [winter heating and dry eyes](/guides/winter-heating-and-dry-eyes) has more.`,
      },
      { h: 'A plan for decoration take-down day' },
      {
        list: [
          `Start with the outdoor lights on a calm, bright day.`,
          `Take the ornaments off the tree before the lights, and box them as you go.`,
          `Wear glasses for the tree and the attic.`,
          `Wipe down bins before packing them.`,
          `Vacuum needles and dust at the end, then wash your hands and face.`,
          `Keep your eye drops in the kitchen or your pocket, not in the attic or a cold garage.`,
        ],
      },
      { h: 'Storing your eye drops in winter' },
      {
        p: `Quell’s label says: {storage}. An unheated attic or garage in January can fall below that range, so don’t pack your bottle away with the decorations or leave it on a garage shelf. Keep it inside the heated part of the house.`,
      },
      { h: 'Using Quell after a dusty afternoon' },
      {
        p: `Quell is a lubricating eye drop designed to reinforce the tear film’s oil layer to help reduce moisture loss. The Drug Facts panel lists its Uses as: {uses}. The directions say: {directions}. Wash the tree sap and dust off your hands first, then follow the handling line: {tip}.`,
      },
      {
        p: `The caution line reads: {warnings}. The full panel is on our [Drug Facts page](/drug-facts). For more ideas for the season, see our [gifts and holidays guides](/guides/topic/seasonal).`,
      },
      { h: 'When to see an eye doctor' },
      {
        p: `Eyes that feel dry after a day of dusty work should settle by morning. If yours don’t, or if they hurt, an eye doctor can find the cause and decide what to do. The label says: {stopUse} Our list of [eye symptoms that need a doctor](/guides/eye-symptoms-that-need-a-doctor) covers what shouldn’t wait.`,
      },
    ],
    faq: [
      {
        q: 'Why do my eyes hurt after taking down the Christmas tree?',
        a: `A tree that’s been up for weeks in a heated room is dry and sheds needles, bark and dust when you move it. That debris near your face, plus dry indoor air, can leave eyes irritated. Pain that doesn’t ease is a reason to see an eye doctor.`,
      },
      {
        q: 'What should I do if a pine needle gets in my eye?',
        a: `Don’t rub. Blink gently, and if it doesn’t clear, or your eye scratches, hurts or blurs, see an eye doctor or urgent care. A lubricating drop isn’t for something stuck in the eye.`,
      },
      {
        q: 'Can I store eye drops in the attic with my decorations?',
        a: `It’s better not to. Quell’s label gives a storage temperature range, and an unheated attic in winter can fall below it. Keep your bottle in the heated part of the house.`,
      },
    ],
  },
  {
    slug: 'dry-eyes-making-holiday-candles-at-home',
    title: 'Dry eyes making holiday candles at home',
    description:
      'Melting wax, fragrance oils, a warm kitchen and hours of close work: why candle making dries your eyes, and what to do if wax or oil splashes.',
    category: 'seasonal',
    addedOn: '2026-11-29',
    body: [
      {
        p: `Making holiday candles at home dries the eyes through heat rising off melting wax, scented vapor from fragrance oils, a warm, closed-up kitchen in winter, and long stretches of close focus centering wicks and pouring. Work in a ventilated room, keep your face back from the pot, take breaks, and keep your drops handy. A splash of wax, dye or fragrance oil in the eye is for Poison Control or a doctor, not a drop.`,
      },
      { h: 'Why do my eyes feel dry when I make candles?' },
      {
        p: `Candle making is a popular December project, for gifts or for the house. It’s also a few hours of heat and close work in one small space:`,
      },
      {
        list: [
          `Heat: a double boiler or melting pot gives off warm, rising air right where you lean in to stir and check the temperature.`,
          `Scent: fragrance oils are mixed into hot wax, and their vapor rises with the heat.`,
          `A closed kitchen: in winter, windows stay shut and the furnace runs, so the room is warm and dry.`,
          `Close focus: reading a thermometer, centering wicks and pouring a steady stream all mean staring hard and blinking less.`,
        ],
      },
      { h: 'Set up the room first' },
      {
        p: `A little setup makes the whole session easier on your eyes. Before you melt anything:`,
      },
      {
        list: [
          `Open a window a crack, or run the range hood fan, so vapor doesn’t collect in the room.`,
          `Set the melting pot where you can stand back from it, not where you’ll lean over it.`,
          `Read the label on your fragrance oil and dye, and follow the maker’s directions for use.`,
          `Put on glasses or safety glasses before you pour.`,
          `Keep a clean towel close, so you aren’t wiping your face with waxy hands.`,
        ],
      },
      { h: 'Working over hot wax' },
      {
        p: `The urge is to lean in to watch the thermometer or see the wax go clear. Try to keep your face back and to the side. Stir with a long utensil, check the thermometer at arm’s length, and step away while the wax melts instead of hovering over it. Every so often, look across the room and blink a few times. Those small breaks add up over a long batch.`,
      },
      { h: 'Pouring, wicks and the fine work' },
      {
        p: `Pouring is the most focused moment, and many people hold their breath and stare without blinking until the jar is full. That’s fine for a few seconds; it adds up across a dozen jars. Between pours, set the pitcher down, look away and blink. When you trim wicks and wipe jar rims, do it in good light so you aren’t squinting.`,
      },
      { h: 'If wax, dye or fragrance oil gets in your eye' },
      {
        p: `This is the part that matters most. Hot wax, liquid dye or fragrance oil splashing into the eye is not a dry eye problem, and a lubricating drop isn’t the answer. Follow the first aid directions on the product’s label, and contact Poison Control or get medical care right away, especially for hot wax, pain, or any change in your vision. Don’t rub the eye, and don’t try to pick out wax yourself.`,
      },
      {
        p: `Fragrance oils and dyes often carry their own warnings. Read them before you start, and keep the bottles out of reach of children and pets.`,
      },
      { h: 'Burning the finished candles' },
      {
        p: `Once the candles are made, burning them is its own question. Smoke and soot from a flame drifting toward your face can irritate the eyes. Keep lit candles away from where you sit and read, trim wicks as the maker of your supplies directs, and don’t burn several in a small, closed room. Our guide to [fireplaces, candles and dry eyes](/guides/fireplaces-candles-and-dry-eyes) has more on living with them.`,
      },
      { h: 'Using Quell after a candle session' },
      {
        p: `Quell is a lubricating eye drop designed to reinforce the tear film’s oil layer to help reduce moisture loss. Its label gives the Uses as: {uses}. The directions say: {directions}. Wax and fragrance oil on your fingers should never go near the dropper, so wash your hands well first and follow the handling line: {tip}.`,
      },
      {
        p: `The label’s caution reads: {warnings}. Keep the bottle away from the stove: the label says: {storage}. The full panel is on our [Drug Facts page](/drug-facts).`,
      },
      { h: 'Giving candles and eye drops together' },
      {
        p: `If you’re making candles as gifts for someone whose eyes often feel dry, a bottle of Quell can sit beside one in a basket, with a note to read the label. Quell ships from Brentwood, Tennessee, to US addresses; shipping is {shipping}, {freeBottles} or more bottles ship free, and no delivery date is promised, so order early. Browse our [gifts and holidays guides](/guides/topic/seasonal) or [Christmas gifts for an artist or painter](/guides/christmas-gifts-for-an-artist-or-painter) for more, or [order here](/#buy).`,
      },
      { h: 'When to see an eye doctor' },
      {
        p: `Dryness from a warm kitchen should fade after you’re done. If it doesn’t, or if your eyes hurt, an eye doctor can find the cause and decide what to do. The label says: {stopUse} Our list of [eye symptoms that need a doctor](/guides/eye-symptoms-that-need-a-doctor) covers the rest.`,
      },
    ],
    faq: [
      {
        q: 'Can melting candle wax make your eyes dry?',
        a: `The heat rising off a melting pot, scented vapor and a closed, heated kitchen can all dry the tear film while you work. Keeping your face back from the pot and airing out the room helps.`,
      },
      {
        q: 'What should I do if fragrance oil gets in my eye?',
        a: `Follow the first aid directions on the oil’s label, and contact Poison Control or get medical care right away. Don’t rub the eye, and don’t use a lubricating drop instead.`,
      },
      {
        q: 'Should I wear glasses when making candles?',
        a: `Glasses or safety glasses help keep splashes and vapor away from your eyes when you pour. They also make it easier to keep your face back from hot wax.`,
      },
    ],
  },
  {
    slug: 'why-do-eye-drops-feel-different-in-each-eye',
    title: 'Why do eye drops feel different in each eye?',
    description:
      'One eye stings, the other feels nothing? Why the same drop can feel different in each eye, what’s usually behind it, and when to see an eye doctor.',
    category: 'choosing',
    addedOn: '2026-11-29',
    body: [
      {
        p: `Eye drops often feel different in each eye because the eyes aren’t in the same state at the same moment: one may be drier from a vent, a window or the way you sleep, and the drop may land in a different spot on each side, since most people aim better with one hand. A mild difference that fades quickly is common. Stinging, pain or blurring in one eye that keeps happening is a reason to see an eye doctor.`,
      },
      { h: 'Is it normal for one eye to sting and not the other?' },
      {
        p: `A brief, mild difference is common. A drop that feels cool and unremarkable in one eye and gives a quick sting in the other usually reflects how dry each eye was when the drop went in, not a difference in the drop. The same bottle, the same drop size, and two eyes that spent the last hour in slightly different air.`,
      },
      {
        p: `What isn’t typical is a difference that gets worse, lasts, or comes with pain, light sensitivity or a change in how you see. That pattern needs an eye doctor’s look, not a different drop.`,
      },
      { h: 'Your eyes don’t get the same air' },
      {
        p: `Many daily setups favor one side. Think about where moving air comes from:`,
      },
      {
        list: [
          `A car’s driver-side vent or an open window blowing on one side of your face.`,
          `A desk next to a heat register, a window or a fan.`,
          `A second monitor off to one side that you turn toward for hours.`,
          `Sleeping on one side, with one eye pressed to the pillow and the other exposed to a ceiling fan.`,
        ],
      },
      {
        p: `Over a few hours, these small differences can leave one eye drier than the other. A drier eye tends to notice a drop more. Our guide to [why one eye feels drier than the other](/guides/why-does-one-eye-feel-drier-than-the-other) goes deeper on the causes.`,
      },
      { h: 'Your aim isn’t the same on both sides' },
      {
        p: `Most people hold the bottle in their stronger hand for both eyes. That means one eye gets a straight-on approach and the other gets a reach across the face. The drop can land in a slightly different place: in the pocket of the lower lid on one side, on the white of the eye or the lashes on the other. Where it lands changes how it feels.`,
      },
      {
        list: [
          `A drop in the lower lid pocket usually feels gentle and spreads with a blink.`,
          `A drop on the center of the eye can feel sharper and make you blink hard.`,
          `A drop that lands on the lid or lashes may feel like nothing went in.`,
        ],
      },
      {
        p: `Try switching hands for the harder eye, or brace your hand on your forehead or cheek. Our guide on [how to tell if an eye drop went in](/guides/how-do-i-know-if-the-eye-drop-went-in) has more tips.`,
      },
      { h: 'Blinking and squeezing' },
      {
        p: `People often flinch more for one eye than the other, especially the second eye, once they know what’s coming. A hard squeeze right after the drop pushes some of it out before it spreads. Close your eye gently after the drop instead of squeezing. Our guide to [blinking after eye drops](/guides/should-you-blink-after-putting-in-eye-drops) explains why gentle is better.`,
      },
      { h: 'Why one eye might sting more' },
      {
        p: `A brief sting from a drop can come from a drier surface, from the drop hitting the center of the eye, or from the temperature of the drop. Our guide to [why eye drops sting](/guides/why-do-eye-drops-sting) covers each of these. If one eye stings every time and the other never does, note it and mention it at your next eye exam, even if it fades quickly.`,
      },
      { h: 'What Quell’s label says about both eyes' },
      {
        p: `Quell is a lubricating eye drop designed to reinforce the tear film’s oil layer to help reduce moisture loss. Its directions cover both eyes: {directions}. The label doesn’t say to use more in a drier eye, or different amounts in each one. If you’re unsure whether to use a drop in only one eye, ask an eye doctor or pharmacist.`,
      },
      {
        p: `The handling line applies to both sides: {tip}. That matters when you switch hands, since a reach across your face is when a bottle tip is most likely to brush your lashes. The caution line reads: {warnings}. The full panel is on our [Drug Facts page](/drug-facts).`,
      },
      { h: 'When a one-sided difference needs a doctor' },
      {
        p: `Eyes are rarely perfectly matched, but some one-sided signs shouldn’t wait. Pain in one eye, a change in vision in one eye, or one eye that stays irritated are reasons to call an eye doctor, who can find the cause and decide what to do. The label is clear: {stopUse} Our list of [eye symptoms that need a doctor](/guides/eye-symptoms-that-need-a-doctor) covers the rest, and our [self-check](/self-check) can help you think through what you’re feeling. It’s not a diagnosis.`,
      },
    ],
    faq: [
      {
        q: 'Why does one eye sting with eye drops and not the other?',
        a: `The drier eye often notices a drop more, and the drop may land in a different spot on each side, since most people aim better with one hand. A sting in one eye that keeps happening, or comes with pain or blurring, is a reason to see an eye doctor.`,
      },
      {
        q: 'Why can’t I feel eye drops in one eye?',
        a: `The drop may have landed on your lid or lashes instead of the eye, or the eye may have been less dry when the drop went in. Try bracing your hand on your face or switching hands for that eye.`,
      },
      {
        q: 'Should I use more eye drops in my drier eye?',
        a: `Quell’s label gives the same directions for each eye and doesn’t say to use more in one. If you think one eye needs something different, ask an eye doctor or pharmacist.`,
      },
    ],
  },
  {
    slug: 'is-it-normal-for-eye-drops-to-make-your-eyes-itch',
    title: 'Is it normal for eye drops to make your eyes itch?',
    description:
      'Itching after eye drops isn’t something to shrug off. What can cause it, what Quell’s label cautions about, and when to stop and call a doctor.',
    category: 'choosing',
    addedOn: '2026-11-29',
    body: [
      {
        p: `Itching after eye drops isn’t something a lubricating drop should usually cause, so it’s worth paying attention to. Sometimes the dryness itself itches, or drops run onto the eyelid and dry there. But itching that starts after a new drop, gets worse with each use, or comes with swelling or a rash can mean you’re reacting to something in it. Stop using it and talk to an eye doctor or pharmacist.`,
      },
      { h: 'Why do my eyes itch after using eye drops?' },
      {
        p: `There are a few ordinary explanations, and a few that need a doctor. Thinking through when the itch started and what it feels like helps sort them out.`,
      },
      {
        list: [
          `The dryness was already itchy, and the drop didn’t fully settle it.`,
          `Extra drop ran onto the eyelid or the skin under the eye, then dried there.`,
          `You rubbed your eye after the drop, which can make itching worse.`,
          `Something else touched your eyes: a new makeup, face cream, soap or pillowcase.`,
          `You may be reacting to an ingredient in the drop.`,
        ],
      },
      { h: 'Dryness can itch on its own' },
      {
        p: `Dry eyes don’t only feel gritty or scratchy; for some people the main feeling is itch. If your eyes itched before you ever used a drop, the itch may be the dryness, not the drop. Our guide on [eye drops for itchy eyes](/guides/eye-drops-for-itchy-eyes) explains when itch goes with dryness and when it points somewhere else.`,
      },
      { h: 'When drops run onto the skin' },
      {
        p: `A drop that misses the eye, or extra that spills over, can run down the lid or cheek and dry on the skin. Some people find that itchy or tight. Blot gently with a clean tissue after a drop, rather than rubbing. Our guide to [sticky eyelids after eye drops](/guides/why-do-my-eyelids-feel-sticky-after-eye-drops) covers the residue side of this.`,
      },
      { h: 'When itching could be a reaction' },
      {
        p: `The pattern matters. Itching that starts soon after you begin a new drop, comes back each time you use it, and fades when you stop is a sign to take seriously. So is itching with puffy eyelids, a rash around the eyes, or hives anywhere else. More drops aren’t the answer there. Stop using the product and talk to an eye doctor or pharmacist. If you have swelling of the face, lips or throat, or trouble breathing, get emergency care right away.`,
      },
      { h: 'What Quell’s label says about sensitivities' },
      {
        p: `Quell’s Drug Facts panel carries one caution that relates directly to this question: {warnings}. That caution is about Quell’s ingredients, which include emu oil. Our page on [egg or bird allergies and Quell](/guides/egg-or-bird-allergy-and-quell) explains it in full.`,
      },
      {
        p: `The panel also lists every ingredient. The actives are {actives}. The inactives are {inactives}. If you have known sensitivities, for example to honey or to any item on that list, show the list to your pharmacist or doctor before you start. Our guide on [honey allergies and manuka honey eye drops](/guides/honey-allergy-and-manuka-honey-eye-drops) covers one of them.`,
      },
      {
        p: `And the label says when to stop: {stopUse}`,
      },
      { h: 'Is it the drop or something else?' },
      {
        p: `New itching often has more than one possible cause. Before blaming a drop, think about what else changed recently:`,
      },
      {
        list: [
          `A new eye makeup, makeup remover or face cream.`,
          `A new laundry detergent on pillowcases or towels.`,
          `Time around pets, dust or outdoor pollen.`,
          `A new pair of glasses or a different case.`,
        ],
      },
      {
        p: `Write down when the itching started and what you changed. That list is useful to bring to an eye doctor, who can find the cause and decide what to do.`,
      },
      { h: 'What to do right now' },
      {
        list: [
          `Don’t rub your eyes; it usually makes itching worse.`,
          `If the itch started with a new drop, stop using it.`,
          `Rinse your face and hands, and blot around the eyes gently.`,
          `Call an eye doctor or pharmacist, and bring the bottle or box with you.`,
          `Get urgent care for swelling of the face or trouble breathing.`,
        ],
      },
      { h: 'If you bought Quell and it isn’t for you' },
      {
        p: `If you haven’t opened your bottle and you decide it isn’t right for you, unopened bottles can be refunded within {returnDays} days of delivery, and you don’t send them back. Opened bottles can’t be refunded. Call {phone} during {hours} or use our [contact page](/about#contact). The full label is on our [Drug Facts page](/drug-facts).`,
      },
    ],
    faq: [
      {
        q: 'Why do my eyes itch after I put in eye drops?',
        a: `The dryness itself may itch, extra drop may have dried on your eyelid, or you may be reacting to an ingredient. Itching that starts with a new drop and returns each time you use it is a reason to stop and ask an eye doctor or pharmacist.`,
      },
      {
        q: 'Should I stop using eye drops if they make my eyes itchy?',
        a: `If the itching started with that drop, gets worse with each use, or comes with swelling or a rash, stop and talk to an eye doctor or pharmacist. Get emergency care for swelling of the face or trouble breathing.`,
      },
      {
        q: 'Can lubricating eye drops cause itching?',
        a: `It isn’t what a lubricating drop is meant to do, but people can react to an ingredient. Quell’s label carries a caution about egg or bird allergies and lists every ingredient, so you can check it with a pharmacist.`,
      },
    ],
  },
  /*
   * Sources fetched 2026-11-29 for does-my-fsa-deadline-fall-on-december-31:
   * - IRS Publication 969 (2025), https://www.irs.gov/publications/p969 (saved
   *   .daily-job/e/p969.txt): "FSAs are generally 'use-it-or-lose-it' plans"; "The
   *   plan can provide for a grace period of up to 2 1/2 months after the end of the
   *   plan year"; carryover of unused amounts "remaining at the end of the plan year"
   *   up to a dollar limit (not typed here); "A plan adopting a carryover provision is
   *   not permitted to also provide a grace period with respect to health FSAs";
   *   "Expenses incurred for over-the-counter medicine (whether or not prescribed)
   *   ... are considered medical care and are considered a covered expense."
   */
  {
    slug: 'does-my-fsa-deadline-fall-on-december-31',
    title: 'Does my FSA deadline fall on December 31?',
    description:
      'Only if your plan year ends then. What IRS Publication 969 ties the FSA deadline to, how grace periods and carryovers shift it, and buying eye drops in time.',
    category: 'ordering',
    addedOn: '2026-11-29',
    body: [
      {
        p: `Not necessarily. IRS Publication 969 ties an FSA’s use-it-or-lose-it rule to the end of the plan year, not to a calendar date. If your plan year runs January through December, December 31 is the cutoff, unless your plan adds a grace period of up to 2½ months or a carryover. Your plan documents or administrator can tell you your exact dates, and over-the-counter medicine such as lubricating eye drops counts as a covered expense.`,
      },
      { h: 'What IRS Publication 969 says about the deadline' },
      {
        p: `The IRS describes health FSAs as “generally ‘use-it-or-lose-it’ plans.” Money you set aside and don’t use for eligible expenses by the end of the plan year is generally forfeited. The key phrase is “plan year.” Publication 969 talks about the end of the plan year throughout, rather than about December 31, because the plan year is set by your employer’s plan.`,
      },
      {
        p: `For many people the plan year and the calendar year are the same thing, so December 31 really is the date that matters. But that’s worth checking rather than assuming, especially if you changed jobs, your employer changed benefits providers, or you enrolled mid-year.`,
      },
      { h: 'How do I find my FSA plan year?' },
      {
        list: [
          `Look at your benefits enrollment materials or the plan’s summary document.`,
          `Log in to your FSA administrator’s website or app; the plan year dates are usually shown with your balance.`,
          `Check the back of your FSA card for the administrator’s phone number and call.`,
          `Ask your employer’s HR or benefits office.`,
        ],
      },
      {
        p: `While you’re there, ask three questions: When does my plan year end? Does my plan have a grace period or a carryover? And how long do I have to submit claims for last year’s purchases? Plan rules vary, and only your plan can answer them for you.`,
      },
      { h: 'Grace period: up to 2½ months more' },
      {
        p: `Publication 969 says a plan “can provide for a grace period of up to 2 1/2 months after the end of the plan year.” During a grace period, expenses you incur can be paid from the prior year’s remaining balance. For a plan year that ends December 31, a full grace period would run into mid-March. Not every plan has one, and a plan can choose a shorter one.`,
      },
      { h: 'Carryover: a capped amount into next year' },
      {
        p: `Instead of a grace period, a plan may allow you to carry over part of an unused balance into the next plan year, up to a limit the IRS sets. Anything above your plan’s carryover limit is forfeited. Publication 969 is explicit that a plan with a carryover can’t also offer a grace period for health FSAs, so your plan has one, the other, or neither.`,
      },
      { h: 'If your plan year ends at a different time' },
      {
        p: `If your plan year ends on a date other than December 31, the year-end rush doesn’t apply to you in the same way. Your deadline is the end of your own plan year, plus any grace period your plan offers. Spending your balance in December only makes sense if December is when your money runs out. Otherwise, you may be better off waiting and buying what you actually need closer to your real deadline.`,
      },
      { h: 'Do eye drops count as an FSA expense?' },
      {
        p: `Publication 969 says “expenses incurred for over-the-counter medicine (whether or not prescribed)” are considered medical care and a covered expense for health FSAs. Quell is an over-the-counter lubricating eye drop. Its label gives its Uses as: {uses}. Our guide on [why OTC eye drops count for HSA and FSA](/guides/why-otc-eye-drops-count-for-hsa-and-fsa) explains the background, and [HSA, FSA and eye drops](/guides/hsa-fsa-and-eye-drops) covers how to pay.`,
      },
      {
        p: `Some account types are narrower. A limited-purpose FSA or a dependent care FSA follows different rules, so check what kind of account you have before buying.`,
      },
      { h: 'Ordering eye drops before your deadline' },
      {
        p: `If your deadline is close, a few site facts matter. Checkout is as a guest, and your confirmation email has your order number and what you bought. Shipping is {shipping} on smaller orders, and {freeBottles} or more bottles ship free. There’s no subscription and no promo code. We don’t promise a delivery date. If your plan cares whether a purchase counts by its order date or its delivery date, ask your administrator; our guide to an [FSA order in the last week of December](/guides/fsa-eye-drop-order-in-the-last-week-of-december) covers that question.`,
      },
      {
        list: [
          `Confirm your plan year end and any grace period or carryover.`,
          `Decide how many bottles you’ll actually use; the directions say: {directions}.`,
          `Order early enough to leave room for claims paperwork.`,
          `Save the confirmation email for your claim. Our guide to [which email counts as an FSA receipt](/guides/which-eye-drop-email-counts-as-an-fsa-receipt) explains what it shows.`,
        ],
      },
      { h: 'Don’t overbuy to beat a deadline' },
      {
        p: `It’s tempting to spend a whole balance at once. Bottles you won’t use soon still need to be stored as the label directs: {storage}. Unopened bottles can be refunded within {returnDays} days of delivery without being sent back, but a refund on an FSA purchase may have to be reported back to your plan; our guide on [refunds on eye drops bought with HSA or FSA money](/guides/refunds-on-eye-drops-bought-with-hsa-or-fsa) covers that. Questions about your order can go to {phone} during {hours}.`,
      },
      { h: 'When to talk to a doctor instead' },
      {
        p: `An FSA deadline is a money question. Eyes that stay dry, hurt or blur are a health question, and they belong with an eye doctor. The label says: {stopUse} The full panel is on the [Drug Facts page](/drug-facts).`,
      },
    ],
    faq: [
      {
        q: 'Is the FSA deadline always December 31?',
        a: `No. IRS Publication 969 ties the use-it-or-lose-it rule to the end of the plan year. If your plan year matches the calendar year, that’s December 31, plus any grace period your plan offers.`,
      },
      {
        q: 'How long is an FSA grace period?',
        a: `IRS Publication 969 says a plan can offer a grace period of up to 2½ months after the end of the plan year. Plans aren’t required to offer one, and a plan with a carryover can’t also have a grace period.`,
      },
      {
        q: 'How do I find out when my FSA plan year ends?',
        a: `Check your benefits materials or your FSA administrator’s website or app, or call the number on your FSA card. Your employer’s benefits office can also tell you.`,
      },
    ],
  },
  /*
   * Sources fetched 2026-11-29 for do-hsa-eye-drop-purchases-go-on-form-8889:
   * - IRS Publication 969 (2025), https://www.irs.gov/publications/p969 (saved
   *   .daily-job/e/p969.txt): "Your total distributions include amounts paid with a
   *   debit card and amounts withdrawn from the HSA by other individuals that you have
   *   designated. The trustee will report any distribution to you and the IRS on Form
   *   1099-SA"; "If you use a distribution from your HSA for qualified medical
   *   expenses, you don't pay tax on the distribution but you have to report the
   *   distribution on Form 8889 ... file it with your Form 1040, 1040-SR, or 1040-NR";
   *   distributions not used for qualified expenses are taxed plus an additional tax;
   *   "You must keep records sufficient to show that: The distributions were
   *   exclusively to pay or reimburse qualified medical expenses, ... hadn't been
   *   previously paid or reimbursed from another source, and ... hadn't been taken as
   *   an itemized deduction in any year. Don't send these records with your tax return."
   */
  {
    slug: 'do-hsa-eye-drop-purchases-go-on-form-8889',
    title: 'Do HSA eye drop purchases go on Form 8889?',
    description:
      'Yes, as part of your total HSA distributions. What IRS Publication 969 says about Form 8889 and Form 1099-SA, and the records to keep for eye drops.',
    category: 'ordering',
    addedOn: '2026-11-29',
    body: [
      {
        p: `Yes, in the sense that they’re part of your HSA distributions. IRS Publication 969 says your trustee reports distributions, including debit card purchases, on Form 1099-SA, and you report them on Form 8889 with your Form 1040. Distributions used for qualified medical expenses aren’t taxed, but they still have to be reported. You don’t list each bottle of eye drops; you keep the receipts with your own tax records.`,
      },
      { h: 'Form 1099-SA: what your HSA trustee sends' },
      {
        p: `Publication 969 says “the trustee will report any distribution to you and the IRS on Form 1099-SA.” It also says your total distributions include “amounts paid with a debit card.” So if you paid for eye drops with your HSA card, or reimbursed yourself from your HSA afterward, that money is part of the total on the form your HSA provider sends you after the year ends.`,
      },
      { h: 'Form 8889: what you file' },
      {
        p: `According to Publication 969, if you use a distribution for qualified medical expenses, “you don’t pay tax on the distribution but you have to report the distribution on Form 8889.” You file Form 8889 with your Form 1040, 1040-SR or 1040-NR. The form asks for totals, not a list of every purchase, so a bottle of eye drops doesn’t get its own line.`,
      },
      {
        p: `Publication 969 also explains the other side: distributions not used for qualified medical expenses are taxable, and an additional tax may apply. That’s why records matter. If you aren’t sure whether something qualifies, ask a tax professional or your HSA provider before you file.`,
      },
      { h: 'Do eye drops count as a qualified medical expense?' },
      {
        p: `Over-the-counter medicines have counted for HSA and FSA purposes since the CARES Act changed the rules. Quell is an over-the-counter lubricating eye drop, and its label gives its Uses as: {uses}. Our guide on [why OTC eye drops count for HSA and FSA](/guides/why-otc-eye-drops-count-for-hsa-and-fsa) covers the background, and our guide to [HSA approved vs. HSA eligible](/guides/eye-drops-hsa-approved-vs-eligible) explains a common mix-up.`,
      },
      { h: 'If you paid with your own card first' },
      {
        p: `Publication 969 describes a distribution as, generally, money you get from your HSA. So if you paid for eye drops with a regular credit card and later moved money out of your HSA to pay yourself back, that reimbursement is the distribution, and it’s what shows up on Form 1099-SA. Keep the order email with a note of the reimbursement. Our guide on [reimbursing yourself from an HSA](/guides/reimburse-yourself-from-hsa-for-eye-drops) covers how people handle the timing.`,
      },
      { h: 'What records should I keep for HSA eye drops?' },
      {
        p: `Publication 969 says you must keep records that show three things: the distributions paid only for qualified medical expenses, those expenses weren’t paid or reimbursed from another source, and they weren’t taken as an itemized deduction. It also says not to send those records with your tax return. For an eye drop order, that usually means:`,
      },
      {
        list: [
          `The order confirmation email, which shows the order number, the item and the amount.`,
          `The date of the purchase.`,
          `A note of which HSA distribution paid for it, if you reimbursed yourself.`,
          `Who it was for, if you bought it for a spouse or dependent.`,
        ],
      },
      {
        p: `Our guide on [keeping receipts for HSA eye drops](/guides/do-i-need-to-keep-receipts-for-hsa-eye-drops) has more on how long to keep them, and [which email counts as an FSA receipt](/guides/which-eye-drop-email-counts-as-an-fsa-receipt) shows what our emails contain.`,
      },
      { h: 'Year-end checklist for HSA eye drop purchases' },
      {
        list: [
          `Search your inbox for each eye drop order confirmation from this year, and save them in one folder.`,
          `Match any HSA reimbursements you took to the orders they covered.`,
          `Note any refunds; an unopened Quell bottle refunded within {returnDays} days of delivery means money came back that your HSA records should reflect.`,
          `Wait for Form 1099-SA from your HSA provider, then complete Form 8889 or give both to your tax preparer.`,
        ],
      },
      { h: 'If you got a refund on an HSA purchase' },
      {
        p: `If you paid with HSA money and later got a refund, talk to your HSA provider about how to handle it. Unopened Quell bottles can be refunded within {returnDays} days of delivery without being sent back; opened bottles can’t. Our guide to [refunds on eye drops bought with HSA or FSA money](/guides/refunds-on-eye-drops-bought-with-hsa-or-fsa) covers the steps.`,
      },
      { h: 'Buying Quell with an HSA' },
      {
        p: `Checkout is as a guest. Shipping is {shipping} on smaller orders, and {freeBottles} or more bottles ship free. No delivery date is promised, and there’s no subscription. The confirmation email arrives after you pay. For order questions, call {phone} during {hours}, or [order from the home page](/#buy).`,
      },
      { h: 'Tax questions and eye questions' },
      {
        p: `Your HSA provider and a tax professional can answer questions about your own return; plan and account rules vary. Questions about your eyes belong with an eye doctor. The label says: {stopUse} See the full panel on our [Drug Facts page](/drug-facts).`,
      },
    ],
    faq: [
      {
        q: 'Do I report HSA purchases on my tax return?',
        a: `IRS Publication 969 says you report HSA distributions on Form 8889, filed with your Form 1040, 1040-SR or 1040-NR. Distributions used for qualified medical expenses aren’t taxed, but they’re still reported.`,
      },
      {
        q: 'What is Form 1099-SA?',
        a: `It’s the form your HSA trustee uses to report distributions to you and the IRS, according to IRS Publication 969. Debit card purchases with an HSA card count as distributions.`,
      },
      {
        q: 'Do I list every HSA purchase on Form 8889?',
        a: `No. Form 8889 asks for totals. You keep receipts showing each distribution paid for qualified medical expenses with your own records, and IRS Publication 969 says not to send them with your return.`,
      },
    ],
  },
  {
    slug: 'eye-drop-tracking-says-arriving-late',
    title: 'Eye drop tracking says arriving late: what now?',
    description:
      'Tracking pushed back your eye drop delivery? What a late status usually means, what to check, when to contact us, and what to do if you’re running low.',
    category: 'shipping',
    addedOn: '2026-11-29',
    body: [
      {
        p: `A tracking page that says a package is arriving late usually means the carrier has pushed back its own estimate, often because of weather, volume or a missed scan. The package is normally still moving. Check that the address in your shipping email is right, give it a few days, and contact us with your order number if tracking stops changing. We don’t promise delivery dates, so the estimate is the carrier’s.`,
      },
      { h: 'What does “arriving late” mean on tracking?' },
      {
        p: `Carriers show an expected delivery date once a package is moving. When something slows it down, the page changes to a status that says it’s late, delayed, or running behind, and sometimes gives a new date. The wording differs from carrier to carrier, but the meaning is similar: the package is still in their network, and it won’t make the first estimate.`,
      },
      {
        list: [
          `Weather: winter storms close roads and ground flights.`,
          `Volume: the weeks around the holidays carry far more packages than usual.`,
          `A missed scan: a package can move without updating, then catch up all at once.`,
          `A sorting detour: sometimes a package is routed through an extra facility.`,
        ],
      },
      { h: 'Who sets the delivery date?' },
      {
        p: `The carrier does. Quell doesn’t promise a delivery date at checkout or in any email. Our terms describe delivery estimates as estimates, and say we aren’t responsible for delays caused by the carrier. What we do send is a shipping email with tracking when your order leaves Brentwood, Tennessee. From there, the carrier’s tracking page is the most current source.`,
      },
      { h: 'December and storm season' },
      {
        p: `Late statuses cluster at two times of year: the weeks before and after the holidays, when carriers handle their heaviest volume, and stretches of winter weather. In 2026, Christmas Day falls on Friday, December 25, and New Year’s Day on Friday, January 1, so carrier schedules around those weekends can shift. A package that would normally take a few days may take longer. Our guide to [shipping during the December holiday rush](/guides/shipping-eye-drops-during-the-december-holiday-rush) covers ordering ahead.`,
      },
      { h: 'What should I check first?' },
      {
        list: [
          `Open your shipping email and confirm the address is complete, including any apartment or unit number.`,
          `Open the tracking link from that email, not a link from a text message you weren’t expecting.`,
          `Read the newest scan: the city and facility tell you roughly where the package is.`,
          `Check whether the carrier shows a new expected date.`,
        ],
      },
      {
        p: `A word of caution in December: scam texts about “delayed packages” are common. Our guide on [fake delivery texts and eye drop orders](/guides/fake-delivery-texts-and-eye-drop-orders) explains how to tell them apart from real tracking.`,
      },
      { h: 'How long should I wait?' },
      {
        p: `A late status that keeps updating, with new scans every day or two, usually just needs time. One that stops changing for several days is worth a call. If your tracking hasn’t moved at all, our guide on [eye drop tracking that isn’t updating](/guides/eye-drop-tracking-not-updating) walks through what that can mean.`,
      },
      { h: 'When to contact us' },
      {
        p: `Call {phone} during {hours} with your order number, or use our [contact page](/about#contact), if:`,
      },
      {
        list: [
          `Tracking hasn’t changed in several days.`,
          `The address in your shipping email is wrong.`,
          `The package shows as returned to the sender.`,
          `It arrives damaged, incorrect or with a broken seal.`,
        ],
      },
      {
        p: `Damaged, incorrect or broken-seal orders are replaced within {returnDays} days. Our guide to [a package returned to sender](/guides/eye-drop-package-returned-to-sender) covers that case.`,
      },
      { h: 'If you’re running low while you wait' },
      {
        p: `A late package is most frustrating when the old bottle is nearly empty. A few habits help your eyes in the meantime: keep vents and fans off your face, take breaks from screens and blink fully, and use a humidifier in heated rooms. If dryness turns into pain, light sensitivity or changes in vision, don’t wait for the package. The label says: {stopUse}`,
      },
      { h: 'When the package arrives late and cold' },
      {
        p: `A package that’s been delayed in winter may have spent time in a cold truck or on a porch. Quell’s label says: {storage}. Bring it inside, let it come to room temperature, and check it before use. The label also says: {doNotUse}. Our guide on [eye drops shipped in hot or cold weather](/guides/eye-drops-shipped-in-hot-or-cold-weather) covers what to look for.`,
      },
      { h: 'If it arrives after you’ve bought drops elsewhere' },
      {
        p: `If a late package shows up after you’ve already solved the problem, unopened bottles can be refunded within {returnDays} days of delivery, and you don’t send them back. Original shipping isn’t refunded. Our guide on [eye drops that arrived too late](/guides/eye-drops-arrived-too-late-refund-options) has the details.`,
      },
      { h: 'Next time: reorder with room to spare' },
      {
        p: `Because no delivery date is promised, the simplest fix is ordering before you’re down to the last few days of a bottle, especially in December and during storm season. Shipping is {shipping} on smaller orders, and {freeBottles} or more bottles ship free. You can [order from the home page](/#buy) or follow your package on the [track your order](/orders) page.`,
      },
    ],
    faq: [
      {
        q: 'Why does my tracking say my package is arriving late?',
        a: `The carrier has moved back its own estimate, often because of weather, holiday volume or a missed scan. The package is usually still moving through the carrier’s network.`,
      },
      {
        q: 'Does Quell promise a delivery date?',
        a: `No. Quell doesn’t promise delivery dates. The expected date on a tracking page is the carrier’s estimate, and it can change.`,
      },
      {
        q: 'What should I do if my eye drop delivery is delayed?',
        a: `Check the address in your shipping email and the newest tracking scan. If tracking stops changing for several days, call {phone} during {hours} with your order number.`,
      },
    ],
  },
  {
    slug: 'which-carrier-delivers-my-eye-drop-order',
    title: 'Which carrier delivers my eye drop order?',
    description:
      'Quell doesn’t name a carrier before you order. Where to find which one has your package, what the shipping email shows, and what to do if it’s blank.',
    category: 'shipping',
    addedOn: '2026-11-29',
    body: [
      {
        p: `You find out which carrier has your Quell order in the shipping email. When the order leaves Brentwood, Tennessee, that email lists the tracking number, with the carrier’s name beside it when it’s known and a link to that carrier’s tracking page when the carrier is recognized. The site doesn’t name a carrier before you buy, and checkout offers one shipping option, so there’s no carrier to pick.`,
      },
      { h: 'Why doesn’t the site say which carrier ships it?' },
      {
        p: `Naming a carrier, or a delivery window, at checkout would be a promise. Quell keeps its shipping offer simple instead: standard shipping at {shipping} on smaller orders, and free shipping on {freeBottles} or more bottles. Which carrier carries a given package is decided when it ships, and that’s when you hear about it.`,
      },
      { h: 'Where to find the carrier for your order' },
      {
        list: [
          `Look for the email with the subject line saying your Quell order has shipped.`,
          `Find the line that starts with “Tracking.” The carrier’s name appears in parentheses after it when it’s known.`,
          `Tap the tracking number. If the carrier is one the system recognizes, it opens that carrier’s tracking page.`,
          `If the number isn’t a link, copy it and paste it into the carrier’s site, or call us.`,
        ],
      },
      {
        p: `The [track your order](/orders) page shows your order’s status from your order number and email, and once it’s shipped, it points you back to your email for tracking details.`,
      },
      { h: 'What if the shipping email doesn’t show a carrier?' },
      {
        p: `Now and then an order is marked shipped before every detail is to hand. The email still confirms that your order has left. If there’s a tracking number but no carrier name or link, the number still works on the carrier’s own site. If there’s no tracking number at all, call {phone} during {hours} with your order number, and we can tell you what we have. Our guide on [the shipping email](/guides/the-shipping-email) explains each part of it.`,
      },
      { h: 'Can I choose a different carrier or faster shipping?' },
      {
        p: `No. Checkout has a single shipping option, priced only by the size of the order: {shipping} below the free-shipping threshold, and free on {freeBottles} or more bottles. There’s no faster option and no way to choose a carrier. Our guide on [how long delivery takes](/guides/how-long-does-delivery-take) explains why no date is promised.`,
      },
      { h: 'Why knowing the carrier helps' },
      {
        p: `Once you know which carrier has your package, you can use that carrier’s own tools: delivery notifications, instructions for where to leave a package, or a hold at a local facility if you’ll be away. Those options belong to the carrier and vary, so check their site. Some are especially useful in December, when packages pile up and porches get cold.`,
      },
      { h: 'Tracking a gift you sent to someone else' },
      {
        p: `If you ordered Quell for someone else, the shipping email goes to the email address on the order, which is usually yours. That means you, not the recipient, see the tracking number and carrier. Forward the email or send them the tracking number if they want to watch for it. Our guide on [ordering eye drops for someone else](/guides/ordering-eye-drops-for-someone-else) explains whose details go where.`,
      },
      { h: 'Can’t find the shipping email?' },
      {
        p: `Search your inbox and spam folder for your order number, or for the word Quell. If the shipping email isn’t there, look up your order on the [track your order](/orders) page with your order number and checkout email. If it shows as shipped and you still have no email, call {phone} during {hours}, and have your order number ready.`,
      },
      { h: 'Watch out for fake “carrier” messages' },
      {
        p: `Because people don’t always know which carrier is coming, scam texts and emails claiming to be from a carrier are common, especially in December. Use the tracking link in the shipping email from Quell, not a link in an unexpected text. Our guide to [fake delivery texts and eye drop orders](/guides/fake-delivery-texts-and-eye-drop-orders) covers the warning signs.`,
      },
      { h: 'What the shipping email also tells you' },
      {
        p: `Besides tracking, the email repeats the shipping address on the order and reminds you how to use the drops. Quell’s label gives these directions: {directions}. It also says: {tip}. Check the address against where you actually want the package. If it’s wrong, call us right away; our guide to a [wrong shipping address](/guides/wrong-shipping-address) explains what can still be done.`,
      },
      { h: 'When your package arrives' },
      {
        p: `Bring the package inside soon after it’s delivered, especially in hot or freezing weather. Quell’s label says: {storage}. Check that the seal is intact before you open a bottle. Damaged, incorrect or broken-seal orders are replaced within {returnDays} days, and unopened bottles can be refunded within {returnDays} days of delivery without being sent back. You can [order from the home page](/#buy) any time.`,
      },
    ],
    faq: [
      {
        q: 'What shipping carrier does Quell use?',
        a: `The site doesn’t name a carrier in advance. Your shipping email lists the tracking number, with the carrier’s name beside it when it’s known and a tracking link when the carrier is recognized.`,
      },
      {
        q: 'Can I pick the carrier for my eye drop order?',
        a: `No. Checkout has a single shipping option, priced by order size. Shipping is {shipping} on smaller orders and free on {freeBottles} or more bottles.`,
      },
      {
        q: 'Why is there no tracking link in my Quell shipping email?',
        a: `If the carrier isn’t one the system recognizes, the number is shown without a link so it doesn’t send you to the wrong site. Paste it into the carrier’s site, or call {phone} during {hours}.`,
      },
    ],
  },
  {
    slug: 'is-there-a-restocking-fee-on-eye-drop-refunds',
    title: 'Is there a restocking fee on eye drop refunds?',
    description:
      'Quell’s terms refund the product price on unopened bottles, and nothing is sent back to restock. What is and isn’t refunded, and how to ask.',
    category: 'returns',
    addedOn: '2026-11-29',
    body: [
      {
        p: `Quell’s terms don’t mention a restocking fee. For an unopened bottle, the terms say we refund the product price if you contact us within {returnDays} days of delivery, and you don’t send the bottle back, so there’s nothing to restock. The original shipping charge isn’t refunded. Opened bottles can’t be refunded, and damaged, incorrect or broken-seal orders are replaced at no charge.`,
      },
      { h: 'Why there’s nothing to restock' },
      {
        p: `A restocking fee usually covers the cost of checking a returned item and putting it back on the shelf. Quell doesn’t take bottles back at all. Section 7 of our [terms](/terms) explains why: a bottle that has left our control can’t be confirmed to have been stored as its label requires, so it couldn’t be resold anyway. Collecting it would only cost postage. So the refund for an unopened bottle doesn’t involve a return trip.`,
      },
      { h: 'What is refunded' },
      {
        list: [
          `The product price of each unopened bottle you ask to have refunded.`,
          `Within {returnDays} days of delivery.`,
          `Without sending the bottle back.`,
        ],
      },
      { h: 'What isn’t refunded' },
      {
        list: [
          `The original shipping charge. The terms say original shipping is not refunded.`,
          `Opened bottles. The terms say opened eye drops can’t be refunded, returned or resold.`,
          `Requests made after {returnDays} days from delivery.`,
        ],
      },
      {
        p: `Our guide on [what is refunded on a return](/guides/what-is-refunded-on-a-return) walks through the same rules with examples.`,
      },
      { h: 'What about free shipping on a larger order?' },
      {
        p: `If your order shipped free because it had {freeBottles} or more bottles, there was no shipping charge to refund in the first place. If you’re thinking about refunding part of a larger order and aren’t sure how that works for you, ask before you decide. Call {phone} during {hours} with your order number. Our guide on [partial refunds](/guides/partial-refund-on-an-eye-drop-order) covers refunding some bottles and keeping others.`,
      },
      { h: 'Three examples' },
      {
        list: [
          `You ordered one bottle, paid {shipping} for shipping, and decided within {returnDays} days not to open it. The product price is refunded; the shipping charge isn’t. You keep the bottle.`,
          `You ordered {freeBottles} bottles with free shipping, opened one and want a refund on the others. Opened bottles can’t be refunded. For the unopened ones, call to ask how a partial refund applies to your order.`,
          `Your box arrived crushed and a bottle leaked. That’s a damaged order: it’s replaced at no charge within {returnDays} days, not refunded with a deduction.`,
        ],
      },
      { h: 'Gifts and refunds' },
      {
        p: `If you received Quell as a gift and don’t want it, the refund goes back through the original order, so the person who bought it usually makes the call with the order number. The same rules apply: unopened, within {returnDays} days of delivery, and nothing to send back. Our guide to [returning a Quell gift after Christmas](/guides/returning-a-quell-gift-after-christmas) covers the details.`,
      },
      { h: 'Why opened bottles are different' },
      {
        p: `Once a bottle is opened, the terms say it can’t be refunded, returned or resold, for health and safety reasons. A seal that’s intact is what lets a bottle count as unopened. Our guide on [what counts as an unopened bottle](/guides/what-counts-as-an-unopened-bottle-for-a-refund) explains where the line falls.`,
      },
      { h: 'Damaged, incorrect or broken-seal orders' },
      {
        p: `These aren’t refunds with fees either. The terms say that if your order arrives damaged, incorrect, or with a broken tamper seal, contact us within {returnDays} days and we’ll replace it at no charge. Don’t use a bottle with a broken seal. Our guide on [a refund or a replacement](/guides/eye-drop-refund-or-replacement-which-applies) explains which one fits your situation.`,
      },
      { h: 'How do I ask for a refund?' },
      {
        list: [
          `Find your order number in your confirmation email.`,
          `Check that the bottles you want refunded are unopened, with seals intact.`,
          `Call {phone} during {hours}, or use our [contact page](/about#contact).`,
          `Keep the unopened bottles; you don’t need to send them anywhere.`,
        ],
      },
      { h: 'Timing a refund request around the holidays' },
      {
        p: `The {returnDays} days run from delivery, and the phone line’s listed hours are {hours}. If your window ends near a weekend or a holiday such as New Year’s Day, call a few weekdays early rather than on the last day, or use the [contact page](/about#contact) to get the request in writing.`,
      },
      { h: 'How long does the refund take?' },
      {
        p: `The terms don’t give a refund timeline, and we don’t promise one here. When a refund shows up depends partly on your card issuer. Our guide on [when an eye drop refund shows up](/guides/when-will-my-eye-drop-refund-show-up) explains what affects the timing.`,
      },
      { h: 'Before you decide to refund' },
      {
        p: `If you’re asking because the drops look unusual, read the label first. Quell’s panel says: {milky}. A milky look is expected. The panel also says: {doNotUse}. If you’re unsure whether yours looks right, call us before you open it.`,
      },
      {
        p: `If you’re asking because the drops didn’t suit you, remember that opened bottles can’t be refunded. If your eyes are bothering you, that’s a question for an eye doctor. The label says: {stopUse} The full panel is on our [Drug Facts page](/drug-facts).`,
      },
    ],
    faq: [
      {
        q: 'Does Quell charge a restocking fee?',
        a: `Quell’s terms don’t mention one. For an unopened bottle, they say the product price is refunded within {returnDays} days of delivery, and the bottle isn’t sent back, so there’s nothing to restock.`,
      },
      {
        q: 'Is shipping refunded when I refund eye drops?',
        a: `No. Quell’s terms say original shipping isn’t refunded. The refund covers the product price of unopened bottles.`,
      },
      {
        q: 'Do I lose money refunding an unopened bottle of eye drops?',
        a: `You get the product price back for each unopened bottle refunded within {returnDays} days of delivery. Any shipping you paid on the original order isn’t refunded.`,
      },
    ],
  },
  {
    slug: 'how-many-ingredients-are-in-quell',
    title: 'How many ingredients are in Quell eye drops?',
    description:
      'Quell’s label lists three active ingredients and {inactiveCount} inactive ones. What each list means, what they have in common, and what isn’t on it.',
    category: 'formula',
    addedOn: '2026-11-29',
    body: [
      {
        p: `Quell’s Drug Facts panel lists three active ingredients and {inactiveCount} inactive ingredients. The actives are {actives}, each with its purpose printed beside it. The inactives, listed alphabetically, are {inactives}. No preservative appears on either list, which matches the product’s name: Preservative-Free Lubricating Eye Drops.`,
      },
      { h: 'Why does the label split the ingredients into two lists?' },
      {
        p: `Every over-the-counter drug label separates active ingredients from inactive ones. The active ingredients are the ones that do the job named in the Uses line, and each is printed with its strength and its purpose. The inactive ingredients are everything else in the bottle. Our guide on [active vs. inactive ingredients](/guides/active-vs-inactive-ingredients-in-eye-drops) explains the distinction in detail.`,
      },
      { h: 'The three active ingredients' },
      {
        p: `Quell’s panel lists {glycerol} and {polysorbate} with the purpose Lubricant, and {mineralOil} with the purpose Emollient. The label states each one’s strength next to its name. Together they’re why Quell is designed to reinforce the tear film’s oil layer to help reduce moisture loss. Our guide on [why Quell has three active ingredients](/guides/why-quell-has-three-active-ingredients) goes through what each one is for.`,
      },
      { h: 'The inactive ingredients' },
      {
        p: `The inactive list has {inactiveCount} entries, printed in alphabetical order: {inactives}. Some are familiar names. Others are chemistry words that need a little explaining. Grouped loosely by what kind of thing they are:`,
      },
      {
        list: [
          `Natural ingredients: emu oil, manuka honey and Dead Sea salt.`,
          `A plant extract.`,
          `Water: sterile water.`,
          `Supporting ingredients with chemical names, which make up the rest of the list.`,
        ],
      },
      {
        p: `Each has its own guide. Start with [emu oil in eye drops](/guides/emu-oil-in-eye-drops), [manuka honey in eye drops](/guides/manuka-honey-in-eye-drops) and [sterile water in eye drops](/guides/sterile-water-in-eye-drops), or see the [full ingredients list](/guides/quell-eye-drops-ingredients-list).`,
      },
      { h: 'Counting the oils' },
      {
        p: `People who ask how many ingredients are in Quell often really want to know how many oils are in it. Two of the listed ingredients are oils: {mineralOil}, one of the three actives, and emu oil, one of the inactives. Our guide to [emu oil and light mineral oil in Quell](/guides/emu-oil-and-light-mineral-oil-in-quell) explains how the two relate, and [oil-based eye drops](/guides/oil-based-eye-drops-what-that-means) covers what an oil in a drop means.`,
      },
      { h: 'Reading the list on your own carton' },
      {
        p: `The ingredient lists are printed on the carton’s Drug Facts panel. If you’re comparing a bottle you already own with what you read online, use the carton in your hand; the terms say the printed panel controls if the two ever differ.`,
      },
      { h: 'Why aren’t the inactive amounts listed?' },
      {
        p: `The panel gives a strength for each active ingredient, but not for inactive ones. Our guide on [why labels don’t list inactive amounts](/guides/why-eye-drop-labels-dont-list-inactive-amounts) explains it, and [why inactive ingredients are listed alphabetically](/guides/why-are-inactive-ingredients-listed-alphabetically) covers the order.`,
      },
      { h: 'What isn’t on the list' },
      {
        p: `Counting ingredients is also a way of checking for things you want to avoid. If a word isn’t on either list, it isn’t listed as an ingredient. No preservative is listed, and the product is sold as preservative-free. For specific questions, see our guides on [parabens](/guides/does-quell-contain-parabens), [alcohol](/guides/do-eye-drops-contain-alcohol) and [dyes or fragrance](/guides/are-there-dyes-or-fragrance-in-quell-eye-drops).`,
      },
      { h: 'Does more ingredients mean a better drop?' },
      {
        p: `No, the count alone doesn’t tell you much. A drop with fewer ingredients isn’t automatically gentler, and one with more isn’t automatically stronger. What matters is what each ingredient is, whether any of them is a problem for you, and what the label says about using it. Our guide to [comparing two eye drop labels](/guides/how-to-compare-two-eye-drop-labels) shows how to read them side by side.`,
      },
      { h: 'If you have a sensitivity' },
      {
        p: `Because emu oil is on the list, Quell’s label carries this caution: {warnings}. If you react to honey, coconut-derived ingredients or anything else, take the full list to your pharmacist or doctor before you start. Our guide on [egg or bird allergies and Quell](/guides/egg-or-bird-allergy-and-quell) explains the caution.`,
      },
      { h: 'Why Quell looks milky' },
      {
        p: `An ingredient list with oils in it explains the drop’s appearance. The label says: {milky}. And from the buy page: {appearance} The label also says: {doNotUse}.`,
      },
      { h: 'Where to read the full panel' },
      {
        p: `Every word of the panel is on our [Drug Facts page](/drug-facts), and the printed carton controls if it ever differs from the website. The directions say: {directions}. If your eyes bother you despite using drops, an eye doctor can find the cause. The label says: {stopUse}`,
      },
    ],
    faq: [
      {
        q: 'How many active ingredients are in Quell?',
        a: `Three: {actives}. The Drug Facts panel lists the first two with the purpose Lubricant and the third with the purpose Emollient.`,
      },
      {
        q: 'How many inactive ingredients are on Quell’s label?',
        a: `Quell’s label lists {inactiveCount} inactive ingredients, in alphabetical order. They include emu oil, manuka honey, Dead Sea salt and sterile water.`,
      },
      {
        q: 'Is there a preservative in Quell eye drops?',
        a: `No preservative appears on Quell’s ingredient lists, and the product is sold as Preservative-Free Lubricating Eye Drops. Every ingredient is on the Drug Facts panel.`,
      },
    ],
  },
  /*
   * Sources fetched 2026-11-29 for reading-an-eye-drop-label-before-you-travel:
   * - https://www.tsa.gov/travel/security-screening/liquids-aerosols-gels-rule
   *   ("travel-sized containers that are 3.4 ounces (100 milliliters) or less per
   *   item"; "a quart-sized bag of liquids, aerosols, gels, creams and pastes in your
   *   carry-on bag"; "Medications" listed under exemptions).
   */
  {
    slug: 'reading-an-eye-drop-label-before-you-travel',
    title: 'Reading an eye drop label before you travel',
    description:
      'Five label lines to check before a trip: size for TSA, storage for hot cars and cold airports, handling on the road, and when to stop while away.',
    category: 'label',
    addedOn: '2026-11-29',
    body: [
      {
        p: `Before a trip, read five parts of your eye drop label: the size, for packing under TSA’s liquids rule; the storage line, for hot cars and cold airports; the handling line, for using drops on the road; the directions, for counting how many bottles to bring; and the stop-use line, so you know when to find a doctor while you’re away. On Quell’s carton, all five are on the Drug Facts panel or the front of the box.`,
      },
      { h: '1. The size: will it fit TSA’s liquids rule?' },
      {
        p: `TSA’s liquids rule limits carry-on liquids to “travel-sized containers that are 3.4 ounces (100 milliliters) or less per item,” packed in a quart-sized bag. Quell’s bottle is {size}, well under that limit. TSA also lists medications among the exemptions to the liquids rule; its medications page has the details. Our guide on [what fl oz means on eye drops](/guides/what-does-fl-oz-mean-on-eye-drops) explains the size on the box.`,
      },
      { h: '2. The storage line: cars, trunks and airports' },
      {
        p: `Quell’s label says: {storage}. On the road, that range is easy to break. A car parked in summer sun or a trunk on a long drive can climb past the upper end; a car left at a winter trailhead or a ski lot can fall below the lower one. Carry the bottle in a bag that stays with you instead. Our guide to [eye drop storage temperatures](/guides/what-temperature-should-eye-drops-be-stored-at) explains the range, and [why labels show Celsius and Fahrenheit](/guides/why-eye-drop-labels-show-celsius-and-fahrenheit) helps if you travel abroad.`,
      },
      { h: '3. The handling line: using drops away from home' },
      {
        p: `The label says: {tip}. At home, a clean bathroom counter makes that easy. On a trip, it’s airplane tray tables, hotel sinks and car consoles. Before you put in a drop:`,
      },
      {
        list: [
          `Wash or sanitize your hands and let them dry.`,
          `Hold the bottle so the tip doesn’t touch your fingers, lashes or anything else.`,
          `Recap it right away, and don’t set it down uncapped on a shared surface.`,
          `Keep it in a clean pocket or pouch, not loose in a bag with keys and coins.`,
        ],
      },
      { h: '4. The directions: how many bottles to pack' },
      {
        p: `The directions say: {directions}. Use that to think about how long your trip is and how much you normally use, then bring enough to cover it with a little extra for delays. Our guide on [how long a bottle of eye drops lasts](/guides/how-long-does-a-bottle-of-eye-drops-last) helps with the math. If you’re crossing time zones, our guide on [timing eye drops across time zones](/guides/eye-drops-and-time-zone-changes) has suggestions.`,
      },
      { h: '5. The stop-use line: knowing when to find a doctor' },
      {
        p: `The label says: {stopUse} On a trip, that means knowing ahead of time how you’d find care: an urgent care clinic near your hotel, or your own eye doctor’s after-hours line. Our list of [eye symptoms that need a doctor](/guides/eye-symptoms-that-need-a-doctor) covers the signs that shouldn’t wait until you’re home.`,
      },
      { h: 'Two more lines worth a glance' },
      {
        p: `The caution line reads: {warnings}. If you’re packing drops for someone else on the trip, make sure they’ve read it too. And if a bottle looks different after a hot car or a cold flight, the label says: {doNotUse}. A milky look is expected: {milky}.`,
      },
      { h: 'Take the label with you' },
      {
        p: `The full Drug Facts panel is printed on the carton. If you leave the box at home to save space, take a photo of the panel first, or bookmark our [Drug Facts page](/drug-facts). Our guide on [taking a photo of your eye drop label](/guides/taking-a-photo-of-your-eye-drop-label) explains what to capture. A photo is also handy if a doctor on your trip asks what you’re using.`,
      },
      { h: 'What the label doesn’t cover' },
      {
        p: `The label doesn’t give directions for contact lenses, for children, or for use with other eye drops. If any of those apply on your trip, ask your eye doctor or pharmacist before you leave. It also doesn’t mention flying, altitude or swimming; for those, see our guide on [dry eyes after flying](/guides/dry-eyes-after-flying).`,
      },
      { h: 'Ordering before a trip' },
      {
        p: `Quell ships from Brentwood, Tennessee, to US addresses only. Shipping is {shipping} on smaller orders, and {freeBottles} or more bottles ship free. No delivery date is promised, so order well before you leave. You can [order from the home page](/#buy).`,
      },
    ],
    faq: [
      {
        q: 'What should I check on my eye drops before a trip?',
        a: `Check the size against TSA’s liquids rule, the storage temperatures, the handling line about the tip, the directions for how much to pack, and the stop-use line so you know when to see a doctor while away.`,
      },
      {
        q: 'Is a 10 mL bottle of eye drops allowed in a carry-on?',
        a: `TSA’s liquids rule allows containers of 3.4 ounces (100 milliliters) or less per item in a quart-sized bag, and Quell’s bottle is {size}. TSA also lists medications among its exemptions.`,
      },
      {
        q: 'Should I bring the eye drop box when I travel?',
        a: `The full Drug Facts panel is on the carton. If you leave the box at home, take a photo of the panel or bookmark the Drug Facts page on quelldrop.com.`,
      },
    ],
  },
  {
    slug: 'eye-drop-label-lines-to-check-every-time',
    title: 'Eye drop label lines to check every time you use it',
    description:
      'You read the whole label once. Before each drop, four lines are worth a quick look: color, tip, storage and when to stop. A ten-second routine.',
    category: 'label',
    addedOn: '2026-11-29',
    body: [
      {
        p: `You don’t need to reread a whole Drug Facts panel before every drop, but four of its lines are worth a few seconds each time. On Quell’s label they are the color line ({doNotUse}), the tip line, the storage range, and the stop-use list. Together they answer three questions: does the bottle look right, am I about to handle it cleanly, and are my eyes doing anything that means I should stop?`,
      },
      { h: 'Why a repeat check, if you’ve already read the label?' },
      {
        p: `The first read is about whether a product suits you at all: the caution, the ingredients, the uses. That doesn’t change from one day to the next. What does change is the bottle itself and your eyes. A bottle can sit in a hot car, roll around a bag with the cap loose, or get handled with dusty fingers. Your eyes can feel different on Tuesday than they did on Sunday. The lines worth rechecking are the ones about those changing things.`,
      },
      {
        p: `If you haven’t done the first full read yet, start with our guide on [what to check before first use](/guides/what-to-check-on-an-eye-drop-label-before-first-use), then come back to this routine.`,
      },
      { h: '1. The color line: does it look the way it should?' },
      {
        p: `Quell’s panel says: {doNotUse}. It also describes what normal looks like: {milky}. So the quick check is simply whether the drop in your bottle still looks like the milky brown it was when you opened it. A glance at the bottle against a light is enough. If it has clearly changed color, the label is plain about it: don’t use it. Our guide on [the color-change line](/guides/do-not-use-if-the-color-changes) explains what counts as a change.`,
      },
      { h: '2. The tip line: are your hands and the tip clean?' },
      {
        p: `The handling line reads: {tip}. This is the line most worth repeating, because the risk changes with every use. Before each drop, take a moment to ask:`,
      },
      {
        list: [
          `Have I just washed or sanitized my hands, and are they dry?`,
          `Was the cap on the bottle since the last use?`,
          `Did the tip touch anything, such as a counter, a pocket lining or my fingers?`,
          `Am I holding it so the tip won’t brush my lashes or lid?`,
        ],
      },
      {
        p: `If the cap was left off or the tip touched something, our guide on [leaving the cap off eye drops](/guides/left-the-cap-off-eye-drops) covers what to think about. The phrase “any surface” has its own guide: [what counts as any surface](/guides/what-counts-as-any-surface-on-an-eye-drop-label).`,
      },
      { h: '3. The storage line: where has the bottle been?' },
      {
        p: `The label says: {storage}. You don’t need a thermometer to use this line. You just need to remember where the bottle spent the last few hours or days. A bathroom shelf or a bag that stayed with you is the usual case. A glove box in July, a car through a January night, a windowsill in afternoon sun or a suitcase in a cold trunk are the cases to think twice about.`,
      },
      {
        p: `If the bottle has been somewhere hot or freezing, bring it back into the range before using it, and look at it again with the color line in mind. Our guides on [eye drop storage temperatures](/guides/what-temperature-should-eye-drops-be-stored-at) and [eye drops in a cold car](/guides/can-eye-drops-freeze-in-a-cold-car) go further.`,
      },
      { h: '4. The stop-use list: how do my eyes feel today?' },
      {
        p: `The last quick check is about you, not the bottle. The label lists when to stop: {stopUse} Before reaching for a drop, notice whether this is ordinary dryness, the kind you’ve had before, or something new. Pain, a change in how you see, irritation that keeps going, or dryness that has lasted three days and isn’t easing are the label’s own signals to stop and ask a doctor. Our guide on [what “worsens or persists” means](/guides/what-worsens-or-persists-means-on-eye-drops) explains the timing.`,
      },
      { h: 'And a glance at the directions' },
      {
        p: `The directions say: {directions}. If you use drops on and off through the day, it’s easy to lose count. Some people keep the bottle in the same spot and use it at the same times, so the routine does the counting. Our guide on [why the label says 1 drop 3 times a day](/guides/why-does-the-label-say-1-drop-3-times-a-day) covers the directions line in full.`,
      },
      { h: 'A ten-second routine' },
      {
        list: [
          `Wash and dry your hands.`,
          `Look at the bottle: is it the color it should be?`,
          `Think: has it been anywhere very hot or very cold?`,
          `Check your eyes: is this ordinary dryness, or one of the stop-use signs?`,
          `Uncap, keep the tip off every surface, use the drop, recap right away.`,
        ],
      },
      { h: 'When to reread the whole panel' },
      {
        p: `Some moments call for the full label again, not just the quick check:`,
      },
      {
        list: [
          `When you open a new carton, in case anything on it differs from the last one.`,
          `When you start a new medicine or a new eye drop, since the label doesn’t cover use with other drops; ask a pharmacist or eye doctor.`,
          `When a doctor gives you different directions; see our guide on [different directions from a doctor](/guides/what-if-a-doctor-gives-different-eye-drop-directions).`,
          `When you’re handing the bottle to someone else to use for themselves.`,
        ],
      },
      {
        p: `The full text of Quell’s panel, including the caution ({warnings}) and the ingredient lists, is on our [Drug Facts page](/drug-facts). The printed carton controls if the two ever differ.`,
      },
      { h: 'Keeping the four lines handy' },
      {
        p: `The carton carries the full panel, and a small bottle label has far less room. If you keep the bottle away from its box, in a purse, a desk drawer or a travel pouch, a photo of the panel on your phone keeps the four lines within reach. Our guide on [taking a photo of your eye drop label](/guides/taking-a-photo-of-your-eye-drop-label) shows what to capture.`,
      },
      { h: 'If something about the bottle seems wrong' },
      {
        p: `If a sealed bottle arrives damaged, incorrect or with a broken seal, we replace it within {returnDays} days. If you have a question about how a bottle looks, call {phone} during {hours} before you use it, or use our [contact page](/about#contact). Questions about your eyes belong with an eye doctor, who can find the cause and decide what to do.`,
      },
    ],
    faq: [
      {
        q: 'Do I need to look at my eye drops before every use?',
        a: `A quick look helps. Quell’s label says not to use it if the product changes color, so a glance at the bottle, along with clean hands and a clean tip, takes only a few seconds.`,
      },
      {
        q: 'Which parts of an eye drop label matter for daily use?',
        a: `On Quell’s panel, the color line, the tip line, the storage range and the stop-use list are the ones that relate to the bottle’s condition and your eyes from day to day.`,
      },
      {
        q: 'When should I reread the whole eye drop label?',
        a: `When you open a new carton, start a new medicine or eye drop, get different directions from a doctor, or give a bottle to someone else to use. The full panel is also on the Drug Facts page.`,
      },
    ],
  },
]
