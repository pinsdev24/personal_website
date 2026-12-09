export const locales = ["en", "fr"] as const;
export type Locale = (typeof locales)[number];
export const defaultLocale: Locale = "en";

/** Cookie that remembers a language picked by hand. */
export const LOCALE_COOKIE = "lang";

export function isLocale(value: string | undefined): value is Locale {
  return value === "en" || value === "fr";
}

/**
 * Paths this site serves from another app through a rewrite (next.config.ts), with no
 * French version: they keep their URL in both languages and are not client-side routes.
 */
const rewrittenPaths = ["/lumen"];

export function isRewrittenPath(href: string): boolean {
  return rewrittenPaths.some((p) => href === p || href.startsWith(`${p}/`));
}

/**
 * English lives at unprefixed URLs ("/about"), French under "/fr" ("/fr/about").
 * Turns an internal href into the one for `lang`. Outside links are left alone.
 */
export function localeHref(lang: Locale, href: string): string {
  if (!href.startsWith("/") || lang === defaultLocale || isRewrittenPath(href)) return href;
  if (href === "/") return "/fr";
  if (href.startsWith("/#")) return `/fr${href.slice(1)}`;
  return `/fr${href}`;
}

/** The same page in the other language, e.g. "/fr/about" <-> "/about". */
export function switchLocalePath(pathname: string, to: Locale): string {
  const bare = pathname === "/fr" ? "/" : pathname.startsWith("/fr/") ? pathname.slice(3) : pathname;
  return localeHref(to, bare);
}

/** Picks "fr" or "en" from an Accept-Language header, by order of preference. */
export function localeFromAcceptLanguage(header: string | null): Locale {
  if (!header) return defaultLocale;
  const ranked = header
    .split(",")
    .map((part, i) => {
      const [tag, ...params] = part.trim().toLowerCase().split(";");
      const q = params.find((p) => p.trim().startsWith("q="));
      return { tag, q: q ? Number(q.trim().slice(2)) || 0 : 1, i };
    })
    .sort((a, b) => b.q - a.q || a.i - b.i);
  for (const { tag } of ranked) {
    if (tag.startsWith("fr")) return "fr";
    if (tag.startsWith("en")) return "en";
  }
  return defaultLocale;
}

/** Screen-reader note for links that open a new tab. */
export const NEW_TAB: Record<Locale, string> = {
  en: "(opens in a new tab)",
  fr: "(s'ouvre dans un nouvel onglet)",
};
