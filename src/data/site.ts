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
    value: "8,000+ users",
    label: "Afrik Delices · ~50 daily active",
    href: "/afrikdelices",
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
      body: "A food-tech platform for authentic African recipes, on web and mobile, used by 8,000+ people (about 50 daily active). I own the product direction and the engineering, including the Chef Delice AI assistant.",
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
 * The thread on /about: one row per chapter, newest last. `lesson` is what the
 * chapter taught you, so the page says something the CV does not.
 */
export const journey = {
  kicker: "The thread",
  title: "Four chapters, one thread.",
  lede: "What I did, and what each chapter taught me about building with other people.",
  lessonLabel: "What I took from it",
  stops: [
    {
      year: "2021",
      title: "Co-founded VALIDE",
      tag: "Co-founder & CTO",
      body: "Set the technical direction of an education product, from the first architecture sketches to AI-assisted learning.",
      lesson: "Leading a small team taught me that clear decisions and a shared vocabulary matter more than any clever piece of code.",
      image: {
        src: "/images/journey/valide.jpg",
        alt: "Four members of the VALIDE team around a table, two of them wearing VALIDE t-shirts, smiling at the camera",
        caption: "The VALIDE team",
      },
    },
    {
      year: "2023",
      title: "Shipped for clients, then for my own users",
      tag: "Surfyn · Afrik Delices",
      body: "Full-stack work on client products at Surfyn, then Afrik Delices, a recipe platform I founded that now has 8,000+ users.",
      lesson: "Client work taught me to ship to someone else's standard. My own users taught me that only what works on their phone counts.",
      image: {
        src: "/images/journey/afrik-delices-phones.png",
        alt: "Three phones showing the Afrik Delices app: the meal planner, the home feed with Ndolè Royal, and the Chef Delice assistant",
        caption: "Afrik Delices: meal planner, home and Chef Delice",
      },
    },
    {
      year: "2025",
      title: "Built AI you can check",
      tag: "Ariadne · MLOps",
      body: "Ariadne runs agents with explicit control flow, and the fraud pipeline goes from experiment to container with every run tracked.",
      lesson: "An AI feature is only as good as what you can verify: sources, steps and metrics beat a clever prompt.",
      image: {
        src: "/images/journey/production-ai-agent-loop.png",
        alt: "Hand-drawn agent loop: a user query goes to the agent, which decides whether it needs a tool such as search, web search, a database or an API, observes the result, and loops until it gives a final answer",
        caption: "The agent loop: decide, call a tool, observe, answer",
        fit: "contain",
      },
    },
    {
      year: "2026",
      title: "Research at Multitel",
      tag: "AI engineer intern",
      body: "Reinforcement learning and explainability for intelligent systems, inside a research team.",
      lesson: "Reproducible experiments are what let the rest of the team build on your results, so they come first.",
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
  lessonLabel: string;
  stops: ReadonlyArray<{
    year: string;
    title: string;
    tag: string;
    body: string;
    lesson: string;
    image: ImageSlot | null;
  }>;
};

/** Three illustrated "field notes" about the topics you love. */
export const fieldNotes = {
  kicker: "Field notes",
  title: "Three things I cannot stop thinking about.",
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
      "Belgian public transport in one sentence, in French, Dutch or English: an LLM agent chosen by benchmark, one trip planner across four operators and guidance that follows the real vehicle, owned end to end from the first idea to the App Store submission.",
    year: "2026",
    tags: ["SwiftUI", "LLM agent", "OpenTripPlanner", "GTFS-RT", "Google Cloud", "Terraform"],
    image: {
      src: "/images/mobyia/mobyia-trip-card.webp",
      alt: "Three Mobyia iPhone screens: a conversation with its journeys, the platform to go to during a trip, and the Lock Screen following a bus",
    },
    links: [
      { label: "Read the case study", href: "/mobyia" },
      { label: "Product page", href: "https://mobyia.prestilienpindoh.me" },
    ],
  },
  {
    slug: "lumen",
    title: "Lumen",
    category: "ai",
    kind: "Glass-box RAG engine",
    blurb:
      "Upload a PDF and watch every stage run: a vector index and a knowledge graph built from the same document, a router that picks vector RAG, GraphRAG or both per question, and every claim cited back to its passage. Measured by an eval suite that gates CI.",
    year: "2026",
    tags: ["RAG", "GraphRAG", "pgvector", "Neo4j", "FastAPI", "Evals"],
    image: {
      src: "/images/projects/lumen-graph.webp",
      alt: "Lumen's knowledge graph explorer: entities and relations from a PDF, one community highlighted and its report alongside",
    },
    links: [
      { label: "Try the demo", href: "/lumen" },
      { label: "Read the code", href: "https://github.com/pinsdev24/lumen" },
    ],
  },
  {
    slug: "afrik-delices",
    title: "Afrik Delices",
    category: "product",
    kind: "Founder-built product",
    blurb:
      "A culinary product connecting people with authentic African recipes across web and mobile. 8,000+ users, about 50 active every day.",
    year: "2023 →",
    tags: ["Product", "Mobile", "AI"],
    image: {
      src: "/images/projects/afrik-delices-hero.webp",
      alt: "Afrik Delices home page: \"Toute l'Afrique. À votre table.\" beside three phones showing the app",
    },
    links: [
      { label: "Read the story", href: "/afrikdelices" },
      { label: "See it live", href: "https://afrikdelices.com/" },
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
  lede: "An AI product taken from idea to beta, a RAG engine that shows its work, and a food-tech product I founded.",
  /** The curated tier on the home page, in display order (project slugs). Three is the sweet spot. */
  slugs: ["mobyia", "lumen", "afrik-delices"],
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
/** /about: a short personal intro first, then the thread, the research and the field notes. */
export const about = {
  kicker: "About",
  title: "Hi, I'm Prestilien.",
  intro: [
    "I studied computer science at the University of Yaoundé I, where my master's research on speech for low-resource African languages was published at CRI 2023. Today I live and work in Belgium.",
    "What drives me is the moment an idea becomes something people actually use. I like owning a problem from end to end, and I do my best work in teams where everyone can see the whole product: clear decisions, honest code reviews and frequent releases.",
  ],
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
  all: "All",
  keywords: "Keywords",
  thesis: "Master's thesis",
  tags: "Tags",
  projectsShown: { one: "project shown", other: "projects shown" },
  caseStudyInEnglish: "",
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
  year: string;
  title: string;
  tag: string;
  body: string;
  lesson: string;
  image: ImageSlot | null;
};

export type Content = Widen<Omit<typeof en, "ui" | "projects" | "categories" | "journey">> & {
  ui: typeof ui;
  projects: readonly Project[];
  categories: typeof categories;
  journey: Widen<Omit<typeof journey, "stops">> & { stops: readonly JourneyStop[] };
};
