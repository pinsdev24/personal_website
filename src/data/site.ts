/**
 * ──────────────────────────────────────────────────────────────────────────
 *  EVERYTHING EDITABLE LIVES IN THIS FILE.
 *
 *  Copy, links, dates, images and certificates for every section. Photos live
 *  in `public/images/`; point an `image.src` at a file there to show it.
 * ──────────────────────────────────────────────────────────────────────────
 */

export type ImageSlot = {
  /** Public path of the image, e.g. "/images/journey/valide.jpg". */
  src: string;
  /** Describes the picture for screen readers. */
  alt: string;
  /** Short caption printed under the picture. */
  caption: string;
  /** CSS object-position used when the photo is cropped to fit, e.g. "50% 20%". */
  position?: string;
  /** "contain" shows the whole picture (diagrams) instead of cropping it. */
  fit?: "contain";
};

export const profile = {
  name: "Prestilien Pindoh",
  shortName: "Prestilien",
  role: "AI & software engineer",
  location: "Belgium",
  /** One line a recruiter reads first: what you are open to. */
  availability: "Open to full-time roles · Based in Belgium",
  /**
   * Public path of the CV, e.g. "/cv/prestilien-pindoh-cv.pdf" (file in `public/cv/`).
   * Leave null until the PDF is ready: every "Download CV" button stays hidden.
   */
  cv: null as string | null,
  email: "prestilienpindoh@outlook.com",
  siteUrl: "https://prestilienpindoh.me",
  portrait: {
    src: "/images/profile_image.jpg",
    alt: "Portrait of Prestilien Pindoh",
  },
  links: [
    { label: "GitHub", href: "https://github.com/pinsdev24" },
    {
      label: "LinkedIn",
      href: "https://www.linkedin.com/in/prestilien-djionang-pindoh-a21179255",
    },
  ],
  seo: {
    title: "Prestilien Pindoh — AI & software engineer",
    description:
      "AI and software engineer based in Belgium, open to full-time roles. LLM agents, ML systems and the web and mobile apps around them, plus published research on speech for low-resource African languages.",
  },
} as const;

export const githubArchive = "https://github.com/pinsdev24?tab=repositories";

export const nav = [
  { label: "Projects", href: "/#work" },
  { label: "Experience", href: "/#experience" },
  { label: "Skills", href: "/#skills" },
  { label: "Research", href: "/#credentials" },
  { label: "About", href: "/about" },
] as const;

/** The header's call to action, always visible (mobile included). */
export const navContact = { label: "Contact", href: "/#contact" } as const;

export const hero = {
  /** The role, set large: `before` + `emphasis` (vermilion italic) + `after`. */
  headline: {
    before: "",
    emphasis: "AI",
    after: "& software engineer",
  },
  intro:
    "I build LLM agents, ML systems and the web and mobile apps around them, from the first prototype to production.",
  portraitNote: "Hi, I'm Prestilien.",
  cta: {
    primary: { label: "See my work", href: "/#work" },
    secondary: { label: "Contact me", href: "/#contact" },
    cv: "Download CV",
  },
} as const;

/** Short, checkable facts shown right under the hero. */
export const proofs = [
  {
    value: "Published research",
    label: "Springer · CRI 2023",
    href: "https://doi.org/10.1007/978-3-031-63110-8_7",
  },
  {
    value: "AWS Certified",
    label: "Developer · Associate",
    href: "https://www.credly.com/badges/a20ef315-4458-4d29-9639-112695053779/public_url",
  },
  {
    value: "iOS app, built end to end",
    label: "Mobyia · TestFlight beta",
    href: "/mobyia",
  },
  {
    value: "AI engineer intern",
    label: "Multitel · 2026",
    href: "/#experience",
  },
] as const;

