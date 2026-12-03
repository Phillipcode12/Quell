import type { Guide } from '@/lib/guide-types'
export const DAILY_20261203_A: Guide[] = [
  /*
   * Sources fetched 2026-12-03 for dry-eye-relief-auburn-ny:
   * - https://data.rcc-acis.org/StnData, sid USC00300321, NOAA 1991-2020 monthly
   *   normals (raw: .daily-job/a1203/USC00300321.json and _extra.json)
   *   (AUBURN, elev 770 ft: Jan max 31.3 F, min 15.4 F; Feb max 33.4 F, min 16.0 F;
   *   Jul max 81.1 F, min 60.4 F; Aug max 79.7 F; Dec max 36.8 F, min 23.1 F;
   *   monthly precip sums to 44.26 in, Oct wettest 4.47, Feb driest 2.48;
   *   snowfall sums to 109.4 in, Jan 29.1, Feb 25.9, Dec 24.7, Mar 17.2, Nov 8.8)
   * - .daily-job/relhum23.txt (NCEI relhum23), SYRACUSE, NY, WBAN 14771
   *   (no Auburn row): Jan 78/68, Apr 74/53, May 75/53, Jul 78/55, Aug 83/56,
   *   Sep 85/59, Dec 79/70, morning/afternoon
   * - .daily-job/wndspd23.txt, SYRACUSE: Jan, Feb, Mar tied highest; Aug lowest
   *   (compared only, no speeds stated)
   * - https://www.ny.gov/counties/cayuga (Owasco Lake is in the center of the
   *   county; county mailing address 160 Genesee Street, Auburn)
   * - https://www.tourcayuga.com/ (Auburn is Cayuga County's county seat)
   * - https://www.iloveny.com/listing/emerson-park/1936/ (Emerson Park, 135 acres
   *   at the northern end of Owasco Lake; boat launches, disc golf course,
   *   playground, paddlecraft rentals, picnic shelters)
   */
  {
    slug: 'dry-eye-relief-auburn-ny',
    title: 'Dry eye relief in Auburn, New York',
    description:
      'Auburn averages about 109 inches of snow a year and furnace season runs long. NOAA’s numbers, and daily habits that ease dry eyes in Cayuga County.',
    category: 'local',
    addedOn: '2026-12-03',
    body: [
      {
        p: `Dry eye relief in Auburn, New York, is mostly a winter project. NOAA’s normals for the Auburn station show January highs near 31°F and about 109 inches of snow a year, so furnaces run for months and the air indoors turns dry. Keep heat vents off your face, add moisture to the rooms you use most, blink fully at screens, and use a lubricating drop as its label directs.`,
      },
      { h: 'What NOAA’s normals say about Auburn' },
      {
        p: `NOAA’s 1991–2020 climate normals for the Auburn station, as published through the National Weather Service’s NOWData, describe a snowy Finger Lakes winter and a mild, fairly wet summer:`,
      },
      {
        list: [
          `Station elevation of about 770 feet.`,
          `January’s normal high is 31.3°F and its normal low 15.4°F, the coldest pairing of the year.`,
          `February is barely warmer, with a 33.4°F high and a 16.0°F low.`,
          `July’s normal high is 81.1°F with a low around 60°F; August follows at 79.7°F.`,
          `Monthly precipitation adds up to about 44.3 inches. October is the wettest month at 4.47 inches and February the driest at 2.48.`,
          `Snowfall normals total roughly 109 inches: 29.1 in January, 25.9 in February, 24.7 in December, 17.2 in March and 8.8 in November.`,
        ],
      },
      {
        p: `Those numbers point to two different kinds of eye strain. From November through March, the trouble is heated indoor air and cold wind outside. From May through September, the air is comfortable and moist, and the strain comes more from long screen days and bright light off the water than from the weather itself.`,
      },
      { h: 'Humidity and wind: what the Syracuse station shows' },
      {
        p: `NOAA’s relative humidity table has no row for Auburn. The closest station it carries is Syracuse, so the figures below are Syracuse’s. There, afternoon humidity bottoms out in April and May at 53 percent, then climbs to 70 percent on December afternoons and 68 percent in January. Mornings stay in the mid-70s to mid-80s all year, with September mornings the dampest at 85 percent.`,
      },
      {
        p: `A damp January afternoon outdoors doesn’t mean damp air inside. When the furnace warms 20-degree air to 70 degrees without adding water, the relative humidity in the room drops sharply. That’s why an Auburn living room can feel dry while the snow piles up outside. NOAA’s Syracuse wind table also shows January, February and March tied as the windiest months and August as the calmest, so the cold and the breeze arrive together.`,
      },
      { h: 'Winter in Auburn: furnace air and lake-effect snow days' },
      {
        p: `With roughly a hundred inches of snow falling from November into March, a typical winter week means shoveling, scraping windshields and coming back inside to forced-air heat. Each step pushes moisture off the eye’s surface a little faster. These habits help most:`,
      },
      {
        list: [
          `Run a humidifier in the bedroom and the room where you spend evenings. Our guide on [what humidity is good for dry eyes](/guides/what-humidity-is-good-for-dry-eyes) explains what reading to aim for.`,
          `Angle floor registers and baseboard heat away from the couch and the bed.`,
          `Point the car’s defroster at the windshield and the heat at your feet, not your face.`,
          `Wear wraparound glasses or ski goggles when you clear the driveway, which blocks wind and blowing snow.`,
          `Take a few slow, complete blinks when you come in from the cold and again when you sit down at a screen.`,
        ],
      },
      { h: 'Owasco Lake, Emerson Park and time outdoors' },
      {
        p: `New York State’s official guide to Cayuga County places Owasco Lake in the center of the county, and Auburn is the county seat. The state’s I LOVE NY tourism site describes Emerson Park as 135 acres at the northern end of the lake, with boat launches, paddlecraft rentals, a disc golf course, a playground and picnic shelters.`,
      },
      {
        p: `A day on the water is gentler on the eyes than a winter afternoon, but it has its own pull. Glare off the lake makes people squint, wind across open water speeds evaporation, and a long paddle or a round of disc golf means hours outdoors without a break. Polarized sunglasses with a close fit help, and so does a short shaded rest with your eyes closed for a minute every hour or so. Keep your bottle in a bag in the shade rather than on a hot dashboard; the label’s storage line reads: {storage}.`,
      },
      { h: 'Screens, shifts and the indoor routine' },
      {
        p: `Much of an Auburn winter is spent indoors at a desk, a register, a nurse’s station or a factory line. Screens reduce how often you blink, and every partial blink leaves part of the eye’s surface uncovered. Set a timer for a 20-second break every 20 minutes, look across the room, and blink fully a few times. Keep the monitor a little below eye level so your lids cover more of each eye. If a space heater sits under your desk, our page on [dry eyes from a space heater](/guides/dry-eyes-from-a-space-heater) has placement tips.`,
      },
      { h: 'Using Quell in Cayuga County' },
      {
        p: `Quell is designed to reinforce the tear film’s oil layer to help reduce moisture loss. That layer slows evaporation from the watery layer beneath it, which matters most in a heated house. The Uses section reads: {uses}. The directions read: {directions}.`,
      },
      {
        list: [
          `Active ingredients: {actives}.`,
          `{tip}.`,
          `The drops are milky by design. {appearance}`,
          `Warnings on the label: {warnings}.`,
          `Do not use: {doNotUse}.`,
        ],
      },
      {
        p: `The label gives no directions for contact lenses, for children, or for using Quell alongside other eye drops. Ask your eye doctor or pharmacist about any of those. The full panel is on our [Drug Facts](/drug-facts) page.`,
      },
      { h: 'Ordering to Auburn' },
      {
        p: `Orders ship from Brentwood, Tennessee, to any US address, including Auburn and the towns around Owasco Lake. Guest checkout works without an account, and standard shipping is {shipping}, free on {freeBottles} or more bottles. Snowstorms can slow any package, so reorder before your last bottle runs low. If you change your mind, unopened bottles can be refunded within {returnDays} days of delivery without sending them back. More on local ordering is on our [Auburn eye drops page](/eye-drops/auburn-ny) and the [New York state page](/eye-drops/state/new-york).`,
      },
      { h: 'When to see an eye doctor' },
      {
        p: `A drop helps with dryness. It doesn’t explain why your eyes feel the way they do, and that answer belongs to an eye doctor. The label says: {stopUse} Sudden changes in your sight, light sensitivity or a feeling that something is stuck in the eye are worth a prompt visit. Our list of [eye symptoms that need a doctor](/guides/eye-symptoms-that-need-a-doctor) covers the rest.`,
      },
    ],
    faq: [
      {
        q: 'How much snow does Auburn NY get a year?',
        a: 'NOAA’s 1991–2020 climate normals for the Auburn station add up to about 109 inches of snow a year. January averages 29.1 inches, February 25.9 and December 24.7.',
      },
      {
        q: 'Why do my eyes feel drier in winter in upstate New York?',
        a: 'Heating cold outdoor air without adding moisture drops the relative humidity indoors, and winter wind outside speeds evaporation from the eye’s surface. A humidifier, vents pointed away from your face, and full blinks at screens all help.',
      },
      {
        q: 'Can I get Quell eye drops shipped to Auburn, New York?',
        a: 'Yes. Quell ships from Brentwood, Tennessee, to any US address, and guest checkout needs no account. Standard shipping is {shipping}, free on {freeBottles} or more bottles.',
      },
      {
        q: 'What is the humidity like near Auburn NY?',
        a: 'NOAA’s humidity table has no Auburn row; the nearest station is Syracuse. There, afternoon humidity runs about 53 percent in April and May and about 70 percent on December afternoons, with mornings in the 70s and 80s all year.',
      },
    ],
  },
  /*
   * Sources fetched 2026-12-03 for dry-eye-relief-durant-ok:
   * - https://data.rcc-acis.org/StnData, sid USC00342678, NOAA 1991-2020 monthly
   *   normals (raw: .daily-job/a1203/USC00342678.json and _extra.json)
   *   (DURANT, elev 600 ft: Jan max 54.4 F, min 29.8 F; Jun max 89.4 F;
   *   Jul max 94.1 F, min 71.1 F; Aug max 95.2 F, min 70.3 F; Dec max 56.4 F,
   *   min 31.9 F; monthly precip sums to 44.35 in, May wettest 5.42, Jun 5.06,
   *   Aug driest 2.41, Jan 2.50; snowfall sums to 2.0 in)
   * - .daily-job/relhum23.txt (NCEI relhum23), DALLAS, TX, WBAN 13960
   *   (no Durant row): Jan 76/58, Apr 79/55, Jul 77/49, Aug 75/48, Dec 76/57,
   *   morning/afternoon
   * - .daily-job/wndspd23.txt, DALLAS: Apr highest, Sep lowest
   *   (compared only, no speeds stated)
   * - https://travelok.com/Durant ("Magnolia Capital of Oklahoma", southern
   *   Oklahoma, nearby Lake Texoma State Park, Fort Washita Historic Site)
   * - https://travelok.com/state-parks/lake-texoma-state-park (Oklahoma's
   *   second-largest lake, a striped bass hot spot; marina, boat ramps, small
   *   hiking trail; park address in Kingston, OK)
   */
  {
    slug: 'dry-eye-relief-durant-ok',
    title: 'Dry eye relief in Durant, Oklahoma',
    description:
      'Durant summers run past 95°F in August with the driest month of the year. NOAA’s numbers and practical ways to ease dry eyes in southern Oklahoma.',
    category: 'local',
    addedOn: '2026-12-03',
    body: [
      {
        p: `Dry eye relief in Durant, Oklahoma, centers on late summer. NOAA’s normals for the Durant station put August’s average high at 95.2°F in the driest month of the year, while winters are mild with almost no snow. Keep air conditioning vents off your face, wear sunglasses on Lake Texoma, blink fully at screens, and use a lubricating drop as its label directs.`,
      },
      { h: 'Durant’s climate by the numbers' },
      {
        p: `NOAA’s 1991–2020 climate normals for the Durant station, as published through the National Weather Service’s NOWData, show a long, hot summer and a short, gentle winter:`,
      },
      {
        list: [
          `Station elevation of about 600 feet.`,
          `August is the hottest month, with a normal high of 95.2°F. July runs 94.1°F and June 89.4°F.`,
          `Summer nights stay warm: July’s normal low is 71.1°F and August’s 70.3°F.`,
          `January’s normal high is 54.4°F with a low of 29.8°F; December runs 56.4°F and 31.9°F.`,
          `Precipitation adds up to about 44 inches a year. May is the wettest month at 5.42 inches, with June close behind at 5.06.`,
          `August is the driest month at 2.41 inches, and January is nearly as dry at 2.50.`,
          `Snowfall normals total only about 2 inches a year.`,
        ],
      },
      {
        p: `The pattern matters for the eyes. Spring storms bring the rain, then the hottest weeks of the year line up with the driest. That’s when people in Bryan County spend the most hours inside cooled air or outdoors in strong sun and heat, and both speed evaporation from the tear film.`,
      },
      { h: 'Humidity and wind, from the Dallas station' },
      {
        p: `NOAA’s relative humidity table doesn’t list Durant. Dallas is the nearest station with a full record, so read these as Dallas numbers. Mornings there run in the mid-to-upper 70s nearly all year. Afternoons drop much further, to 49 percent in July and 48 percent in August, the lowest of the year. January and December afternoons sit around 57 to 58 percent.`,
      },
      {
        p: `NOAA’s Dallas wind table shows April as the windiest month and September as the calmest. In practice, spring is when grit and gusts are most likely to catch your eyes on a ballfield or a boat, and late summer is when still, hot afternoons send everyone inside to the air conditioner.`,
      },
      { h: 'Summer in Bryan County: heat outside, cold air inside' },
      {
        p: `With normal highs above 94°F through July and August, most daily life moves into air-conditioned rooms and cars. Air conditioning pulls moisture out of the air as it cools it, and a vent blowing straight at your face is one of the fastest ways to dry the eyes. A few changes cover most of it:`,
      },
      {
        list: [
          `Aim dashboard vents at your chest or the ceiling, especially on longer drives.`,
          `Turn bedroom ceiling fans down a notch or set them to run while you’re out of the room, not over your face as you sleep.`,
          `Run errands and yard work in the early morning, when the Dallas figures show humidity at its highest.`,
          `Wear wraparound sunglasses outdoors; they cut glare and block the hot breeze.`,
          `Keep your bottle out of a hot car. The label’s storage line is: {storage}.`,
        ],
      },
      { h: 'Lake Texoma: sun, wind and water' },
      {
        p: `TravelOK, Oklahoma’s official tourism site, calls Durant the Magnolia Capital of Oklahoma and points visitors to nearby Lake Texoma State Park. TravelOK describes Lake Texoma as Oklahoma’s second-largest lake and one of the premier striped bass hot spots in the Southwest, and the park has boat ramps, a marina and a small hiking trail.`,
      },
      {
        p: `A day of striper fishing or boating stacks every drying factor at once: bright sun, glare off the water, wind across open water and few breaks in the shade. Polarized glasses help you see into the water and cut glare together. Run the boat with your glasses on, and turn your face away from spray and wind when you idle. Our guide to [dry eyes on a boat](/guides/dry-eyes-on-a-boat) covers long days on the water in more detail.`,
      },
      { h: 'Winter in Durant: mild, but heated' },
      {
        p: `Durant’s winters are short, and snow is rare at about 2 inches a year. Still, January nights average below freezing at 29.8°F, so heaters run through the coldest weeks. Heated indoor air dries out just as heated air does anywhere else. Keep space heaters a few feet from where you sit and pointed away from your face, and consider a humidifier in the bedroom on the coldest nights. Fort Washita Historic Site, which TravelOK lists among area attractions, makes a pleasant mild-weather outing; sunglasses help on bright winter days, too.`,
      },
      { h: 'Quell’s label, in its own words' },
      {
        p: `Quell is designed to reinforce the tear film’s oil layer to help reduce moisture loss, which is the problem a hot, air-conditioned summer creates. The Uses line on the label: {uses}. Directions: {directions}.`,
      },
      {
        list: [
          `What’s in it: {actives}, plus {inactives}.`,
          `How it looks: {milky}. {appearance}`,
          `Handling: {tip}.`,
          `Label warnings: {warnings}.`,
          `If swallowed: {swallowed}.`,
        ],
      },
      {
        p: `There are no label directions for contact lens wearers, children or use with other drops; an eye doctor or pharmacist can advise on those. Read the whole panel on our [Drug Facts page](/drug-facts).`,
      },
      { h: 'Getting Quell in Durant' },
      {
        p: `Quell ships from Brentwood, Tennessee, to addresses across the US, Durant included. Buyers must be 18 or older, there’s no subscription, and checkout works as a guest. Standard shipping is {shipping}, with free shipping on {freeBottles} or more bottles. Unopened bottles can be refunded within {returnDays} days of delivery if you change your mind, with nothing to send back. See our [Durant eye drops page](/eye-drops/durant-ok) and the [Oklahoma state page](/eye-drops/state/oklahoma) for more.`,
      },
      { h: 'When your eyes need more than a drop' },
      {
        p: `Dryness that keeps coming back deserves a look from an eye doctor, who can tell you what’s behind it. Quell’s label says: {stopUse} Eye pain, a change in vision, or sensitivity to light are reasons to call promptly rather than wait. Our page on [eye symptoms that need a doctor](/guides/eye-symptoms-that-need-a-doctor) lists others.`,
      },
    ],
    faq: [
      {
        q: 'How hot does Durant Oklahoma get in summer?',
        a: 'NOAA’s 1991–2020 climate normals for the Durant station give August a normal high of 95.2°F and July 94.1°F, with nights staying near 70°F.',
      },
      {
        q: 'Why are my eyes so dry in Oklahoma summers?',
        a: 'Long hours in air-conditioned rooms and cars, strong sun and hot afternoons all speed evaporation from the eye’s surface. Pointing vents away from your face, wearing sunglasses and taking blink breaks all help.',
      },
      {
        q: 'Does Durant OK get snow?',
        a: 'Very little. NOAA’s normals for the Durant station add up to about 2 inches of snow a year, spread across December through March.',
      },
      {
        q: 'Can I order Quell eye drops to Durant, OK?',
        a: 'Yes. Quell ships from Brentwood, Tennessee, to US addresses, including Durant, and guest checkout needs no account. Standard shipping is {shipping}, free on {freeBottles} or more bottles.',
      },
    ],
  },
  {
    slug: 'is-dry-eye-worse-in-winter',
    title: 'Is dry eye worse in winter?',
    description:
      'Often, yes: cold wind outside and heated air inside both pull moisture from the eyes. Why winter does it, and what to change at home and work.',
    category: 'seasonal',
    addedOn: '2026-12-03',
    body: [
      {
        p: `Yes, dry eye often feels worse in winter. Outdoors, cold air is usually dry and often windy, and wind moving across the eye speeds evaporation from the tear film. Indoors, furnaces and space heaters warm the air without adding water, so rooms turn dry. You go back and forth between the two all season. Adding humidity, steering airflow away from your face, taking blink breaks and using a lubricating drop as labeled all help.`,
      },
      { h: 'Does winter cause dry eyes?' },
      {
        p: `Winter doesn’t create a new problem so much as stack several drying conditions into the same months. The tear film has three layers: an oily outer layer, a watery middle and a mucus layer against the eye. The oil slows evaporation from the water beneath it. Anything that speeds evaporation, such as low humidity, moving air or warmth near the face, leaves the surface drier between blinks. Winter brings all three together, for weeks at a time.`,
      },
      {
        p: `That’s why the same person can feel fine in May and gritty by January without anything else changing. If your eyes only bother you from roughly Thanksgiving to March, the season is a strong suspect. If they bother you all year and winter just turns it up, the season is one factor among others, and an eye doctor can sort out the rest.`,
      },
      { h: 'Can cold weather cause dry eyes?' },
      {
        p: `Cold air holds far less water vapor than warm air. On a freezing day, even air that reads as humid outdoors carries very little moisture in absolute terms. Add a breeze and the eye’s surface gives up water faster. Eyes that water in the cold might seem like the opposite of dryness, but that’s often reflex tearing, the eye reacting to irritation, and that watery flood runs off without coating the surface the way a stable tear film does.`,
      },
      {
        p: `Our guide to [dry eyes from cold air](/guides/dry-eyes-from-cold-air) covers outdoor cold on its own. The bigger winter factor for most people, though, is the air indoors.`,
      },
      { h: 'Why heated rooms are the main culprit' },
      {
        p: `When a furnace takes 20-degree outdoor air and warms it to 70, the amount of water in that air stays the same while its capacity to hold water jumps. The relative humidity falls, and the colder it is outside, the further it drops. People then spend eight hours at work and most of the evening in that air. Forced-air vents, space heaters and car heaters add moving air to the dryness, which is a harder combination than either alone.`,
      },
      {
        p: `If you’re wondering whether a humidifier is worth it, our guide on [whether a humidifier helps dry eyes](/guides/does-a-humidifier-help-dry-eyes) walks through it, and [what humidity is good for dry eyes](/guides/what-humidity-is-good-for-dry-eyes) explains the range to aim for on a hygrometer.`,
      },
      { h: 'Dry eyes in winter symptoms' },
      {
        p: `Winter dryness tends to show up in a recognizable pattern. Typical signs include:`,
      },
      {
        list: [
          `A sandy or gritty feeling that builds through the afternoon in a heated office.`,
          `Eyes that sting or water when you step out into wind, then feel dry again once you’re back inside.`,
          `Waking up with eyes that feel stuck or scratchy after a night with the heat running.`,
          `Tired eyes after a long drive with the car heater on.`,
          `Blurry moments during screen work that clear after a few deliberate blinks.`,
        ],
      },
      {
        p: `None of these by itself tells you the cause. The pattern does: if symptoms track the heating schedule and the weather, winter air is likely a big part of it. Our page on [dry eyes in winter symptoms](/guides/dry-eyes-in-winter-symptoms) goes into each one.`,
      },
      { h: 'Dry eyes in the cold: a day-by-day plan' },
      {
        p: `The most effective changes are small and repeated. Work through these one at a time so you can tell which ones make a difference:`,
      },
      {
        list: [
          `Measure first. A cheap hygrometer in the bedroom and office tells you how dry the air actually is.`,
          `Run a humidifier where you sleep and where you sit longest, and clean it as its maker directs.`,
          `Redirect airflow. Close or angle the vent nearest your desk and bed, and move space heaters so they don’t blow toward your face. Our page on [dry eyes from a space heater](/guides/dry-eyes-from-a-space-heater) has placement details.`,
          `In the car, send heat to your feet and the windshield, never straight at your eyes.`,
          `Outdoors, wear wraparound sunglasses or goggles on windy days.`,
          `At screens, look away every 20 minutes and blink fully several times; screens cut the blink rate.`,
          `Lower the screen slightly so your upper lids cover more of each eye.`,
        ],
      },
      { h: 'Where Quell fits in winter' },
      {
        p: `Quell is designed to reinforce the tear film’s oil layer to help reduce moisture loss, which is the part of the tear film that dry, heated air works against. The Uses statement on the label reads: {uses}. The directions are: {directions}.`,
      },
      {
        p: `Its active ingredients are {actives}. The drops look milky; the label notes: {milky}. The label’s storage line reads: {storage}. That matters in winter, because a bottle left in a freezing car falls outside that range. The handling line reads: {tip}. The label’s warnings: {warnings}.`,
      },
      {
        p: `The label doesn’t give directions for contact lenses, children or combining Quell with other drops, so ask your eye doctor or pharmacist about those. You can read the full panel on our [Drug Facts](/drug-facts) page, and if you’d like to try it, standard shipping is {shipping} and free on {freeBottles} or more bottles.`,
      },
      { h: 'Is it winter, or something else?' },
      {
        p: `Seasonal dryness tends to ease when you change the air around you. If your eyes stay uncomfortable after a couple of weeks of better humidity, redirected vents and regular blink breaks, that’s useful information to bring to an eye doctor. Quell’s label says: {stopUse} Pain, light sensitivity or changes in vision are reasons to call sooner. Our [self-check](/self-check) can help you organize what you’ve noticed before an appointment; it is not a diagnosis.`,
      },
    ],
    faq: [
      {
        q: 'Is dry eye worse in winter?',
        a: 'Often, yes. Cold, windy air outdoors and heated, low-humidity air indoors both speed evaporation from the tear film, and winter puts people in both for months.',
      },
      {
        q: 'Can cold weather cause dry eyes?',
        a: 'Cold air carries very little moisture, and wind moving across the eye speeds evaporation. Most people feel it most after coming back inside to heated air, which is even drier.',
      },
      {
        q: 'Why do my eyes water in the cold if they are dry?',
        a: 'Watering in wind or cold is often reflex tearing, the eye reacting to irritation. That flood of tears runs off quickly instead of forming the steady, layered film that keeps the surface comfortable.',
      },
      {
        q: 'What helps dry eyes in winter at home?',
        a: 'A humidifier in the rooms you use most, vents and heaters pointed away from your face, regular blink breaks at screens, and a lubricating drop used as its label directs.',
      },
    ],
  },
  /*
   * Sources fetched 2026-12-03 for dry-eyes-watching-the-geminid-meteor-shower:
   * - https://www.amsmeteors.org/calendar/ (American Meteor Society meteor
   *   shower calendar: Geminids 2026 peak night Dec 13-14; Moon a waxing
   *   crescent at peak, "Generally favorable lunar conditions"; active
   *   Dec 4-17, 2026)
   */
  {
    slug: 'dry-eyes-watching-the-geminid-meteor-shower',
    title: 'Dry eyes watching the Geminid meteor shower',
    description:
      'The Geminids peak the night of December 13–14, 2026. How cold air, long upward stares and few blinks dry the eyes, and how to plan a comfortable watch.',
    category: 'seasonal',
    addedOn: '2026-12-03',
    body: [
      {
        p: `Watching the Geminids can dry your eyes because you stare at a wide, dark sky for an hour or more, waiting for a streak, and blink far less than usual. December nights add cold, wind and dry air. Put in lubricating drops before you head out, wear a hat with a brim or a hood against the breeze, close your eyes for short rests, and keep a red light for checking gear.`,
      },
      { h: 'When the Geminids peak in 2026' },
      {
        p: `The American Meteor Society’s meteor shower calendar lists the 2026 Geminid peak on the night of December 13–14, with the shower active from December 4 through 17. The society describes the Moon at peak as a waxing crescent with generally favorable conditions, meaning little moonlight to wash out fainter meteors. Because the Geminids are a mid-December shower, the watch falls right in the season of cold nights and heated houses, so your eyes may already be drier than usual when you step outside.`,
      },
      { h: 'Why meteor watching is different from stargazing' },
      {
        p: `Looking at a planet or a star cluster gives your eyes a target and a natural rhythm: look, lower the binoculars, adjust, look again. Meteor watching has no target. You keep a broad, unfocused gaze on a large patch of sky, and the moment you look away is the moment a bright one crosses. That expectation keeps people from blinking, sometimes for long stretches. Lying back in a reclined chair also tilts the face up, which exposes more of each eye to the open air.`,
      },
      {
        p: `Our guide to [dry eyes when stargazing](/guides/dry-eyes-when-stargazing) covers telescopes, eyepieces and dew. This page is about the naked-eye watch: long, wide, cold and mostly still.`,
      },
      { h: 'Plan the night before you go' },
      {
        list: [
          `Check the local forecast for cloud cover, wind and temperature. Wind matters as much as cold for the eyes.`,
          `Choose a spot sheltered from the wind if you can, such as a yard with a fence or tree line upwind.`,
          `Pack a reclining chair or a sleeping pad, a blanket, a hat, gloves and a red flashlight.`,
          `Put the eye drop bottle in an inside coat pocket so it stays near body temperature rather than freezing in the car.`,
          `Decide on your watch time in advance. A set block, say 60 or 90 minutes, makes it easier to take planned breaks.`,
        ],
      },
      { h: 'Drops before you go out, not during the dark' },
      {
        p: `Fumbling with a dropper in the dark, with cold fingers and eyes adjusted to the night, is awkward and easy to get wrong. Using drops indoors, under good light, a few minutes before heading outside, is simpler. You can see the tip, keep it off your lashes, and let your eyes settle before the cold air hits them. Then let your eyes adjust to the dark, which takes a while; any white light, including a phone screen, resets that adjustment.`,
      },
      {
        p: `If you do need drops mid-watch, step to the car or a porch, use a red light, tilt your head back, and work by feel the way you practiced indoors. The label’s handling note applies in the dark too: {tip}.`,
      },
      { h: 'Blinking and resting during the watch' },
      {
        p: `Meteors come in clusters and lulls, so the lulls are your rest stops. A few habits keep your eyes more comfortable through a long session:`,
      },
      {
        list: [
          `Every few minutes, close your eyes gently for a slow count of five. You’ll miss very little.`,
          `Blink fully a few times after every bright meteor, when your attention naturally resets.`,
          `Keep the face out of the wind: turn your chair so the breeze comes from the side or behind.`,
          `Pull a hood or brimmed hat forward enough to block the wind without blocking the sky.`,
          `Watch with someone and take turns calling meteors, which gives each person natural pauses.`,
        ],
      },
      { h: 'Cold, wind and the drive home' },
      {
        p: `A December night outdoors means cold air moving across the eye’s surface, and the dryness often hits after you go back inside. Heated cars and houses quickly pull moisture from eyes that already spent an hour in the cold. On the drive home, point the car heater at your feet and the windshield, not at your face. At home, a humidifier in the bedroom makes the rest of the night easier on dry eyes.`,
      },
      {
        p: `If you’re driving to a dark-sky site, keep in mind that tired, dry eyes make night driving harder. Take a few minutes in the warm car with your eyes closed before pulling out.`,
      },
      { h: 'What Quell’s label covers' },
      {
        p: `Quell is designed to reinforce the tear film’s oil layer to help reduce moisture loss. That’s relevant on a long, cold night when evaporation runs high. The Uses section states: {uses}. Directions: {directions}. Its active ingredients are {actives}, and it comes in a {size} bottle.`,
      },
      {
        p: `The label’s storage line reads: {storage}. Don’t leave the bottle in a parked car through a December night; carry it inside your coat during the watch. The label gives no directions for contact lens wear, for children or for use with other drops, so ask an eye doctor or pharmacist about those. The full panel is on our [Drug Facts](/drug-facts) page.`,
      },
      { h: 'When to call an eye doctor' },
      {
        p: `Dryness after a cold night usually settles once you’re warm and rested. If your eyes stay painful, your vision changes, or light still bothers them by morning, call an eye doctor. Quell’s label says: {stopUse} Our list of [eye symptoms that need a doctor](/guides/eye-symptoms-that-need-a-doctor) covers when not to wait.`,
      },
    ],
    faq: [
      {
        q: 'When is the Geminid meteor shower peak in 2026?',
        a: 'The American Meteor Society lists the 2026 Geminid peak on the night of December 13–14, with the shower active from December 4 through 17.',
      },
      {
        q: 'Why do my eyes get dry watching meteors?',
        a: 'Meteor watching means a long, unfocused stare at the sky while waiting for a streak, so people blink much less. Cold, wind and dry December air add to the evaporation.',
      },
      {
        q: 'Should I put eye drops in before watching a meteor shower?',
        a: 'It’s easiest to use drops indoors under good light before heading out, since handling a dropper in the dark with cold fingers is awkward. Follow the label directions: {directions}.',
      },
    ],
  },
  {
    slug: 'dry-eyes-for-package-sorters-in-peak-season',
    title: 'Dry eyes for package sorters in peak season',
    description:
      'Peak season means long sort shifts, cardboard dust, cold dock doors and overhead heaters. How package sorters can keep their eyes comfortable through December.',
    category: 'seasonal',
    addedOn: '2026-12-03',
    body: [
      {
        p: `Package sorters’ eyes dry out in peak season because December stacks the conditions together: longer shifts, constant scanning and label reading, cardboard dust in the air, cold drafts from open dock doors, and warm, dry air blowing down from overhead heaters. Wear safety glasses that wrap around, turn away from heaters and fans on breaks, blink fully between scans, and use a lubricating drop on breaks as its label directs.`,
      },
      { h: 'Why peak season is harder on the eyes' },
      {
        p: `The work itself doesn’t change much in December, but the amount of it does. Volume rises, overtime gets added, and seasonal hires may be new to the pace. Every extra hour on the belt is another hour of focused looking: reading labels, matching codes, watching packages slide past and reaching for the right one. Focused looking cuts the blink rate, and a lower blink rate leaves the eye’s surface uncovered longer between blinks.`,
      },
      {
        p: `At the same time, the building’s air is working against you. Dock doors open and close for trailers all shift, letting in cold outdoor air. Overhead heaters and big circulation fans push that air around. Cardboard boxes shed fine fibers and dust as they tumble down chutes and stack on rollers. Together, these speed evaporation from the tear film and add grit that makes the eyes feel scratchy.`,
      },
      { h: 'At the belt: induct, sort and scan' },
      {
        p: `Stations differ, but most sort work involves fixed positions along a moving belt. A few adjustments help at almost any spot:`,
      },
      {
        list: [
          `Notice where the air comes from. If an overhead heater or a floor fan points at your face, ask a lead whether it can be angled, or stand slightly to one side.`,
          `Keep your scanner screen and labels a comfortable distance away rather than close to your face, so you’re not straining to focus.`,
          `Use natural gaps in the flow, such as a jam being cleared or a belt pause, to close your eyes for a few seconds and blink fully.`,
          `If your position faces a dock door, a pair of wraparound safety glasses cuts the cold draft as well as flying debris.`,
          `Wipe dust off your glasses during breaks so you aren’t peering through a film all shift.`,
        ],
      },
      { h: 'Unloading and loading trailers' },
      {
        p: `Trailer work brings its own mix. Inside a cold trailer, the air is still and often dusty from boxes that rode hundreds of miles. Stepping between that trailer and the warmer dock means repeated temperature changes. Wrapped and strapped freight can kick up debris when it’s cut open. Safety glasses are the first line here; they keep fibers and grit out of the eyes. If something gets into your eye, flush it with clean water or an eyewash station rather than rubbing, and tell your lead. Our guide for [forklift operators](/guides/dry-eyes-for-forklift-operators) covers the drafty, open-dock side of warehouse work in more depth.`,
      },
      { h: 'Long shifts and doubles' },
      {
        p: `Peak season often means 10- or 12-hour shifts and, for some, many days in a row with little time off. Fatigue makes the eyes feel worse, and dryness adds to that tired feeling. A few habits for long stretches:`,
      },
      {
        list: [
          `Use each scheduled break for a short eye rest: sit down away from the heaters, close your eyes for a minute, then blink slowly a few times.`,
          `Step outside for fresh air only if it isn’t windy; a cold gust can make dry eyes feel worse for a while.`,
          `If you drive home after a late shift, point the car heat away from your face and give your eyes a minute before you pull out.`,
          `At home, a humidifier in the bedroom helps your eyes recover between shifts.`,
        ],
      },
      {
        p: `If you’re pulling doubles, our guide to [dry eyes after a double shift](/guides/dry-eyes-after-a-double-shift) goes further into recovery between long days. For the general warehouse setting outside of peak, see [dry eyes for warehouse workers](/guides/dry-eyes-for-warehouse-workers).`,
      },
      { h: 'Using eye drops on the floor' },
      {
        p: `Putting drops in with dusty hands next to a running belt isn’t ideal. Wait for a break, wash your hands, and use drops in the break room or a restroom. Keep the bottle in your locker or a bag that stays indoors rather than in a cold car. The label’s storage line reads: {storage}.`,
      },
      {
        p: `Quell is designed to reinforce the tear film’s oil layer to help reduce moisture loss, which matters in the heated, moving air of a sort center. Its label lists these uses: {uses}. The directions say: {directions}. That schedule fits neatly into a shift with a meal break and two shorter breaks. Its active ingredients are {actives}. Before using any eye drop, check the label’s handling line: {tip}.`,
      },
      {
        p: `The label doesn’t give directions for contact lens wear or for using Quell with other eye drops. If you wear contacts on shift, ask your eye doctor or pharmacist. The label’s warnings read: {warnings}. The full panel is on our [Drug Facts](/drug-facts) page.`,
      },
      { h: 'Ordering before and during peak' },
      {
        p: `Peak season is busy for every shipper, so order early rather than waiting until a bottle is nearly empty. Quell ships from Brentwood, Tennessee, to any US address, and checkout works as a guest. Standard shipping is {shipping}, free on {freeBottles} or more bottles. If you change your mind, unopened bottles can be refunded within {returnDays} days of delivery without sending them back. Our page on [shipping during the December holiday rush](/guides/shipping-eye-drops-during-the-december-holiday-rush) has more on timing.`,
      },
      { h: 'When to see an eye doctor' },
      {
        p: `Dust and fibers in a sort center can scratch the surface of the eye. If something feels stuck after flushing, if your eye hurts, or if your vision changes, see an eye doctor or an urgent care clinic rather than finishing the shift on it. Quell’s label states: {stopUse} Our list of [eye symptoms that need a doctor](/guides/eye-symptoms-that-need-a-doctor) explains what not to wait on.`,
      },
    ],
    faq: [
      {
        q: 'Why do my eyes hurt after working in a warehouse sort center?',
        a: 'Long hours of focused scanning lower the blink rate, while cardboard dust, cold dock drafts and overhead heaters dry and irritate the eyes. If the pain persists or vision changes, see an eye doctor.',
      },
      {
        q: 'Can I use eye drops at work in a warehouse?',
        a: 'Yes, as the label directs. Wash your hands first and use drops on a break away from the belt and dust. Quell’s directions read: {directions}.',
      },
      {
        q: 'Should package sorters wear safety glasses?',
        a: 'Follow your site’s safety rules. Wraparound safety glasses keep dust, fibers and debris out of the eyes and cut drafts from dock doors and fans.',
      },
    ],
  },
  {
    slug: 'dry-eyes-for-live-captioners',
    title: 'Dry eyes for live captioners and CART writers',
    description:
      'Real-time captioners watch their own output without a pause for a whole session. Why CART and broadcast captioning dries the eyes, and setups that help.',
    category: 'using',
    addedOn: '2026-12-03',
    body: [
      {
        p: `Live captioners get dry eyes because real-time work means watching your own output continuously while you write, with no pause button. CART writers in classrooms and meetings and broadcast captioners on news shifts both stare at a screen for long stretches and blink less. Lower and push back the screen, aim vents away from your face, use team handoffs as eye breaks, and use a lubricating drop between sessions as its label directs.`,
      },
      { h: 'Why real-time captioning is so hard on the eyes' },
      {
        p: `Most screen work lets you look away whenever you like. Captioning doesn’t. While you write, you’re reading your translation as it appears, catching untranslates, fixing misstrokes and watching the speaker or a video feed for context. That’s at least two visual targets, often three, and none of them can be dropped for more than a moment. The result is a long stretch of intense focus, which is exactly the situation in which people blink less and blink incompletely.`,
      },
      {
        p: `Every incomplete blink leaves part of the eye uncovered, and the tear film starts to thin. Over an hour-long lecture or a three-hour board meeting, that adds up to a gritty, tired feeling by the end of the session. Our guide for [court reporters and transcriptionists](/guides/dry-eyes-for-court-reporters-and-transcriptionists) covers record-keeping work and editing days; this page focuses on the live, real-time side.`,
      },
      { h: 'CART in classrooms, meetings and events' },
      {
        p: `On-site CART work puts you in someone else’s room: a lecture hall, a conference ballroom, a courthouse annex, a church. You don’t control the air, the light or where the vents point. A few things you can control:`,
      },
      {
        list: [
          `Arrive early enough to choose your seat. Avoid spots directly under a ceiling vent or beside a portable heater.`,
          `Set your laptop or tablet screen slightly below eye level, so your upper lids cover more of each eye.`,
          `Adjust screen brightness to the room. A bright screen in a dim lecture hall makes you squint; a dim screen in a sunny room makes you lean in.`,
          `If you’re also displaying captions on a second screen for the consumer, keep your own monitor as the one directly in front of you, so you aren’t turning your head back and forth.`,
        ],
      },
      { h: 'Remote CART and streaming sessions' },
      {
        p: `Remote captioning usually happens from a home office, where you see the speaker through a video call and send text through a streaming platform. That often means more screens: the video feed, your steno software, the captioning platform and a chat window for the consumer or the host. Group them close together so your eyes move less, and set the video feed at the same height as your text. Since you control the room, you can also add a humidifier, close the vent above your desk, and keep a fan from blowing across your face.`,
      },
      { h: 'Broadcast captioning shifts' },
      {
        p: `Broadcast captioners work live news, weather, sports and emergency coverage, sometimes in long shifts with back-to-back programs. Breaking news can keep you writing well past a planned break. Because the pace isn’t always yours to set, the setup matters more:`,
      },
      {
        list: [
          `Use commercial breaks for a full eyes-closed rest, even if only for 20 or 30 seconds.`,
          `Look at something across the room between segments to let your focusing muscles relax.`,
          `Keep the room cooler rather than warmer, and avoid sitting in the path of a heater or space heater.`,
          `Keep a bottle of drops at your station with clean hands nearby, for the long breaks.`,
        ],
      },
      { h: 'Team handoffs are eye breaks' },
      {
        p: `In team CART or two-writer broadcast setups, the switch is the natural moment to rest your eyes. Don’t spend the off-turn scrolling your phone or checking the other writer’s output on a screen. Close your eyes for a minute, then look out a window or across the room, and take a few slow, full blinks. If you’re working solo through a long session, build micro-breaks into natural pauses: a speaker change, applause, or a slide transition.`,
      },
      { h: 'Building dictionaries and prep work' },
      {
        p: `The hours you spend outside of sessions, building job dictionaries, reading prep materials and cleaning up transcripts, are more screen time. Use the 20-20-20 habit here, since unlike live work it’s actually available: every 20 minutes, look about 20 feet away for 20 seconds, and blink fully a few times. Larger text on your editing screen helps you sit back rather than leaning toward it.`,
      },
      { h: 'Where Quell fits between sessions' },
      {
        p: `Quell is designed to reinforce the tear film’s oil layer to help reduce moisture loss, which suits work that pulls the eye’s surface dry with long, open-eyed focus. The label’s Uses line is: {uses}. Directions: {directions}. That schedule lines up with a typical day of morning, midday and late-afternoon sessions. The active ingredients are {actives}.`,
      },
      {
        p: `Put drops in before you start writing rather than mid-session, so the drop has a moment to spread before your hands are busy. Its handling line reads: {tip}. The label has no directions for contact lenses or for use with other drops; ask your eye doctor or pharmacist if either applies to you. The full panel is on our [Drug Facts](/drug-facts) page.`,
      },
      { h: 'Ordering for a busy captioning calendar' },
      {
        p: `Quell ships from Brentwood, Tennessee, to any US address, whether that’s your home office or a hotel near a conference. Guest checkout needs no account, standard shipping is {shipping}, and orders of {freeBottles} or more bottles ship free. You’ll get one reorder reminder email, not a subscription. If you change your mind, unopened bottles can be refunded within {returnDays} days of delivery. [Order here](/#buy).`,
      },
      { h: 'When to see an eye doctor' },
      {
        p: `If your eyes feel dry most days despite breaks and better air, an eye doctor can look at why. Quell’s label states: {stopUse} Ongoing blur that blinking doesn’t clear, pain, or light sensitivity are reasons to book a visit soon. See our list of [eye symptoms that need a doctor](/guides/eye-symptoms-that-need-a-doctor).`,
      },
    ],
    faq: [
      {
        q: 'Why do my eyes get dry when captioning?',
        a: 'Real-time captioning means watching your own output and the speaker continuously, so you blink less and less completely. Room air, vents and long sessions add to it.',
      },
      {
        q: 'How can CART providers reduce eye strain?',
        a: 'Lower the screen slightly, keep vents and heaters off your face, group your screens close together, and use team switches or natural pauses for eyes-closed rests.',
      },
      {
        q: 'When should a captioner use eye drops?',
        a: 'Between sessions or on a break, when your hands are free and you can give the drop a moment to spread. Quell’s label directions read: {directions}.',
      },
    ],
  },
  {
    slug: 'dry-eyes-doing-embroidery-or-cross-stitch',
    title: 'Dry eyes doing embroidery or cross-stitch',
    description:
      'Counting stitches on fine fabric under a bright lamp means long stares and few blinks. How to set up your hoop, light and breaks so your eyes stay comfortable.',
    category: 'using',
    addedOn: '2026-12-03',
    body: [
      {
        p: `Embroidery and cross-stitch dry the eyes because counting threads on fine fabric holds your focus close and steady for long stretches, and concentrated close work cuts the blink rate. Winter sessions under a warm lamp in a heated room add drier air. Set the hoop a little below eye level, use a cool daylight lamp aimed at the fabric, pause every few rows to blink, and use a lubricating drop as its label directs.`,
      },
      { h: 'Why counted work is especially drying' },
      {
        p: `Cross-stitch on 14-count Aida is one thing; 28-count linen or evenweave stitched over one thread is another. The finer the fabric, the harder you look, and the longer you hold that look without a full blink. Counting adds mental focus on top of visual focus: you’re tracking a chart square by square, keeping your place, and finding the next hole. Free embroidery, such as satin stitch or French knots, has fewer counts but still keeps your eyes locked on a small area for long periods.`,
      },
      {
        p: `Our guide to [dry eyes when sewing or knitting](/guides/dry-eyes-when-sewing-or-knitting) covers machines, quilting and yarn work. This page is about hand embroidery and counted thread.`,
      },
      { h: 'Set up the hoop, chart and chair' },
      {
        list: [
          `Hold or mount the hoop slightly below eye level, so you look a little down. Your upper lids then cover more of each eye.`,
          `A floor or lap stand frees both hands and keeps the work at a steady distance, so you’re not pulling it closer as you tire.`,
          `Put the chart at the same distance as the fabric, on a magnetic board or a tablet stand, so your eyes don’t refocus with every glance.`,
          `Choose a chair away from heat registers and ceiling fan downdrafts.`,
        ],
      },
      { h: 'Magnifiers and daylight lamps' },
      {
        p: `A magnifier lets you see fine counts without leaning in, and a lamp with a built-in lens, on a stand or a clip, does both jobs at once. A magnifier doesn’t stop you from staring, though; it can make it easier to hold a fixed gaze longer. Pair it with planned breaks.`,
      },
      {
        p: `Lamps matter too. An older incandescent or halogen bulb close to your face gives off heat, which speeds evaporation around the eyes. LED daylight lamps run cooler. Aim the light at the fabric, not at your eyes, and keep the head of the lamp above and to the side of your hoop rather than directly in front of your face.`,
      },
      { h: 'Winter evenings and holiday projects' },
      {
        p: `Stitching is often a winter evening hobby, and December brings deadlines: ornaments, stockings, framed samplers and personalized gifts that need to be done by a certain date. Long catch-up sessions in a heated living room are hard on the eyes. Plan the project so you’re not stitching for four hours the night before a gift exchange. A humidifier in the room where you stitch helps more in January than any other change. If you’re shopping for a stitcher, see our [gift ideas for a knitter or quilter](/guides/christmas-gifts-for-a-knitter-or-quilter), which suit embroiderers, too.`,
      },
      { h: 'Breaks that fit the work' },
      {
        p: `Stitching gives you natural stopping points. Use them:`,
      },
      {
        list: [
          `When you finish a length of floss, close your eyes for a slow count of five before threading the next.`,
          `At the end of every row or color block, look across the room for a few seconds.`,
          `Blink fully, top lid to bottom, several times whenever you check the chart.`,
          `Stand up and move every 30 to 45 minutes; your eyes, neck and hands all benefit.`,
          `Stop when your eyes feel gritty rather than pushing through one more motif.`,
        ],
      },
      { h: 'Floss fibers and fabric lint' },
      {
        p: `Cutting floss and separating strands releases tiny fibers. Trim threads away from your face, and avoid rubbing your eyes with fingers that just handled floss. If a fiber gets into your eye, blink and rinse with clean water or saline rather than rubbing.`,
      },
      { h: 'Using Quell around a stitching session' },
      {
        p: `Quell is designed to reinforce the tear film’s oil layer to help reduce moisture loss, which helps with the long, steady gazes stitching asks for. The label states its uses as: {uses}. The directions: {directions}. Wash and dry your hands before you use drops, so floss fibers and fabric sizing stay off the bottle tip, and follow the label’s handling line: {tip}.`,
      },
      {
        p: `Its active ingredients are {actives}, and the label describes it this way: {milky}. If you wear contacts while stitching, the label gives no directions for that; ask your eye doctor or pharmacist. Read the full panel on our [Drug Facts](/drug-facts) page, or [order a bottle](/#buy). Standard shipping is {shipping}.`,
      },
      { h: 'When to see an eye doctor' },
      {
        p: `If close work gets blurry in a way blinking doesn’t clear, it might be time for an eye exam and possibly reading glasses or a new prescription, which can make stitching far more comfortable. Quell’s label says: {stopUse} Our list of [eye symptoms that need a doctor](/guides/eye-symptoms-that-need-a-doctor) covers what shouldn’t wait.`,
      },
    ],
    faq: [
      {
        q: 'Why do my eyes hurt after cross-stitching?',
        a: 'Counting fine fabric holds your focus close and steady, which cuts blinking, and warm lamps and heated rooms dry the air. Breaks, cooler lighting and a lower hoop position help.',
      },
      {
        q: 'What light is good for embroidery with dry eyes?',
        a: 'A cool-running LED daylight lamp aimed at the fabric, positioned above and to the side of the hoop rather than shining toward your face.',
      },
      {
        q: 'Does a magnifier help with eye strain from embroidery?',
        a: 'It lets you see fine counts without leaning in, but you may stare longer through it. Pair a magnifier with regular breaks and full blinks.',
      },
    ],
  },
  {
    slug: 'dry-eyes-for-figure-skaters',
    title: 'Dry eyes for figure skaters',
    description:
      'Rink air is cold and dry, and spins send air rushing past open eyes. How figure skaters can handle practice ice, competitions and makeup with dry eyes.',
    category: 'using',
    addedOn: '2026-12-03',
    body: [
      {
        p: `Figure skaters get dry eyes because rink air is cold and dry, and the sport moves fast through it: spins, jumps and long edges send air across open, unprotected eyes. Early-morning practice ice and long competition days add more hours in that air. Time drops before you take the ice, rest your eyes between run-throughs, plan makeup around drops, and use a lubricating drop as its label directs.`,
      },
      { h: 'What makes skating different from other rink sports' },
      {
        p: `Hockey players skate in helmets with visors or cages. Figure skaters usually skate with nothing over their eyes, for the look of the sport and for clear spotting in spins. That leaves the eyes fully exposed to cold, dry rink air for every session. Our guide to [dry eyes at an indoor ice rink](/guides/dry-eyes-at-an-indoor-ice-rink) explains the rink air itself, and [dry eyes while ice skating](/guides/dry-eyes-while-ice-skating) covers recreational and outdoor skating. This page focuses on training and competing.`,
      },
      { h: 'Spins, jumps and airflow' },
      {
        p: `A fast scratch spin or a camel puts the face in a stream of moving air. Jumps add a rush of air on takeoff and rotation. Skaters often hold their eyes wide open to spot and stay oriented, which means fewer blinks during the hardest elements. After a run-through, the eyes may water first and then feel dry and scratchy a few minutes later. A few habits help:`,
      },
      {
        list: [
          `Take a few deliberate, full blinks at the boards after each element or run-through.`,
          `Close your eyes briefly while you listen to your coach between attempts.`,
          `Don’t rub your eyes with gloves that have touched the ice or your blade guards.`,
          `If your eyes water heavily after spins, dab around them with a clean tissue rather than wiping across them.`,
        ],
      },
      { h: 'Early-morning practice ice' },
      {
        p: `Practice ice often runs before school or work, and an early session can mean skating soon after waking, when eyes may already feel drier. The car ride in, with the heater blowing, adds to it. Point car vents away from your face, and give yourself a few minutes at the rink before you lace up. If you use drops, put them in in the locker room after you’ve washed your hands, before you head to the ice, so the drop has a few minutes to spread.`,
      },
      { h: 'Competition days' },
      {
        p: `A competition day can mean warm-up, a long wait, the skate itself and then hours in the stands watching teammates. The arena air stays cold and dry the whole time. To keep your eyes comfortable:`,
      },
      {
        list: [
          `Plan when you’ll use drops around your call time, not right before you step on the ice.`,
          `Wait in a warmer area away from the ice and out of the path of heaters or fans when you can.`,
          `Bring a small bag with drops, tissues and clean hands wipes, and keep it in the warm-up area.`,
          `After your skate, give your eyes a rest before you watch the rest of the event or scroll scores on your phone.`,
        ],
      },
      { h: 'Competition makeup and eye drops' },
      {
        p: `Stage-style makeup, false lashes and glitter are common in competitions. Using drops before eye makeup lets the drop settle first and keeps the bottle tip away from mascara and liner. If you need drops after makeup, tilt your head back, keep your eyes open, and aim for the inner corner without touching lashes. Our guide on [eye drops before or after makeup](/guides/eye-drops-before-or-after-makeup) walks through timing in more detail. Glitter and lash glue near the eyes can be irritating, so keep them on the lids and away from the lash line.`,
      },
      { h: 'Quell at the rink' },
      {
        p: `Quell is designed to reinforce the tear film’s oil layer to help reduce moisture loss, which is the problem cold, dry, moving air creates. The label lists its uses as: {uses}. Directions: {directions}. Active ingredients: {actives}. Handling: {tip}.`,
      },
      {
        p: `The label’s storage line reads: {storage}. Rink bags often sit near cold ice or in cars, so keep the bottle in a warm pocket or inside the locker room. The label gives no directions for children, for contact lens wear or for use with other drops, so younger skaters and anyone in contacts should ask an eye doctor or pharmacist first. The full label is on our [Drug Facts](/drug-facts) page.`,
      },
      { h: 'Ordering for the season' },
      {
        p: `Quell ships from Brentwood, Tennessee, to any US address, and buyers must be 18 or older, so skating parents can order for the household. Guest checkout works without an account, and standard shipping is {shipping}, free on {freeBottles} or more bottles. If you change your mind, unopened bottles can be refunded within {returnDays} days of delivery.`,
      },
      { h: 'When to see an eye doctor' },
      {
        p: `A fall that leads to a blow near the eye, a scratchy feeling that won’t ease, or vision that seems off after a session all deserve a doctor’s look. Quell’s label says: {stopUse} Our page on [eye symptoms that need a doctor](/guides/eye-symptoms-that-need-a-doctor) lists others.`,
      },
    ],
    faq: [
      {
        q: 'Why do figure skaters’ eyes water during spins?',
        a: 'Fast spins push cold, dry air across open eyes, which triggers watering. Afterward the eyes can feel dry and scratchy as that reflex tearing fades.',
      },
      {
        q: 'When should a figure skater use eye drops before competing?',
        a: 'Plan drops in the locker room around your call time, well before you take the ice, so the drop has time to spread. Use them as the label directs: {directions}.',
      },
      {
        q: 'Do figure skaters wear eye protection?',
        a: 'Most don’t, which leaves the eyes exposed to rink air. Blink breaks between elements and time away from the ice help instead.',
      },
    ],
  },
  {
    slug: 'dry-eyes-watching-shows-with-subtitles',
    title: 'Dry eyes watching shows with subtitles',
    description:
      'Reading subtitles keeps your eyes darting and fixed on the screen, so you blink less. Settings, seating and habits that make a subtitled binge easier.',
    category: 'using',
    addedOn: '2026-12-03',
    body: [
      {
        p: `Subtitles can dry your eyes because you’re reading the whole time you watch. Your eyes jump between the text and the picture, you don’t want to miss a line, and you blink less than you would watching without them. Make the text larger, sit far enough back to take in the whole screen, keep room air off your face, pause between episodes to blink and rest, and use a lubricating drop as its label directs.`,
      },
      { h: 'Why subtitles feel different from regular TV' },
      {
        p: `Watching a show in your own language lets your eyes drift. You can glance away during a slow scene and still follow it by ear. Subtitles take that away. Every line has to be read before it disappears, and the action above it still matters, so your gaze keeps moving between the bottom of the screen and the middle. That pattern holds your attention tightly, and tight attention is when blinks get fewer and shallower.`,
      },
      {
        p: `It’s not only foreign-language series and films. Captions also help with shows that have fast dialogue, heavy accents or quiet audio mixes, and some viewers leave them on for everything. The effect on the eyes is the same: more reading, fewer pauses.`,
      },
      { h: 'Make the subtitles easier to read' },
      {
        p: `Most streaming apps and smart TVs let you change how subtitles look. A few settings make a real difference to strain:`,
      },
      {
        list: [
          `Increase the text size one or two steps. Larger text means less squinting from the couch.`,
          `Choose a font with a dark outline or a semi-transparent background box, so text stays readable over bright scenes.`,
          `Pick white or soft yellow text rather than a color that blends into the picture.`,
          `If your app allows it, keep subtitles at the bottom center rather than moving with speakers, so your eyes return to one spot.`,
        ],
      },
      { h: 'Screen distance, size and brightness' },
      {
        p: `Sitting too close to a big TV forces your eyes to travel farther between text and picture. Sitting too far from a small one makes you squint at the text. Move your seat until you can read subtitles comfortably while still seeing the whole frame without turning your head. Turn on a soft lamp behind or beside the TV rather than watching in complete darkness, which makes the bright screen harder on the eyes.`,
      },
      {
        p: `On a phone or tablet, subtitles get very small. Hold the device a little lower than eye level and at a comfortable reading distance, and enlarge the captions in the app’s accessibility or display settings. If you watch on a laptop in bed, raise it enough that you’re not looking down at a sharp angle, which can make you squint.`,
      },
      { h: 'Binge-watching: build in breaks' },
      {
        p: `The autoplay countdown at the end of an episode makes it easy to keep going, so turn it off or use it as your cue:`,
      },
      {
        list: [
          `Between episodes, close your eyes for 20 or 30 seconds.`,
          `Get up, refill a drink, and look out a window or across the room before pressing play.`,
          `During a long movie, pause halfway and rest your eyes for a minute.`,
          `Blink deliberately, top lid fully to bottom, a few times whenever a scene changes.`,
        ],
      },
      { h: 'The room around the screen' },
      {
        p: `Long evenings on the couch in winter usually come with the heat running. A vent blowing across the sofa or a space heater pointed toward you speeds evaporation from your eyes. Close or redirect vents near where you sit, keep heaters aimed at your feet, and consider a humidifier in the living room. In summer, the same goes for air conditioning and ceiling fans. If you notice your eyes feel worse at home than at work, our guide on [why eyes can be dry at home but not at work](/guides/why-are-my-eyes-dry-at-home-but-not-at-work) walks through what to check.`,
      },
      { h: 'Where Quell fits in' },
      {
        p: `Quell is designed to reinforce the tear film’s oil layer to help reduce moisture loss, which fits evenings of long, focused screen time. The Uses section reads: {uses}. The directions say: {directions}. An evening drop fits easily before you settle in for a show.`,
      },
      {
        p: `The active ingredients are {actives}. The drops look milky by design; the label explains: {appearance} The handling line reads: {tip}. The label gives no directions for contact lenses or use with other drops, so ask an eye doctor or pharmacist if those apply to you. See the whole panel on our [Drug Facts](/drug-facts) page, and if you’d like to try it, [order here](/#buy). Standard shipping is {shipping}, free on {freeBottles} or more bottles.`,
      },
      { h: 'When to see an eye doctor' },
      {
        p: `Trouble reading subtitles at your usual distance can be a sign your glasses prescription needs updating, or that you need glasses for distance. That’s worth an eye exam, since squinting at text adds to strain. Quell’s label says: {stopUse} Our list of [eye symptoms that need a doctor](/guides/eye-symptoms-that-need-a-doctor) covers what not to put off.`,
      },
    ],
    faq: [
      {
        q: 'Why do my eyes hurt when watching with subtitles?',
        a: 'Reading subtitles keeps your eyes moving between text and picture and your attention fixed, so you blink less. Larger text, better seating and breaks between episodes help.',
      },
      {
        q: 'How do I make subtitles easier on my eyes?',
        a: 'Increase the subtitle size, choose a font with an outline or background box, sit where you can read without squinting, and keep a soft light on in the room.',
      },
      {
        q: 'Can binge-watching cause dry eyes?',
        a: 'Long screen sessions reduce blinking, which leaves the eye’s surface drier. Pausing between episodes to close your eyes and blink fully helps.',
      },
    ],
  },
  {
    slug: 'dry-eyes-doing-diamond-painting',
    title: 'Dry eyes doing diamond painting',
    description:
      'Placing tiny drills over a bright light pad means long stares and few blinks. How to set up a diamond painting station that’s easier on the eyes.',
    category: 'using',
    addedOn: '2026-12-03',
    body: [
      {
        p: `Diamond painting can dry your eyes because you spend long sessions matching tiny symbols and placing tiny drills, a close, steady task that cuts blinking. A bright light pad shining up from under the canvas adds glare, and winter crafting in a heated room adds dry air. Dim the pad, tilt your work, rest your eyes after each color, keep vents off your face, and use a lubricating drop as its label directs.`,
      },
      { h: 'Why diamond painting holds your eyes so still' },
      {
        p: `Each canvas is a grid of tiny printed symbols under a sticky film, with a legend matching each symbol to a color of resin drill. You peel back a small section, find the symbol, pick up a drill with the wax pen and press it in place, then do it again, sometimes thousands of times. The task is repetitive and absorbing, which is the appeal, and that’s also why sessions run long. When attention narrows to a small patch of canvas, blinks get fewer and shallower, and the eye’s surface dries between them.`,
      },
      { h: 'Light pads: glare from below' },
      {
        p: `An LED light pad under the canvas makes the symbols easier to read, but it also shines bright light up toward your face for the whole session. To keep it comfortable:`,
      },
      {
        list: [
          `Turn the pad down to the lowest brightness that lets you read the symbols.`,
          `Use a room lamp as well, so the pad isn’t the only bright thing in a dark room.`,
          `Tilt the pad on a stand or a book so you look at it from an angle rather than straight down into the light.`,
          `Uncover only the area you’re working on, since the white release paper reflects light.`,
        ],
      },
      { h: 'Your station: height, angle and air' },
      {
        p: `Hunching over a canvas flat on the kitchen table puts your face close and your eyes wide. A tilted surface at a comfortable height lets you sit back. Place the legend and the drill trays where you can reach them without turning your head far. Most importantly, check the air: if your station is under a ceiling vent, next to a heat register or near a space heater, move it. Moving air across your eyes during a two-hour session dries them more than you notice until you stop.`,
      },
      { h: 'Round drills, square drills and magnifiers' },
      {
        p: `Square drills fit edge to edge, so lining them up takes more careful, close looking. Round drills are a bit more forgiving to place. Larger canvases with bigger areas of one color give your eyes a rest compared with detailed portraits where colors change every few drills.`,
      },
      {
        p: `A magnifying lamp or glasses can help if the symbols are hard to read, but they can also encourage longer stares. Use them alongside regular breaks rather than as a way to push on longer.`,
      },
      { h: 'Breaks that fit a session' },
      {
        list: [
          `When you finish a color, close your eyes for a slow count of five before picking up the next.`,
          `Every 20 minutes, look across the room or out a window for 20 seconds.`,
          `Blink fully several times every time you refill the drill tray.`,
          `Stand up every 45 minutes or so; it rests your back and wrists as well as your eyes.`,
          `End the session when your eyes start to feel gritty instead of finishing one more section.`,
        ],
      },
      { h: 'Using Quell around your crafting' },
      {
        p: `Quell is designed to reinforce the tear film’s oil layer to help reduce moisture loss, which helps with long, focused sessions in heated rooms. The label gives these uses: {uses}. The directions: {directions}. Wash the wax and adhesive off your fingers before you use drops, and follow the label’s handling line: {tip}.`,
      },
      {
        p: `The active ingredients are {actives}. Keep the bottle with your supplies but away from the light pad’s warmth and any heater; the label says: {storage}. The label gives no directions for contact lenses or use with other drops; ask an eye doctor or pharmacist. The whole label is on our [Drug Facts](/drug-facts) page. For other close-work hobbies, see our guide on [dry eyes when sewing or knitting](/guides/dry-eyes-when-sewing-or-knitting).`,
      },
      { h: 'Ordering' },
      {
        p: `Quell ships from Brentwood, Tennessee, to any US address, with guest checkout and no subscription. Standard shipping is {shipping}, free on {freeBottles} or more bottles. If you change your mind, unopened bottles can be refunded within {returnDays} days of delivery without sending them back. [Order a bottle here](/#buy).`,
      },
      { h: 'When to see an eye doctor' },
      {
        p: `If symbols blur in a way blinking doesn’t clear, or you find yourself leaning closer week after week, an eye exam may be due, and reading glasses or a new prescription could make crafting easier. Quell’s label states: {stopUse} Our list of [eye symptoms that need a doctor](/guides/eye-symptoms-that-need-a-doctor) covers the rest.`,
      },
    ],
    faq: [
      {
        q: 'Why do my eyes hurt after diamond painting?',
        a: 'Placing tiny drills means long, close focus with fewer blinks, and a bright light pad shines toward your face. Dimming the pad, tilting your work and taking breaks help.',
      },
      {
        q: 'Is a light pad bad for your eyes when diamond painting?',
        a: 'It makes symbols easier to read but adds glare. Use the lowest brightness that works, keep a room lamp on, and tilt the pad so you aren’t looking straight down into it.',
      },
      {
        q: 'How long should you diamond paint before taking a break?',
        a: 'Look away for 20 seconds every 20 minutes, rest your eyes after each color, and stand up every 45 minutes or so.',
      },
    ],
  },
]
