"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useState } from "react";
import { LOCALE_COOKIE, localeHref, switchLocalePath, type Locale } from "@/i18n/config";

const SPY_IDS = ["work", "experience", "skills", "credentials", "contact"];

type NavItem = { readonly label: string; readonly href: string };

type Props = {
  lang: Locale;
  nav: readonly NavItem[];
  navContact: NavItem;
  cv: string | null;
  shortName: string;
  ui: {
    openMenu: string;
    closeMenu: string;
    mainNav: string;
    mobileNav: string;
    downloadCv: string;
    language: string;
    switchTo: string;
    switchToShort: string;
  };
};

function hashOf(href: string) {
  const i = href.indexOf("#");
  return i === -1 ? null : href.slice(i + 1);
}

/** "/fr/about" and "/en/about" (an internal rewrite) both become "/about". */
function barePath(pathname: string) {
  const stripped = pathname.replace(/^\/(en|fr)(?=\/|$)/, "");
  return stripped === "" ? "/" : stripped;
}

function LanguageSwitch({ lang, ui, className = "" }: { lang: Locale; ui: Props["ui"]; className?: string }) {
  const other: Locale = lang === "fr" ? "en" : "fr";
  const onClick = (e: React.MouseEvent<HTMLAnchorElement>) => {
    e.preventDefault();
    document.cookie = `${LOCALE_COOKIE}=${other}; path=/; max-age=31536000; samesite=lax`;
    const target = switchLocalePath(window.location.pathname, other) + window.location.hash;
    window.location.assign(target);
  };
  return (
    <a
      href={localeHref(other, "/")}
      hrefLang={other}
      lang={other}
      onClick={onClick}
      className={`lang-switch ${className}`}
      aria-label={`${ui.language}: ${ui.switchTo}`}
    >
      {ui.switchToShort}
    </a>
  );
}

export default function SiteHeader({ lang, nav, navContact, cv, shortName, ui }: Props) {
  const [open, setOpen] = useState(false);
  const [spy, setSpy] = useState<string | null>(null);
  const path = barePath(usePathname());
  const navSpy = new Set(nav.map((n) => hashOf(n.href)).filter(Boolean) as string[]);
  const spyKey = [...navSpy].join(",");

  useEffect(() => {
    if (path !== "/") return;
    const tracked = new Set(spyKey.split(","));
    let raf = 0;
    const measure = () => {
      raf = 0;
      const line = window.innerHeight * 0.4;
      const atBottom =
        window.innerHeight + window.scrollY >= document.documentElement.scrollHeight - 4;
      let current: string | null = null;
      for (const id of SPY_IDS) {
        const el = document.getElementById(id);
        if (!el) continue;
        const r = el.getBoundingClientRect();
        if (r.top <= line) current = id;
      }
      if (atBottom && document.getElementById("contact")) current = "contact";
      setSpy(current && tracked.has(current) ? current : null);
    };
    const onScroll = () => {
      if (!raf) raf = requestAnimationFrame(measure);
    };
    raf = requestAnimationFrame(measure);
    window.addEventListener("scroll", onScroll, { passive: true });
    window.addEventListener("resize", onScroll);
    return () => {
      if (raf) cancelAnimationFrame(raf);
      window.removeEventListener("scroll", onScroll);
      window.removeEventListener("resize", onScroll);
    };
  }, [path, spyKey]);

  const isCurrent = (href: string) => {
    const hash = hashOf(href);
    if (hash) return path === "/" && spy === hash;
    return path === href;
  };

  useEffect(() => {
    if (!open) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") setOpen(false);
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [open]);

  const L = (href: string) => localeHref(lang, href);

  return (
    <header className="sticky top-0 z-50 border-b border-ink/80 bg-paper/90 backdrop-blur-sm">
      <div className="mx-auto flex max-w-6xl items-center justify-between px-5 py-3 md:px-8">
        <Link
          href={L("/")}
          className="font-display text-xl font-semibold tracking-tight"
          onClick={() => setOpen(false)}
        >
          {shortName}
          <span className="text-vermilion">.</span>
        </Link>

        <nav aria-label={ui.mainNav} className="hidden md:block">
          <ul className="flex items-center gap-6 text-[0.95rem] font-medium lg:gap-7">
            {nav.map((item) => (
              <li key={item.href}>
                <Link
                  href={L(item.href)}
                  className="nav-link px-0.5"
                  aria-current={isCurrent(item.href) ? "true" : undefined}
                >
                  {item.label}
                </Link>
              </li>
            ))}
            {cv && (
              <li>
                <a href={cv} download className="nav-link px-0.5">
                  CV <span aria-hidden="true">↓</span>
                </a>
              </li>
            )}
            <li>
              <LanguageSwitch lang={lang} ui={ui} />
            </li>
            <li>
              <Link href={L(navContact.href)} className="btn btn-solid !min-h-0 !px-4 !py-1.5 !text-sm">
                {navContact.label}
              </Link>
            </li>
          </ul>
        </nav>

        <div className="flex items-center gap-2 md:hidden">
          <LanguageSwitch lang={lang} ui={ui} />
          <Link
            href={L(navContact.href)}
            className="btn btn-solid !min-h-0 !px-4 !py-1.5 !text-sm"
            onClick={() => setOpen(false)}
          >
            {navContact.label}
          </Link>
          <button
            type="button"
            className="-mr-2 flex h-11 w-11 items-center justify-center"
            aria-expanded={open}
            aria-controls="mobile-nav"
            aria-label={open ? ui.closeMenu : ui.openMenu}
            onClick={() => setOpen((v) => !v)}
          >
            <span aria-hidden="true" className="relative block h-3.5 w-6">
              <span
                className={`absolute left-0 h-[2px] w-6 bg-ink transition-all ${open ? "top-1.5 rotate-45" : "top-0"}`}
              />
              <span
                className={`absolute left-0 top-1.5 h-[2px] w-6 bg-ink transition-opacity ${open ? "opacity-0" : "opacity-100"}`}
              />
              <span
                className={`absolute left-0 h-[2px] w-6 bg-ink transition-all ${open ? "top-1.5 -rotate-45" : "top-3"}`}
              />
            </span>
          </button>
        </div>
      </div>

      <nav
        id="mobile-nav"
        aria-label={ui.mobileNav}
        hidden={!open}
        className="border-t border-ink/80 bg-paper md:hidden"
      >
        <ul className="px-5 py-3">
          {nav.map((item) => (
            <li key={item.href} className="border-b border-ink/15 last:border-0">
              <Link
                href={L(item.href)}
                onClick={() => setOpen(false)}
                className="nav-link-mobile block py-3 font-display text-2xl"
                aria-current={isCurrent(item.href) ? "true" : undefined}
              >
                {item.label}
              </Link>
            </li>
          ))}
          {cv && (
            <li className="border-t border-ink/15">
              <a href={cv} download className="block py-3 font-display text-2xl">
                {ui.downloadCv} <span aria-hidden="true">↓</span>
              </a>
            </li>
          )}
        </ul>
      </nav>
    </header>
  );
}