/** Work history for the home page, newest first. Read like a CV. */
export const experience = {
  kicker: "Experience",
  title: "Where I have worked.",
  more: { label: "The longer story, with photos", href: "/about" },
  roles: [
    {
      period: "2026",
      role: "AI engineer intern",
      org: "Multitel",
      body: "Reinforcement learning and explainability for intelligent systems, with reproducible experiments.",
      tags: ["TorchRL", "XAI", "Python"],
    },
    {
      period: "2023 – now",
      role: "Founder & product engineer",
      org: "Afrik Delices",
      href: "https://afrikdelices.com/",
      body: "A food-tech platform for authentic African recipes, on web and mobile. I own the product direction and the engineering, including the Chef Delice AI assistant.",
      tags: ["Product", "Mobile", "AI"],
    },
    {
      period: "2023",
      role: "Full-stack developer",
      org: "Surfyn",
      body: "Web, mobile and backend features for client products, polished on the outside and dependable underneath.",
      tags: ["Web", "Mobile", "Backend"],
    },
    {
      period: "2021 – 2025",
      role: "Co-founder & CTO",
      org: "VALIDE",
      href: "https://valide-startup.vercel.app",
      body: "Set the technical direction of an education product, from the first architecture sketches to AI-assisted learning.",
      tags: ["Full-stack", "AI", "Education"],
    },
  ],
  education: {
    period: "2022 – 2023",
    role: "Master's research in computer science",
    org: "Université de Yaoundé I",
    body: "Self-supervised, multilingual speech representations for low-resource African languages. Published at CRI 2023 (Springer).",
  },
} as const;

/** Skills, grouped the way a job description groups them. */
export const skills = {
  kicker: "Skills",
  title: "What I work with.",
  groups: [
    {
      name: "AI & LLM",
      items: ["LangGraph", "Multi-agent systems", "RAG with citations", "LLM pipelines", "Human-in-the-loop"],
    },
    {
      name: "ML & research",
      items: ["Python", "TorchRL", "XGBoost", "MLflow", "Self-supervised learning", "Speech", "Explainability (XAI)"],
    },
    {
      name: "Backend & cloud",
      items: ["FastAPI", "PostgreSQL", "Docker", "CI/CD", "AWS", "Google Cloud", "Terraform"],
    },
    {
      name: "Apps & product",
      items: ["SwiftUI", "Flutter", "Next.js", "Tailwind CSS", "Mobile apps", "Product direction"],
    },
  ],
} as const;

/**
 * The thread: a saddle-stitch of thread sewn through the pages of this issue.
 * Each stop is a page the needle passes through while the visitor scrolls.
 */
export const journey = {
  kicker: "The thread",
  title: "Different chapters. One continuous thread.",
  lede: "Founding, shipping, learning, starting again. Follow the thread through the work that has shaped how I build.",
  stops: [
    {
      page: "p. 01",
      chapter: "First beginnings",
      year: "2021",
      title: "Co-founded VALIDE",
      body: "Set the technical direction of an education product, from the first architecture sketches to AI-assisted learning.",
      tag: "Co-founder & CTO",
      image: {
        src: "/images/journey/valide.jpg",
        alt: "Four members of the VALIDE team around a table, two of them wearing VALIDE t-shirts, smiling at the camera",
        caption: "The VALIDE team",
      },
    },
    {
      page: "p. 02",
      chapter: "Learning by shipping",
      year: "2023",
      title: "Shipped for other people",
      body: "Full-stack work at Surfyn: web, mobile and backend features, polished on the outside and dependable underneath.",
      tag: "Full-stack developer",
      image: {
        src: "/images/journey/building-for-others.jpg",
        alt: "Black-and-white photo of a developer wearing a beanie and headphones, seen from behind, working on two laptops under a sloping ceiling",
        caption: "Heads down, building for other people",
      },
    },
    {
      page: "p. 03",
      chapter: "Something of my own",
      year: "2023",
      title: "Started Afrik Delices",
      body: "A food-tech platform for authentic African recipes. I own the product direction and the engineering.",
      tag: "Founder, product engineer",
      image: {
        src: "/images/journey/afrik-delices-phones.png",
        alt: "Three phones showing the Afrik Delices app: the meal planner, the home feed with Ndolè Royal, and the Chef Delice assistant",
        caption: "Afrik Delices: meal planner, home and Chef Delice",
      },
    },
    {
      page: "p. 04",
      chapter: "Going deeper",
      year: "2025",
      title: "Went deep on production AI",
      body: "Agents with explicit control flow, retrieval that cites its sources, ML systems tracked from experiment to container.",
      tag: "LangGraph · RAG · MLOps",
      image: {
        src: "/images/journey/production-ai-agent-loop.png",
        alt: "Hand-drawn agent loop: a user query goes to the agent, which decides whether it needs a tool such as search, web search, a database or an API, observes the result, and loops until it gives a final answer",
        caption: "The agent loop: decide, call a tool, observe, answer",
        fit: "contain",
      },
    },
    {
      page: "p. 05",
      chapter: "New questions",
      year: "2026",
      title: "Research at Multitel",
      body: "Reinforcement learning and explainability for intelligent systems, with reproducible experiments.",
      tag: "AI engineer intern",
      image: {
        src: "/images/journey/multitel.jpg",
        alt: "Standing in front of the Multitel building, hands in pockets",
        caption: "Outside Multitel",
        position: "50% 18%",
      },
    },
  ],
} as const satisfies {
  kicker: string;
  title: string;
  lede: string;
  stops: ReadonlyArray<{
    page: string;
    chapter: string;
    year: string;
    title: string;
    body: string;
    tag: string;
    image: ImageSlot | null;
  }>;
};

