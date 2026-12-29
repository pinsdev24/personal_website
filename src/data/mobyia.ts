/**
 * ──────────────────────────────────────────────────────────────────────────
 *  Mobyia case study (/mobyia). All copy for the page lives here.
 *
 *  Every figure is taken from the project's own records (plans, audits,
 *  benchmarks and evaluation results in the mobyia and transit-be-mcp
 *  repositories, November and December 2026). Keep it that way: if a number
 *  changes, change it at the source first.
 *
 *  The page stays at the level of what was built, the decisions and the
 *  results. It deliberately does not explain how the parts work inside.
 * ──────────────────────────────────────────────────────────────────────────
 */

export const productUrl = "https://mobyia.prestilienpindoh.me";

export const caseStudy = {
  seo: {
    title: "Mobyia, a case study",
    description:
      "How I built Mobyia end to end: an iPhone assistant for Belgian public transport in French, Dutch and English, with an LLM agent chosen by benchmark, trip following based on where the vehicle really is, and a production setup on Google Cloud.",
  },
  folio: "Case study · No. 01",
  back: "All work",

  hero: {
    kicker: "Mobyia · iOS app and cloud backend",
    titleStart: "Belgian public transport,",
    titleEmphasis: "in one sentence.",
    lede: "Mobyia is an iPhone assistant for getting around Belgium by train, tram, bus and metro. You write where you are going the way you would tell a friend, in French, Dutch or English. It plans across all four operators, then guides you one step at a time until you arrive.",
    note: "I owned it end to end, autonomously: product, iOS app, backend, transit data and infrastructure.",
    cta: { label: "Visit the product page", href: productUrl },
    skip: "Skip to the key decisions",
    figure: "One sentence, one answer",
    image: {
      src: "/images/mobyia/answer.webp",
      alt: "Mobyia conversation: “I'm leaving from Flagey in 15 minutes, going to the Ghent opera house”, a short answer, and journeys combining bus 71, an intercity train and tram T1",
    },
  },

  meta: [
    { label: "Role", value: "End to end: product, design, iOS, backend, data, infrastructure" },
    { label: "When", value: "November and December 2026, three weeks to v1.0" },
    { label: "Status", value: "TestFlight beta in French, Dutch and English; submitted to the App Store" },
    {
      label: "Stack",
      value:
        "SwiftUI (iOS 18+, Liquid Glass on iOS 26) · WidgetKit · App Intents · TypeScript on Node 24 · PostgreSQL · OpenTripPlanner · MCP · GPT-6 Luna, Claude Haiku as fallback · Google Cloud · Terraform",
    },
  ],

  stats: [
    {
      value: "4",
      label: "operators in one plan",
      note: "SNCB, STIB, TEC and De Lijn, with the walking in between",
    },
    {
      value: "192 / 200",
      label: "assistant turns handled right",
      note: "everyday requests in three languages, 24 December",
    },
    {
      value: "3,072",
      label: "real trips replayed",
      note: "to check trip following against what the vehicles really did",
    },
    {
      value: "32 / 33",
      label: "reference journeys as expected",
      note: "everyday Belgian trips, from a campus bus to an intercity train",
    },
  ],

  sections: {
    brief: { number: "01", label: "The brief", title: "Small country, four networks." },
    product: { number: "02", label: "The product", title: "One sentence, then one step at a time." },
    system: { number: "03", label: "The system", title: "The shape of it." },
    decisions: { number: "04", label: "Key decisions", title: "Six calls that shaped it." },
    evaluation: { number: "05", label: "Measured", title: "Checked against real trips." },
    timeline: { number: "06", label: "Timeline", title: "Seven weeks, dated." },
    next: { number: "07", label: "Next", title: "Where it goes from here." },
  },

  brief: {
    paragraphs: [
      "Belgium is small, but its public transport is not simple. Trains are national; buses, trams and metros belong to one operator per region. There are two main languages, four apps and four sets of data feeds. Going from Flagey, in Brussels, to the opera house in Ghent takes a STIB bus, an SNCB train and a De Lijn tram, and the person making the trip thinks of “the opera”, not of stop codes.",
      "The goal was simple to say: describe the trip in a sentence, get journeys you can trust, and be told when the plan breaks.",
    ],
    constraints: [
      {
        title: "The truth comes first",
        body: "Every time, line and platform on screen comes from the trip planner or a live feed, never from the model. What cannot be checked is never shown as on time.",
      },
      {
        title: "One person, small budget",
        body: "No team, a cloud credit of $300 and about three weeks to reach a beta that other people can use.",
      },
      {
        title: "Private by default",
        body: "Location and conversations are personal data. Export, deletion and retention rules were part of the first beta, not added after it.",
      },
    ],
  },

  product: {
    lede: "Asking takes one sentence. After that, the app shows one thing at a time: the line, the platform or the stop to look for around you.",
    features: [
      {
        title: "A real conversation",
        body: "Ask for later, for the way back, or whether it is direct. If a place is ambiguous, you pick it on a small map.",
      },
      {
        title: "One instruction at a time",
        body: "Leave in 3 minutes. Go to platform 2. Get off at Gare Centrale. The map follows the trip.",
      },
      {
        title: "Live, and honest about it",
        body: "The countdown follows the vehicle itself, and a line under it says whether the time is live or only scheduled.",
      },
      {
        title: "Put your phone away",
        body: "It buzzes before your stop, and warns you when a delay, a strike or a tight connection changes the plan, with another way to get there.",
      },
      {
        title: "The everyday parts",
        body: "Saved places, habits remembered only if you agree, an indicative price, a widget and Siri.",
      },
    ],
    screens: [
      {
        src: "/images/mobyia/platform.webp",
        alt: "During a trip: “Go to platform 2”, in 9 minutes, live, two stops away, under a map of the station with the platform highlighted",
        caption: "At the station: the platform to look for, and the time left.",
      },
      {
        src: "/images/mobyia/lock-screen-bus-71.webp",
        alt: "Lock Screen: a countdown saying bus 71 is 9 stops away, and an alert about a tight connection that names the next bus to take",
        caption: "On the Lock Screen: where the bus is, and what to do if the connection gets tight.",
      },
    ],
    more: "The product page shows the whole trip",
  },

  system: {
    lede: "Two repositories and a few managed services. The iPhone talks only to the API. A separate worker runs the assistant and follows trips, and the trip planner sits behind its own service, which the assistant uses as a set of tools. A second model provider stands by if the first one fails.",
    figure: "Fig. 1",
    figureTitle: "One assistant turn, and trip following",
    figureNote: "Simplified.",
    steps: [
      {
        title: "Ask",
        body: "The app sends the message; the API stores it and hands the turn to the worker.",
      },
      {
        title: "Plan with tools",
        body: "The assistant calls the transit tools to find places and journeys. Times and lines come only from them.",
      },
      {
        title: "Stream back",
        body: "Journey cards reach the app as soon as they exist, before the sentence that presents them.",
      },
      {
        title: "Follow",
        body: "The trip follows the vehicle seen in the operators’ live feeds, with a notification and a Lock Screen update when something changes.",
      },
    ],
    transit:
      "The transit side is its own service: an MCP server in front of OpenTripPlanner, with a national graph built from the four operators’ open data and OpenStreetMap, rebuilt every week from the latest timetables.",
  },

  decisions: [
    {
      title: "An agent, chosen by a benchmark.",
      body: "My first agent was slow, so I replaced it with a fast, fixed pipeline. The beta showed the other side: the pipeline only understood the phrasings it was built for. Instead of arguing, I ran a pipeline, a hybrid and a tool-calling agent through the same conversations.",
      result: "The agent came first and runs in production, with the pipeline as automatic fallback.",
    },
    {
      title: "Follow the vehicle, not the clock.",
      body: "The first version counted down from the timetable, whatever the bus was doing. Now the vehicle seen by its operator decides, late or early. The four operators publish very different things, so each one is read in its own way, and the timetable is only the last resort.",
      result: "A live vehicle a few minutes before boarding on over 90 % of replayed trips, on all four networks.",
    },
    {
      title: "One screen, one thing to look for.",
      body: "The app used to show everything it knew. In December I redesigned it around what you need right now, in the street or on the platform: a line number, a platform, the name of a stop. Details stay one tap away.",
      result: "A new design from sign-in to the Lock Screen, in light and dark mode.",
    },
    {
      title: "Finding the right place is half the product.",
      body: "“Gent”, “Brussel-Zuid”, a stop name shared by several towns, a typo. The search now covers every stop in the country in three languages, and the app asks only when there is a real doubt.",
      result: "On 577 hand-written place names, the right stop without a question went from 50 % to 96 %.",
    },
    {
      title: "Private by design.",
      body: "The app asks for consent before the first message goes to an AI provider, and names the providers. During a trip, the phone’s own position is used on the phone only. The assistant remembers a habit once you accept it, fact by fact.",
      result: "Data export, deletion and retention rules have been there since the first beta.",
    },
    {
      title: "Production, reproducible from the repository.",
      body: "Google Cloud, described in Terraform and deployed by CI from a version tag, with no keys stored in GitHub. Alerts, crash reporting, per-account limits and a daily model budget were in place before the first tester.",
      result: "A release is one tag. Changing the model provider is one line of configuration.",
    },
  ],

  labels: {
    result: "Result",
  },

  evaluation: {
    lede: "On the morning of 23 December I recorded the live feeds of the four operators, then replayed 3,072 real trips through the old and the new trip following, and compared both with what the vehicles had really done.",
    columns: ["Before → after", "TEC", "De Lijn", "STIB", "SNCB"],
    rows: [
      ["Vehicle seen live, 2 to 5 min before boarding", "0 → 91 %", "9 → 94 %", "0 → 99 %", "77 → 100 %"],
      ["“On board” shown over 30 s too early", "25 → 2 %", "22 → 2 %", "36 → 6 %", "12 → 2 %"],
      ["Trips replayed", "1,209", "1,500", "117", "246"],
    ],
    tableCaption: "Trip following before and after, 23 December 2026",
    caption: "Recorded from 7:00 to 7:40 on a school-holiday Wednesday. A school-day rush hour is still to be measured.",
    reading:
      "The assistant gets the same treatment. Its test set is 74 everyday conversations in three languages, graded on what the person actually receives: the right journeys, true times, the right language, and a question only when one is needed. On 24 December it got 192 of 200 turns right, with a median answer time of about four seconds.",
  },

  timeline: [
    { date: "8 Nov", text: "First national trip-planner graph, built from the operators’ open data." },
    { date: "20 Nov", text: "Trip following, notifications and Live Activities, tested on an iPhone." },
    { date: "27–28 Nov", text: "TestFlight beta open, then v1.0.0 deployed from a tag." },
    { date: "2 Dec", text: "Dutch and English. The tool-calling agent wins the benchmark and goes to production." },
    { date: "12 Dec", text: "Disruption alerts, widget, Siri and indicative prices. MVP acceptance passed." },
    { date: "22 Dec", text: "The new design, across the whole app." },
    { date: "23–24 Dec", text: "Trip following based on the real vehicle. A new place search and a stricter test set for the assistant." },
    { date: "25 Dec", text: "New product page, built around one trip from Brussels to Ghent." },
    { date: "28 Dec", text: "Submitted to the App Store." },
  ],

  timelineNote: "All dates 2026.",

  next: [
    "Open the app to everyone, in all three languages.",
    "Bring live delays into the journey search itself, not only into the trip.",
    "Measure trip following again on a school-day rush hour, when delays grow instead of melting away.",
  ],

  closing: {
    title: "Want the long version?",
    body: "The code is private, but I am happy to walk you through the decisions and the trade-offs in a call.",
    product: "See Mobyia",
    contact: "Write to me",
  },
} as const;
