/**
 * ──────────────────────────────────────────────────────────────────────────
 *  FRENCH VERSION OF `site.ts`.
 *
 *  Same shape as the English content. Links, images and dates are reused from
 *  the English file; only the words live here. When you add or change
 *  something in `site.ts`, mirror the words here (TypeScript flags a missing
 *  field).
 * ──────────────────────────────────────────────────────────────────────────
 */
import { en, type Content, type Widen } from "./site";

/** Copies an English list item and swaps in its French words. */
function merge<T extends object>(base: readonly T[], words: ReadonlyArray<Partial<Widen<T>>>): T[] {
  // The French words replace English literals, so the result only keeps the shape of T.
  return base.map((item, i) => ({ ...item, ...words[i] }) as T);
}

const projectWords: Record<string, { kind: string; blurb: string; links?: string[]; alt?: string }> = {
  mobyia: {
    kind: "Étude de cas · app iOS & backend cloud",
    blurb:
      "Les transports publics belges en une phrase, en français, néerlandais ou anglais : un agent LLM choisi sur banc d'essai, un seul planificateur pour quatre opérateurs et un guidage qui suit le vrai véhicule, porté de bout en bout, de l'idée à la soumission sur l'App Store.",
    links: ["Lire l'étude de cas", "Page produit"],
    alt: "Trois écrans iPhone de Mobyia : une conversation avec ses trajets, le quai où aller pendant un trajet et l'écran verrouillé qui suit un bus",
  },
  "ariadne-ai": {
    kind: "Système agentique · prototype inachevé",
    blurb:
      "Une plateforme carrière multi-agents qui transforme une recherche d'emploi en workflow maîtrisé plutôt qu'en suite de prompts sans lien. En pause avant le lancement ; le code est public.",
    links: ["Voir le code"],
    alt: "Liste des missions d'Ariadne AI : chaque candidature avec son score de correspondance et son statut",
  },
  "mlops-fraud-detection": {
    kind: "ML en production",
    blurb:
      "Un modèle de détection d'anomalies sorti du notebook : expériences suivies, inférence conteneurisée, livraison automatisée.",
    links: ["Voir le code"],
    alt: "Schéma du pipeline, des transactions aux features, XGBoost, MLflow et un service FastAPI dans Docker, au-dessus d'une distribution de scores avec un seuil de décision",
  },
  "afrik-delices": {
    kind: "Produit fondé et construit",
    blurb: "Un produit culinaire qui fait découvrir des recettes africaines authentiques, sur le web et le mobile. Plus de 8 000 utilisateurs, environ 50 actifs chaque jour.",
    links: ["Lire l'histoire", "Voir en ligne"],
    alt: "Page d'accueil d'Afrik Delices : « Toute l'Afrique. À votre table. » à côté de trois téléphones montrant l'app",
  },
  lumen: {
    kind: "Moteur RAG transparent",
    blurb:
      "Déposez un PDF et regardez chaque étape tourner : un index vectoriel et un graphe de connaissances construits à partir du même document, un routeur qui choisit RAG vectoriel, GraphRAG ou les deux selon la question, et chaque affirmation reliée au passage qui la justifie. Mesuré par une suite d'évaluations qui bloque la CI.",
    links: ["Essayer la démo", "Voir le code"],
    alt: "L'explorateur du graphe de connaissances de Lumen : les entités et relations d'un PDF, une communauté mise en évidence et son rapport à côté",
  },
  "multilingual-speech-representations": {
    kind: "Recherche de master",
    blurb:
      "Apprentissage autosupervisé et multilingue de représentations de la parole pour des langues avec très peu de données annotées.",
    alt: "Présentation de l'article sur les représentations de la parole à CRI'2023",
  },
  "multitel-rl-xai": {
    kind: "Stage de recherche",
    blurb: "Des expériences de RL reproductibles, avec de l'explicabilité, pensées avec les contraintes de la production.",
  },
  "vente-pro": {
    kind: "Logiciel métier",
    blurb:
      "Un logiciel de gestion des ventes : API, données relationnelles, stockage objet et livraison automatisée.",
    links: ["Voir en ligne"],
    alt: "Capture d'écran du tableau de bord Vente Pro",
  },
  valide: {
    kind: "Plateforme EdTech",
    blurb: "Une plateforme éducative qui associe ressources académiques et apprentissage assisté par l'IA.",
    links: ["Voir en ligne"],
    alt: "Page d'accueil de la plateforme éducative VALIDE",
  },
  "client-segmentation": {
    kind: "ML appliqué",
    blurb:
      "Un pipeline non supervisé qui transforme les comportements d'achat en segments clients lisibles par un humain.",
    links: ["Voir le code"],
    alt: "Visualisation des segments clients d'un site e-commerce",
  },
  "favero-btp": {
    kind: "Projet client",
    blurb: "Un site d'entreprise bilingue : contenus localisés, mise en valeur des chantiers et demande de devis directe.",
    links: ["Voir en ligne"],
    alt: "Section d'accueil du site Favero BTP",
  },
};