/** Three illustrated "field notes" about the topics you love. */
export const fieldNotes = {
  kicker: "Field notes",
  title: "Three things I cannot stop thinking about.",
  experiment: {
    kicker: "Interactive study",
    title: "A little curiosity, in motion.",
    body: "Move the needle and watch the arm find its way. A small sketch of how geometry turns intention into movement.",
    instruction: "Move your cursor or tap the sketch. With a keyboard, focus the arm and use the arrow keys; Home resets it.",
    note: "Go on, pull the thread.",
  },
  figures: [
    {
      id: "control",
      fig: "Fig. 1",
      title: "Control theory",
      body: "Close the loop, measure the error, stay stable. The oldest good idea in engineering.",
    },
    {
      id: "rover",
      fig: "Fig. 2",
      title: "Robotics",
      body: "Where software finally has to meet gravity, noise and a floor that is not flat.",
    },
    {
      id: "rl",
      fig: "Fig. 3",
      title: "Reinforcement learning",
      body: "Try, get rewarded, try again. Learning from consequences instead of labels.",
    },
  ],
} as const;

/**
 * Research: the paper that came out of the master's thesis. Every fact here
 * is checked against the two DOIs in `links`.
 */
export const research = {
  kicker: "Research",
  label: "Published paper",
  title:
    "Self-supervised and Multilingual Learning Applied to the Wolof, Swahili and Fongbe",
  authors: "Prestilien Djionang Pindoh, Paulin Melatagia Yonta",
  venue:
    "CRI 2023, 6th Conference on Research in Computer Science · Yaoundé, December 2023",
  lede:
    "How do you teach a model what speech sounds like when there are almost no transcripts? Let it learn from raw audio first, and pool several African languages so each one helps the others.",
  /** Original French title of the master's thesis, kept verbatim. */
  thesisTitle:
    "Apprentissage multilingue et autosupervisé de la représentation de la parole pour les langues peu dotées",
  keywords: [
    "Self-supervised learning",
    "Speech representations",
    "Multilingual",
    "Low-resource languages",
  ],
  links: [
    {
      label: "Springer · CRI 2023",
      href: "https://doi.org/10.1007/978-3-031-63110-8_7",
    },
    {
      label: "ARIMA journal",
      href: "https://doi.org/10.46298/arima.13416",
    },
  ],
  /** The steps match the numbers drawn on the illustration. */
  method: {
    fig: "Fig. 4",
    title: "The method, in one picture",
    note: "Schematic. Each shape stands for one language.",
    steps: [
      {
        title: "Listen without labels",
        body: "Raw audio only: CPC, wav2vec and a bidirectional CPC learn representations without any transcripts.",
      },
      {
        title: "Pool the languages",
        body: "One encoder is trained on Wolof, Swahili and Fongbe together, using the ALFFA speech corpora.",
      },
      {
        title: "Check what it learned",
        body: "The encoder is frozen and a DeepSpeech-like recogniser is trained on top, one language at a time.",
      },
    ],
  },
  photo: {
    src: "/images/research/cri2023-presentation.jpg",
    alt: "Black-and-white photo of the author presenting at CRI'2023, with a slide about Contrastive Predictive Coding behind him",
    caption: "Presenting the paper at CRI'2023, Yaoundé",
    width: 1400,
    height: 1419,
  },
  details: [
    { label: "Year", value: "2022–2023" },
    { label: "Institution", value: "Université de Yaoundé I (UY1)" },
    { label: "Supervisor", value: "Paulin Melatagia Yonta" },
  ],
} as const;

