import { NextResponse, type NextRequest } from "next/server";
import { LOCALE_COOKIE, isLocale, localeFromAcceptLanguage } from "@/i18n/config";

/**
 * English is served at unprefixed URLs, French under /fr.
 * A first visit follows the browser language; a language picked by hand (cookie) wins after that.
 */
export function proxy(request: NextRequest) {
  const { pathname, search } = request.nextUrl;

  // next.config.ts turns off Next's own trailing slash redirect (for /lumen), so this
  // site's pages do it here: "/about/" goes to "/about". Read from a plain URL:
  // nextUrl.pathname hides the slash and puts it back when serialized.
  const raw = new URL(request.url);
  if (raw.pathname.length > 1 && raw.pathname.endsWith("/")) {
    raw.pathname = raw.pathname.replace(/\/+$/, "");
    return NextResponse.redirect(raw, 308);
  }

  if (pathname === "/fr" || pathname.startsWith("/fr/")) return NextResponse.next();

  // "/en/..." is only an internal path: send people to the clean URL.
  if (pathname === "/en" || pathname.startsWith("/en/")) {
    const url = request.nextUrl.clone();
    url.pathname = pathname.slice(3) || "/";
    return NextResponse.redirect(url);
  }

  const saved = request.cookies.get(LOCALE_COOKIE)?.value;
  const lang = isLocale(saved) ? saved : localeFromAcceptLanguage(request.headers.get("accept-language"));

  if (lang === "fr") {
    const url = request.nextUrl.clone();
    url.pathname = pathname === "/" ? "/fr" : `/fr${pathname}`;
    url.search = search;
    const res = NextResponse.redirect(url);
    res.headers.set("Vary", "Accept-Language, Cookie");
    return res;
  }

  const url = request.nextUrl.clone();
  url.pathname = pathname === "/" ? "/en" : `/en${pathname}`;
  const res = NextResponse.rewrite(url);
  res.headers.set("Vary", "Accept-Language, Cookie");
  return res;
}

export const config = {
  // Skip API routes, Next internals, any file with an extension (images, sitemap.xml…)
  // and /lumen, which next.config.ts rewrites to the Lumen demo.
  matcher: ["/((?!api|_next|lumen|.*\\..*).*)"],
};
