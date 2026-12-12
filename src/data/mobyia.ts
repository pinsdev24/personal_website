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
      "How I built Mobyia end to end: an iOS assistant for Belgian public transport in French, Dutch and English, with an LLM agent chosen by benchmark, a national trip planner, real-time trip following with disruption alerts, a widget and Siri, and a production setup on Google Cloud.",
  },
  folio: "Case study · No. 01",
  back: "All work",

  hero: {
    kicker: "Mobyia · iOS app and cloud backend",
    titleStart: "Belgian public transport,",
    titleEmphasis: "in one sentence.",
    lede: "Mobyia is an iPhone assistant for getting around Belgium by train, tram, bus and metro. You type “Atomium” or “arrive in Liège before 9”, in French, Dutch or English. It finds the places, plans across all four operators, checks the result against live data and follows the trip until you arrive, with a warning if a delay, a strike or works get in the way.",
    note: "I owned it end to end, autonomously: product, iOS app, backend, transit data and infrastructure.",
    cta: { label: "Visit the product page", href: productUrl },
    skip: "Skip to the key decisions",
    image: {
      src: "/images/mobyia/home.webp",
      alt: "Mobyia home screen: the question “Where would you like to go today?”, shortcuts for home, work and school, three example requests and a message field that says it starts from your location, leaving now",
    },
  },

  meta: [
    { label: "Role", value: "End to end: product, design, iOS, backend, data, infrastructure" },
    { label: "When", value: "November to December 2026, three weeks to v1.0" },
    { label: "Status", value: "MVP acceptance passed; TestFlight beta in French, Dutch and English; App Store submission next" },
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
      value: "3",
      label: "languages",
      note: "French, Dutch and English, from the screens to the notifications",
    },
    {
      value: "124 / 138",
      label: "conversation turns handled right",
      note: "by the production agent, against 93 for the first pipeline",
    },
    {
      value: "93.9 %",
      label: "places found in the top three",
      note: "on 409 French and Dutch queries, up from 60.4 %",
    },
    {
      value: "≤ 45 s",
      label: "from a live change to the alert",
      note: "worst case over replayed disruption scenarios",
    },
    {
      value: "32 / 33",
      label: "real trips planned as expected",
      note: "on a replay bench of everyday Belgian journeys, up from 28",
    },
  ],

  sections: {
    brief: { number: "01", label: "The brief", title: "Small country, four networks." },
    product: { number: "02", label: "The product", title: "Ask, compare, follow." },
    system: { number: "03", label: "The system", title: "The shape of it." },
    decisions: { number: "04", label: "Key decisions", title: "Eight calls that shaped it." },
    evaluation: { number: "05", label: "Measured", title: "Choosing the architecture on evidence." },
    timeline: { number: "06", label: "Timeline", title: "Five weeks, dated." },
    next: { number: "07", label: "Next", title: "Where it goes from here." },
  },

  brief: {
    paragraphs: [
      "Belgium is small, but its public transport is not simple. Trains are national; buses, trams and metros belong to one operator per region. There are two main languages, four apps and four sets of data feeds. A trip from a street near Mons to a campus in Charleroi can mix a TEC bus and an SNCB train, and the person planning it thinks in places such as “the station” or “my school”, not in stop codes.",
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

  screens: {
    note: "Screens from the current TestFlight build, shown in English. The app also runs in French and Dutch.",
    items: [
      {
        src: "/images/mobyia/conversation.webp",
        alt: "Conversation: the request “Brussels midi to Porte de Namur”, a short answer and journey cards with times, lines, walking and an indicative price",
        caption: "One sentence in, journeys out. Each card says which times are scheduled and which are live.",
      },
      {
        src: "/images/mobyia/journey.webp",
        alt: "Your journey: departure, arrival and duration, a map of the route, the first step with its platform and delay, and a Follow this journey button",
        caption: "Your journey on one page. Follow it with a single tap.",
      },
      {
        src: "/images/mobyia/steps-fare.webp",
        alt: "Journey steps with a bus, stops and walking directions, followed by an indicative price of about 2.70 euros with a Brupass ticket",
        caption: "Every step, platform and stop, with an indicative price clearly labelled as one.",
      },
      {
        src: "/images/mobyia/lock-screen.webp",
        alt: "Lock screen with a Mobyia Live Activity: the connection to bus 71 is missed and an alternative is proposed",
        caption: "Followed trips stay on the Lock Screen. A missed connection comes with an alternative.",
      },
      {
        src: "/images/mobyia/departures.webp",
        alt: "Next departures from Bruxelles-Midi: trains with their destination, platform and minutes to departure",
        caption: "Next departures from any stop, train, tram, bus or metro.",
      },
      {
        src: "/images/mobyia/suggestions.webp",
        alt: "Journey cards followed by suggestions: later departures, choose another time, less walking and the return journey",
        caption: "The next question is one tap away: later, less walking, or the way back.",
      },
    ],
    featuresTitle: "What it does",
    features: [
      {
        title: "Your language",
        body: "French, Dutch or English, in the app, the answers and the alerts. The assistant replies in the language you write in.",
      },
      {
        title: "A real conversation",
        body: "Ask a follow-up about a line or a departure, say thanks, change your mind. The assistant answers the question asked.",
      },
      {
        title: "Next steps, one tap away",
        body: "Under each answer: later departures, the return trip, less walking. A chosen time is confirmed before anything is sent.",
      },
      {
        title: "Saved places",
        body: "Home, work and school, understood whatever language they were saved in.",
      },
      {
        title: "Memory, by consent",
        body: "“My usual train” works once you have agreed to remember it. Every fact can be edited, paused or deleted.",
      },
      {
        title: "Four real choices",
        body: "Up to four options, different trains first. Late at night, the first journeys of the morning instead of “nothing found”.",
      },
      {
        title: "Told when it changes",
        body: "Delays, cancellations, platform changes and missed connections, with an alternative, and strikes, works or detours announced on the lines you follow.",
      },
      {
        title: "An indicative price",
        body: "A full-fare estimate for each option, across the four operators, always marked as an estimate.",
      },
      {
        title: "Widget and Siri",
        body: "Your next journey on the Home Screen. Ask Siri for your next train, or to get you home, to work or to school.",
      },
    ],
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
        body: "Followed trips are checked against live data and service alerts, with a notification and a Lock Screen update when something changes.",
      },
    ],
    transit:
      "The transit side is its own service: an MCP server in front of OpenTripPlanner, with a national graph built from the four operators’ open data and OpenStreetMap, rebuilt every week from the latest timetables.",
  },

  decisions: [
    {
      title: "An agent, chosen by a benchmark.",
      body: "The first version was an agent that picked its own tools, and it was slow, so I replaced it with a fast, fixed pipeline. The beta showed the other side: the pipeline only understood the phrasings it was built for. Instead of arguing, I measured the pipeline, a tool-calling agent and a hybrid on the same multi-turn conversations.",
      result: "The agent won clearly. It runs in production behind a switch, with the pipeline as automatic fallback.",
    },
    {
      title: "Journeys judged on real trips.",
      body: "An audit in December compared Mobyia’s answers with everyday trips, from a campus bus to an intercity train. I turned those trips into a free replay bench against the production planner, and every routing change now goes through it.",
      result: "32 of 33 trips planned as expected, up from 28. Four options with distinct trains, a morning search at night, and a planner rebuilt every week.",
    },
    {
      title: "Finding the right place is the real product.",
      body: "“Gent”, “Brussel-Zuid”, a school’s acronym, a typo. I built a reference set of 409 French and Dutch queries with their expected location, and a resolver that brings stops, addresses and points of interest together. When it is not sure, the app asks instead of guessing.",
      result: "93.9 % of the reference set in the top three, up from 60.4 %.",
    },
    {
      title: "Real time, measured before it was promised.",
      body: "Before building alerts, I measured what the operators’ live feeds actually publish. Coverage was lower than expected and uneven between operators, so alerts cover what is reliable, and the app says plainly when live data is not available yet.",
      result: "On replayed scenarios (a delay, a platform change, a missed connection, a cancellation) the alert went out within 45 s.",
    },
    {
      title: "Production, reproducible from the repository.",
      body: "Google Cloud, described in Terraform and deployed by CI from a version tag, with no keys stored in GitHub. Alerts, a dashboard, crash reporting, per-account limits, a daily model budget and App Check were in place before the first tester.",
      result: "A release is one tag. Changing the assistant’s architecture or its model provider is one line of configuration.",
    },
    {
      title: "An honest price, or none.",
      body: "There is no open fare service for Belgian transport. Rather than leave the question unanswered or pretend to sell a ticket, each option shows an estimate built from the operators’ public price lists, and says so.",
      result: "An indicative full fare on each journey, with the price list it comes from and what could make it cheaper.",
    },
    {
      title: "Private by design.",
      body: "Logs carry no message, place or email address. Positions are erased after a day. The assistant remembers a habit only once you accept it, fact by fact, and memory can be switched off.",
      result: "Data export, deletion, retention rules and a public privacy policy shipped with the beta.",
    },
    {
      title: "Three languages, one assistant.",
      body: "Flanders and De Lijn needed Dutch before the beta could open further. The interface, the assistant, its suggestions and the notifications now speak French, Dutch and English, and the App Store listing follows.",
      result: "Shipped in one build, with the French experience unchanged. The product page followed in all three languages.",
    },
  ],

  labels: {
    result: "Result",
  },

  evaluation: {
    lede: "The assistant’s architecture was picked by a benchmark, not a hunch. The same 32 multi-turn conversations, including the phrasings that tripped up the beta, went three times through each candidate, scored turn by turn.",
    columns: ["", "Pipeline", "Hybrid", "Agent (production)"],
    rows: [
      ["Turns handled right", "93 / 138", "110 / 138", "124 / 138"],
      ["Latency, median", "3.5 s", "5.6 s", "4.4 s"],
      ["Latency, p95", "6.4 s", "14.5 s", "7.2 s"],
    ],
    tableCaption: "Assistant architecture benchmark, 2 December 2026",
    caption: "Three passes with GPT-6 Luna, 2 December 2026. No candidate invented a time or a line.",
    reading:
      "The agent understood more of what people actually type, for a second more at the median and twice the model cost of the pipeline, still $0.32 per 1,000 turns. The model was chosen the same way earlier: GPT-6 Luna against Claude Haiku 5.5 on understanding, answer checks, a blind judge and cost. Luna stayed.",
  },

  timeline: [
    { date: "8 Nov", text: "Public data sources probed; first national trip-planner graph built in the cloud." },
    { date: "13 Nov", text: "Accounts, saved conversations and a first agent, tested end to end." },
    { date: "15 Nov", text: "Everything measured. A faster assistant and a far better place search." },
    { date: "18 Nov", text: "Always-on trip planner and first production deployment." },
    { date: "20 Nov", text: "Trip following, push notifications and Live Activities, tested on an iPhone." },
    { date: "24–25 Nov", text: "Backups, usage limits, App Check, GDPR basics." },
    { date: "27 Nov", text: "TestFlight beta open. Alerts, Terraform and CI." },
    { date: "28 Nov", text: "v1.0.0 deployed from a tag. Assistant memory." },
    { date: "30 Nov", text: "App Store listing and product page." },
    { date: "1–2 Dec", text: "A more natural conversation and suggestions under each answer. Dutch and English." },
    { date: "2 Dec", text: "Three architectures benchmarked; the tool agent goes to production." },
    { date: "5 Dec", text: "GPT-6 Luna first, Claude Haiku as automatic fallback." },
    { date: "11 Dec", text: "Audit of code, security and journeys. Four distinct options, a morning search at night, a weekly planner rebuild." },
    { date: "12 Dec", text: "Disruption alerts, widget and Siri, indicative prices, iOS 18 support. MVP acceptance passed." },
  ],

  timelineNote: "All dates 2026.",

  next: [
    "Submit to the App Store, then open the beta wider in all three languages.",
    "Bring live delays into the search itself, not only into checks and alerts.",
    "Close the gap from 93.9 % to 99 % on places, starting with acronyms and campuses.",
    "Keep refining trip following with what beta testers report.",
  ],

  closing: {
    title: "Want the long version?",
    body: "The code is private, but I am happy to walk you through the decisions and the trade-offs in a call.",
    product: "See Mobyia",
    contact: "Write to me",
  },
} as const;