export const certifications = {
  kicker: "Certifications",
  title: "The paperwork, framed.",
  lede: "Credentials I have earned, each one verifiable.",
  items: [
    {
      title: "AWS Certified Developer — Associate",
      issuer: "Amazon Web Services",
      href: "https://www.credly.com/badges/a20ef315-4458-4d29-9639-112695053779/public_url",
      image: "/images/aws-certified-developer-associate.png",
    },
    {
      title: "Deep Research with LangGraph",
      issuer: "LangChain Academy",
      href: "https://academy.langchain.com/certificates/pzfratlaov",
      image: "/images/langchain_academy_certificate.png",
    },
    {
      title: "Deep Agents with LangGraph",
      issuer: "LangChain Academy",
      href: "https://academy.langchain.com/certificates/fwsryt2jhm",
      image: "/images/certificate-714493365.jpg",
    },
  ],
} as const;

export type CategoryId = "ai" | "ml" | "research" | "product" | "client";

export const categories: ReadonlyArray<{ id: CategoryId; label: string }> = [
  { id: "ai", label: "AI agents" },
  { id: "ml", label: "ML & MLOps" },
  { id: "research", label: "Research" },
  { id: "product", label: "Products" },
  { id: "client", label: "Client work" },
];

export type Project = {
  slug: string;
  title: string;
  category: CategoryId;
  /** Shown as a small label above the title. */
  kind: string;
  /** One benefit-led sentence. */
  blurb: string;
  year: string;
  tags: readonly string[];
  /**
   * null = an empty, marked image slot (or the drawing named in `illustration`).
   * `position` is a CSS object-position for cropped photos; screenshots default to the top.
   */
  image: { src: string; alt: string; position?: string } | null;
  /** Original drawing shown when there is no image yet. */
  illustration?: "rl";
  links: ReadonlyArray<{ label: string; href: string }>;
};

