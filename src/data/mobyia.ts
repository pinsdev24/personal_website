/**
 * ──────────────────────────────────────────────────────────────────────────
 *  Mobyia case study (/mobyia). All copy for the page lives here.
 *
 *  Every figure is taken from the project's own records (plans, audits,
 *  benchmarks and evaluation results in the mobyia and transit-be-mcp
 *  repositories, November 2026). Keep it that way: if a number changes,
 *  change it at the source first.
 * ──────────────────────────────────────────────────────────────────────────
 */

export const productUrl = "https://mobyia.prestilienpindoh.me";

export const caseStudy = {
  seo: {
    title: "Mobyia, a case study",
    description:
      "How I built Mobyia end to end: an iOS assistant for Belgian public transport, with an LLM pipeline, a national trip planner, real-time trip following and a production setup on Google Cloud.",
  },
  folio: "Case study · No. 01",
  back: "All work",

  hero: {
    kicker: "Mobyia · iOS app and cloud backend",
    titleStart: "Belgian public transport,",
    titleEmphasis: "in one sentence.",
    lede: "Mobyia is an iPhone assistant for getting around Belgium by train, tram, bus and metro. You type “Atomium” or “arrive in Liège before 9”. It finds the places, plans across all four operators, checks the result against live data and follows the trip until you arrive.",
    note: "I owned it end to end, autonomously: product, iOS app, backend, transit data and infrastructure.",
    cta: { label: "Visit the product page", href: productUrl },
    image: {
      src: "/images/mobyia/home.webp",
      alt: "Mobyia home screen: the question “Où veux-tu aller aujourd’hui ?”, shortcuts for home, work and school, three example requests, next departures and a message field that says it starts from your position, leaving now",
    },
  },

  meta: [
    { label: "Role", value: "End to end: product, design, iOS, backend, data, infrastructure" },
    { label: "When", value: "November 2026, three weeks to v1.0" },
    { label: "Status", value: "Internal TestFlight beta, App Store listing in preparation" },
    {
      label: "Stack",
      value:
        "SwiftUI (iOS 26) · TypeScript on Node 24 · PostgreSQL · OpenTripPlanner · MCP · GPT-6 Luna · Google Cloud · Terraform",
    },
  ],

  stats: [
    {
      value: "4",
      label: "operators in one plan",
      note: "SNCB, STIB, TEC and De Lijn, with the walking in between",
    },
    {
      value: "2",
      label: "model calls per request",
      note: "down from up to nine decisions in the first agent",
    },
    {
      value: "93.9 %",
      label: "places found in the top three",
      note: "on 409 French and Dutch queries, up from 60.4 %",
    },
    {
      value: "≤ 45 s",
      label: "from a live change to the alert",
      note: "worst case over the deterministic scenarios",
    },
    {
      value: "$0.15",
      label: "per 1,000 assistant turns",
      note: "measured model cost",
    },
    {
      value: "14",
      label: "alert policies",
      note: "defined in code and applied at every release",
    },
  ],

  sections: {
    brief: { number: "01", label: "The brief", title: "Small country, four networks." },
    product: { number: "02", label: "The product", title: "Ask, compare, follow." },
    system: { number: "03", label: "The system", title: "What happens after you hit send." },
    decisions: { number: "04", label: "Hard parts", title: "Six problems worth the time." },
    evaluation: { number: "05", label: "Measured", title: "Choosing a model on evidence." },
    errata: { number: "06", label: "Errata", title: "What I got wrong, and what changed." },
    timeline: { number: "07", label: "Timeline", title: "Three weeks, dated." },
    next: { number: "08", label: "Next", title: "Where it goes from here." },
  },

  brief: {
    paragraphs: [
      "Belgium is small, but its public transport is not simple. Trains are national; buses, trams and metros belong to one operator per region. There are two main languages, four apps and four sets of data feeds. A trip from a street near Mons to a campus in Charleroi can mix a TEC bus and an SNCB train, and the person planning it thinks in places such as “the station” or “my school”, not in stop codes.",
      "The goal was simple to say: describe the trip in a sentence, get journeys you can trust, and be told when the plan breaks.",
    ],
    constraints: [
      {
        title: "The truth comes first",
        body: "Every time, line and platform on screen comes from the trip planner or a live feed, never from the model. A segment that cannot be checked is never shown as on time.",
      },
      {
        title: "One person, small budget",
        body: "No team, a cloud credit of $300 and about three weeks to reach a beta that other people can use.",
      },
      {
        title: "Private by default",
        body: "Location and conversations are personal data. The first beta needed export, deletion and retention rules, and logs with no personal content.",
      },
    ],
  },

  screens: {
    note: "Screens from the TestFlight build. French is the launch language.",
    items: [
      {
        src: "/images/mobyia/home.webp",
        alt: "Home screen with shortcuts, example requests and next departures",
        caption: "Home. The default is stated, not hidden: from your position, leaving now.",
      },
      {
        src: "/images/mobyia/conversation.webp",
        alt: "Conversation: the request “Etterbeek · Gare SNCB” and two journey cards with times, lines and walking",
        caption: "One sentence in, journeys out. The answer says which times are scheduled and which are live.",
      },
      {
        src: "/images/mobyia/journey-map.webp",
        alt: "Journey detail with departure, arrival, duration and a map of the route",
        caption: "Journey detail, with the route traced segment by segment on a map.",
      },
      {
        src: "/images/mobyia/journey-steps.webp",
        alt: "Step-by-step timeline of a journey with a bus, a train, platforms and walking",
        caption: "Every step, platform and the next departures from each boarding stop.",
      },
      {
        src: "/images/mobyia/follow.webp",
        alt: "Follow this trip screen with the alert switch and the status of each segment",
        caption: "Follow this trip: the server checks it against live data until arrival.",
      },
      {
        src: "/images/mobyia/onboarding.webp",
        alt: "Onboarding screen: “Ton trajet, en une phrase.” with three promises",
        caption: "Onboarding: the promise, in one screen.",
      },
    ],
  },

  system: {
    lede: "Two repositories and five moving parts. The iPhone talks only to the API. The worker does the slow work. PostgreSQL is both the queue and the source of truth, and the trip planner lives behind its own MCP server.",
    figure: "Fig. 1",
    figureTitle: "One assistant turn, and the minute tick",
    figureNote: "Simplified. The numbers match the steps below.",
    steps: [
      {
        title: "Queue the turn",
        body: "The API writes the message and a queued run in one transaction, then creates a Cloud Tasks task that carries only the run’s id.",
      },
      {
        title: "Understand, resolve, plan, write",
        body: "The worker asks the model what changed, resolves places in parallel, plans through the MCP and checks each option against live feeds within a 3-second budget. The model then writes the answer from verified results only.",
      },
      {
        title: "Stream it back",
        body: "Journey cards reach the app over server-sent events as soon as they exist, before the wording. PostgreSQL LISTEN/NOTIFY wakes the API, so the app never polls.",
      },
      {
        title: "Tick every minute",
        body: "Cloud Scheduler calls the worker each minute to follow trips, send push notifications and Live Activity updates, and pick up any turn a lost task left behind.",
      },
    ],
    transit:
      "The transit side is its own service: a TypeScript MCP server with six tools in front of OpenTripPlanner 2.10. Its national graph is built from the four operators’ GTFS and OpenStreetMap on Cloud Run Jobs (11 min 21 s, 769 MB), renewed automatically before the timetables expire, and switched blue/green with a rollback.",
  },

  decisions: [
    {
      title: "I made the agent do less.",
      problem:
        "The first version was a LangGraph agent that chose its own tools. A simple request took four or five model decisions, sometimes nine. On a local benchmark it took 7.7 s at the median and 13.3 s at p95 from send to journeys, and the model was about 80 % of that time.",
      action:
        "I replaced it with a two-call pipeline. The model reads the message and returns the changes in a strict schema: places and their type, time expressions, depart or arrive, modes. The server does the deterministic work: defaults (your position, now, to the second), parallel place resolution with a confidence score, then planning. The model writes the reply from verified results, and the text is checked before it is published: no figure that is not in the data, three sentences at most, never a cancelled option. LangChain and LangGraph went; the OpenAI Responses API sits behind an interface so another provider can plug in.",
      result: "5.1 s at the median and 6.9 s at p95 from send to reply on a comparable local benchmark, with model time per turn down from 5.3 s to 3.0 s.",
      tradeoff:
        "A pipeline only understands the phrasings it was built for: “reverse it” or “this weekend” failed in the beta audit. A tool-calling agent was priced at $2 to $4 per 1,000 turns and 8 to 15 s, against $0.15 and a 4.4 s median measured in production. An offline comparison of pipeline, agent and hybrid on real beta turns will settle it.",
    },
    {
      title: "Finding the right place is the real product.",
      problem:
        "“Gent”, “Brussel-Zuid”, a school’s acronym, a typo. I built a reference set of 409 queries, 252 in French and 157 in Dutch, each with its expected location. The first resolver put the right place in the top three 60.4 % of the time, found nothing for 32.8 % of queries and handled no typos at all.",
      action:
        "A stop index in PostgreSQL with trigram matching and accent folding, built from the operators’ GTFS: French and Dutch names, ranked by distance and by how many vehicles serve the stop, 34,394 grouped stops. It is re-imported after every planner update, so the assistant cannot suggest a stop the planner does not know. Addresses come from the national IGN service and points of interest from Apple Maps, merged into one candidate format with type, municipality and confidence. Below a threshold, the app asks.",
      result: "93.9 % of the reference set in the top three, up from 60.4 %.",
      tradeoff:
        "The target was 99 %, and I am not there: acronyms, typos in street names and campuses with several sites remain. One guardrail holds throughout: a place the model did not read in the message is ignored.",
    },
    {
      title: "Real time, measured before it was promised.",
      problem:
        "In testing, a bus then train trip came back “not verified” on both legs. Before building alerts, I measured: 18 intercity trips at rush hour, 73 segments, checked against the live feeds. SNCB: 10 % verifiable. TEC: none. De Lijn: 3 of 7.",
      action:
        "The numbers explained themselves. The planner’s SNCB trip ids carried a suffix the live feed did not; matching without it, then by boarding station and scheduled time, doubled SNCB coverage to 21 %. Most of the rest is not a bug: SNCB publishes a train only once it has left its first station. The platform, though, is in the stop id for 95 % of passages and is published before departure, so platform changes can be caught early. TEC and De Lijn often list a trip with no times, and STIB has no trip-update feed at all.",
      result:
        "A trip missing from the feed is never shown as on time; the app says live data arrives once the train departs. Alerts cover what the feeds publish reliably: delays and cancellations once moving, SNCB platform changes and broken connections. On replayed scenarios (a platform change, a 12-minute delay, a missed connection, a train cancelled 12 minutes before departure) the notification went out within 45 s at worst.",
      tradeoff:
        "Following runs on the server: every 15 minutes, then every 5, then every minute from 15 minutes before you leave. Each event is reported once, with an alternative computed from where you can actually catch it. Push goes straight to APNs over HTTP/2, and the Live Activity on the lock screen is updated only by the server.",
    },
    {
      title: "Split the worker, keep the database as the queue.",
      problem:
        "The API, the conversation worker and trip following shared one process. That meant an instance running around the clock, about $50 a month, and one failure taking everything down with it.",
      action:
        "The API now runs alone and scales to zero. Each turn becomes a Cloud Tasks task that carries only an id; the worker, reachable only with a Google-signed token, drains the queue from PostgreSQL with FOR UPDATE SKIP LOCKED, so a duplicate or late task finds nothing to do. A tick every minute follows trips, closes expired leases and resumes forgotten turns; it can hold for up to 50 s to run a check that falls due before the next tick, which keeps the one-minute rhythm before departure.",
      result:
        "Backend cost projected at $10 to $20 a month instead of about $50, and the API no longer goes down with the worker. Rolling back is one environment variable on the same image.",
      tradeoff:
        "Cloud Tasks adds 0.1 to 0.2 s per turn, and the first request after a quiet night waits 1 to 3 s for a cold start. Both show up in the logs, and a warm instance is one setting away.",
    },
    {
      title: "Production, reproducible from the repository.",
      problem:
        "Before the beta, the cloud had been set up by hand, had no database backups and no alerts outside the trip planner, and anyone with a Firebase token could call the API.",
      action:
        "Terraform in three roots: a foundation applied by hand (database, accounts, secrets without their values, identity federation, budget), production applied by GitHub Actions on a version tag, and a staging environment ready but switched off. The live setup was imported, not recreated, and the database and secrets are protected from deletion. GitHub holds no keys, and the deploy account can neither read a secret nor grant a role. Logs are JSON with no message text, place, coordinate or email; 13 log-based metrics feed 14 alert policies and a 17-chart dashboard. Crashlytics and MetricKit cover the app; Langfuse traces in the EU carry only timings and token counts.",
      result:
        "Per-account limits (30 assistant messages an hour, 200 a day) answer 429 with a readable reason. A daily model budget degrades gracefully: at $5 journeys come without the written sentence, at $7.50 the assistant pauses until midnight while followed trips are still watched. App Check with App Attest rejects requests that do not come from the real app.",
      tradeoff:
        "GDPR was part of the beta, not after it: data export, deletion with a nightly purge, positions erased after 24 hours, inactive conversations after a year, a record of processing and a public privacy policy.",
    },
    {
      title: "Memory, only with consent.",
      problem:
        "“My usual train” or “to the office” only make sense if the assistant remembers something about you. A model that saves facts on its own initiative is not something I wanted to ship.",
      action:
        "A fact is a short sentence you wrote or accepted, at most 20 of them, 200 characters each. When a message states a habit, the reply carries a “Remember this?” card, and nothing is saved until you tap it. The model reads facts only to understand the message, never proposes anything about health, religion, opinions, origin, finances or other people, and the answer says when it used your memory.",
      result:
        "Facts can be paused, edited and deleted in the settings, are included in the export and disappear with the account. The legal basis is consent, fact by fact.",
      tradeoff:
        "Eleven memory cases were added to the model evaluation, so a change to the prompts that breaks memory shows up before it ships.",
    },
  ],

  labels: {
    problem: "Problem",
    action: "What I did",
    result: "Result",
    tradeoff: "Trade-off",
  },

  evaluation: {
    lede: "The production model is chosen by a benchmark, not a hunch. The same 40 understanding cases and 16 sets of journeys go to each candidate three times. Every written answer must pass the production checks, and Claude Opus 5.5 judges Luna against each rival blind.",
    columns: ["", "GPT-6 Luna (production)", "Claude Haiku 5.5"],
    rows: [
      ["Understanding correct", "96.7 % (116 / 120)", "100 % (120 / 120)"],
      ["Written answers passing checks", "100 %", "97.9 %"],
      ["Blind judge, Haiku vs Luna", "—", "8 – 8"],
      ["Understanding latency, median / p95", "1.39 s / 2.09 s", "1.38 s / 1.95 s"],
      ["Input tokens to understand", "1,521", "3,342"],
      ["Cost per 1,000 turns", "$0.15", "$0.22"],
    ],
    caption: "Run of 21 November 2026, Haiku without extended thinking. With light thinking, Haiku scored 96.7 % on understanding and won the judge 10 to 6.",
    reading:
      "Haiku understood slightly better and held its own with the judge; Luna passed every drafting check, cost less, and did not describe a skipped stop as a cancelled train, which Haiku did. Luna stayed. A re-run on 28 November with the memory cases confirmed the choice. Sixteen journey sets are few: two or three verdicts either way are noise.",
  },

  errata: [
    {
      title: "I called a test a validation.",
      body: "An early test with two explicit stations was presented as proof that the flow worked. My own conversations then failed: twelve requests across three conversations were marked “completed”, and only one conversation showed a journey. Since then, success means a verified journey or a question that moves you forward, and those conversations became regression tests.",
    },
    {
      title: "A 95 MB database on 8 CPUs and 64 GB.",
      body: "The trial database instance was a high-end tier that did not even allow backups. I moved to a small instance with daily backups and point-in-time recovery, compared row counts table by table, and proved a restore on a scratch instance. About $25 to $30 a month.",
    },
    {
      title: "Replies that contradicted themselves.",
      body: "The audit of the first 60 production turns found all 60 completed, but in 22 of 36 replies a closing sentence praised a different option than the one recommended. Reading real answers, not just pass rates, is now part of the routine; the fix is queued with seven others.",
    },
    {
      title: "Security that logged people out.",
      body: "Enforcing App Check returned 401, which the app treats as an expired session. It now returns a distinct 403. App Attest also refused every attestation in its development mode; it has to run in production mode, even for builds installed from Xcode.",
    },
  ],

  timeline: [
    { date: "8 Nov", text: "Public data sources probed; first national trip-planner graph built in the cloud." },
    { date: "13 Nov", text: "Accounts, saved conversations and a first agent, tested end to end on a simulator." },
    { date: "15 Nov", text: "Everything measured. Two-call pipeline; place resolver from 60 % to 94 % in the top three." },
    { date: "18 Nov", text: "Always-on trip planner with blue/green switch; first production deployment." },
    { date: "19 Nov", text: "Onboarding, new brand, platforms and route maps." },
    { date: "20 Nov", text: "Trip following, push notifications and Live Activities, tested on an iPhone." },
    { date: "21 Nov", text: "Audit of the first production data before inviting anyone." },
    { date: "24–25 Nov", text: "Backups and a right-sized database, usage limits, App Check, GDPR basics." },
    { date: "27 Nov", text: "TestFlight beta open. Alerts, separate worker, Terraform and CI." },
    { date: "28 Nov", text: "v1.0.0 deployed from a tag. Assistant memory." },
    { date: "30 Nov", text: "App Store listing and product page." },
  ],

  next: [
    "Compare the pipeline with a tool-calling agent and a hybrid on real beta turns, then pick the architecture on the numbers.",
    "Dutch, before opening beyond the first testers: Flanders and De Lijn need it.",
    "Close the gap from 93.9 % to 99 % on places, starting with acronyms and campuses.",
    "Two warm trip-planner instances for a wider test, and a second look at live sources that publish trains before they leave.",
  ],

  closing: {
    title: "Want the long version?",
    body: "The code is private, but I am happy to walk you through it: the pipeline, the real-time matching or the Terraform.",
    product: "See Mobyia",
    contact: "Write to me",
  },
} as const;
