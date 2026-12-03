/**
 * ──────────────────────────────────────────────────────────────────────────
 *  Afrik Delices story page (/afrikdelices). All copy for the page lives
 *  here, in English and French.
 *
 *  Screens and food photos come from the Afrik Delices website
 *  (afrikdelices.com). Figures match the rest of the portfolio: if a number
 *  changes, change it in site.ts too.
 * ──────────────────────────────────────────────────────────────────────────
 */

import type { Locale } from "@/i18n/config";

export const productUrl = "https://afrikdelices.com/";

const img = (name: string) => `/images/afrikdelices/${name}.webp`;

const en = {
  seo: {
    title: "Afrik Delices, the story",
    description:
      "Why I founded Afrik Delices: an app that keeps African cuisines alive by making them easy to find, understand and cook. Roots, values and the vision behind it.",
  },
  folio: "Story · No. 02",
  back: "All work",

  hero: {
    kicker: "Afrik Delices · A founder's story",
    titleStart: "All of Africa,",
    titleEmphasis: "at your table.",
    lede: "Afrik Delices is a recipe app for African cuisines, on iPhone, Android and the web. Step-by-step recipes, short cooking videos, a weekly planner, and Chef Delice, an assistant that knows what ndolè is. It started with something simpler: not wanting our dishes to be forgotten.",
    note: "I founded it in 2023 and lead it end to end: product direction, design and engineering.",
    cta: "Visit afrikdelices.com",
    skip: "Read the story",
    figure: "Fig. 0",
    figureLabel: "The home screen",
    image: {
      src: img("home"),
      alt: "Afrik Delices home screen: recipes for you such as tiebou and thieb, the most popular dishes with eru, and recommended shorts",
    },
  },

  meta: [
    { label: "Role", value: "Founder & product engineer" },
    { label: "Born", value: "2023, in Cameroon" },
    { label: "Platforms", value: "iPhone, Android and the web" },
    { label: "Today", value: "8,000+ users, about 50 every day" },
  ],

  sections: {
    roots: { number: "01", label: "Roots", title: "A cuisine that lives in the hands." },
    name: { number: "02", label: "The name", title: "Why “Afrik Delices”." },
    values: { number: "03", label: "What it protects", title: "More than a recipe book." },
    product: { number: "04", label: "The product", title: "A heritage, made practical." },
    vision: { number: "05", label: "Vision", title: "Every African flavour, in its rightful place." },
  },

  roots: {
    paragraphs: [
      "I grew up in Cameroon, where a dish is never only food. Ndolè means Sunday. Eru carries the stories of the South-West. Poulet DG means there is something to celebrate. These recipes are rarely written down. They pass from hand to hand, from one generation to the next, in kitchens where the measure is “a little” and the timing is “when it smells right”.",
      "That way of passing things on is beautiful, and it is fragile. When people move to another city or another country, or simply get busy, the gestures stop being shown. Ask someone far from home how to make the sauce they grew up with, and the answer is often a phone call, a blurry video, or nothing at all.",
      "Online, the picture was not much better. The few digital resources were scattered and thin: short recipes without context, approximate measures, dull photos. Nothing that did justice to the richness of our cuisines, or made anyone want to cook them.",
      "Afrik Delices began with one question: why should our cuisines be harder to find than any other?",
    ],
  },

  name: {
    parts: [
      {
        word: "Afrik",
        body: "Because the ambition is the continent, not one country. It starts in Cameroon, where the project was born, and opens onto Senegalese thiéboudiène, Nigerian jollof, Ivorian attiéké and everything in between. Africa has many cuisines, and they deserve to be seen side by side.",
      },
      {
        word: "Delices",
        body: "Because it is about pleasure first. Not a museum and not a list of rules, but a meal you want to cook tonight. A heritage survives when people enjoy it.",
      },
    ],
    dishesLabel: "A few dishes from the app",
    dishes: [
      { src: img("ndole"), country: "Cameroon", dish: "Ndolè with prawns", alt: "Ndolè with prawns, served with boiled and fried plantains and miondo" },
      { src: img("yassa"), country: "Senegal", dish: "Chicken yassa", alt: "Chicken yassa in an onion and lemon sauce, served with white rice" },
      { src: img("attieke"), country: "Côte d’Ivoire", dish: "Attiéké with fish", alt: "Attiéké with grilled fish, fried plantains, tomato and onion salad and a green chilli sauce" },
    ],
  },

  values: {
    lede: "African cuisine lives in gestures, memories and shared tables. Afrik Delices turns that living heritage into something useful, beautiful and open to every generation, without flattening it.",
    items: [
      {
        title: "Pass it on",
        body: "Write down what used to be only shown. Each recipe comes with where it is from, detailed ingredients, clear steps and often a short video, because a gesture is understood by watching it.",
      },
      {
        title: "Bring people together",
        body: "For people far from home, find the taste of home again. For everyone else, discover a cuisine they did not know yet. The same table, from Douala to Brussels, Paris or Montréal.",
      },
      {
        title: "Reinvent the everyday",
        body: "Keep the dish, lose the hassle. Plan the week, build the shopping list, adapt a recipe to what is already in the kitchen. Tradition fits into a busy life when the tools are modern.",
      },
    ],
    photo: {
      src: img("cooking-together"),
      alt: "Two women cooking side by side in a bright kitchen, one cutting vegetables, the other mixing a salad",
      caption: "Recipes are learned side by side. The app tries to keep that spirit.",
    },
  },

  product: {
    lede: "What started as a collection of recipes became a companion for the whole kitchen: find an idea, learn the gestures, plan the week, do the shopping.",
    note: "Real screens from the live app. French is its main language.",
    screens: [
      { src: img("explore"), alt: "Explore screen with recommended shorts and categories by dish, country or technique", caption: "Explore by dish, by country or by technique." },
      { src: img("recipe-eru"), alt: "Eru recipe page with a video, its origin, duration, difficulty, portions and rating", caption: "Eru, from South-West Cameroon: its story, then every step." },
      { src: img("short-player"), alt: "A cooking short showing fried fish with onions and attiéké", caption: "Shorts, because a gesture is easier to learn when you see it." },
      { src: img("meal-planner"), alt: "Meal planner for the week with rice and sauce graine, and a button to update the shopping list", caption: "The week’s meals, and the shopping list in one tap." },
      { src: img("chef-tonight"), alt: "Chef Delice suggests taro with yellow sauce, then a beef broth recipe, in answer to “what should I cook tonight?”", caption: "Chef Delice, the AI assistant, answers “what should I cook tonight?”." },
    ],
  },

  stats: {
    label: "Afrik Delices in numbers",
    items: [
      { value: "8,000+", label: "users", note: "who signed up across iPhone, Android and the web" },
      { value: "~50", label: "active every day", note: "people who come back to cook" },
      { value: "68", label: "traditional recipes", note: "with 28 shorts in one collection alone" },
    ],
  },

  vision: {
    paragraphs: [
      "The mission fits in one sentence: give every African flavour the place it deserves in the world’s kitchens.",
      "Anyone who wants to cook Italian, Japanese or Mexican food finds recipes everywhere. African cuisines, in all their diversity, should be just as easy to find, to understand and to cook. Here is where I want to take it.",
    ],
    horizon: [
      "A map that keeps growing: more countries, more regions, more dishes, each told with care for where it comes from.",
      "A community that shares its own versions, because there is never only one right ndolè.",
      "Partners around the table: restaurants, producers and creators who share the same pride in these cuisines.",
      "Chef Delice as a real kitchen companion that plans, adapts and explains, and stays honest about what it does not know.",
    ],
  },

  closing: {
    quote: "“Born in Cameroon, made for Africa and the world.”",
    body: "If you care about food, culture or products that mean something, I would be glad to talk.",
    product: "Visit afrikdelices.com",
    contact: "Get in touch",
    allWork: "Back to all work",
  },
};