const categoryLabels: Record<string, string> = {
  ai: "Agents IA",
  ml: "ML & MLOps",
  research: "Recherche",
  product: "Produits",
  client: "Projets clients",
};

export const fr: Content = {
  profile: {
    ...en.profile,
    role: "Ingénieur IA & logiciel",
    location: "Belgique",
    availability: "Ouvert à un CDI · Basé en Belgique",
    portrait: { ...en.profile.portrait, alt: "Portrait de Prestilien Pindoh" },
    seo: {
      title: "Prestilien Pindoh — Ingénieur IA & logiciel",
      description:
        "Ingénieur IA et logiciel basé en Belgique, ouvert à un CDI. Agents LLM, systèmes de ML et les applications web et mobiles qui les entourent, plus une recherche publiée sur la parole pour les langues africaines peu dotées.",
    },
  },
  githubArchive: en.githubArchive,
  nav: [
    { label: "Projets", href: "/#work" },
    { label: "Expérience", href: "/#experience" },
    { label: "Compétences", href: "/#skills" },
    { label: "Recherche", href: "/#credentials" },
    { label: "À propos", href: "/about" },
  ],
  navContact: { label: "Contact", href: "/#contact" },
  hero: {
    headline: { before: "Ingénieur", emphasis: "IA", after: "& logiciel" },
    intro:
      "Je construis des agents LLM, des systèmes de ML et les applications web et mobiles autour, du premier prototype jusqu'à la production.",
    portraitNote: "Salut, moi c'est Prestilien.",
    cta: {
      primary: { label: "Voir mes projets", href: "/#work" },
      secondary: { label: "Me contacter", href: "/#contact" },
      cv: "Télécharger le CV",
    },
  },
  proofs: merge(en.proofs, [
    { value: "Recherche publiée", label: "Springer · CRI 2023" },
    { value: "Certifié AWS", label: "Developer · Associate" },
    { value: "App iOS menée de bout en bout", label: "Mobyia · bêta TestFlight" },
    { value: "8 000+ utilisateurs", label: "Afrik Delices · ~50 actifs par jour" },
  ]),
  experience: {
    kicker: "Expérience",
    title: "Là où j'ai travaillé.",
    more: { label: "L'histoire complète, en images", href: "/about" },
    roles: merge(en.experience.roles, [
      {
        role: "Stagiaire ingénieur IA",
        body: "Apprentissage par renforcement et explicabilité pour des systèmes intelligents, avec des expériences reproductibles.",
      },
      {
        period: "2023 – aujourd'hui",
        role: "Fondateur & product engineer",
        body: "Une plateforme food-tech de recettes africaines authentiques, sur le web et le mobile, utilisée par plus de 8 000 personnes (environ 50 actives chaque jour). Je porte la vision produit et l'ingénierie, y compris l'assistant IA Chef Delice.",
        tags: ["Produit", "Mobile", "IA"],
      },
      {
        role: "Développeur full-stack",
        body: "Fonctionnalités web, mobile et backend pour des produits clients, soignées en surface et fiables en dessous.",
      },
      {
        role: "Cofondateur & CTO",
        body: "J'ai fixé la direction technique d'un produit éducatif, des premiers schémas d'architecture jusqu'à l'apprentissage assisté par l'IA.",
        tags: ["Full-stack", "IA", "Éducation"],
      },
    ]),
    education: {
      ...en.experience.education,
      role: "Master de recherche en informatique",
      body: "Représentations de la parole autosupervisées et multilingues pour des langues africaines peu dotées. Publié à CRI 2023 (Springer).",
    },
  },
  skills: {
    kicker: "Compétences",
    title: "Mes outils.",
    groups: [
      { name: "IA & LLM", items: ["LangGraph", "Systèmes multi-agents", "RAG avec citations", "Pipelines LLM", "Humain dans la boucle"] },
      { name: "ML & recherche", items: ["Python", "TorchRL", "XGBoost", "MLflow", "Apprentissage autosupervisé", "Parole", "Explicabilité (XAI)"] },
      { name: "Backend & cloud", items: ["FastAPI", "PostgreSQL", "Docker", "CI/CD", "AWS", "Google Cloud", "Terraform"] },
      { name: "Apps & produit", items: ["SwiftUI", "Flutter", "Next.js", "Tailwind CSS", "Applications mobiles", "Vision produit"] },
    ],
  },
  journey: {
    kicker: "Le fil",
    title: "Quatre chapitres, un seul fil.",
    lede: "Ce que j'ai fait, et ce que chaque chapitre m'a appris sur le fait de construire avec d'autres.",
    lessonLabel: "Ce que j'en retiens",
    stops: merge(en.journey.stops, [
      {
        title: "Cofondé VALIDE",
        tag: "Cofondateur & CTO",
        body: "J'ai fixé la direction technique d'un produit éducatif, des premiers schémas d'architecture jusqu'à l'apprentissage assisté par l'IA.",
        lesson: "Mener une petite équipe m'a appris que des décisions claires et un vocabulaire commun comptent plus que n'importe quel code astucieux.",
        image: { ...en.journey.stops[0].image!, alt: "Quatre membres de l'équipe VALIDE autour d'une table, dont deux en t-shirt VALIDE, souriant à l'objectif", caption: "L'équipe VALIDE" },
      },
      {
        title: "Livré pour des clients, puis pour mes propres utilisateurs",
        body: "Du full-stack sur des produits clients chez Surfyn, puis Afrik Delices, une plateforme de recettes que j'ai fondée et qui compte aujourd'hui plus de 8 000 utilisateurs.",
        lesson: "Le travail client m'a appris à livrer selon les exigences de quelqu'un d'autre. Mes propres utilisateurs m'ont appris que seul compte ce qui marche sur leur téléphone.",
        image: { ...en.journey.stops[1].image!, alt: "Trois téléphones affichant l'app Afrik Delices : le planificateur de repas, le fil d'accueil avec le Ndolè Royal et l'assistant Chef Delice", caption: "Afrik Delices : planificateur, accueil et Chef Delice" },
      },
      {
        title: "Construit une IA qu'on peut vérifier",
        body: "Ariadne fait tourner des agents au flux de contrôle explicite, et le pipeline de détection de fraude va de l'expérience au conteneur, chaque exécution suivie.",
        lesson: "Une fonctionnalité d'IA ne vaut que ce qu'on peut vérifier : des sources, des étapes et des métriques valent mieux qu'un prompt astucieux.",
        image: { ...en.journey.stops[2].image!, alt: "Boucle d'agent dessinée à la main : une requête va à l'agent, qui décide s'il a besoin d'un outil (recherche, web, base de données, API), observe le résultat et boucle jusqu'à la réponse finale", caption: "La boucle d'agent : décider, appeler un outil, observer, répondre" },
      },
      {
        title: "Recherche chez Multitel",
        tag: "Stagiaire ingénieur IA",
        body: "Apprentissage par renforcement et explicabilité pour des systèmes intelligents, au sein d'une équipe de recherche.",
        lesson: "Des expériences reproductibles permettent au reste de l'équipe de s'appuyer sur vos résultats, donc elles passent en premier.",
        image: { ...en.journey.stops[3].image!, alt: "Debout devant le bâtiment de Multitel, les mains dans les poches", caption: "Devant Multitel" },
      },
    ]),
  },
  fieldNotes: {
    kicker: "Carnet de terrain",
    title: "Trois sujets qui ne me quittent pas.",
    figures: merge(en.fieldNotes.figures, [
      { title: "Automatique", body: "Boucler la boucle, mesurer l'erreur, rester stable. La plus vieille bonne idée de l'ingénierie." },
      { title: "Robotique", body: "Là où le logiciel doit enfin affronter la gravité, le bruit et un sol qui n'est pas plat." },
      { title: "Apprentissage par renforcement", body: "Essayer, être récompensé, réessayer. Apprendre des conséquences plutôt que des étiquettes." },
    ]),
  },
  research: {
    ...en.research,
    kicker: "Recherche",
    label: "Article publié",
    venue: "CRI 2023, 6e Conférence de Recherche en Informatique · Yaoundé, décembre 2023",
    lede: "Comment apprendre à un modèle à quoi ressemble la parole quand il n'existe presque aucune transcription ? En le laissant d'abord apprendre sur de l'audio brut, et en réunissant plusieurs langues africaines pour que chacune aide les autres.",
    keywords: ["Apprentissage autosupervisé", "Représentations de la parole", "Multilingue", "Langues peu dotées"],
    method: {
      fig: "Fig. 4",
      title: "La méthode, en une image",
      note: "Schéma. Chaque forme représente une langue.",
      steps: [
        { title: "Écouter sans étiquettes", body: "Uniquement de l'audio brut : CPC, wav2vec et un CPC bidirectionnel apprennent des représentations sans aucune transcription." },
        { title: "Réunir les langues", body: "Un seul encodeur est entraîné sur le wolof, le swahili et le fongbe ensemble, avec les corpus vocaux ALFFA." },
        { title: "Vérifier ce qu'il a appris", body: "L'encodeur est figé et un reconnaisseur de type DeepSpeech est entraîné par-dessus, une langue à la fois." },
      ],
    },
    photo: {
      ...en.research.photo,
      alt: "Photo en noir et blanc de l'auteur présentant à CRI'2023, devant une diapositive sur le Contrastive Predictive Coding",
      caption: "Présentation de l'article à CRI'2023, Yaoundé",
    },
    details: [
      { label: "Année", value: "2022–2023" },
      { label: "Établissement", value: "Université de Yaoundé I (UY1)" },
      { label: "Encadrant", value: "Paulin Melatagia Yonta" },
    ],
  },
  certifications: {
    ...en.certifications,
    kicker: "Certifications",
    title: "Les diplômes, encadrés.",
    lede: "Les certifications que j'ai obtenues, chacune vérifiable.",
  },
  categories: en.categories.map((c) => ({ ...c, label: categoryLabels[c.id] ?? c.label })),
  projects: en.projects.map((p) => {
    const w = projectWords[p.slug];
    if (!w) return p;
    return {
      ...p,
      kind: w.kind,
      blurb: w.blurb,
      image: p.image && w.alt ? { ...p.image, alt: w.alt } : p.image,
      links: p.links.map((l, i) => ({ ...l, label: w.links?.[i] ?? l.label })),
    };
  }),
  selected: {
    ...en.selected,
    kicker: "Projets choisis",
    title: "Ce que j'ai construit et livré.",
    lede: "Un produit IA mené de l'idée à la bêta, un moteur RAG qui montre son travail, et un produit food-tech que j'ai fondé.",
    seeMore: "Tous les projets",
  },
  work: {
    kicker: "Projets",
    title: "Tout ce que j'ai construit.",
    lede: "Agents, systèmes de ML, recherche, produits et projets clients, les plus marquants en premier. Filtrez par type.",
    filterLabel: "Filtrer les projets par type",
    githubTitle: "Le reste est sur GitHub.",
    githubBody: "Tous les dépôts publics, y compris les expériences qui ne sont pas listées ici.",
    githubCta: "Ouvrir mon GitHub",
  },
  contact: {
    kicker: "Contact",
    title: "Travaillons ensemble.",
    body: "Je cherche un CDI là où l'IA rencontre le produit : agents, systèmes de ML et les applications autour. Basé en Belgique, ouvert au présentiel, à l'hybride ou au télétravail. Le plus rapide pour me joindre, c'est l'email.",
  },
  credentials: {
    kicker: "Recherche & certifications",
    title: "Vérifié par d'autres.",
    paperLabel: "Article publié",
    paperSummary:
      "Des représentations de la parole autosupervisées et multilingues pour des langues presque sans transcriptions : un seul encodeur entraîné sur l'audio brut de trois langues africaines, pour que chacune aide les autres.",
    paperMore: { label: "Comment marche la méthode", href: "/about#research" },
    certsLabel: "Certifications",
    verify: "Vérifier",
  },
  about: {
    kicker: "À propos",
    title: "Bonjour, moi c'est Prestilien.",
    intro: [
      "J'ai étudié l'informatique à l'Université de Yaoundé I, où mes travaux de master sur la parole pour des langues africaines peu dotées ont été publiés à CRI 2023. Aujourd'hui, je vis et travaille en Belgique.",
      "Ce qui me motive, c'est le moment où une idée devient quelque chose que les gens utilisent vraiment. J'aime prendre un problème en charge de bout en bout, et je donne le meilleur de moi dans des équipes où chacun voit le produit en entier : des décisions claires, des revues de code franches et des livraisons fréquentes.",
    ],
  },
  ui: {
    skipToContent: "Aller au contenu",
    openMenu: "Ouvrir le menu",
    closeMenu: "Fermer le menu",
    mainNav: "Principale",
    mobileNav: "Mobile",
    downloadCv: "Télécharger le CV",
    opensInNewTab: "(s'ouvre dans un nouvel onglet)",
    atAGlance: "En bref",
    stack: "Stack",
    education: "Formation",
    backToTop: "Haut de page",
    language: "Langue",
    switchTo: "English",
    switchToShort: "EN",
    all: "Tous",
    keywords: "Mots-clés",
    thesis: "Mémoire de master",
    tags: "Tags",
    projectsShown: { one: "projet affiché", other: "projets affichés" },
    caseStudyInEnglish: "Cette étude de cas n'existe qu'en anglais pour l'instant.",
    workMeta: {
      title: "Tous les projets",
      description: "Tous les projets des archives : agents, systèmes de ML, recherche, produits et sites clients.",
    },
    aboutMeta: {
      description:
        "L'histoire complète : les chapitres de création, de livraison et de recherche, l'article publié en détail, et les sujets auxquels je reviens.",
    },
  },
};
