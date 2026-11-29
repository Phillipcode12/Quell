import type { Guide } from '@/lib/guide-types'

export const DAILY_20261129_B: Guide[] = [
  /*
   * Sources fetched 2026-11-29 for dry-eye-relief-jacksonville-beach-fl:
   * - NOAA Regional Climate Centers ACIS (data.rcc-acis.org), 1991–2020 monthly normals for
   *   JACKSONVILLE BEACH, FL (USC00084366, elev 10 ft), raw JSON saved at
   *   .daily-job/acis1129/USC00084366.json: precip by month Jan 3.50, Feb 2.82, Mar 3.21,
   *   Apr 3.01, May 2.93, Jun 6.79, Jul 4.90, Aug 7.54, Sep 7.19, Oct 5.10, Nov 2.50,
   *   Dec 2.95 (sum 52.44 in); normal highs Jan 64.8 F, May 83.1, Jun 87.0, Jul 89.3,
   *   Aug 88.6, Sep 85.9, Oct 80.4, Dec 67.2; normal lows Jan 49.3 F, Feb 52.0, Dec 53.1,
   *   Jul 76.6, Aug 77.0. Snowfall normals are 0.0 and are left out.
   * - Jacksonville International comparison from the sourced comment on
   *   dry-eye-relief-jacksonville-fl (2026-11-16-a.ts): Jan low 42.9 F, Jul high 91.9 F.
   * No humidity or wind table covers this station, so no humidity or wind figure is given.
   */
  {
    slug: 'dry-eye-relief-jacksonville-beach-fl',
    title: 'Dry eye relief in Jacksonville Beach, Florida',
    description:
      'Salt wind, sand glare and months of air conditioning: NOAA’s normals for the Jacksonville Beach station and everyday dry eye relief by the ocean.',
    category: 'local',
    addedOn: '2026-11-29',
    body: [
      {
        p: `Dry eye relief in Jacksonville Beach means planning around the ocean, not the rain. NOAA’s 1991–2020 normals for the town’s own station show 52.44 inches of precipitation a year, yet steady wind off the water, sun glare on the sand and months of air conditioning still pull moisture from the eye’s surface. Wear wraparound sunglasses outside, keep vents off your face, use a lubricating drop as its label directs, and see an eye doctor if dryness lingers.`,
      },
      { h: 'What NOAA records at the Jacksonville Beach station' },
      {
        p: `The cooperative weather station called Jacksonville Beach sits about 10 feet above sea level, close enough to the Atlantic that its numbers read like a beach town’s rather than a city’s. NOAA’s 1991–2020 climate normals for the station, as published through the National Weather Service’s NOWData, give this picture:`,
      },
      {
        list: [
          `About 52.44 inches of precipitation in a normal year, adding up the twelve monthly normals.`,
          `August is the wettest month at 7.54 inches, then September at 7.19 and June at 6.79.`,
          `November is the driest at 2.50 inches, with February (2.82), May (2.93) and December (2.95) close behind.`,
          `July is the hottest month, with a normal high of 89.3°F; August follows at 88.6°F.`,
          `January is the coolest, with a normal high of 64.8°F and a normal low of 49.3°F.`,
        ],
      },
      { h: 'Why the beach runs milder than the airport' },
      {
        p: `Jacksonville International Airport, inland and north of downtown, is the station most forecasts quote. Its 1991–2020 normals give a January low of 42.9°F and a July high of 91.9°F. At the beach station, January nights average 49.3°F and July afternoons 89.3°F. The ocean softens both ends of the year, so beach households see fewer nights cold enough to run the heat hard, and slightly gentler peak afternoons.`,
      },
      {
        p: `That doesn’t make the beach easy on eyes. It trades the inland extremes for something constant: moving air. Wind across the front of the eye speeds evaporation from the tear film even when the air itself is damp, and on the sand there’s rarely anything to block it.`,
      },
      { h: 'Wind, salt and sand on the shoreline' },
      {
        p: `A morning walk at the waterline, an afternoon under an umbrella or a shift on a lifeguard stand all put your eyes in a steady breeze with bright light bouncing off water and sand. Squinting against glare cuts down on full blinks, and each full blink is what spreads a fresh tear film across the eye. A few habits help on the sand:`,
      },
      {
        list: [
          `Wear wraparound sunglasses; frames that curve at the sides block wind as well as light.`,
          `Add a brimmed hat so you squint less when the sun is low over the water in the morning.`,
          `Face your chair so the wind comes from behind you rather than straight into your face.`,
          `Rinse salt spray off your face and hands with fresh water before you touch your eyes.`,
          `Take a few slow, complete blinks when you step back into shade.`,
        ],
      },
      {
        p: `Sand or grit that stays in the eye after a gentle rinse with clean water is not a job for a lubricating drop. Stop rubbing, and get it looked at by an eye doctor or urgent care.`,
      },
      { h: 'Air conditioning from May into October' },
      {
        p: `Normal highs reach 83.1°F in May, stay above 85°F from June through September, and still hit 80.4°F in October. That’s about six months of air conditioning at home, in offices and stores along the beach, and in cars that bake in parking lots. Cooling pulls water out of indoor air, and a dashboard vent pointed at your face turns that dry air into a stream across the eyes.`,
      },
      {
        list: [
          `Aim car vents at your chest or the windshield, never at eye level.`,
          `At a desk, move the chair out of the line of a ceiling vent.`,
          `Look away from screens every so often and blink fully; concentration slows blinking.`,
          `If you sleep with a fan on, point it at your feet rather than your face.`,
        ],
      },
      { h: 'A wet late summer and a drier November' },
      {
        p: `August and September bring the most rain; nights barely cool off: the normal August low is 77.0°F. Many people find their eyes feel fine outdoors on those sticky days and dry indoors, because the air conditioning is working harder. November swings the other way. It’s the driest month at 2.50 inches, highs drop to 73.0°F, and windows open up again, so dry stretches outdoors and the first heater nights of December arrive together.`,
      },
      { h: 'Keeping the bottle out of a hot beach car' },
      {
        p: `Quell’s label gives its storage range: {storage}. A closed car in a beach lot on a July afternoon gets far hotter than the top of that range, and so does a dark beach bag left in full sun. Keep the bottle in a shaded bag or pocket, carry it into the house, and leave it out of the glove box. [How to store eye drops](/guides/how-to-store-eye-drops) covers the rest.`,
      },
      { h: 'What Quell’s label says' },
      {
        p: `Quell is designed to reinforce the tear film’s oil layer to help reduce moisture loss. Its Drug Facts panel lists the use as: {uses}. Directions: {directions}. It also cautions: {warnings}. When using it, the label adds: {tip}. Before each use, check the solution looks as it should. {appearance} The full panel is on the [Drug Facts page](/drug-facts).`,
      },
      { h: 'Finding an eye doctor near the beaches' },
      {
        p: `If dryness keeps coming back no matter how you set up the vents and sunglasses, the next step is an eye exam. Look for an optometrist or an ophthalmologist; [this guide](/guides/optometrist-or-ophthalmologist) explains the difference. Bring a short note of when your eyes feel worst (beach mornings, the office, the car), anything you’ve been using in them, and any change in your vision. Working out the cause and deciding what to do is their job, not a drop’s. The label is plain about when to stop: {stopUse}`,
      },
      { h: 'Ordering Quell to Jacksonville Beach' },
      {
        p: `Quell ships from Brentwood, Tennessee, to homes and condos in Jacksonville Beach, Neptune Beach and Atlantic Beach and the rest of the US. Guest checkout works, shipping is {shipping}, and {freeBottles} or more bottles ship free. Tracking comes by email, and no delivery date is promised, so reorder before the bottle runs low. See the [Jacksonville Beach page](/eye-drops/jacksonville-beach-fl), the [Florida page](/eye-drops/state/florida), and our [Jacksonville guide](/guides/dry-eye-relief-jacksonville-fl) for the city’s inland numbers.`,
      },
    ],
    faq: [
      {
        q: 'How much rain does Jacksonville Beach get a year?',
        a: `About 52.44 inches, adding up NOAA’s 1991–2020 monthly normals for the Jacksonville Beach station. August is the wettest month at 7.54 inches, and November the driest at 2.50.`,
      },
      {
        q: 'Is Jacksonville Beach warmer than Jacksonville in winter?',
        a: `At night, yes. NOAA’s normals put the January low at 49.3°F at the Jacksonville Beach station and 42.9°F at Jacksonville International Airport, inland.`,
      },
      {
        q: 'Why do my eyes feel dry at the beach when it’s so humid?',
        a: `Wind across the eye speeds evaporation from the tear film even in damp air, and squinting against glare off sand and water cuts down on full blinks. Wraparound sunglasses and a brimmed hat help with both.`,
      },
      {
        q: 'Can I get Quell shipped to Jacksonville Beach?',
        a: `Yes. Quell ships from Brentwood, Tennessee, to Jacksonville Beach addresses with guest checkout and email tracking. Shipping is {shipping} unless the order has {freeBottles} or more bottles, and no arrival date is promised.`,
      },
    ],
  },

  /*
   * Sources fetched 2026-11-29 for dry-eye-relief-fairfield-ca:
   * - NOAA Regional Climate Centers ACIS (data.rcc-acis.org), 1991–2020 monthly normals for
   *   FAIRFIELD, CA (USC00042934, elev 40 ft), raw JSON saved at
   *   .daily-job/acis1129/USC00042934.json: precip Jan 4.68, Feb 4.97, Mar 3.31, Apr 1.47,
   *   May 0.74, Jun 0.19, Jul 0.00, Aug 0.03, Sep 0.08, Oct 1.11, Nov 2.55, Dec 5.40
   *   (sum 24.53 in; Jun to Sep 0.30 in); normal highs Jan 56.6 F, Jun 85.4, Jul 89.6,
   *   Aug 89.2, Sep 86.9, Oct 78.2, Dec 56.7; normal lows Jan 40.4 F, Jul 57.9, Aug 58.0,
   *   Dec 40.1. Snowfall normals are 0.0 and are left out.
   * No humidity or wind table covers this station, so no humidity or wind figure is given.
   */
  {
    slug: 'dry-eye-relief-fairfield-ca',
    title: 'Dry eye relief in Fairfield, California',
    description:
      'Fairfield’s June to September normals add up to 0.30 inches of rain, with 89.6°F July afternoons. NOAA’s numbers and how to keep eyes comfortable.',
    category: 'local',
    addedOn: '2026-11-29',
    body: [
      {
        p: `Dry eye relief in Fairfield comes down to its long dry season. NOAA’s 1991–2020 normals for the Fairfield station show 24.53 inches of precipitation a year, but June through September together add only 0.30 inches, and July afternoons average 89.6°F. Keep car and office vents off your face, wear sunglasses outdoors, use a lubricating drop exactly as its label directs, and see an eye doctor for pain, vision changes or dryness that keeps returning.`,
      },
      { h: 'Fairfield’s year in NOAA’s numbers' },
      {
        p: `NOAA keeps 1991–2020 normals for a cooperative station named Fairfield, about 40 feet above sea level on the valley floor. Read month by month, it describes two seasons more than four:`,
      },
      {
        list: [
          `About 24.53 inches of precipitation a year, adding up the monthly normals.`,
          `December is the wettest month at 5.40 inches, then February at 4.97 and January at 4.68.`,
          `The summer normals are 0.19 inches in June, 0.00 in July, 0.03 in August and 0.08 in September.`,
          `July’s normal high is 89.6°F and August’s 89.2°F; September still averages 86.9°F.`,
          `December and January are the coolest months, with normal highs near 57°F and lows near 40°F.`,
        ],
      },
      { h: 'Why do my eyes feel drier in Fairfield in summer?' },
      {
        p: `Because the air and the ground both stay dry for months. From May to September the station’s normals add up to just over an inch of rain. Bright sun, dust kicked up from dry fields and roadsides, and the air conditioning that runs from June on all work against the tear film. The water layer evaporates faster in warm, dry, moving air, and nothing in a Fairfield summer slows that down.`,
      },
      {
        list: [
          `Do yard work, runs and dog walks early, before the afternoon heat builds.`,
          `Wear sunglasses that wrap at the sides when you’re out in the afternoon.`,
          `Wash your hands after outdoor chores and before touching your eyes or using drops.`,
          `Keep a humidifier in the bedroom if the house air feels parched by evening.`,
        ],
      },
      { h: 'A 30-degree swing between dawn and late afternoon' },
      {
        p: `July in Fairfield runs from a normal low of 57.9°F to a normal high of 89.6°F, a daily swing of about 32 degrees. A lot of households open windows in the cool hours and shut the house up with the air conditioning on once it heats up. Eyes often feel fine at breakfast and scratchy by 4 p.m. If that’s your pattern, plan for the afternoon: screen breaks in the hottest hours, vents angled away, and a lubricating drop used within the label’s directions at the time of day you need it, rather than all early.`,
      },
      { h: 'Long drives in a hot car' },
      {
        p: `If you commute from Fairfield toward Sacramento, the Bay Area or other Solano County towns, you may spend an hour or more a day in the car. A car that sat in a sunny lot needs full air conditioning, and the dash vents sit right at face height. Point them at your chest or the windshield, keep sunglasses in the car for low sun, and pull over before using eye drops; never put them in while driving.`,
      },
      { h: 'The rainy months, December through February' },
      {
        p: `The wet season brings most of the year’s water: December, January and February together account for about 15 of the station’s 24.53 inches. Lows near 40°F mean heaters, furnaces and wall units come on in the evenings. Heated air that isn’t humidified has a low relative humidity, so the inside of the house can dry eyes while the yard is soaked. Keep space heaters aimed at your feet, not your face, and don’t sit where a floor register blows straight up at you.`,
      },
      { h: 'Storing the bottle through a Fairfield summer' },
      {
        p: `The label’s storage line reads: {storage}. A car parked outside on an 89°F afternoon gets much hotter inside than that, so the glove box is the wrong place for eye drops from June to September. Keep the bottle in a bag you bring indoors, or at home in a drawer away from sunny windows.`,
      },
      { h: 'What the Quell label covers' },
      {
        p: `Quell is designed to reinforce the tear film’s oil layer to help reduce moisture loss. Its use, as the Drug Facts panel states it: {uses}. Directions: {directions}. The panel also says: {warnings}. Its Do not use line reads: {doNotUse}. And when using it: {tip}. The whole panel is on the [Drug Facts page](/drug-facts).`,
      },
      { h: 'Finding an eye doctor in Fairfield' },
      {
        p: `Dryness that returns every summer, or that doesn’t settle when the rain comes back, is worth an exam with an optometrist or ophthalmologist ([how they differ](/guides/optometrist-or-ophthalmologist)). Write down when it’s worse (afternoons, the car, the office), what you’ve tried, and any change in vision, and bring the bottle of anything you use. They can find the cause and decide what to do. Stop using a drop and call sooner if the label’s signs appear: {stopUse}`,
      },
      { h: 'Ordering Quell in Fairfield' },
      {
        p: `Quell ships from Brentwood, Tennessee, to Fairfield, Suisun City and the rest of the US. Check out as a guest; shipping is {shipping} per order, or free at {freeThreshold}, which {freeBottles} bottles reach. Tracking arrives by email, and no delivery date is promised. The [Fairfield page](/eye-drops/fairfield-ca) and the [California page](/eye-drops/state/california) have local details, and our [Napa guide](/guides/dry-eye-relief-napa-ca) covers the valley just west.`,
      },
    ],
    faq: [
      {
        q: 'Does it rain in Fairfield, California in the summer?',
        a: `Hardly. NOAA’s 1991–2020 normals for the Fairfield station add up to 0.30 inches from June through September, with July at 0.00. December is the wettest month at 5.40 inches.`,
      },
      {
        q: 'How hot does Fairfield, CA get in July?',
        a: `July’s normal high at the Fairfield station is 89.6°F, with a normal low of 57.9°F, according to NOAA’s 1991–2020 normals. August is nearly as hot at 89.2°F.`,
      },
      {
        q: 'Why are my eyes fine in the morning but dry by afternoon in Fairfield?',
        a: `Summer days swing about 32 degrees from dawn to late afternoon, and the house or office usually switches to air conditioning as it heats up. Warm, dry, moving air speeds evaporation from the tear film, so eyes tend to feel it later in the day.`,
      },
      {
        q: 'Does Quell ship to Fairfield, CA?',
        a: `Yes. Quell ships to Fairfield addresses from Brentwood, Tennessee, with guest checkout and email tracking. Orders of {freeThreshold} or more ship free, and no delivery date is promised.`,
      },
    ],
  },

  /*
   * Sources fetched 2026-11-29 for dry-eye-relief-burlington-nc:
   * - NOAA Regional Climate Centers ACIS (data.rcc-acis.org), 1991–2020 monthly normals for
   *   BURLINGTON ALAMANCE REGIONAL AP, NC (USW00093783, elev 607 ft), raw JSON saved at
   *   .daily-job/acis1129/USW00093783.json: precip Jan 3.07, Feb 2.81, Mar 3.88, Apr 3.83,
   *   May 3.37, Jun 4.28, Jul 4.65, Aug 3.53, Sep 4.40, Oct 3.09, Nov 3.27, Dec 3.12
   *   (sum 43.30 in); normal highs Jan 51.9 F, Feb 55.8, Apr 73.6, Jun 87.5, Jul 90.8,
   *   Aug 88.9, Oct 73.4, Dec 54.7; normal lows Jan 30.0 F, Feb 32.6, Apr 47.9, Jul 69.5,
   *   Oct 48.7, Nov 38.1, Dec 32.8. Snowfall normals are missing ("M") and are left out.
   * No humidity or wind table covers this station, so no humidity or wind figure is given.
   */
  {
    slug: 'dry-eye-relief-burlington-nc',
    title: 'Dry eye relief in Burlington, North Carolina',
    description:
      'Burlington’s January nights average 30°F and its July afternoons 90.8°F, so heat and A/C trade off all year. NOAA’s numbers and dry eye relief that fits.',
    category: 'local',
    addedOn: '2026-11-29',
    body: [
      {
        p: `Dry eye relief in Burlington, North Carolina, is mostly about indoor air. NOAA’s 1991–2020 normals for the Burlington–Alamance Regional Airport station show 43.30 inches of rain a year, but January nights average 30.0°F and July afternoons 90.8°F, so the furnace and the air conditioner take turns drying the air for most of the year. Angle vents away, take screen breaks, use a lubricating drop as labeled, and see an eye doctor if dryness persists.`,
      },
      { h: 'Burlington’s weather at the Alamance County airport' },
      {
        p: `This is Burlington in Alamance County, North Carolina, not Burlington, Vermont (that city has [its own guide](/guides/dry-eye-relief-burlington-vt)). NOAA’s normals come from the airport station, at about 610 feet above sea level, and describe a full four-season Piedmont climate:`,
      },
      {
        list: [
          `About 43.30 inches of precipitation in a normal year, adding up the monthly normals.`,
          `Rain is spread across the calendar: no month averages less than 2.81 inches (February) or more than 4.65 (July).`,
          `July’s normal high is 90.8°F, with June at 87.5°F and August at 88.9°F.`,
          `January’s normal low is 30.0°F, and December (32.8°F) and February (32.6°F) average right around freezing.`,
          `April and October are near twins: highs of 73.6°F and 73.4°F, lows of 47.9°F and 48.7°F.`,
        ],
      },
      { h: 'Why do my eyes feel dry in Burlington when it rains so much?' },
      {
        p: `Because most of the drying happens inside. Rain outdoors doesn’t reach the air in a heated living room in January or an air-conditioned office in July. Heating cold air without adding water lowers its relative humidity, and air conditioning removes water as it cools. Either way, the air around your eyes for most of the day is drier than the weather outside suggests, and the water layer of the tear film evaporates faster in it.`,
      },
      { h: 'Winter: three months of nights near freezing' },
      {
        p: `From December through February, normal lows sit between 30.0°F and 32.8°F and highs stay in the 50s. Heat pumps and furnaces run most evenings and mornings, often on a timer that kicks on before you wake up. That’s why many people in Burlington notice dry, scratchy eyes first thing in the morning in winter.`,
      },
      {
        list: [
          `Run a humidifier in the bedroom and clean it as its manual directs.`,
          `Close or redirect the floor or ceiling register nearest your pillow.`,
          `Keep space heaters a few feet away and aimed low, at your feet.`,
          `Give the car a minute before turning the defroster blower to full, and keep it pointed at the glass.`,
        ],
      },
      { h: 'July above 90°F, and the air conditioning that comes with it' },
      {
        p: `July’s normal high of 90.8°F makes it the one month where the average afternoon crosses 90 at the station, with June and August close behind. Homes, stores, plants and warehouses keep the air conditioning running hard for weeks. If you work a long shift indoors, the vent above a workstation or a fan on a production floor can blow cooled, dried air straight across your eyes for hours. Ask whether a vent can be redirected, wear the safety glasses your job requires (wraparound styles also cut drafts), and take short breaks away from the airflow.`,
      },
      { h: 'Spring and fall: the easy months, with a catch' },
      {
        p: `April and October are the gentlest months on paper, with highs in the low 70s and lows in the upper 40s. Windows open, and neither heat nor air conditioning has to work much. Eyes are often at their most comfortable then. The catch is time outdoors: spring yard work, fall leaf blowing and long weekends at ballfields put you in wind and dust, and pollen season comes with spring. Sunglasses that wrap at the sides help, and washing your face and hands after yard work keeps grit away from your eyes.`,
      },
      { h: 'Screens on the commute and at home' },
      {
        p: `A commute across the Piedmont often ends at a laptop, a phone or the TV. Concentrating on a screen slows blinking, and each blink is what spreads tears across the eye. Set a reminder to look away every 20 minutes or so and blink fully a few times, keep the screen a little below eye level, and turn the brightness down to match the room. [Screens and your tear film](/guides/screens-and-your-tear-film) explains why it matters.`,
      },
      { h: 'What Quell’s Drug Facts panel says' },
      {
        p: `Quell is designed to reinforce the tear film’s oil layer to help reduce moisture loss. The panel’s Uses line reads: {uses}. Directions: {directions}. It also cautions: {warnings}. Storage is printed too: {storage}. That matters in July for a bottle left in a parked car, and in January for one left there on a 30°F night. See the [Drug Facts page](/drug-facts) for the full panel.`,
      },
      { h: 'Finding a dry eye doctor around Burlington' },
      {
        p: `If your eyes stay dry through the easy months as well as the heating and cooling ones, book an exam. An optometrist or an ophthalmologist can examine the eye’s surface, find what’s behind the dryness and decide what to do; [our guide](/guides/optometrist-or-ophthalmologist) explains the two. Bring a list of when it’s worse, what you’ve used and for how long, and any change in vision. Don’t wait if any of the label’s signs show up: {stopUse}`,
      },
      { h: 'Getting Quell in Burlington' },
      {
        p: `Quell ships from Brentwood, Tennessee, to Burlington, Graham, Mebane and the rest of the country. Check out as a guest; shipping is {shipping}, or free with {freeBottles} or more bottles. Tracking comes by email, and no arrival date is promised. The [Burlington page](/eye-drops/burlington-nc) and the [North Carolina page](/eye-drops/state/north-carolina) have the local details.`,
      },
    ],
    faq: [
      {
        q: 'How much rain does Burlington, NC get a year?',
        a: `About 43.30 inches, adding up NOAA’s 1991–2020 monthly normals for the Burlington–Alamance Regional Airport station. July is the wettest month at 4.65 inches and February the driest at 2.81.`,
      },
      {
        q: 'How cold does Burlington, North Carolina get in winter?',
        a: `January is the coldest month, with a normal low of 30.0°F and a normal high of 51.9°F at the airport station. December and February lows average just under 33°F.`,
      },
      {
        q: 'Why are my eyes dry in the morning in a Burlington winter?',
        a: `Heat pumps and furnaces often run hardest in the early morning, when winter lows are near freezing, and heated air that isn’t humidified is dry. A bedroom humidifier and a register pointed away from the bed can help.`,
      },
      {
        q: 'Can I order Quell to Burlington, NC?',
        a: `Yes. Quell ships from Brentwood, Tennessee, to Burlington addresses with guest checkout and email tracking. Shipping is {shipping} unless the order reaches {freeThreshold}, and no delivery date is promised.`,
      },
    ],
  },

  /*
   * Sources fetched 2026-11-29 for dry-eye-relief-ithaca-ny:
   * - NOAA Regional Climate Centers ACIS (data.rcc-acis.org), 1991–2020 monthly normals for
   *   ITHACA CORNELL UNIV, NY (USC00304174, elev 960 ft), raw JSON saved at
   *   .daily-job/acis1129/USC00304174.json: precip Jan 2.24, Feb 1.98, Mar 2.78, Apr 3.40,
   *   May 3.20, Jun 3.98, Jul 3.90, Aug 3.77, Sep 3.83, Oct 3.70, Nov 2.94, Dec 2.57
   *   (sum 38.29 in); snowfall Jan 16.6, Feb 14.5, Mar 12.0, Apr 2.8, Oct 0.2, Nov 4.6,
   *   Dec 12.2, May to Sep 0.0 (sum 62.9 in); normal highs Jan 31.0 F, Feb 33.1, Mar 40.8,
   *   Jul 79.9, Nov 46.8, Dec 36.2; normal lows Jan 14.6 F, Feb 15.1, Mar 21.8, Apr 32.9,
   *   Nov 30.4, Dec 22.0, Jul 57.9.
   * No humidity or wind table covers this station, so no humidity or wind figure is given.
   */
  {
    slug: 'dry-eye-relief-ithaca-ny',
    title: 'Dry eye relief in Ithaca, New York',
    description:
      'Ithaca’s January high averages 31°F and snowfall tops 62 inches, so the heat runs for months. NOAA’s Cornell station numbers and how to ease dry eyes.',
    category: 'local',
    addedOn: '2026-11-29',
    body: [
      {
        p: `Dry eye relief in Ithaca is mostly a winter project. NOAA’s 1991–2020 normals for the Cornell University station put January’s average high at 31.0°F and the year’s snowfall at about 62.9 inches, so dorms, lecture halls and houses run the heat from November into April. Heated air dries the tear film. Humidify your bedroom, keep vents off your face, use a lubricating drop as labeled, and see an eye doctor for dryness that won’t settle.`,
      },
      { h: 'Ithaca’s winter, in NOAA’s numbers' },
      {
        p: `NOAA keeps climate normals for a cooperative station on the Cornell University campus, about 960 feet above sea level. Its 1991–2020 record describes a long, snowy cold season:`,
      },
      {
        list: [
          `About 62.9 inches of snow in a normal year, led by January (16.6 inches), February (14.5), December (12.2) and March (12.0).`,
          `January’s normal high is 31.0°F, below freezing, with a normal low of 14.6°F.`,
          `Normal lows stay below 32°F in five months: November, December, January, February and March.`,
          `February is the driest month for total precipitation, at 1.98 inches; June is the wettest at 3.98.`,
          `About 38.29 inches of precipitation fall in a normal year, adding up the monthly figures.`,
        ],
      },
      { h: 'A January high below freezing' },
      {
        p: `When the average afternoon in January doesn’t reach 32°F, buildings heat around the clock. Cold outdoor air holds very little water to begin with, and warming it to 70°F indoors drops its relative humidity much further. That’s the main reason Ithaca eyes feel scratchy in February even when snow is falling outside. Older rental houses with radiators and dorms with heat you can’t turn down are often the driest rooms in town.`,
      },
      {
        list: [
          `Run a humidifier in the room where you sleep, and clean it as its manual directs.`,
          `Move your desk or bed out of the path of a radiator or a forced-air register.`,
          `If you can’t adjust a dorm radiator, a small fan aimed away from you can move hot air off your workspace.`,
          `Keep the bathroom door open after a shower to let a little moisture into the room.`,
        ],
      },
      { h: 'Snow glare and the walk up the hill' },
      {
        p: `Ithaca is a walking town built on hills, and a lot of people climb to campus or downtown on foot through winter. Cold wind on the face speeds evaporation from the eye, and bright sun on fresh snow makes you squint, which means fewer full blinks. Sunglasses that wrap around the sides do double duty in January: they block glare off the snow and break the wind. A scarf or neck gaiter pulled up stops your own warm breath from fogging them.`,
      },
      { h: 'Libraries, labs and finals' },
      {
        p: `Semesters run straight through the coldest months. Long hours in heated libraries, studios and labs, often in front of screens, slow your blink rate while the air dries the eyes from the other side. During finals in December and May, set a timer to look across the room every 20 minutes and blink fully a few times, and drink your coffee away from the heating vent. [Dry eyes while studying for exams](/guides/dry-eyes-while-studying) goes further.`,
      },
      { h: 'Spring thaw and Ithaca summers' },
      {
        p: `April brings the first month with a normal low above freezing (32.9°F), and snowfall drops to 2.8 inches. By July, highs average 79.9°F, rain picks up to almost 4 inches a month. Summer is usually the kindest season for Ithaca eyes. Pollen, hiking in wind and long days outdoors are the main things to plan around, with sunglasses and clean hands before touching your eyes.`,
      },
      { h: 'Keeping the bottle warm enough' },
      {
        p: `Quell’s label gives its storage range: {storage}. A car left outside through an Ithaca January night sits far below the bottom of that range. Keep the bottle in an inside coat pocket or a bag you bring indoors, not the glove box. [Can eye drops freeze in a cold car?](/guides/can-eye-drops-freeze-in-a-cold-car) covers what to do if one gets left out.`,
      },
      { h: 'What Quell’s label says' },
      {
        p: `Quell is designed to reinforce the tear film’s oil layer to help reduce moisture loss. Its Drug Facts panel states the use: {uses}. Directions: {directions}. It cautions: {warnings}. Under Do not use, it lists: {doNotUse}. The rest of the panel is on our [Drug Facts page](/drug-facts).`,
      },
      { h: 'Finding an eye doctor in Ithaca' },
      {
        p: `If dryness hangs on into spring, or it bothers you every winter, see an optometrist or ophthalmologist ([how to choose](/guides/optometrist-or-ophthalmologist)). Students can start with the campus health service and ask for a referral. Bring a note of when your eyes feel worst, how long it has been, and what you’ve tried. Finding the cause and deciding what to do is the doctor’s part. The label lists the signs to stop and call: {stopUse}`,
      },
      { h: 'Ordering Quell to Ithaca' },
      {
        p: `Quell ships from Brentwood, Tennessee, to Ithaca homes, apartments and campus addresses. Anyone 18 or older can check out as a guest; shipping is {shipping}, or free with {freeBottles} or more bottles. Tracking comes by email, and no delivery date is promised. See the [Ithaca page](/eye-drops/ithaca-ny) and the [New York page](/eye-drops/state/new-york).`,
      },
    ],
    faq: [
      {
        q: 'How much snow does Ithaca, NY get a year?',
        a: `About 62.9 inches in a normal year, adding up NOAA’s 1991–2020 monthly normals for the Cornell University station. January is the snowiest month at 16.6 inches.`,
      },
      {
        q: 'How cold does Ithaca get in January?',
        a: `January’s normal high at the Cornell station is 31.0°F and its normal low is 14.6°F, according to NOAA’s 1991–2020 normals, making it the coldest month of the year.`,
      },
      {
        q: 'Why are my eyes so dry in my Ithaca dorm in winter?',
        a: `Dorms heat around the clock when highs stay near or below freezing, and warmed winter air is very dry. A humidifier, moving your bed or desk away from the radiator, and regular screen breaks all help.`,
      },
      {
        q: 'Does Quell ship to Ithaca, New York?',
        a: `Yes. Quell ships from Brentwood, Tennessee, to Ithaca addresses, including campus mail addresses, with guest checkout for buyers 18 and older. No delivery date is promised.`,
      },
    ],
  },

  {
    slug: 'dry-eyes-for-days',
    title: 'Dry eyes for days: when to stop and call a doctor',
    description:
      'Eyes dry for three days or more? Count from your first drop. What to track each day, what the label’s stop-use line says, and when to call an eye doctor.',
    category: 'using',
    addedOn: '2026-11-29',
    body: [
      {
        p: `Dry eyes for days call for a deadline, not more waiting. If you’ve used a lubricating drop as directed and the dryness hasn’t eased by the third day, phone an eye doctor. Quell’s label sets that limit plainly: {stopUse}`,
      },
      { h: 'Keep a count from your first drop' },
      {
        p: `The label doesn’t say exactly when its 72 hours begin, so a simple, cautious way to keep track is to count from your first drop, and to call sooner rather than later if you’re unsure. If your eyes felt a little gritty for a week before you bought anything, that week still matters to an eye doctor, so mention it when you call. Write the date and time on a sticky note or in your phone’s notes the day you begin. It’s easy to lose track by day three, and an exact date makes the call to the doctor’s office simpler.`,
      },
      { h: 'Day one: find what set it off' },
      {
        p: `Most short bouts of dryness follow something you can name. Think back over the last day or two:`,
      },
      {
        list: [
          `A flight, a long drive with the vents on, or a night in a hotel with a loud heater.`,
          `A longer than usual stretch at a screen, such as a deadline or a gaming weekend.`,
          `A windy day outside, a smoky room or a new space heater by the couch.`,
          `A new makeup, face cream or sunscreen near the eyes.`,
          `Less sleep than usual.`,
        ],
      },
      {
        p: `Fix what you can right away: angle vents away, take screen breaks, move the heater, stop using the new product near your eyes. If you use a lubricating drop, follow its directions exactly. Quell’s read: {directions}.`,
      },
      { h: 'Day two: is it easing, or holding steady?' },
      {
        p: `By the second day you can usually tell which way things are going. Compare how your eyes feel at the same times: on waking, mid-afternoon and before bed. A note of a word or two each time is enough ("better", "same", "burning tonight"). Dryness that comes from a trip or a long screen day tends to fade once the cause is gone. Dryness that feels the same every hour, whatever you do, is the kind the label is watching for.`,
      },
      { h: 'Day three: what the label asks you to do' },
      {
        p: `On the third day, look honestly at your notes. If the dryness is gone or clearly fading, keep fixing the air around you and carry on. If it’s the same as day one, or worse, the label’s answer is to stop using the product and ask a doctor. That isn’t a sign something serious is wrong. It means a drop hasn’t settled it, and only an exam can show why. [Why the label mentions 72 hours](/guides/why-the-label-mentions-72-hours) explains where that number sits on the panel.`,
      },
      {
        p: `Don’t stretch the deadline by using more drops than directed. The label gives one amount and no higher one, and pushing past it won’t tell you anything new about what’s behind the dryness.`,
      },
      { h: 'Dry eyes for several days that come and go' },
      {
        p: `Some people don’t have constant dryness so much as a pattern: fine in the morning, scratchy every evening, for days on end. That still counts. A pattern that repeats for days is worth bringing to an eye doctor, because the timing itself is useful. Note when it starts each day and what you were doing (driving home, an evening on the laptop, cooking near the stove). If it only happens at work, [dry eyes at work but fine at home](/guides/why-are-my-eyes-dry-at-work-but-fine-at-home) may help you spot the trigger.`,
      },
      { h: 'When not to wait for day three' },
      {
        p: `The three-day limit is for dryness that simply hangs on. Some signs mean stop now and get help that day, even on the first morning:`,
      },
      {
        list: [
          `Eye pain, not just a dry or gritty feeling.`,
          `Any change in your vision, including blurring that doesn’t clear with a few blinks.`,
          `Something in the eye that rinsing with clean water doesn’t remove, or a chemical or cleaner splash (call Poison Control or go to urgent care).`,
          `An injury to the eye, even a small poke.`,
          `Strong sensitivity to light, or discharge.`,
        ],
      },
      {
        p: `[Eye symptoms that need a doctor](/guides/eye-symptoms-that-need-a-doctor) lists more. If you’re unsure, call the eye doctor’s office and describe it; they can tell you how soon to come in.`,
      },
      { h: 'What to say when you call the eye doctor' },
      {
        list: [
          `How many days it has been, and the date you started using a drop.`,
          `One eye or both.`,
          `What it feels like: dry, sandy, burning, stinging, tired, watery.`,
          `Whether it’s steady or comes at certain times of day.`,
          `The name of every drop you’ve used and how often, plus any contact lens use.`,
          `Anything new in your routine: a job, a heater, a medicine, a trip.`,
        ],
      },
      {
        p: `Bring the bottle or a photo of its Drug Facts panel to the visit. [Taking your eye drop label to a doctor visit](/guides/taking-your-eye-drop-label-to-a-doctor-visit) shows what to capture. If you can’t decide between an optometrist and an ophthalmologist, [this comparison](/guides/optometrist-or-ophthalmologist) helps.`,
      },
      { h: 'While you wait for the appointment' },
      {
        p: `Keep the room air kinder: a humidifier in the bedroom, vents pointed away, the screen a little below eye level, breaks to look across the room. If you stopped using a drop because the label told you to, stay stopped until the doctor says otherwise. Two more label lines are worth knowing in the meantime. Under Do not use: {doNotUse}. And under When using: {tip}.`,
      },
      { h: 'Where Quell fits' },
      {
        p: `Quell is designed to reinforce the tear film’s oil layer to help reduce moisture loss. Its Uses line describes what it’s for: {uses}. That makes it a fit for short spells of dryness from dry air, wind and screens. It isn’t a way to find out why your eyes have been dry for days, and it can’t stand in for an exam. For longer stretches, our guide to [dry eyes for two weeks](/guides/dry-eyes-for-two-weeks) picks up where this one ends.`,
      },
    ],
    faq: [
      {
        q: 'Is it normal to have dry eyes for 3 days?',
        a: `A day or two of dryness after a flight, a windy day or a long screen session is common. If it’s still there after three days of using a lubricating drop as directed, Quell’s label says to stop and ask a doctor.`,
      },
      {
        q: 'When does the 72 hours on an eye drop label start?',
        a: `The label doesn’t say. A cautious way to track it is to count from your first drop, so write down the date and time, and call an eye doctor sooner if you’re unsure.`,
      },
      {
        q: 'What should I do if my eyes have been dry for several days?',
        a: `Fix what you can in the air around you, use a lubricating drop only as its label directs, and track how your eyes feel each day. If there’s no clear improvement by day three, or you notice pain or a change in vision at any point, call an eye doctor.`,
      },
      {
        q: 'Should I use more eye drops if my eyes stay dry for days?',
        a: `No. Use only the amount the label gives; Quell’s directions are {directions}, and the label lists no higher dose. Dryness that persists is a reason to see an eye doctor, not to increase the drops.`,
      },
    ],
  },

  {
    slug: 'dry-eyes-for-notaries-and-signing-agents',
    title: 'Dry eyes for notaries and loan signing agents',
    description:
      'Fine print, kitchen-table lighting, scanning and miles between signings. Why notaries’ eyes dry out, and how to get through a heavy closing week.',
    category: 'using',
    addedOn: '2026-11-29',
    body: [
      {
        p: `Notaries and loan signing agents get dry eyes from hours of close reading. Flipping through thick loan packages for signature lines, initials and dates keeps your gaze locked on small print, and blinking slows. Add driving between appointments with the vents on, then scanning pages at home. Take a blink break between documents, keep vents off your face, use a lubricating drop as labeled, and see an eye doctor if it persists.`,
      },
      { h: 'Why signing appointments are hard on the eyes' },
      {
        p: `A signing is close work done under someone else’s lighting, on someone else’s schedule. You’re checking that every page is there, every name matches the ID, every date is right and every initial box is filled. That kind of attention is exactly when people blink least. Each blink spreads a fresh layer of tears over the eye, so long stretches without a full one let the surface dry between blinks. By the third appointment of the day, your eyes can feel sandy even if the first one went fine.`,
      },
      { h: 'Kitchen tables, dim dining rooms and offices' },
      {
        p: `Mobile notaries work wherever the signer is: a kitchen table under a single pendant light, a dining room with the blinds drawn, a hospital family lounge, a title office conference room with a vent overhead. Poor light makes you lean in and squint at small type, and squinting cuts down on full blinks too.`,
      },
      {
        list: [
          `Carry a small, bright clip-on or folding desk lamp so you’re not squinting at fine print.`,
          `Sit so the main light source is beside you, not behind the signer’s head.`,
          `If a ceiling vent is blowing on you, ask to move to the other side of the table.`,
          `Bring reading glasses if you use them; leaning closer to the page makes you squint more.`,
        ],
      },
      { h: 'Walking signers through a stack of pages' },
      {
        p: `Much of the time at a closing is spent watching someone else read and sign, then checking their work. Build small breaks into the rhythm. When the signer is reading a disclosure, look up from the page, across the room, and blink slowly a few times. When you finish a section, close your eyes for a breath before the next tab. Nobody at the table will notice, and it adds up over a 50-page package.`,
      },
      { h: 'Driving between appointments' },
      {
        p: `A busy signing agent might cover a lot of miles in a day, often in the evening when signers are home from work. The dashboard vents sit at eye level, and in winter the defroster blasts warm, dry air. Point vents at your chest or the windshield, keep sunglasses in the car for low sun, and don’t put eye drops in while driving. Pull into a parking lot first. [Dry eyes when driving at night](/guides/dry-eyes-when-driving-at-night) covers the late appointments.`,
      },
      { h: 'Scanning, uploading and remote notarizations' },
      {
        p: `The work doesn’t end at the door. Scanning signed packages back, checking each page image and uploading them means more time staring at a screen. If you notarize remotely by video, you’re watching a webcam feed and documents on screen for the whole session, often under a ring light. Keep the monitor a little below eye level, set the brightness to match the room, and look away every 20 minutes or so. A ring light aimed at your face from close range can feel drying; move it farther back or angle it.`,
      },
      { h: 'Using a lubricating drop between signings' },
      {
        p: `A drop fits most easily in the gap between appointments, in the car with the engine off or in a restroom, after washing your hands. Quell is designed to reinforce the tear film’s oil layer to help reduce moisture loss. Its directions read: {directions}. That’s a daily count, so spread the drops across your appointments rather than using them all before the first signing. One line from the label matters when you’re working out of a bag from job to job: {tip}.`,
      },
      {
        list: [
          `Keep the bottle in an inside pocket of your signing bag, not in a hot or freezing car between jobs.`,
          `The label’s storage line: {storage}.`,
          `Don’t lend your bottle to a signer whose eyes are bothering them; drops are for one person.`,
          `Use only as the label directs; it doesn’t cover contact lenses, so ask an eye doctor if you wear them.`,
        ],
      },
      { h: 'Closing weeks and month-end rushes' },
      {
        p: `Signings tend to bunch up around the end of the month and before holidays, and those are the weeks your eyes take the most. Plan for them: fewer back-to-back bookings if you can, a real lunch away from the paperwork, and a humidifier in your home office if the heat is running. If you tend to run low on drops when it gets busy, order ahead; no delivery date is promised, so don’t wait until the last week of the month. [How to plan your eye drop supply](/guides/planning-your-eye-drop-supply-for-the-new-year) helps with the math.`,
      },
      { h: 'When to see an eye doctor' },
      {
        p: `If close reading is getting harder, not just drier, an eye exam may turn up a vision change that’s making you squint. Dryness that lasts beyond a few days, or comes with pain or blurred vision, also needs a doctor. Quell’s label sets the line: {stopUse} An [optometrist or ophthalmologist](/guides/optometrist-or-ophthalmologist) can find the cause and decide what to do.`,
      },
    ],
    faq: [
      {
        q: 'Why do my eyes hurt after a long loan signing?',
        a: `Checking small print for signatures, initials and dates keeps your eyes fixed on the page, and people blink less when they concentrate. Dim lighting at a signer’s table makes you squint, which cuts blinking further.`,
      },
      {
        q: 'Can a notary use eye drops during a signing appointment?',
        a: `It’s easier between appointments, after washing your hands, so you’re not handling documents with wet fingers. Use a lubricating drop only as its label directs.`,
      },
      {
        q: 'What lighting should a mobile notary bring?',
        a: `A small, bright folding or clip-on lamp helps you read fine print without leaning in and squinting. Set it beside you rather than behind the signer.`,
      },
      {
        q: 'Do remote online notarizations cause eye strain?',
        a: `Long sessions watching a webcam feed and on-screen documents slow blinking the same way any screen work does. Keep the screen slightly below eye level, move a ring light back from your face, and look away every 20 minutes or so.`,
      },
    ],
  },

  {
    slug: 'dry-eyes-for-substitute-teachers',
    title: 'Dry eyes for substitute teachers',
    description:
      'A new classroom, a new thermostat and a new smartboard every day. Why subs get dry eyes, what to pack, and how to handle rooms you can’t adjust.',
    category: 'using',
    addedOn: '2026-11-29',
    body: [
      {
        p: `Substitute teachers get dry eyes partly because the room changes every day. You can’t set the thermostat, move the desk away from the vent or dim a smartboard you’ve never used, and a school day leaves little time to blink and look away. Pack a small kit, take the seat farthest from the heater, rest your eyes during independent work, use a lubricating drop as labeled, and see an eye doctor if dryness lasts.`,
      },
      { h: 'A different room, different air, every morning' },
      {
        p: `A regular teacher learns their room: which vent blows on the desk, which window leaks cold air, when the heat kicks on. A sub walks in at 7:30 with none of that knowledge. One day it’s a portable classroom with a wall heater roaring next to the teacher’s chair; the next it’s a science lab with exhaust fans; the next it’s a gym office with a space heater. Your eyes get a new set of conditions each time, and there’s rarely a way to change them.`,
      },
      {
        list: [
          `On arrival, stand by the teacher’s desk for a minute and feel for air moving across your face.`,
          `If a vent blows on the desk, teach from a student table or a stool on the other side of the room.`,
          `Ask the front office or the teacher next door whether the heat can be turned down; they often know.`,
          `Prop a door open a few inches if the room is stuffy and school rules allow it.`,
        ],
      },
      { h: 'Unfamiliar smartboards and projectors' },
      {
        p: `Lesson plans often say "put up the slides" without saying how. Subs end up standing close to a bright board, squinting at a remote or a laptop in a dark room while 28 students wait. The glare from a projector beam is strongest if you stand in it. Once the lesson is running, step out of the beam, turn on some lights if students can still see the screen, and turn the board’s brightness down if you can find the setting. Each minute you’re not staring into the light is a minute your eyes blink normally.`,
      },
      { h: 'Reading someone else’s handwriting' },
      {
        p: `Sub plans, seating charts, attendance lists and notes about who needs what are often handwritten, photocopied or printed small. Deciphering them takes concentration, and concentration slows blinking. Read the plans through once when you arrive, highlight the times and tasks, and then teach from your own short list rather than squinting at the original each period. If you use reading glasses, bring them; leaning in to read makes you squint.`,
      },
      { h: 'Hall duty, recess and the bus loop' },
      {
        p: `Subs are often handed the outdoor duties: morning drop-off, recess, the bus loop at dismissal. In winter that means cold wind for 20 or 30 minutes at a time, followed by an overheated building. Wind speeds evaporation from the eye, and the jump into warm, dry indoor air keeps it going. Wear sunglasses that wrap at the sides on bright days, stand with your back to the wind if you can, and blink slowly a few times when you come in.`,
      },
      { h: 'What to pack in a sub bag' },
      {
        list: [
          `A water bottle and a snack, so you’re not standing by the hot copier during your only break.`,
          `Reading glasses, if you use them, and sunglasses for outdoor duty.`,
          `A small desk lamp or book light for dim portables, if the school allows it.`,
          `A lubricating eye drop in an inside pocket, away from the bag’s outside pocket on a cold car seat.`,
          `A sticky-note pad to write your own short version of the day’s plan.`,
        ],
      },
      { h: 'Resting your eyes when students work' },
      {
        p: `Independent work time, tests and silent reading are the sub’s chance to rest their eyes. Walk the room instead of sitting at the screen. Look out a window or down a long hallway for 20 seconds. Close your eyes for a few slow breaths while students settle. If you use a lubricating drop during the day, do it in a staff restroom after washing your hands, not at the front of the room. Quell’s directions read: {directions}. That’s a daily total, so space them across the morning, lunch and the afternoon.`,
      },
      {
        p: `Keep the bottle for yourself. If a student says their eyes hurt or something got in them, send them to the school nurse; a teacher’s eye drops aren’t for students, and the label doesn’t give directions for children. [Dry eyes for teachers](/guides/dry-eyes-for-teachers) covers more of the classroom side, and that guide is written for people who have the same room every day.`,
      },
      { h: 'Long-term assignments and the evening after' },
      {
        p: `A long-term sub job brings back some control: you can rearrange the desk, bring a humidifier if the school allows it and learn the vents. Evenings bring grading, lesson planning and the calling app that books tomorrow’s assignment, all on a screen. Set the phone a little below eye level, turn brightness down at night, and stop scrolling for jobs a while before bed. If the calls come early in the morning, keep the phone on the dresser so you’re not reading it in the dark at arm’s length.`,
      },
      { h: 'What Quell’s label says, and when to see a doctor' },
      {
        p: `Quell is designed to reinforce the tear film’s oil layer to help reduce moisture loss. The Uses line reads: {uses}. The label also says: {warnings}. Dryness that doesn’t settle, or that comes with pain or changes in vision, goes to an eye doctor; the label’s stop-use list is plain: {stopUse} The full panel is on our [Drug Facts page](/drug-facts), and [eye symptoms that need a doctor](/guides/eye-symptoms-that-need-a-doctor) lists the signs that shouldn’t wait.`,
      },
    ],
    faq: [
      {
        q: 'Why do my eyes get dry when I substitute teach?',
        a: `Each classroom has different heat, vents and lighting, and a sub usually can’t change them. Long stretches of concentration on unfamiliar plans and screens slow blinking, and outdoor duty adds cold wind.`,
      },
      {
        q: 'What should a substitute teacher bring for dry eyes?',
        a: `Sunglasses for outdoor duty, reading glasses if you use them, a water bottle, a small lamp for dim rooms where allowed, and a lubricating eye drop kept in an inside pocket.`,
      },
      {
        q: 'Can I ask to turn the heat down in a classroom I’m subbing in?',
        a: `Ask the front office or a teacher nearby; they often know how the room’s heat works and whom to call. If it can’t be changed, teach from the side of the room away from the vent.`,
      },
      {
        q: 'Can a substitute teacher give a student eye drops?',
        a: `No. Send the student to the school nurse. Eye drops are for one person, and Quell’s label doesn’t give directions for children.`,
      },
    ],
  },

  {
    slug: 'dry-eyes-at-a-holiday-toy-drive',
    title: 'Dry eyes at a holiday toy drive',
    description:
      'Sorting donated toys in a cold gym, matching wish lists on a laptop, emptying collection bins. How to keep your eyes comfortable on a toy drive shift.',
    category: 'seasonal',
    addedOn: '2026-11-29',
    body: [
      {
        p: `Dry eyes at a holiday toy drive come from a mix of cold and close work: emptying collection bins in parking lots, sorting toys by age in a drafty gym or church hall, and matching gifts to wish lists on a laptop or clipboard. Wear sunglasses outside, stand away from heaters and open doors, rest your eyes between tasks, use a lubricating drop as its label directs, and see an eye doctor if dryness lasts.`,
      },
      { h: 'Where a toy drive shift takes your eyes' },
      {
        p: `Most toy drives run in stages through December, and volunteers move between very different spaces. You might start the morning collecting boxes from offices and stores, spend the afternoon sorting in a gym with the big doors open for deliveries, and finish the evening at a table entering gift counts into a spreadsheet. Each place dries the eyes in its own way, and the changes between them (cold car, hot hall, cold loading door) keep the tear film working.`,
      },
      { h: 'Collecting bins and driving the route' },
      {
        p: `Picking up collection boxes means short stops in cold parking lots and long stretches in a car with the heater on high. The dashboard blows warm, dry air straight at your face, and the defroster is worse. Aim vents at your chest or the windshield, wear sunglasses on bright winter days when the sun sits low, and keep a few minutes between stops to blink and look across the lot. Don’t use eye drops while driving; do it parked, after washing or sanitizing your hands.`,
      },
      { h: 'Sorting by age in a cold hall' },
      {
        p: `Sorting rooms are usually big, borrowed spaces: a school gym, a fellowship hall, a warehouse corner, a fire station bay. They’re often cold near the doors and hot near the one space heater someone brought. Hours of picking up boxes, reading age labels and fitting them into bins keeps your eyes busy at close range. Some habits help:`,
      },
      {
        list: [
          `Pick a table away from the delivery door and away from the space heater’s direct path.`,
          `Read the age range on each box at arm’s length, not up close, and look up between boxes.`,
          `Break down cardboard over a bin, away from your face, so dust and fibers drop down instead of up.`,
          `Wash your hands before touching your eyes; donated toys come from many homes and stores.`,
        ],
      },
      { h: 'Matching gifts to wish lists' },
      {
        p: `The tracking side of a toy drive is screen work: names or family numbers, age, size and requests in a spreadsheet, a shared doc or a long printed list. Checking each bag against the list is careful, focused work, and focus slows blinking. Raise the laptop so the screen sits a little below eye level, turn the brightness down to match the room, and look across the hall every 20 minutes or so. If you’re working from a printout, take the clipboard to the light rather than squinting at it in a dim corner.`,
      },
      { h: 'Wrapping tables and bag stuffing' },
      {
        p: `Some drives wrap gifts; others bag them by family. Wrapping paper and gift bags shed glitter, and tape guns and scissors move fast near your face when you’re tired. Glitter, a piece of plastic or any grit that gets into your eye and doesn’t come out with a gentle rinse of clean water needs an eye doctor or urgent care, not a drop. For wrapping-heavy shifts, [dry eyes during a wrapping marathon](/guides/dry-eyes-during-a-christmas-wrapping-marathon) has more.`,
      },
      { h: 'Distribution day' },
      {
        p: `On pickup day, families come through a door that opens and closes for hours, and volunteers stand near it for hours carrying bags. Cold drafts on your face, then warm hall air, then the cold again. Stand a step back from the door when you can, wear glasses or sunglasses if you’re working outside at a curbside line, and take your breaks somewhere away from the entrance. [Dry eyes for holiday bell ringers and volunteers](/guides/dry-eyes-for-holiday-bell-ringers-and-volunteers) covers shifts spent fully outdoors.`,
      },
      { h: 'Using a lubricating drop on a volunteer shift' },
      {
        p: `Quell is designed to reinforce the tear film’s oil layer to help reduce moisture loss. Its directions read: {directions}. On a long volunteer day, that usually means one in the morning, one at a lunch break and one late in the afternoon, used with clean hands away from the sorting tables. The label also says: {tip}. Keep the bottle in an inside pocket; the storage line reads {storage}, and a car on a December night can drop below that.`,
      },
      {
        p: `Don’t pass your bottle around the volunteer table, even to someone whose eyes are bothering them. Eye drops are for one person. If you’re thinking of donating eye drops to a cause this season, [buying eye drops for a charity](/guides/buying-eye-drops-for-a-charity-on-giving-tuesday) explains what to check first.`,
      },
      { h: 'After the shift, and when to see a doctor' },
      {
        p: `Eyes that feel dry after a day of sorting usually settle once you’re home in kinder air: a humidifier in the bedroom, the heater aimed low, a night off screens. If dryness lasts beyond a few days, or you feel pain or notice a change in vision, see an eye doctor. Quell’s label puts it this way: {stopUse}`,
      },
    ],
    faq: [
      {
        q: 'Why do my eyes get dry volunteering at a toy drive?',
        a: `Toy drives move you between cold parking lots, heated cars and drafty halls, and sorting and list-checking are close, focused work that slows blinking. Changing air and long concentration together dry the eye’s surface.`,
      },
      {
        q: 'Can I bring eye drops to a toy drive volunteer shift?',
        a: `Yes, for your own use. Keep the bottle in an inside pocket, wash your hands first, and use it away from the sorting tables, only as its label directs.`,
      },
      {
        q: 'How do I keep cardboard dust out of my eyes when sorting donations?',
        a: `Break boxes down over a bin and away from your face, so dust falls rather than rises, and wash your hands before touching your eyes. If something gets in your eye and rinsing doesn’t clear it, see an eye doctor or urgent care.`,
      },
    ],
  },

  {
    slug: 'dry-eyes-at-a-holiday-dance-recital',
    title: 'Dry eyes at a holiday dance recital',
    description:
      'Backstage hairspray, a long program, a phone held up for one number. How parents and family can keep their eyes comfortable at a holiday dance recital.',
    category: 'seasonal',
    addedOn: '2026-11-29',
    body: [
      {
        p: `Dry eyes at a holiday dance recital usually hit the family, not just the dancers. Parents spend hours in a dim, heated auditorium, film one short number through a bright phone screen, and help backstage with hairspray and glitter. Sit away from vents, film only your dancer’s number, keep sprays away from your face, use a lubricating drop as its label directs, and see an eye doctor if your eyes stay dry.`,
      },
      { h: 'Why recitals are harder on the audience than they look' },
      {
        p: `A studio recital often packs a whole year of classes into one program, so the show can run long and your dancer may be on stage for only a few minutes of it. You sit in a dark room with the heat up, eyes fixed on a bright stage, waiting. When the number finally comes, you watch without blinking so you don’t miss a step. That pattern (long stares, little blinking, warm dry air) is exactly what dries the eye’s surface.`,
      },
      { h: 'Backstage: hairspray, glitter and makeup' },
      {
        p: `Recital volunteers and parents in the dressing room work with buns, setting spray, hairspray, glitter gel and stage makeup in tight quarters, often under mirror lights. Spray clouds drift, and glitter ends up on hands and faces.`,
      },
      {
        list: [
          `Spray hair with your own face turned away, and shield the dancer’s eyes with your hand.`,
          `Spray in a doorway or a corner with some airflow rather than in the middle of a packed room.`,
          `Wash glitter off your hands before you touch your eyes or a contact lens case.`,
          `If spray, glitter or makeup gets in an eye and doesn’t rinse out with clean water, get it checked by an eye doctor or urgent care. A lubricating drop isn’t for that.`,
        ],
      },
      {
        p: `If you’re the one dancing, [dry eyes for dancers](/guides/dry-eyes-for-dancers) covers studio air, spotting and stage lights from the performer’s side.`,
      },
      { h: 'Finding a seat in the auditorium' },
      {
        p: `School auditoriums and rented theaters both have vents in the ceiling and the walls. Before you settle in, look up and feel for moving air. A seat out of the direct line of a vent, near an aisle so you can step out between pieces, is easiest on the eyes. Seats closer to the stage make the lights brighter; a middle row is a fair compromise if you want to see faces.`,
      },
      { h: 'Filming one number without staring at a screen for an hour' },
      {
        p: `Most parents want a video of their dancer’s number and nothing else, yet many end up holding the phone ready through several numbers before. Check the program for the order. Keep the phone in your lap with the screen off until the number before yours ends, turn brightness down before the show, and frame the shot once rather than adjusting it the whole time. If grandparents want the whole show on video, ask whether the studio sells a recording; some do.`,
      },
      { h: 'Intermission and the long wait' },
      {
        p: `Use intermission for your eyes as well as your legs. Step into the lobby, look at something far away, and blink slowly a few times. If you use a lubricating drop, this is the time: wash your hands in the restroom and use it there. Quell is designed to reinforce the tear film’s oil layer to help reduce moisture loss. Its directions read: {directions}. The label adds: {tip}.`,
      },
      { h: 'Flowers, photos and the cold parking lot' },
      {
        p: `After the curtain, families crowd the lobby for photos and flowers, then head out into a December night. Going from a warm theater into cold wind speeds evaporation from the eye. Hold the photos inside if you can, and wear glasses or sunglasses on a windy walk to the car. Once you’re in, aim the heater vents at your chest or feet, not your face, for the drive home.`,
      },
      { h: 'Dress rehearsal week' },
      {
        p: `The recital itself is one night; the week before can be several. Late dress rehearsals, costume fixes at the kitchen table, sewing on sequins under a lamp and long evenings at the studio waiting room all add up. Close work like sewing slows blinking, so set a timer to look up every 20 minutes. Keep the room humidified if the heat is running, and get to bed early on the last night before the show.`,
      },
      { h: 'What the label covers, and what it doesn’t' },
      {
        p: `Quell’s Drug Facts panel states its use: {uses}. It also says: {warnings}. The label doesn’t give directions for children, so a young dancer’s dry or irritated eyes are a question for their pediatrician or eye doctor, not for a parent’s bottle. Keep your own drops in your bag and use them only yourself. The full panel is on our [Drug Facts page](/drug-facts).`,
      },
      { h: 'If your eyes don’t settle' },
      {
        p: `Eyes that feel dry after a recital usually recover after a night at home in kinder air. If they don’t, or you notice pain or changes in your vision, see an eye doctor. The label’s stop-use list: {stopUse} For other December outings, browse [Gifts and the holidays](/guides/topic/seasonal) or our guide to [a holiday concert or show](/guides/dry-eyes-at-a-holiday-concert-or-show).`,
      },
    ],
    faq: [
      {
        q: 'Why do my eyes hurt after watching a dance recital?',
        a: `Long programs keep you staring at a bright stage in a dim, heated room, and people blink less when they watch closely. Filming on a phone adds a bright screen at close range.`,
      },
      {
        q: 'How do I keep hairspray out of my eyes backstage at a recital?',
        a: `Turn your face away when you spray, shield the dancer’s eyes with your hand, and spray where there’s some airflow. If spray gets in an eye and doesn’t rinse out with clean water, see an eye doctor or urgent care.`,
      },
      {
        q: 'Can I use my eye drops on my child before a recital?',
        a: `Quell’s label doesn’t give directions for children, so ask your child’s pediatrician or eye doctor. Keep your own drops for yourself.`,
      },
      {
        q: 'When should I use eye drops at a dance recital?',
        a: `Intermission, after washing your hands in the restroom, is easier than using a drop in a dark, crowded row. Use it only as the label directs.`,
      },
    ],
  },

  {
    slug: 'dry-eyes-at-a-holiday-karaoke-night',
    title: 'Dry eyes at a holiday karaoke night',
    description:
      'Reading scrolling lyrics on a bright screen in a dark room, a spotlight, a fog machine. How to keep your eyes comfortable at a December karaoke party.',
    category: 'seasonal',
    addedOn: '2026-11-29',
    body: [
      {
        p: `Dry eyes at a holiday karaoke night come from reading. You stare at a bright lyric screen in a dark room, trying not to miss the next line, and you barely blink until the song ends. Add a spotlight, a fog machine and a heated, crowded room. Stand back from the screen, look up between verses, keep fog and spotlights out of your face, use a lubricating drop as labeled, and see an eye doctor if dryness lingers.`,
      },
      { h: 'Why karaoke is harder on the eyes than it seems' },
      {
        p: `Singing a song you half know is a reading test under pressure. The words highlight one syllable at a time, and if you look away you lose your place. People blink less when they read closely, and much less when they’re nervous and concentrating. A three-minute song can go by with very few full blinks. Then you sit down, and the next person’s lyrics are up on the same bright screen in the same dark room, so you keep staring.`,
      },
      { h: 'The lyric screen in a dark room' },
      {
        p: `A bright screen in a dim space makes your eyes work harder than the same screen in a lit room. Whether it’s a TV at a house party, a projector in a bar’s back room or a monitor on a stand at the front of a rented hall, some small changes help:`,
      },
      {
        list: [
          `Stand far enough back that you can read the whole line without leaning in.`,
          `If you’re hosting, leave a lamp or a string of lights on near the screen rather than going fully dark.`,
          `Turn the TV’s brightness down a few steps from its showroom setting.`,
          `Between verses, during the instrumental parts, look at the crowd instead of the screen and blink slowly.`,
        ],
      },
      { h: 'Picking a song you know' },
      {
        p: `It sounds silly, but it works: a song you know well lets you look away from the screen for whole lines. Holiday standards are easier on the eyes than a fast, wordy song you’ve heard twice. If you love a tricky one, read the lyrics through once at home beforehand at a comfortable distance, so you’re glancing rather than staring when it’s your turn.`,
      },
      { h: 'Spotlights, stage lights and fog machines' },
      {
        p: `Bars and party venues that take karaoke seriously often have a small stage with a spotlight, colored lights and sometimes a fog or haze machine. A light aimed at your face makes you squint, which cuts blinking further. Fog and haze in the air can feel irritating to some people’s eyes. Step half a pace out of the spotlight’s center, keep your face turned away from the fog machine’s output, and if haze bothers you, sit toward the back of the room between songs.`,
      },
      { h: 'Hosting a karaoke party at home' },
      {
        p: `A December party at home brings the heat up as the room fills, and a fireplace or a space heater near the TV adds dry, warm air right where everyone looks. Keep the heater well away from the singing spot and pointed at the floor. A humidifier in the room can take the edge off a long night. If you’re running the queue on a laptop or phone, set it at a comfortable height so you’re not hunched over a bright screen between songs. [Hosting houseguests in a heated house](/guides/hosting-thanksgiving-houseguests-in-a-heated-house) has more on keeping a full house comfortable.`,
      },
      { h: 'Late nights and the drive home' },
      {
        p: `Karaoke nights run late, and tired eyes tend to feel drier. Know when to call it, and don’t drive if you’re too tired to. On the way home, aim the car heater vents at your chest or feet rather than your face, and keep the defroster pointed at the glass. If you wear makeup for the party, take it off before bed so nothing ends up in your eyes on the pillow.`,
      },
      { h: 'Using a lubricating drop at a party' },
      {
        p: `If you bring eye drops, use them in a restroom after washing your hands, not at a sticky bar table. Quell is designed to reinforce the tear film’s oil layer to help reduce moisture loss. Its directions read: {directions}. A drop before you head out and one partway through the night fits that count better than saving them all for the end. The label also says: {tip}.`,
      },
      {
        list: [
          `Keep the bottle in an inside pocket or a small bag you hold on to, not a coat pile.`,
          `Don’t leave it in a cold car for hours; the label’s storage line reads: {storage}.`,
          `Don’t share your bottle with a friend whose eyes are bothering them; drops are for one person.`,
          `The label doesn’t cover contact lenses; ask your eye doctor if you wear them.`,
        ],
      },
      { h: 'If something gets in your eye' },
      {
        p: `Crowded parties come with confetti, glitter, spilled drinks and the occasional elbow. If something gets into your eye and doesn’t rinse out with clean water, or if you take a knock to the eye, don’t try to fix it with a lubricating drop. See an eye doctor or go to urgent care.`,
      },
      { h: 'When dryness lasts past the party' },
      {
        p: `Eyes that feel dry after a late karaoke night usually feel better after a good sleep in kinder air. If they don’t, or you notice pain or a change in vision, see an eye doctor. Quell’s label is direct about it: {stopUse} For more December outings, see [Gifts and the holidays](/guides/topic/seasonal), and for the work version of the evening, [dry eyes at a holiday office party](/guides/dry-eyes-at-a-holiday-office-party).`,
      },
    ],
    faq: [
      {
        q: 'Why do my eyes get dry when I sing karaoke?',
        a: `Reading highlighted lyrics on a bright screen in a dark room keeps your eyes fixed and slows blinking, especially when you’re concentrating on keeping up. A warm, crowded room adds dry air.`,
      },
      {
        q: 'How far should I stand from a karaoke screen?',
        a: `Far enough back that you can read a whole line without leaning in or squinting. Looking away from the screen during instrumental breaks gives your eyes a chance to blink fully.`,
      },
      {
        q: 'Can a fog machine bother your eyes at karaoke?',
        a: `Some people find fog or haze in the air irritating. Turn your face away from the machine’s output and sit toward the back between songs; if your eyes stay uncomfortable, see an eye doctor.`,
      },
      {
        q: 'Can I bring eye drops to a karaoke bar?',
        a: `Yes, a small bottle fits in a pocket. Use it in the restroom after washing your hands, and only as its label directs.`,
      },
    ],
  },

  {
    slug: 'sleep-mask-or-eye-drops-for-dry-eyes',
    title: 'Sleep mask vs. eye drops for dry eyes at night',
    description:
      'A sleep mask keeps fan and vent air off closed eyes; a lubricating drop goes in the eye. What each does, how they differ, and when to ask an eye doctor.',
    category: 'choosing',
    addedOn: '2026-11-29',
    body: [
      {
        p: `A sleep mask and eye drops do different jobs. A mask is a cover: it blocks light and keeps air from a fan, vent or heater off your closed eyelids while you sleep. A lubricating eye drop is an over-the-counter product you put into the eye, used as its label directs. Neither one finds out why your eyes feel dry on waking. If that happens most mornings, see an eye doctor.`,
      },
      { h: 'What a sleep mask actually does' },
      {
        p: `A plain sleep mask is fabric or foam that sits over the eyes and ties or straps behind the head. It doesn’t put anything into the eye. What it can change is the air and light around your eyelids. Moving air over the face speeds evaporation, so a ceiling fan, a bedroom heat register or a space heater on the nightstand can leave eyes feeling dry by morning. A mask puts a layer between that airflow and your eyelids, and it blocks streetlights and early sun.`,
      },
      {
        p: `Some masks are shaped with cups that sit away from the eyelids, and some are sold as moisture or sealed masks. Their packaging describes what they’re for. Whether one of those makes sense for you is a good question for an eye doctor, since it depends on why your eyes feel dry at night in the first place.`,
      },
      { h: 'What a lubricating eye drop does' },
      {
        p: `A lubricating drop is a liquid placed in the eye. It has a Drug Facts panel with its uses, directions and warnings. Quell is designed to reinforce the tear film’s oil layer to help reduce moisture loss. Its Uses line reads: {uses}. Directions: {directions}. The label gives a daily count and doesn’t set times of day, so it doesn’t say whether one of those drops should be at bedtime. If you want to use one before sleep, ask a pharmacist or your eye doctor how that fits with anything else you use.`,
      },
      { h: 'Sleep mask vs. eye drops, side by side' },
      {
        list: [
          `Where it works: a mask sits outside the closed eye; a drop goes onto the eye’s surface.`,
          `When: a mask is for sleep; a drop is used as its label directs, up to its daily count.`,
          `What it changes: a mask blocks light and air on the lids; a lubricating drop adds lubricant to the eye.`,
          `Label: a mask has no Drug Facts panel; a drop does, with warnings to read first.`,
          `Sharing: neither should be shared, but a drop especially is for one person.`,
          `Care: a mask needs washing; a bottle needs a clean tip and the right storage temperature.`,
        ],
      },
      { h: 'Does a sleep mask help dry eyes at night?' },
      {
        p: `It can help with the air part of the problem. If your eyes feel dry mostly on nights the fan or the heat is running, a mask is a cheap way to test whether airflow is the trigger. Try a week with the fan pointed away and the mask on, and a week without, and keep a one-line note each morning. That note is useful to an eye doctor too. A mask won’t change how much the room air dries you out overall; a bedroom humidifier and moving the bed away from the vent handle that side. [Dry eyes when sleeping with a fan on](/guides/dry-eyes-when-sleeping-with-a-fan-on) goes into the fan question.`,
      },
      { h: 'Can a sleep mask make dry eyes worse?' },
      {
        p: `A mask that presses on the eyes, or one that’s rarely washed, can feel worse than none. Fabric lint, old makeup and face cream build up on the inside. Pick one that doesn’t push against your eyelids, wash it as its tag directs, and take off eye makeup before bed. If a mask leaves your eyes itchy or irritated in the morning, stop using it and mention it to your eye doctor.`,
      },
      { h: 'Using both: the order that makes sense' },
      {
        p: `If you use a lubricating drop and a mask, the drop goes in first, with clean hands, while your eyes are open. Then lie down, close your eyes and put the mask on gently. Quell’s label adds one line that matters for a bottle kept on the nightstand: {tip}. Keep the cap on and the bottle upright in a drawer, away from a space heater; the storage line reads {storage}.`,
      },
      { h: 'Waking up with dry eyes most mornings' },
      {
        p: `Dryness that greets you most mornings, whatever you do with the room, is worth an exam. An eye doctor can look at the eye’s surface and the eyelids and work out what’s going on and what to do; a mask and a drop can’t. Bring a few weeks of morning notes and anything you’ve been using. Our guide to [dry eyes in the morning when you wake up](/guides/dry-eyes-in-the-morning-when-you-wake-up) covers more causes, and [daytime vs. nighttime eye drops](/guides/daytime-vs-nighttime-eye-drops) explains how products are labeled for different times.`,
      },
      { h: 'Signs that need a doctor, not a mask' },
      {
        p: `Pain, a change in vision, sensitivity to light or discharge are reasons to call an eye doctor rather than try another product. The lubricating drop label is specific about when to stop: {stopUse} If you wear contact lenses, the label doesn’t cover them, so ask your eye doctor before using any drop.`,
      },
    ],
    faq: [
      {
        q: 'Does a sleep mask help dry eyes?',
        a: `It can keep air from a fan, vent or heater off your closed eyelids and block light, which helps if airflow is what dries your eyes at night. It doesn’t add moisture to the eye, and it can’t find the cause of dryness that happens most mornings.`,
      },
      {
        q: 'Should I use eye drops or a sleep mask for dry eyes at night?',
        a: `They do different things, and some people use both. A mask covers closed eyes; a lubricating drop goes in the eye as its label directs. If you’re waking with dry eyes most days, an eye doctor can tell you what fits.`,
      },
      {
        q: 'Can I put in eye drops and then wear a sleep mask?',
        a: `Put the drop in first with clean hands, then close your eyes and put the mask on gently. The label doesn’t give a bedtime direction, so ask a pharmacist or eye doctor if you’re unsure.`,
      },
      {
        q: 'Can a sleep mask make my eyes feel worse?',
        a: `A mask that presses on the eyes or isn’t washed often can leave eyes irritated. Choose one that sits off your eyelids, wash it regularly, and stop using it if your eyes feel worse in the morning.`,
      },
    ],
  },

  {
    slug: 'glycerin-vs-mineral-oil-eye-drops',
    title: 'Glycerin vs. mineral oil eye drops',
    description:
      'Glycerin is listed as a lubricant on eye drop labels and light mineral oil as an emollient. How they differ, why some drops contain both, and what to ask.',
    category: 'choosing',
    addedOn: '2026-11-29',
    body: [
      {
        p: `Glycerin and mineral oil do different jobs in eye drops. On Drug Facts panels, glycerin (also written glycerol) is usually listed with the purpose Lubricant, and light mineral oil with the purpose Emollient. One works with the watery side of the tear film; the other is an oil. Some drops contain one, and some, like Quell, contain both. Compare labels, and ask a pharmacist which fits you.`,
      },
      { h: 'Glycerin and glycerol are the same thing' },
      {
        p: `Labels use both names. "Glycerin" is the common name and "glycerol" the chemical one; Quell’s panel prints it as {glycerol}. If you’re comparing two products and one says glycerin while the other says glycerol, that difference in spelling isn’t a difference in ingredient. [Glycerin vs. glycerol in eye drops](/guides/glycerin-vs-glycerol-in-eye-drops) covers the naming in more detail.`,
      },
      { h: 'Light mineral oil vs. mineral oil' },
      {
        p: `Eye drop labels that contain mineral oil usually name a specific grade. Quell’s reads {mineralOil}. "Light" describes the oil’s grade, not a reduced amount; the strength is the number printed next to it. [Light mineral oil vs. mineral oil](/guides/light-mineral-oil-vs-mineral-oil) explains the terms.`,
      },
      { h: 'What “lubricant” and “emollient” mean on the panel' },
      {
        p: `The Purpose column on a Drug Facts panel says what each active ingredient is there to do. A lubricant makes the eye’s surface slippery so the lids glide over it, and it helps the surface feel less dry. An emollient is an oily ingredient that softens and coats. In a tear film made of a mucus layer against the eye, a watery middle and a thin oil layer on top, a lubricant like glycerin works with the watery part, and an emollient like mineral oil is an oil. The tear film’s own oil layer is what slows evaporation between blinks.`,
      },
      { h: 'Glycerin vs. mineral oil eye drops, compared' },
      {
        list: [
          `Listed purpose: glycerin, Lubricant; light mineral oil, Emollient.`,
          `Where it’s listed: both appear in the Active ingredients section, each with its own strength.`,
          `Part of the tear film it relates to: glycerin, the watery layer; mineral oil, the oil layer.`,
          `How the drop looks: water-based drops with glycerin are often clear; drops with oil are often milky or cloudy because oil and water are mixed.`,
          `What else to check: the inactive list, which may add other oils or lubricants.`,
        ],
      },
      { h: 'Why some drops contain both' },
      {
        p: `A drop that contains a lubricant and an emollient is aiming at more than one layer of the tear film at once. Quell’s actives are {actives}: two lubricants and one emollient. Quell is designed to reinforce the tear film’s oil layer to help reduce moisture loss. Its use, as the panel states it: {uses}.`,
      },
      {
        p: `Mixing oil into a water-based drop is also why some of these products don’t look clear. Quell’s panel notes it: {milky}. The site adds: {appearance}`,
      },
      { h: 'Which should you choose?' },
      {
        p: `The label can tell you what’s in a drop and what each active is for; it can’t tell you which one your eyes need. That depends on why your eyes are dry, which only an eye exam can show. Some practical points for a store or online comparison:`,
      },
      {
        list: [
          `If a drop with oil makes your vision feel briefly filmy and that bothers you, mention it to a pharmacist; they can suggest what to look at instead.`,
          `If you know you react to an ingredient, read the inactive list too, not just the actives.`,
          `Quell’s panel also cautions: {warnings}. Read the whole Warnings section before you buy any drop.`,
          `If you wear contact lenses, neither ingredient question is answered by Quell’s label, which doesn’t cover lenses. Ask your eye doctor.`,
        ],
      },
      { h: 'Glycerin vs. mineral oil in skin products' },
      {
        p: `Both ingredients show up in lotions and creams too, and the search results mix the two worlds. A skin product is not an eye product, and the comparison for skin doesn’t carry over. Only put in your eyes what’s labeled for them. [Can you put mineral oil in your eyes?](/guides/can-you-put-mineral-oil-in-your-eyes) answers the most common version of that question.`,
      },
      { h: 'Questions to bring to a pharmacist or eye doctor' },
      {
        list: [
          `Does my kind of dryness call for a lubricant, an emollient, or both?`,
          `Is a milky drop okay with my glasses, my work and my eyes?`,
          `Can I use this with any other drops I use? (The label doesn’t say.)`,
          `How long should I try it before coming back if it isn’t helping?`,
        ],
      },
      {
        p: `If your eyes stay dry for more than a few days, or you feel pain or notice vision changes, stop and see an eye doctor. The label is direct: {stopUse} More comparisons are under [Choosing eye drops](/guides/topic/choosing).`,
      },
    ],
    faq: [
      {
        q: 'What is the difference between glycerin and mineral oil in eye drops?',
        a: `Glycerin is listed on Drug Facts panels as a lubricant and works with the watery part of the tear film. Light mineral oil is listed as an emollient and is an oil. Some drops contain one, some both.`,
      },
      {
        q: 'Is glycerin or mineral oil better for dry eyes?',
        a: `Neither label can say which your eyes need; that depends on the cause of the dryness, which an eye doctor can find. A pharmacist can help you compare the products themselves.`,
      },
      {
        q: 'Why do eye drops with mineral oil look milky?',
        a: `Drops that mix an oil into a water-based solution often look cloudy rather than clear. Quell’s label describes its own appearance as milky brown, and that is expected.`,
      },
      {
        q: 'Does Quell have glycerin or mineral oil?',
        a: `Both. Quell’s active ingredients are {actives}, so it has glycerol (glycerin) as a lubricant and light mineral oil as an emollient.`,
      },
    ],
  },

  {
    slug: 'ordering-eye-drops-for-your-adult-child',
    title: 'Ordering eye drops for your adult son or daughter',
    description:
      'Shipping eye drops to a grown son or daughter: whose name and email to use, where tracking goes, and what to know about refunds and the label.',
    category: 'ordering',
    addedOn: '2026-11-29',
    body: [
      {
        p: `You can order Quell for your adult son or daughter and ship it straight to them. Check out as a guest with your own card, put their name, street address and phone number in the shipping fields, and choose whose email gets the order and tracking emails. Orders ship only within the US, and the buyer must be 18 or older. Unopened bottles can be refunded within {returnDays} days of delivery.`,
      },
      { h: 'How to place the order for them' },
      {
        list: [
          `Add the bottles to the cart. Shipping is {shipping}, or free with {freeBottles} or more bottles.`,
          `At checkout, enter an email address. The order confirmation and tracking emails go there.`,
          `Enter your son’s or daughter’s first and last name and their street address as the shipping address. Add an apartment or unit number in its own line.`,
          `Enter a phone number. Checkout requires one for delivery; [here’s why](/guides/why-do-you-need-a-phone-number-to-ship).`,
          `Pay with your own card on the payment provider’s secure page.`,
        ],
      },
      {
        p: `Your card doesn’t need to be in their name, and the shipping name doesn’t need to match the cardholder. [Name on the card doesn’t match the shipping name?](/guides/name-on-card-does-not-match-shipping-name) explains how that works.`,
      },
      { h: 'Whose email to use' },
      {
        p: `There’s one email on each order. Use yours if you want to keep the order number and watch the tracking yourself; you’ll need that number if you ever call about the order. Use theirs if they’d rather follow the package and know when it’s at the door. A middle path: use your email, then forward them the tracking message when it arrives. If they’ll be away when it’s due, they’ll want to know.`,
      },
      { h: 'Which phone number to enter' },
      {
        p: `The phone number goes with the delivery, so the recipient’s own number is usually the more useful one. If your son or daughter lives in an apartment building with a buzzer or a front desk, their number helps the package reach them. If you’d rather the order’s details stay with you, use yours and tell them a package is coming.`,
      },
      { h: 'When they live in a dorm, a shared house or with roommates' },
      {
        p: `Make the shipping name match the name their mail room or housemates know, and include the room, unit or mailbox number the school uses. For campus housing, [shipping eye drops to a college dorm](/guides/shipping-eye-drops-to-a-college-dorm) walks through the address. In a shared house, a quick text when tracking shows delivery keeps the box from sitting on a cold or hot porch for long.`,
      },
      { h: 'How many bottles to send' },
      {
        p: `Quell’s directions read: {directions}. A single bottle is {size}. If they use it every day, a few bottles at once saves on shipping, and {freeBottles} bottles ship free. There’s no subscription. After an order, the site sends one reorder reminder email to the address on the order, so if that’s your email, you’ll be the one who gets it.`,
      },
      { h: 'If they don’t need it after all' },
      {
        p: `Unopened bottles can be refunded within {returnDays} days of delivery, and they don’t need to be sent back. Call {phone} ({hours}) with the order number. Since the order number and the payment are yours, you’re usually the one to call. Opened bottles can’t be refunded. Damaged, incorrect or broken-seal orders are replaced within the same window. [Can you return eye drops?](/guides/can-you-return-eye-drops) has the details.`,
      },
      { h: 'What to tell them about the label' },
      {
        p: `Quell is designed to reinforce the tear film’s oil layer to help reduce moisture loss. It’s an over-the-counter product, and the label is theirs to read before first use. A few lines are worth pointing out:`,
      },
      {
        list: [
          `Warnings: {warnings}.`,
          `Do not use: {doNotUse}.`,
          `Storage: {storage}. A dorm windowsill or a car in summer can get hotter than that.`,
          `The label doesn’t cover contact lenses; if they wear them, they should ask their eye doctor first.`,
        ],
      },
      {
        p: `If your son or daughter is under 18, they can’t place an order themselves, and Quell’s label doesn’t give directions for children. Ask their doctor before sending eye drops.`,
      },
      { h: 'Paying from an HSA or FSA' },
      {
        p: `Whether your health account can pay for an adult child’s eye drops depends on your plan and whether they count as your dependent. [Can I use my HSA for my adult child’s eye drops?](/guides/can-i-use-my-hsa-for-my-adult-childs-eye-drops) covers the question, and your plan administrator has the final word.`,
      },
      { h: 'If their eyes keep bothering them' },
      {
        p: `A care package is kind; it isn’t a substitute for an eye exam. If they’ve been dry for more than a few days, or mention pain or blurry vision, encourage them to see an eye doctor. The label lists when to stop: {stopUse} For other ways to buy for someone, see [ordering eye drops for someone else](/guides/ordering-eye-drops-for-someone-else).`,
      },
    ],
    faq: [
      {
        q: 'Can I order eye drops for my adult son or daughter?',
        a: `Yes. Check out as a guest with your own card and put their name and address in the shipping fields. Orders ship within the US, and the buyer must be 18 or older.`,
      },
      {
        q: 'Should I use my email or my child’s email when ordering for them?',
        a: `The order and tracking emails go to the one address on the order. Use yours to keep the order number for any call later, or theirs if they want to follow the package; you can also forward the tracking email.`,
      },
      {
        q: 'Who gets the refund if my son or daughter doesn’t need the eye drops?',
        a: `The person who placed the order calls {phone} with the order number. Unopened bottles can be refunded within {returnDays} days of delivery without sending them back.`,
      },
      {
        q: 'Can I send eye drops to my teenager?',
        a: `Quell’s label doesn’t give directions for children, and buyers must be 18 or older. Ask your teenager’s doctor before sending eye drops.`,
      },
    ],
  },

  {
    slug: 'buying-eye-drops-for-a-volunteer-on-giving-tuesday',
    title: 'Buying eye drops for a volunteer on Giving Tuesday',
    description:
      'Giving Tuesday is December 1, 2026. If you want to thank a volunteer with something practical, here’s how to order eye drops for them and what to check.',
    category: 'ordering',
    addedOn: '2026-11-29',
    body: [
      {
        p: `Giving Tuesday falls on Tuesday, December 1, 2026. If you want to thank a volunteer you know, such as a coach, a food bank shift lead or a bell ringer, you can order Quell to their home address with guest checkout. Ask first if they’d use eye drops, check the label’s egg and bird caution, and add your own note. Orders ship within the US, and no delivery date is promised.`,
      },
      { h: 'A thank-you, not a donation' },
      {
        p: `Giving Tuesday is mostly about donating to causes. This guide is about something smaller: thanking one person who gives their time. That’s different from buying for an organization. If you’re thinking of sending eye drops to a shelter or a nonprofit, read [buying eye drops for a charity on Giving Tuesday](/guides/buying-eye-drops-for-a-charity-on-giving-tuesday) first; charities often have rules about what they can accept.`,
      },
      { h: 'Who might actually use eye drops' },
      {
        p: `Plenty of volunteer roles are hard on the eyes. A practical gift lands well when it matches the work:`,
      },
      {
        list: [
          `Bell ringers and anyone collecting donations outdoors in cold wind.`,
          `Warehouse and food bank volunteers who sort boxes under bright lights near open bay doors.`,
          `Youth coaches who spend winter weekends in heated gyms or on windy fields.`,
          `Tutors, crisis line volunteers and board members who spend evenings on screens.`,
          `Drivers who deliver meals, with the car heater blowing for hours.`,
        ],
      },
      {
        p: `[Dry eyes for holiday bell ringers and volunteers](/guides/dry-eyes-for-holiday-bell-ringers-and-volunteers) describes what outdoor shifts do to the eyes, if you want to explain the gift.`,
      },
      { h: 'Ask before you send it' },
      {
        p: `Eye drops are a personal-care product with a Drug Facts label, not a candle or a mug. A quick, casual question ("Do your eyes get dry on those long shifts?") tells you whether the gift will be welcome. It also gives you a chance to mention the one caution on Quell’s label that matters most for a gift: {warnings}. Anyone with an egg or bird allergy should know that before opening it.`,
      },
      { h: 'How to order it for them' },
      {
        list: [
          `Get their home mailing address. Sending to the organization’s office means it may sit in a mail pile or go to someone else.`,
          `Check out as a guest. Put their name and address in the shipping fields and pay with your card.`,
          `Use your own email so you have the order number; forward the tracking email if you want them to watch for it.`,
          `Enter a phone number for delivery; theirs helps if they live in an apartment.`,
          `Add your thank-you separately, by card, text or in person, so they know who it’s from and why.`,
        ],
      },
      {
        p: `Shipping is {shipping} per order, or free with {freeBottles} or more bottles. Orders ship from Brentwood, Tennessee, within the US only. Tracking arrives by email, but the site doesn’t promise a delivery date, so don’t plan the thank-you around a specific day.`,
      },
      { h: 'Thanking several volunteers at once' },
      {
        p: `Each order ships to one address. If you’re thanking a team, you can place one order to your own address and hand out the bottles in person, or place a separate order for each person’s home. Handing them out yourself lets you include a note and answer questions. It also means you can check each sealed bottle before giving it: if a seal is broken or the box is damaged, contact us within {returnDays} days of delivery for a replacement.`,
      },
      { h: 'What they should read before using it' },
      {
        p: `Whoever receives it should read the label before first use. Quell is designed to reinforce the tear film’s oil layer to help reduce moisture loss. Its directions read: {directions}. The label also says: {tip}. It doesn’t cover contact lenses or children, so anyone who wears lenses should ask their eye doctor first. The full panel is on the [Drug Facts page](/drug-facts).`,
      },
      { h: 'If it isn’t used' },
      {
        p: `If your volunteer already has eye drops they like, or the allergy caution applies, an unopened bottle can be refunded within {returnDays} days of delivery without sending it back. You, as the buyer, call {phone} ({hours}) with the order number. Opened bottles can’t be refunded.`,
      },
      { h: 'When a gift isn’t the answer' },
      {
        p: `If a volunteer mentions their eyes have been hurting, or their vision has changed, the kind thing is to encourage an eye exam rather than hand them a bottle. The label lists when to stop and ask a doctor: {stopUse} For more ordering questions, see [Ordering online](/guides/topic/ordering).`,
      },
    ],
    faq: [
      {
        q: 'When is Giving Tuesday 2026?',
        a: `Giving Tuesday 2026 is Tuesday, December 1, the Tuesday after Thanksgiving weekend and Cyber Monday.`,
      },
      {
        q: 'Are eye drops a good thank-you gift for a volunteer?',
        a: `They can be for someone whose volunteer work is hard on the eyes, like outdoor collecting, warehouse sorting or long screen shifts. Ask first, and mention the label’s caution for egg or bird allergies.`,
      },
      {
        q: 'Should I ship a volunteer’s gift to their home or the nonprofit?',
        a: `Their home is usually better, so it reaches them rather than a shared mail pile. Ask for the address, and add your thank-you separately.`,
      },
      {
        q: 'Can I order eye drops for a whole volunteer team?',
        a: `Each order ships to one address. Order to yourself and hand the bottles out, or place a separate order to each person’s home. Shipping is free with {freeBottles} or more bottles in an order.`,
      },
    ],
  },

  {
    slug: 'matte-screen-protector-vs-eye-drops',
    title: 'Matte screen protector vs. eye drops for screen use',
    description:
      'A matte screen protector cuts reflections; a lubricating drop goes in the eye. What each can and can’t do for screen-tired, dry eyes, and when to see a doctor.',
    category: 'choosing',
    addedOn: '2026-11-29',
    body: [
      {
        p: `A matte screen protector and eye drops solve different parts of screen discomfort. A matte protector is made to cut glare and reflections on the screen, so you squint less. A lubricating eye drop goes into the eye and, used as its label directs, eases dryness. Neither changes how rarely you blink while you concentrate. Many people get further with a few screen habits first, and an eye exam if discomfort keeps up.`,
      },
      { h: 'What a matte screen protector does' },
      {
        p: `A matte, or anti-glare, protector is a film or glass layer made with a slightly textured surface, so reflected light is spread out instead of bouncing straight back at you. On a glossy phone or laptop, a window or a ceiling light behind you shows up as a bright patch on the screen. You lean in, tilt the device and squint to read past it. Squinting narrows the eyelids and cuts down on full blinks, and full blinks are what spread a fresh tear film across the eye.`,
      },
      {
        p: `So a matte surface can help indirectly: less glare, less squinting, more normal blinking. It does nothing to the air around you, and it doesn’t put anything into your eyes.`,
      },
      { h: 'Can a matte screen protector hurt your eyes?' },
      {
        p: `Some people find that a matte finish makes text look slightly grainy or less sharp, especially on high-resolution phones, and that can make them lean in or strain to read small type. If a protector makes text look fuzzy to you, raise the font size, try a protector with a lighter matte finish, or go back to glossy and fix the lighting instead. Any new blur that doesn’t go away when you look away from the screen is a reason to see an eye doctor, not to swap protectors.`,
      },
      { h: 'What a lubricating eye drop does' },
      {
        p: `An eye drop works on the eye itself. Quell is designed to reinforce the tear film’s oil layer to help reduce moisture loss, and its Drug Facts panel states the use: {uses}. Directions: {directions}. A drop can ease dryness after a long screen session; it can’t remove glare or make you blink more often. [Eye drops before or after computer work](/guides/eye-drops-before-or-after-computer-work) looks at timing.`,
      },
      { h: 'Matte protector vs. eye drops, compared' },
      {
        list: [
          `What it changes: a matte protector changes the screen’s surface; a drop changes the eye’s surface.`,
          `Main help: fewer reflections and less squinting vs. relief of dryness.`,
          `Downsides: possible graininess or lower sharpness vs. a label to follow and a daily count.`,
          `How long it takes to tell: a protector, a day or two of normal use; a drop, as its label sets out, with a doctor if dryness persists.`,
          `Who decides: you can choose a protector yourself; persistent dryness is for an eye doctor.`,
        ],
      },
      { h: 'Screen habits that matter more than either' },
      {
        p: `Glare and dryness are both made worse by how people use screens: close, bright, in a dark room and without breaks. These changes cost nothing:`,
      },
      {
        list: [
          `Move the light, not the screen: put windows and lamps to the side, not behind you or behind the monitor.`,
          `Match brightness to the room; a screen much brighter than its surroundings is harder to look at.`,
          `Raise text size so you’re not leaning in.`,
          `Keep a computer monitor about an arm’s length away and a little below eye level.`,
          `Every 20 minutes or so, look across the room and blink fully a few times.`,
          `Keep vents, fans and heaters from blowing across your face while you work.`,
        ],
      },
      {
        p: `[How often to take a break from screens](/guides/how-often-should-i-take-a-break-from-screens) and [does dark mode help dry eyes?](/guides/does-dark-mode-help-dry-eyes) go further on the screen side.`,
      },
      { h: 'Using both together' },
      {
        p: `Nothing stops you from using a matte protector and a lubricating drop. If you use a drop at your desk, wash your hands first, and keep the tip off the keyboard, the desk and your fingers; the label is specific: {tip}. Put the drop in, close your eyes for a moment, and give it a little time before you look back at a bright screen.`,
      },
      { h: 'When neither is the answer' },
      {
        p: `Headaches, double vision, blurring that doesn’t clear, or needing to hold the phone farther and farther away are reasons for an eye exam. Glasses that fit your screen distance may matter more than any film or drop. Dryness that lasts more than a few days needs a doctor too; Quell’s label says it plainly: {stopUse} An [optometrist or ophthalmologist](/guides/optometrist-or-ophthalmologist) can sort out which is going on.`,
      },
    ],
    faq: [
      {
        q: 'Is a matte screen protector better for your eyes?',
        a: `It can cut glare and reflections, which means less squinting and more normal blinking. Some people find matte finishes make text look grainy; if that makes you strain, try a lighter finish or fix the room lighting instead.`,
      },
      {
        q: 'Does an anti-glare screen help dry eyes?',
        a: `Only indirectly. Less glare means less squinting, so you may blink more fully, but it doesn’t change the air or add moisture to the eye. Screen breaks and vents pointed away help more with dryness.`,
      },
      {
        q: 'Why does my matte screen protector hurt my eyes?',
        a: `A textured matte surface can make sharp text look slightly fuzzy, so you may lean in and strain. Larger text or a lighter matte finish can help; blur that stays after you look away needs an eye doctor.`,
      },
      {
        q: 'Should I use eye drops or change my screen for eye strain?',
        a: `Start with the screen and the room: lighting to the side, brightness matched, text bigger and regular breaks. A lubricating drop helps with dryness as its label directs; persistent strain or blur is for an eye doctor.`,
      },
    ],
  },

  {
    slug: 'ordering-eye-drops-for-a-homebound-relative',
    title: 'Ordering eye drops for a homebound relative',
    description:
      'Buying eye drops for a relative who can’t get out: setting up the order, getting the box safely inside, checking the seal and reading the label together.',
    category: 'ordering',
    addedOn: '2026-11-29',
    body: [
      {
        p: `To order eye drops for a homebound relative, check out as a guest with your own card and email, and enter their name, street address and phone number for delivery. Then plan for the arrival: who brings the box inside, who checks the seal and who reads the label with them. Orders ship within the US, no delivery date is promised, and unopened bottles can be refunded within {returnDays} days of delivery.`,
      },
      { h: 'Setting up the order' },
      {
        list: [
          `Add the bottles to the cart. Shipping is {shipping} per order, or free with {freeBottles} or more bottles.`,
          `Use your own email at checkout, so the order confirmation, the order number and the tracking come to you.`,
          `Enter your relative’s first and last name and their street address as the shipping address.`,
          `Enter the phone number of whoever will be home to receive the package; checkout asks for one for delivery.`,
          `Pay with your card on the payment provider’s secure page.`,
        ],
      },
      {
        p: `The card doesn’t have to be in the recipient’s name. If they live in a senior apartment or a facility rather than their own house, [shipping to senior living](/guides/shipping-eye-drops-to-a-senior-living-community) or [ordering for someone in a nursing home](/guides/ordering-eye-drops-for-someone-in-a-nursing-home) fits better.`,
      },
      { h: 'Getting the box from the porch to the kitchen' },
      {
        p: `For someone who can’t easily get to the door, a package on the step is a real problem. It can sit in the cold or the sun, or get taken. Plan the arrival before you order:`,
      },
      {
        list: [
          `Watch the tracking email and text a neighbor, home aide or family member when it shows out for delivery.`,
          `If someone visits on set days, time the order so it’s likely to arrive around a visit; no date is promised, so leave slack.`,
          `If the porch is hard to reach, ask a neighbor whether you can ship to their house instead and have them bring it over.`,
          `Put a short note on the door asking for packages to be left inside a storm door or by the side door, if that’s safe.`,
        ],
      },
      {
        p: `Eye drops have a storage range on the label: {storage}. A box left on a freezing porch or in afternoon sun can fall outside it. [Eye drops shipped in hot or cold weather](/guides/eye-drops-shipped-in-hot-or-cold-weather) explains what to check.`,
      },
      { h: 'Checking the bottle when it arrives' },
      {
        p: `Whoever opens the box should check that the outer packaging isn’t crushed or wet and that the bottle’s seal is intact. If the order arrived damaged, incorrect or with a broken seal, call {phone} ({hours}) with the order number within {returnDays} days of delivery for a replacement. Since you placed the order, it’s easiest if you make that call. The solution should look as the label describes: {milky}.`,
      },
      { h: 'Reading the label together' },
      {
        p: `Homebound relatives often have other medicines and sometimes other eye drops. Before the first use, go over the Drug Facts panel with them, in person or on the phone. Quell is designed to reinforce the tear film’s oil layer to help reduce moisture loss. Key lines:`,
      },
      {
        list: [
          `Directions: {directions}.`,
          `Warnings: {warnings}.`,
          `Do not use: {doNotUse}.`,
          `When using: {tip}.`,
          `If swallowed: {swallowed}.`,
        ],
      },
      {
        p: `The label doesn’t cover use alongside other eye drops. If your relative uses any, their pharmacist or eye doctor should say whether and how to fit Quell in. [Reading an eye drop label as a caregiver](/guides/reading-an-eye-drop-label-as-a-caregiver) has a fuller checklist, and the label itself is on our [Drug Facts page](/drug-facts) if you want to read it together over the phone.`,
      },
      { h: 'If they need help putting drops in' },
      {
        p: `Shaky hands, stiff shoulders or poor eyesight can make it hard to aim a bottle. A family member or aide can help; [how to put eye drops in someone else’s eyes](/guides/how-to-put-eye-drops-in-someone-elses-eyes) walks through it, and [eye drops with shaky hands](/guides/eye-drops-with-shaky-hands) has tips for doing it yourself. Keep the bottle for that one person; don’t share it between a couple.`,
      },
      { h: 'Keeping them stocked' },
      {
        p: `A single bottle is {size}. Since you can’t pop into a store on their behalf every week, order before the bottle runs low. There’s no subscription; the site sends one reorder reminder email after an order, to the email on the order, so it will come to you if you used yours. A note on your own calendar works too.`,
      },
      { h: 'If they don’t use it' },
      {
        p: `If your relative decides not to use it, or their doctor says not to, an unopened bottle can be refunded within {returnDays} days of delivery without sending it back. Call {phone} with the order number. Opened bottles can’t be refunded.`,
      },
      { h: 'When to call a doctor instead' },
      {
        p: `Older or homebound relatives sometimes put up with eye trouble because getting to an appointment is hard. If they mention pain, a change in vision or dryness that won’t settle, help them reach their eye doctor; some offices can advise by phone about how soon to come in. The label lists when to stop: {stopUse}`,
      },
    ],
    faq: [
      {
        q: 'How do I order eye drops for a family member who can’t leave the house?',
        a: `Check out as a guest with your own card and email, and enter their name and street address for shipping. Plan who will bring the package inside and check the seal when it arrives.`,
      },
      {
        q: 'Whose email should I use when ordering for a homebound parent?',
        a: `Usually yours, so you get the order number and tracking and can arrange for someone to bring the box inside. You can forward details to anyone who helps them.`,
      },
      {
        q: 'What if eye drops sit on a cold porch for a homebound relative?',
        a: `Check the label’s storage range and whether the bottle looks normal. If the box arrived damaged, call with the order number within {returnDays} days of delivery for a replacement.`,
      },
      {
        q: 'Can my homebound relative use Quell with their other eye drops?',
        a: `The label doesn’t cover use with other drops. Ask their pharmacist or eye doctor before they add Quell to anything else they use in their eyes.`,
      },
    ],
  },

  {
    slug: 'shipping-eye-drops-to-your-small-business',
    title: 'Shipping eye drops to your shop or small business',
    description:
      'Shipping Quell to a salon, shop or studio you run: the address line, closed days, who signs for the box and where to keep the bottle in a busy workroom.',
    category: 'shipping',
    addedOn: '2026-11-29',
    body: [
      {
        p: `You can ship Quell to a shop, salon, studio or other small business you run, as long as it’s a US street address. Put your own name in the name fields, the business’s street address and suite number in the address lines, and a phone that’s answered during open hours. Plan around days you’re closed, since no delivery date is promised, and bring the bottle home if the workroom gets very hot or cold.`,
      },
      { h: 'Why ship to work instead of home' },
      {
        p: `Owners and staff of small businesses often spend more waking hours at the shop than at home, and a package left at a house for hours can sit on a hot or freezing step. A storefront with someone at the counter can take it in. The trade-off is that a business has hours, closed days and sometimes a landlord’s mailroom, and those decide whether the box reaches you.`,
      },
      { h: 'Filling in the address' },
      {
        list: [
          `Name: your first and last name, the person the bottle is for, so staff know whose it is.`,
          `Street address: the storefront’s street address, exactly as it appears on mail you already get there.`,
          `Apt, suite: your suite or unit number in a strip center, office building or shared studio space.`,
          `Phone: a number someone answers during open hours, such as your cell.`,
          `Email: the one you check; the order and tracking emails go there.`,
        ],
      },
      {
        p: `If you’re in a building with many businesses and a shared mail desk, check how packages are sorted there; some go by suite, some by business name. Getting the address right the first time matters, and [getting the shipping address right](/guides/getting-the-address-right) covers common mistakes.`,
      },
      { h: 'Closed days and holiday hours' },
      {
        p: `Many small shops close one or two days a week, and some close for a stretch around the holidays. A package that arrives on a closed day may be left at a locked door or held. Since the site doesn’t promise a delivery date, watch the tracking email once the order ships, and if it looks likely to arrive while you’re closed, ask a neighboring business to take it in. Around Christmas and New Year’s, [shipping to an office closed for the holidays](/guides/shipping-eye-drops-to-an-office-closed-for-holidays) has more.`,
      },
      { h: 'If the box goes missing' },
      {
        p: `The terms say risk of loss passes on delivery to the address you provide. In practice, if tracking says delivered and you can’t find it, check with staff, the back door, the mail desk and the businesses on either side before anything else. [Tracking says delivered, but no package?](/guides/tracking-says-delivered-but-no-parcel) lists the steps. If the box arrives damaged, incorrect or with a broken seal, call {phone} ({hours}) with the order number within {returnDays} days of delivery for a replacement.`,
      },
      { h: 'Where to keep the bottle at work' },
      {
        p: `Workrooms are rough on small bottles. A salon’s back room can be warm and full of spray, a bakery near the ovens is hot, a garage-style shop can be cold in winter, and a front window gets full sun. Quell’s storage line reads: {storage}. A drawer away from heat, steam and windows is usually fine. Keep it capped, away from cleaning products, and away from where customers or children could reach it; the label adds: {swallowed}.`,
      },
      { h: 'Using drops on a workday' },
      {
        p: `Wash your hands before using a drop, especially after handling chemicals, flour, dyes or dust; the label is specific about the tip too: {tip}. Directions: {directions}. If something splashes or blows into your eye at work, a lubricating drop isn’t the fix: rinse with clean water and get it checked by an eye doctor, urgent care or Poison Control as appropriate. Quell is designed to reinforce the tear film’s oil layer to help reduce moisture loss, for everyday dryness.`,
      },
      { h: 'Bottles for more than one person' },
      {
        p: `If you and a coworker both use eye drops, keep separate bottles with names on them; a bottle is for one person. You can put several bottles on one order to the shop. {freeBottles} or more ship free, otherwise shipping is {shipping}. Each order goes to one address.`,
      },
      { h: 'Reordering without running out' },
      {
        p: `After an order, the site sends one reorder reminder email to the address on the order. There’s no subscription, so if you go through bottles steadily, reorder when you open the last one rather than when it’s empty. Busy seasons, such as December for many shops, are when a missed reorder hurts most.`,
      },
      { h: 'More on shipping' },
      {
        p: `Quell ships from Brentwood, Tennessee, to US addresses only. For a desk job at a larger company with a mailroom, [shipping eye drops to your work address](/guides/shipping-eye-drops-to-your-work-address) is the better fit. All shipping questions are collected under [Shipping and delivery](/guides/topic/shipping).`,
      },
    ],
    faq: [
      {
        q: 'Can I ship eye drops to my store or salon?',
        a: `Yes, if it’s a US street address. Use your own name, the business’s street address and suite number, and a phone that’s answered during open hours.`,
      },
      {
        q: 'What happens if my eye drops arrive on a day my shop is closed?',
        a: `The package may be left at the door or held, depending on the delivery. Watch the tracking email and ask a neighboring business to take it in if it looks likely to arrive while you’re closed.`,
      },
      {
        q: 'Should I put my business name or my own name on an eye drop order?',
        a: `Put your own name in the name fields so staff know whose package it is, and use the business’s street address and suite number exactly as your mail arrives.`,
      },
      {
        q: 'Where should I keep eye drops at my shop?',
        a: `In a capped bottle in a drawer away from heat, steam, sunny windows and cleaning products, within the label’s storage range and out of customers’ reach.`,
      },
    ],
  },

  {
    slug: 'gift-recipient-already-has-eye-drops',
    title: 'Gift recipient already has eye drops? Refund options',
    description:
      'You sent eye drops as a gift and they already have some. When an unopened bottle can be refunded, who calls, and how the delivery date affects the window.',
    category: 'returns',
    addedOn: '2026-11-29',
    body: [
      {
        p: `If you sent Quell as a gift and the person already has eye drops they like, an unopened bottle can be refunded within {returnDays} days of delivery, and it doesn’t need to be sent back. You, the buyer, call {phone} ({hours}) with the order number. Opened bottles can’t be refunded, and the original shipping charge isn’t refunded. Check the delivery date first: for a gift that arrived early, the window may already be running.`,
      },
      { h: 'Who should call: you or them?' },
      {
        p: `The order belongs to the person who placed it. The order number came to the email used at checkout, and the payment was yours, so the refund call is yours to make. Ask the recipient to keep the box sealed and tell you, and then call. If you don’t have the order number to hand, [where to find your order number](/guides/finding-your-order-number) shows where to look.`,
      },
      { h: 'The window starts at delivery, not at the holiday' },
      {
        p: `The {returnDays} days run from when the order was delivered. That matters for gifts. If you shipped a Christmas present early in December so it would be there in time, and it’s opened (as a gift, not as a bottle) on December 25, part of the window has already passed. A box delivered on December 3, for example, reaches {returnDays} days around January 2. [When does the refund window start?](/guides/when-does-the-eye-drop-refund-window-start) has more on counting.`,
      },
      {
        list: [
          `Find the delivery date in the tracking email.`,
          `Count {returnDays} days from it, and put a reminder in your calendar a few days earlier.`,
          `Ask the recipient soon after they open the gift whether they’ll use it.`,
          `If they won’t, call during business hours before the window closes.`,
        ],
      },
      { h: 'What counts as unopened' },
      {
        p: `An unopened bottle has its seal intact and has never been used. Taking the carton out of the shipping box isn’t opening the bottle; breaking the seal or using the drops is. [What counts as an unopened bottle](/guides/what-counts-as-an-unopened-bottle-for-a-refund) spells out the line. Once a bottle is opened it can’t be refunded, returned or resold, because there’s no way to confirm how it was handled.`,
      },
      { h: 'Why they don’t have to mail it back' },
      {
        p: `A bottle that has left the company’s hands can’t be confirmed to have been stored as its label requires, so it couldn’t be resold anyway. That’s why unopened bottles are refunded without being returned. The recipient can keep it, pass it to someone else who wants it, or set it aside. If they pass it on, the new user should read the label first, including this caution: {warnings}.`,
      },
      { h: 'What the refund covers' },
      {
        p: `The refund is for the product price of the unopened bottles. Original shipping isn’t refunded. If you sent several bottles and they opened one, the unopened ones can still be refunded within the window; [opened one bottle, can I return the rest?](/guides/opened-one-bottle-can-i-return-the-rest) covers that case.`,
      },
      { h: 'If the gift arrived damaged instead' },
      {
        p: `A crushed box, a wrong item or a broken seal is a different situation. Those orders are replaced, not refunded, within {returnDays} days of delivery. Ask the recipient for a photo of the damage and the bottle, then call with the order number. [What if a gift I sent arrives damaged?](/guides/what-if-a-gift-i-sent-arrives-damaged) walks through it.`,
      },
      { h: 'If they already use another eye drop' },
      {
        p: `Some people are happy with a product their eye doctor suggested and don’t want to switch. That’s a fine reason to decline the gift. Don’t encourage them to use two products together; the label doesn’t cover use with other drops, and their eye doctor or pharmacist is the one to ask. If they’re curious, the full label is on the [Drug Facts page](/drug-facts) for them to read first.`,
      },
      { h: 'If they’d rather keep it for later' },
      {
        p: `Some people already have an open bottle and are glad to have a sealed one waiting. That’s a fine outcome, but it changes the refund question: once the {returnDays} days from delivery pass, an unopened bottle is theirs to keep, not to refund. If they’re holding it, suggest they check the expiration date printed on the packaging, keep it sealed in a drawer within the label’s range ({storage}), and read the full label before first use, including the Do not use line: {doNotUse}.`,
      },
      { h: 'Avoiding it next time' },
      {
        p: `A quick question before you order ("Do your eyes get dry at work? Do you use anything for it?") saves the call. If you want to keep the gift a surprise, ask someone who lives with them. And if timing is tight, ship closer to the holiday rather than weeks ahead, keeping in mind that no delivery date is promised. [Returning a Quell gift after Christmas](/guides/returning-a-quell-gift-after-christmas) covers the same situation from the recipient’s side.`,
      },
    ],
    faq: [
      {
        q: 'Can I get a refund if the person I gave eye drops to already has some?',
        a: `Yes, if the bottle is unopened and it’s within {returnDays} days of delivery. As the buyer, call {phone} with the order number; the bottle doesn’t need to be sent back.`,
      },
      {
        q: 'Does the gift recipient have to send the eye drops back for my refund?',
        a: `No. Unopened bottles are refunded without being returned, because a bottle that has left the company’s control couldn’t be resold anyway.`,
      },
      {
        q: 'When does the refund window start for an eye drop gift?',
        a: `At delivery, not when the gift is opened. A gift delivered in early December may be partway through its {returnDays} days by Christmas, so check the delivery date in the tracking email.`,
      },
    ],
  },

  {
    slug: 'eye-drops-without-polysorbate-80',
    title: 'Looking for eye drops without polysorbate 80?',
    description:
      'Quell lists polysorbate 80 as an active ingredient, so it isn’t one. How to check any eye drop label for polysorbate 80 and what to ask a pharmacist.',
    category: 'formula',
    addedOn: '2026-11-29',
    body: [
      {
        p: `If you’re looking for eye drops without polysorbate 80, Quell isn’t one of them: its Drug Facts panel lists {polysorbate} as an active ingredient, with the purpose Lubricant. To find drops without it, read both the Active ingredients and Inactive ingredients sections of any label, since it can appear in either. If you’ve reacted to it before, ask a pharmacist or eye doctor before trying another product.`,
      },
      { h: 'Where polysorbate 80 shows up on a label' },
      {
        p: `Polysorbate 80 can be an active ingredient, listed with a strength and a purpose at the top of the panel, or an inactive ingredient, listed by name further down without a strength. In Quell it’s active. Its three actives are {actives}. Checking only the front of the box isn’t enough; the front often names just one or two highlights.`,
      },
      {
        list: [
          `Read the Active ingredients section: each one is listed with a strength in parentheses and a purpose beside it.`,
          `Read the Inactive ingredients section: everything else in the bottle, listed by name.`,
          `Look for the full name, "polysorbate 80". A different number, such as polysorbate 20, is a different ingredient.`,
          `If a product lists only a few inactives, or uses a vague phrase, ask the pharmacist to check the full list.`,
        ],
      },
      {
        p: `[The active ingredients on an eye drop label](/guides/the-active-ingredients-section) and [the inactive ingredients section](/guides/the-inactive-ingredients-section) explain how each part is laid out.`,
      },
      { h: 'Why someone might look for drops without it' },
      {
        p: `People search for this for different reasons: a reaction they noticed after using a drop that contained it, a doctor’s advice to skip a particular ingredient, or simply wanting to know what they’re putting in their eyes. Only the first two are reasons to rule the ingredient out for you, and both are worth confirming with the person who examined your eyes. This page can’t tell you whether polysorbate 80 is a problem for you; it can tell you how to find it on a label.`,
      },
      { h: 'If you’ve reacted to Quell' },
      {
        p: `If your eyes felt worse after using Quell, stop and pay attention to how they feel. The label is specific about when to stop and ask a doctor: {stopUse} Tell the doctor every product you used, including the full ingredient list. A photo of the Drug Facts panel works; [taking a photo of your eye drop label](/guides/taking-a-photo-of-your-eye-drop-label) shows what to capture. You can’t tell from the experience alone which ingredient was responsible, because Quell has three actives and {inactiveCount} inactive ingredients.`,
      },
      { h: 'What polysorbate 80 does in Quell' },
      {
        p: `On Quell’s panel, polysorbate 80 is one of two ingredients with the purpose Lubricant; the other is glycerol, and light mineral oil is the Emollient. Quell is designed to reinforce the tear film’s oil layer to help reduce moisture loss, and its use, as the label states it, is: {uses}. [What does polysorbate 80 do in eye drops?](/guides/what-does-polysorbate-80-do-in-eye-drops) goes into the ingredient itself, and [polysorbate 80 strength in eye drops](/guides/polysorbate-80-strength-in-eye-drops) covers how much is in it.`,
      },
      { h: 'Questions to ask a pharmacist' },
      {
        list: [
          `Does this eye drop contain polysorbate 80 as an active or an inactive ingredient?`,
          `Is there a lubricating drop here without it that fits what I need?`,
          `I reacted to a drop that had polysorbate 80 and several other ingredients. Which should I avoid until I see my eye doctor?`,
          `Can I use the new drop with anything else I put in my eyes? (Quell’s label doesn’t cover use with other drops.)`,
        ],
      },
      {
        p: `Bring the old bottle or a photo of its label. Pharmacists can compare ingredient lists in a minute, and they see far more products than any one website lists.`,
      },
      { h: 'Other ingredients people check for' },
      {
        p: `Polysorbate 80 isn’t the only ingredient people screen labels for. Quell’s Warnings section adds a caution of its own: {warnings}. Others look for preservatives, propylene glycol or boric acid; [eye drops without propylene glycol or boric acid](/guides/eye-drops-without-propylene-glycol-or-boric-acid) and [eye drop ingredients to avoid](/guides/eye-drop-ingredients-to-avoid) cover those searches. The rule is the same for all of them: read both ingredient lists, and confirm anything personal with a pharmacist or eye doctor.`,
      },
      { h: 'If you bought Quell and want to skip it' },
      {
        p: `If you ordered Quell and then learned it contains an ingredient you’ve been told to avoid, an unopened bottle can be refunded within {returnDays} days of delivery without sending it back. Call {phone} ({hours}) with the order number. Opened bottles can’t be refunded. If you’re allergic to an ingredient, [can I return eye drops if I’m allergic?](/guides/can-i-return-eye-drops-if-im-allergic) has more.`,
      },
    ],
    faq: [
      {
        q: 'Does Quell contain polysorbate 80?',
        a: `Yes. Quell’s Drug Facts panel lists {polysorbate} as an active ingredient, with the purpose Lubricant, alongside glycerol and light mineral oil.`,
      },
      {
        q: 'How do I know if eye drops have polysorbate 80 in them?',
        a: `Read both the Active ingredients and the Inactive ingredients sections of the Drug Facts panel. Polysorbate 80 can appear in either, and the front of the box may not mention it.`,
      },
      {
        q: 'What eye drops don’t have polysorbate 80?',
        a: `Many lubricating drops use other active ingredients, but formulas vary, so the only way to know is to read each label. A pharmacist can check products on the shelf for you.`,
      },
      {
        q: 'What should I do if I think polysorbate 80 bothered my eyes?',
        a: `Stop using the product and tell an eye doctor, bringing the full ingredient list. A drop has several ingredients, so a doctor is the one to help sort out what to avoid.`,
      },
    ],
  },

  {
    slug: 'drug-facts-label-example-eye-drops',
    title: 'A Drug Facts label example: an eye drop, line by line',
    description:
      'A real Drug Facts label example from an eye drop carton, section by section, with what each line tells you and what it leaves for a doctor or pharmacist.',
    category: 'label',
    addedOn: '2026-11-29',
    body: [
      {
        p: `Here is a Drug Facts label example from a real over-the-counter eye drop, Quell, read from top to bottom. Over-the-counter drug panels use the same headings in the same order: active ingredients and purpose, uses, warnings, directions, other information and inactive ingredients. Seeing one filled in makes any other box easy to read, and it shows what a label answers and what it leaves to a doctor.`,
      },
      { h: 'Why a worked example helps' },
      {
        p: `Descriptions of the Drug Facts format list the sections in the abstract. An actual panel shows how short and literal each line is, and how much depends on reading every word. The text below comes from Quell’s carton through the same source our [Drug Facts page](/drug-facts) uses, so it matches the printed panel. If you’d rather learn the format first, [how to read an eye drop Drug Facts label](/guides/how-to-read-an-eye-drop-drug-facts-label) is the overview; this page is the worked example.`,
      },
      { h: '1. Active ingredients and Purpose' },
      {
        p: `The panel opens with each active ingredient, its strength in parentheses, and its purpose. Quell’s are {actives}. The Purpose column reads Lubricant, Lubricant and Emollient, in that order.`,
      },
      {
        list: [
          `What it tells you: exactly which ingredients do the work, and how much of each.`,
          `What to do with it: compare these lines first when you look at another product.`,
          `What it doesn’t tell you: whether these ingredients suit your eyes. That’s a question for an eye doctor or pharmacist.`,
        ],
      },
      { h: '2. Uses' },
      {
        p: `One sentence: {uses}. Notice what it says and what it doesn’t. It names a use; it doesn’t name a condition or promise an outcome. If what you’re dealing with isn’t described by the Uses line, the product isn’t labeled for it.`,
      },
      { h: '3. Warnings, in four parts' },
      {
        p: `The Warnings section is where most of the panel’s detail lives, and it has its own subheadings. In this example:`,
      },
      {
        list: [
          `General warning: {warnings}.`,
          `Do Not Use: {doNotUse}.`,
          `When Using This Product: {tip}.`,
          `Stop use and ask a doctor if: two lines, one about pain, vision changes and continued irritation, and one with a time limit. Our FAQ puts them as one sentence: {stopUse}`,
          `Keep out of reach of children: {swallowed}.`,
        ],
      },
      {
        p: `Each subheading answers a different question. "Do Not Use" is a reason never to start (or to stop) based on the product. "When Using" is about handling. "Stop use and ask a doctor" is about what happens to you. [Do not use vs. stop use](/guides/do-not-use-vs-stop-use-on-a-drug-label) compares the two.`,
      },
      { h: '4. Directions' },
      {
        p: `{directions}. That’s the whole line. It gives an amount, a frequency and where it goes. It doesn’t give times of day, an age range or anything about contact lenses or other drops. When a label is silent on something, the answer comes from a pharmacist or doctor, not from guessing.`,
      },
      { h: '5. Other information' },
      {
        p: `Two lines in this example: {milky}, and {storage}. The first tells you what a normal bottle looks like, which matters because of the color line under Do Not Use. The second gives a temperature range in both Celsius and Fahrenheit. [The Other information section](/guides/other-information-section-eye-drop-label) explains why these details end up here.`,
      },
      { h: '6. Inactive ingredients' },
      {
        p: `The last section lists everything else in the bottle, in alphabetical order, without strengths: {inactives}. If you know you need to avoid an ingredient, this list matters as much as the actives.`,
      },
      { h: 'What’s around the panel' },
      {
        p: `Outside the Drug Facts box, eye drop packaging generally carries the product name, the volume (for Quell, {size}), the maker’s name and address, and a lot number and expiration date. The site lists a number for questions: {phone} ({hours}). Those details aren’t part of the panel, but they’re what you need to identify a bottle, report a problem or call with a question. [Where is the expiration date on eye drops?](/guides/where-is-the-expiration-date-on-eye-drops) shows where to look.`,
      },
      { h: 'Using this example on another box' },
      {
        list: [
          `Find the Drug Facts heading; on a small carton it may be on the back or a side panel.`,
          `Read the actives and their purposes first, then the Uses line.`,
          `Read every Warnings subheading, not just the first line.`,
          `Read Directions exactly, and note what they leave out.`,
          `Check Other information for storage and appearance.`,
          `Scan the inactive list for anything you’ve been told to avoid.`,
        ],
      },
      {
        p: `If a label is too small to read comfortably, [this guide](/guides/eye-drop-label-too-small-to-read) has options. And when a question isn’t answered anywhere on the panel, take the box to a pharmacist.`,
      },
    ],
    faq: [
      {
        q: 'What is an example of a Drug Facts label for eye drops?',
        a: `Quell’s panel is one: it lists three active ingredients with purposes, a one-line Uses statement, warnings in several parts, directions, other information and an inactive ingredient list. The full text is on the site’s Drug Facts page.`,
      },
      {
        q: 'What are the sections of a Drug Facts label, in order?',
        a: `Active ingredients and purpose come first, then Uses, Warnings, Directions, Other information and Inactive ingredients. The Warnings section has its own subheadings, such as Do not use and Stop use and ask a doctor if.`,
      },
      {
        q: 'What does a Drug Facts label not tell you?',
        a: `It doesn’t say whether a product suits your eyes, and it’s often silent on contact lenses, other drops or times of day. Ask a pharmacist or eye doctor about anything the label doesn’t cover.`,
      },
    ],
  },
]