export type AfrikDelicesStory = typeof en;

const fr: AfrikDelicesStory = {
  seo: {
    title: "Afrik Delices, l'histoire",
    description:
      "Pourquoi j'ai fondé Afrik Delices : une app qui fait vivre les cuisines africaines en les rendant faciles à trouver, à comprendre et à cuisiner. Les racines, les valeurs et la vision du projet.",
  },
  folio: "Récit · N° 02",
  back: "Tous les projets",

  hero: {
    kicker: "Afrik Delices · L'histoire d'un fondateur",
    titleStart: "Toute l'Afrique.",
    titleEmphasis: "À votre table.",
    lede: "Afrik Delices est une app de recettes africaines, sur iPhone, Android et le web. Des recettes pas à pas, des shorts de cuisine, un planificateur de repas, et Chef Délice, un assistant qui sait ce qu'est un ndolè. Au départ, il y avait une idée plus simple : ne pas laisser nos plats tomber dans l'oubli.",
    note: "Je l'ai fondée en 2023 et je la porte de bout en bout : vision produit, design et développement.",
    cta: "Découvrir afrikdelices.com",
    skip: "Lire l'histoire",
    figure: "Fig. 0",
    figureLabel: "L'écran d'accueil",
    image: {
      src: img("home"),
      alt: "Écran d'accueil d'Afrik Delices : des recettes pour vous comme le tiebou et le thieb, les plats populaires avec l'eru, et des shorts recommandés",
    },
  },

  meta: [
    { label: "Rôle", value: "Fondateur & product engineer" },
    { label: "Né", value: "En 2023, au Cameroun" },
    { label: "Plateformes", value: "iPhone, Android et le web" },
    { label: "Aujourd'hui", value: "Plus de 8 000 utilisateurs, environ 50 chaque jour" },
  ],

  sections: {
    roots: { number: "01", label: "Les racines", title: "Une cuisine qui vit dans les mains." },
    name: { number: "02", label: "Le nom", title: "Pourquoi « Afrik Delices »." },
    values: { number: "03", label: "Ce qu'on préserve", title: "Bien plus qu'un livre de recettes." },
    product: { number: "04", label: "Le produit", title: "Un héritage, rendu pratique." },
    vision: { number: "05", label: "La vision", title: "Chaque saveur africaine à sa juste place." },
  },

  roots: {
    paragraphs: [
      "J'ai grandi au Cameroun, où un plat n'est jamais seulement de la nourriture. Le ndolè, c'est le dimanche. L'eru porte les histoires du Sud-Ouest. Le poulet DG, c'est qu'il y a quelque chose à fêter. Ces recettes s'écrivent rarement. Elles passent de main en main, d'une génération à l'autre, dans des cuisines où la mesure, c'est « un peu », et la cuisson, c'est « quand ça sent bon ».",
      "Cette transmission est belle, et elle est fragile. Quand on part vivre dans une autre ville ou un autre pays, ou qu'on manque simplement de temps, les gestes ne sont plus montrés. Demandez à quelqu'un loin de chez lui comment faire la sauce de son enfance : la réponse, c'est souvent un appel, une vidéo floue, ou rien du tout.",
      "En ligne, ce n'était guère mieux. Les rares ressources numériques étaient pauvres et éparpillées : des recettes sans contexte, des mesures approximatives, des photos ternes. Rien qui rende justice à la richesse de nos cuisines, ni qui donne envie de les cuisiner.",
      "Afrik Delices est né d'une question : pourquoi nos cuisines seraient-elles plus difficiles à trouver que les autres ?",
    ],
  },

  name: {
    parts: [
      {
        word: "Afrik",
        body: "Parce que l'ambition, c'est le continent, pas un seul pays. Tout part du Cameroun, où le projet est né, et s'ouvre au thiéboudiène sénégalais, au jollof nigérian, à l'attiéké ivoirien et à tout ce qu'il y a entre les deux. L'Afrique a mille cuisines, et elles méritent d'être vues côte à côte.",
      },
      {
        word: "Delices",
        body: "Parce que tout commence par le plaisir. Pas un musée ni une liste de règles, mais un plat qu'on a envie de cuisiner ce soir. Un héritage survit quand on l'apprécie.",
      },
    ],
    dishesLabel: "Quelques plats de l'app",
    dishes: [
      { src: img("ndole"), country: "Cameroun", dish: "Ndolè crevettes", alt: "Ndolè aux crevettes, servi avec des plantains bouillis et frits et des miondo" },
      { src: img("yassa"), country: "Sénégal", dish: "Poulet yassa", alt: "Poulet yassa dans une sauce aux oignons et au citron, servi avec du riz blanc" },
      { src: img("attieke"), country: "Côte d'Ivoire", dish: "Attiéké poisson", alt: "Attiéké avec du poisson braisé, des plantains frits, une salade tomate-oignon et une sauce au piment vert" },
    ],
  },

  values: {
    lede: "La cuisine africaine vit dans les gestes, les souvenirs et les tables partagées. Afrik Delices transforme ce patrimoine vivant en une expérience utile, belle et accessible à toutes les générations, sans l'appauvrir.",
    items: [
      {
        title: "Transmettre",
        body: "Écrire ce qui n'était que montré. Chaque recette dit d'où elle vient, détaille ses ingrédients, ses étapes, et souvent un short, parce qu'un geste se comprend en le voyant.",
      },
      {
        title: "Rassembler",
        body: "Pour ceux qui vivent loin, retrouver le goût de chez soi. Pour les autres, découvrir une cuisine qu'ils ne connaissaient pas encore. La même table, de Douala à Bruxelles, Paris ou Montréal.",
      },
      {
        title: "Réinventer le quotidien",
        body: "Garder le plat, pas la contrainte. Planifier la semaine, préparer la liste de courses, adapter une recette à ce qu'on a déjà dans sa cuisine. La tradition trouve sa place dans une vie chargée quand les outils sont modernes.",
      },
    ],
    photo: {
      src: img("cooking-together"),
      alt: "Deux femmes cuisinent côte à côte dans une cuisine lumineuse, l'une coupe des légumes, l'autre mélange une salade",
      caption: "Une recette s'apprend côte à côte. L'app essaie de garder cet esprit.",
    },
  },

  product: {
    lede: "Ce qui a commencé comme un recueil de recettes est devenu un compagnon pour toute la cuisine : trouver une idée, apprendre les gestes, planifier la semaine, faire les courses.",
    note: "De vraies captures de l'app en production.",
    screens: [
      { src: img("explore"), alt: "Écran Explorer avec les shorts recommandés et les catégories par plat, pays ou technique", caption: "Explorer par plat, par pays ou par technique." },
      { src: img("recipe-eru"), alt: "Fiche de l'eru avec une vidéo, son origine, la durée, la difficulté, les portions et la note", caption: "L'eru du Sud-Ouest du Cameroun : son histoire, puis chaque étape." },
      { src: img("short-player"), alt: "Un short de cuisine : poisson braisé aux oignons et attiéké", caption: "Les shorts, parce qu'un geste s'apprend mieux en le voyant." },
      { src: img("meal-planner"), alt: "Planificateur de repas de la semaine avec du riz gras et une sauce graine, et un bouton pour mettre à jour la liste de courses", caption: "Les repas de la semaine, et la liste de courses en un geste." },
      { src: img("chef-tonight"), alt: "Chef Délice propose le taro sauce jaune, puis une recette de bouillon de bœuf, en réponse à « Que cuisiner ce soir ? »", caption: "Chef Délice, l'assistant IA, répond à « Que cuisiner ce soir ? »." },
    ],
  },

  stats: {
    label: "Afrik Delices en chiffres",
    items: [
      { value: "8 000+", label: "utilisateurs", note: "inscrits sur iPhone, Android et le web" },
      { value: "~50", label: "actifs chaque jour", note: "des gens qui reviennent cuisiner" },
      { value: "68", label: "recettes traditionnelles", note: "et 28 shorts, rien que dans une collection" },
    ],
  },

  vision: {
    paragraphs: [
      "La mission tient en une phrase : donner à chaque saveur africaine la place qu'elle mérite dans les cuisines du monde.",
      "Qui veut cuisiner italien, japonais ou mexicain trouve des recettes partout. Les cuisines africaines, dans toute leur diversité, devraient être aussi faciles à trouver, à comprendre et à cuisiner. Voici où je veux l'emmener.",
    ],
    horizon: [
      "Une carte qui ne cesse de grandir : plus de pays, plus de régions, plus de plats, chacun raconté avec respect pour son origine.",
      "Une communauté qui partage ses propres versions, parce qu'il n'existe jamais un seul bon ndolè.",
      "Des partenaires autour de la table : restaurants, producteurs et créateurs qui partagent la même fierté pour ces cuisines.",
      "Chef Délice comme un vrai compagnon de cuisine, qui planifie, adapte et explique, tout en restant honnête sur ce qu'il ne sait pas.",
    ],
  },

  closing: {
    quote: "« Né au Cameroun, pensé pour l'Afrique et le monde. »",
    body: "Si la cuisine, la culture ou les produits qui ont du sens vous parlent, j'en discuterai avec plaisir.",
    product: "Découvrir afrikdelices.com",
    contact: "Me contacter",
    allWork: "Retour à tous les projets",
  },
};

export function getStory(lang: Locale): AfrikDelicesStory {
  return lang === "fr" ? fr : en;
}