export const projects: readonly Project[] = [
  {
    slug: "mobyia",
    title: "Mobyia",
    category: "ai",
    kind: "Case study · iOS app & cloud backend",
    blurb:
      "Belgian public transport in one sentence: an LLM pipeline, a national trip planner across four operators and real-time trip following, owned end to end up to a TestFlight beta.",
    year: "2026",
    tags: ["SwiftUI", "LLM pipeline", "OpenTripPlanner", "GTFS-RT", "Google Cloud", "Terraform"],
    image: {
      src: "/images/mobyia/mobyia-card.webp",
      alt: "Three Mobyia iPhone screens: a conversation with journey cards, the home screen and a journey with its map",
    },
    links: [
      { label: "Read the case study", href: "/mobyia" },
      { label: "Product page", href: "https://mobyia.prestilienpindoh.me" },
    ],
  },
  {
    slug: "afrik-delices",
    title: "Afrik Delices",
    category: "product",
    kind: "Founder-built product",
    blurb:
      "A culinary product connecting people with authentic African recipes across web and mobile.",
    year: "2023 →",
    tags: ["Product", "Mobile", "AI"],
    image: {
      src: "/images/projects/afrik-delices-hero.webp",
      alt: "Afrik Delices home page: \"Toute l'Afrique. À votre table.\" beside three phones showing the app",
    },
    links: [{ label: "See it live", href: "https://afrikdelices.com/" }],
  },
  {
    slug: "studenthub",
    title: "StudentHub",
    category: "ai",
    kind: "Grounded AI",
    blurb:
      "An academic assistant that answers from course material, cites its sources and turns documents into quizzes.",
    year: "2025",
    tags: ["RAG", "PDF processing", "Citations"],
    image: {
      src: "/images/projects/studenthub-chat.webp",
      alt: "StudentHub: a course's PDFs on the left and the assistant answering with a cited source on the right",
    },
    links: [
      { label: "See it live", href: "https://studenthub-frontend.vercel.app/" },
    ],
  },
  {
    slug: "mlops-fraud-detection",
    title: "MLOps Fraud Detection",
    category: "ml",
    kind: "Production ML",
    blurb:
      "An anomaly model taken beyond the notebook: tracked experiments, containerised inference, automated delivery.",
    year: "2025",
    tags: ["XGBoost", "FastAPI", "Docker", "CI/CD"],
    image: {
      src: "/images/projects/fraud-detection.webp",
      alt: "Diagram of the pipeline, from transactions to features, XGBoost, MLflow and a FastAPI service in Docker, above a score distribution with a decision threshold",
    },
    links: [
      {
        label: "Read the code",
        href: "https://github.com/pinsdev24/mlops-fraud-detection",
      },
    ],
  },
  {
    slug: "multitel-rl-xai",
    title: "Reinforcement learning & explainability",
    category: "research",
    kind: "Research internship",
    blurb:
      "Reproducible RL experiments with explainability, built with production constraints in mind.",
    year: "2026",
    tags: ["TorchRL", "XAI", "Python"],
    image: null,
    illustration: "rl",
    links: [],
  },
  {
    slug: "client-segmentation",
    title: "Client Segmentation",
    category: "ml",
    kind: "Applied ML",
    blurb:
      "An unsupervised pipeline that turns purchase behaviour into customer segments a human can actually read.",
    year: "2024",
    tags: ["Python", "PCA", "K-Means"],
    image: {
      src: "/images/clustering_client.png",
      alt: "Cluster visualisation of e-commerce customer segments",
    },
    links: [
      {
        label: "Read the code",
        href: "https://github.com/pinsdev24/client_segmentation",
      },
    ],
  },
  {
    slug: "ariadne-ai",
    title: "Ariadne AI",
    category: "ai",
    kind: "Agentic system · unfinished prototype",
    blurb:
      "A multi-agent career platform that turns a job search into a controlled workflow instead of a string of disconnected prompts. Paused before launch; the code is public.",
    year: "2025",
    tags: ["LangGraph", "Multi-agent", "Human-in-the-loop"],
    image: {
      src: "/images/projects/ariadne-missions.webp",
      alt: "Ariadne AI missions list: each job application with its match score and status",
    },
    // The demo server is shut down; the code is public.
    links: [{ label: "Read the code", href: "https://github.com/pinsdev24/career-agent" }],
  },
  {
    slug: "multilingual-speech-representations",
    title: "Speech representations for low-resource languages",
    category: "research",
    kind: "Master's research",
    blurb:
      "Self-supervised, multilingual speech representation learning for languages with little labelled data.",
    year: "2022 – 2023",
    tags: ["Self-supervised", "Speech", "Multilingual"],
    image: {
      src: "/images/research/cri2023-presentation.jpg",
      alt: "Presenting the speech representation paper at CRI'2023",
      position: "50% 35%",
    },
    links: [
      {
        label: "Springer · CRI 2023",
        href: "https://doi.org/10.1007/978-3-031-63110-8_7",
      },
      { label: "ARIMA journal", href: "https://doi.org/10.46298/arima.13416" },
    ],
  },
  {
    slug: "vente-pro",
    title: "Vente Pro",
    category: "product",
    kind: "Business software",
    blurb:
      "Sales operations software spanning APIs, relational data, object storage and automated delivery.",
    year: "2025",
    tags: ["FastAPI", "PostgreSQL", "CI/CD"],
    image: {
      src: "/images/vente-pro.png",
      alt: "Screenshot of the Vente Pro dashboard",
    },
    links: [
      { label: "See it live", href: "https://vente-pro-green.vercel.app/" },
    ],
  },
  {
    slug: "valide",
    title: "VALIDE",
    category: "product",
    kind: "EdTech platform",
    blurb:
      "An education platform pairing academic resources with AI-assisted learning.",
    year: "2021 – 2025",
    tags: ["Full-stack", "AI", "Education"],
    image: {
      src: "/images/valide_landing.png",
      alt: "Landing page of the VALIDE education platform",
    },
    links: [{ label: "See it live", href: "https://valide-startup.vercel.app" }],
  },
  {
    slug: "favero-btp",
    title: "Favero BTP",
    category: "client",
    kind: "Client delivery",
    blurb:
      "A bilingual company website with localised content, project storytelling and a direct quote flow.",
    year: "2025",
    tags: ["Next.js", "i18n", "Tailwind CSS"],
    image: {
      src: "/images/faverobtp.png",
      alt: "Hero section of the Favero BTP website",
    },
    links: [{ label: "See it live", href: "https://www.faverobtp.com" }],
  },
];

export const selected = {
  kicker: "Selected work",
  title: "Things I have built and shipped.",
  lede: "An AI product taken from idea to beta, a food-tech product I founded, and an assistant that cites its sources.",
  /** The curated tier on the home page, in display order (project slugs). Three is the sweet spot. */
  slugs: ["mobyia", "afrik-delices", "studenthub"],
  seeMore: "All projects",
} as const;

