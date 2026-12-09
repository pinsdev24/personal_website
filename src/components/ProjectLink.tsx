import Link from "next/link";
import type { ReactNode } from "react";
import { NEW_TAB, isRewrittenPath, localeHref, type Locale } from "@/i18n/config";

/** A project link: internal pages (e.g. a case study) stay in the tab; outside links open a new one. */
export default function ProjectLink({
  lang,
  href: rawHref,
  className,
  children,
  srContext,
  tabIndex,
  hidden,
}: {
  lang: Locale;
  href: string;
  className?: string;
  children: ReactNode;
  /** Extra words for screen readers, e.g. the project title. */
  srContext?: string;
  tabIndex?: number;
  /** Duplicate of a visible link: hidden from assistive tech. */
  hidden?: boolean;
}) {
  const internal = rawHref.startsWith("/");
  const href = localeHref(lang, rawHref);
  const aria = hidden ? { "aria-hidden": true as const, tabIndex: -1 } : { tabIndex };
  const sr = !hidden && (srContext || !internal) && (
    <span className="sr-only">
      {srContext ? ` — ${srContext}` : ""}
      {internal ? "" : ` ${NEW_TAB[lang]}`}
    </span>
  );

  // A page served by another app (e.g. the Lumen demo): same tab, but a full page load.
  if (internal && isRewrittenPath(rawHref)) {
    return (
      <a href={href} className={className} {...aria}>
        {children}
        {sr}
      </a>
    );
  }
  if (internal) {
    return (
      <Link href={href} className={className} {...aria}>
        {children}
        {sr}
      </Link>
    );
  }
  return (
    <a href={href} target="_blank" rel="noopener noreferrer" className={className} {...aria}>
      {children}
      {sr}
    </a>
  );
}

export function linkArrow(href: string) {
  return href.startsWith("/") ? "→" : "↗";
}