/**
 * The work page is its own darker "world": the back room of the archive.
 * Same tiers as the home page, one level deeper.
 */
export const work = {
  kicker: "Projects",
  title: "Everything I have built.",
  lede: "Agents, ML systems, research, products and client work, highlights first. Filter by type.",
  filterLabel: "Filter projects by type",
  githubTitle: "The rest is on GitHub.",
  githubBody: "Every public repository, including experiments not listed here.",
  githubCta: "Open my GitHub",
} as const;

export const contact = {
  kicker: "Contact",
  title: "Let's work together.",
  body: "I'm looking for a full-time role where AI meets product: agents, ML systems and the apps around them. Based in Belgium, open to on-site, hybrid or remote. Email is the fastest way to reach me.",
} as const;

/** Home-page summary of the research and certifications. The full story lives on /about. */
export const credentials = {
  kicker: "Research & certifications",
  title: "Checked by other people.",
  paperLabel: "Published paper",
  paperSummary:
    "Self-supervised, multilingual speech representations for languages with almost no transcripts: one encoder trained on raw audio from three African languages, so each one helps the others.",
  paperMore: { label: "How the method works", href: "/about#research" },
  certsLabel: "Certifications",
  verify: "Verify",
} as const;

/** The /about page: the longer story behind the CV. */
export const about = {
  kicker: "About",
  title: "The longer story.",
  lede: "The home page is the short version. Here is the thread behind it: the chapters, the research and the topics I keep coming back to.",
} as const;

/** Turns the literal types of `as const` data into plain strings, so a translation can share the shape. */
export type Widen<T> = T extends string
  ? string
  : T extends number
    ? number
    : T extends boolean
      ? boolean
      : T extends readonly (infer U)[]
        ? readonly Widen<U>[]
        : T extends object
          ? { readonly [K in keyof T]: Widen<T[K]> }
          : T;

/** Small words used inside components (labels, screen-reader text). */
export const ui = {
  skipToContent: "Skip to content",
  openMenu: "Open menu",
  closeMenu: "Close menu",
  mainNav: "Main",
  mobileNav: "Mobile",
  downloadCv: "Download CV",
  opensInNewTab: "(opens in a new tab)",
  atAGlance: "At a glance",
  stack: "Stack",
  education: "Education",
  backToTop: "Back to top",
  language: "Language",
  switchTo: "Français",
  switchToShort: "FR",
  journeyChapters: "Journey chapters",
  journeyHint: "a few turns along the way ↓",
  all: "All",
  journeyCount: "chapters, one thread",
  journeyEndKicker: "The story is still being written",
  journeyEndTitle: "What comes next?",
  journeyEndCta: "Let’s build it together",
  keywords: "Keywords",
  thesis: "Master's thesis",
  tags: "Tags",
  projectsShown: { one: "project shown", other: "projects shown" },
  caseStudyInEnglish: "",
  machine: {
    label: "Interactive robot arm guiding a sewing needle",
    art: "A mechanical arm holds a needle, pulling a vermilion thread from a spool",
    note1: "an idea → a little movement",
    note2: "the common thread",
    help: "Guide the needle",
    helpSr: ". Move your cursor, tap the sketch, or use the arrow keys. Press Home to reset.",
  },
  workMeta: {
    title: "All work",
    description: "Every project in the archive: agents, ML systems, research, products and client sites.",
  },
  aboutMeta: {
    description:
      "The longer story: founding, shipping and research chapters, the published paper in detail, and the topics I keep coming back to.",
  },
};

export const en = {
  profile,
  githubArchive,
  nav,
  navContact,
  hero,
  proofs,
  experience,
  skills,
  journey,
  fieldNotes,
  research,
  certifications,
  categories,
  projects,
  selected,
  work,
  contact,
  credentials,
  about,
  ui,
};

type JourneyStop = {
  page: string;
  chapter: string;
  year: string;
  title: string;
  body: string;
  tag: string;
  image: ImageSlot | null;
};

export type Content = Widen<Omit<typeof en, "ui" | "projects" | "categories" | "journey">> & {
  ui: typeof ui;
  projects: readonly Project[];
  categories: typeof categories;
  journey: Widen<Omit<typeof journey, "stops">> & { stops: readonly JourneyStop[] };
};
