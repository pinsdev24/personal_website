import Link from "next/link";
import type { ReactNode } from "react";

/** A project link: internal pages (e.g. a case study) stay in the tab; outside links open a new one. */
export default function ProjectLink({
  href,
  className,
  children,
  srContext,
  tabIndex,
  hidden,
}: {
  href: string;
  className?: string;
  children: ReactNode;
  /** Extra words for screen readers, e.g. the project title. */
  srContext?: string;
  tabIndex?: number;
  /** Duplicate of a visible link: hidden from assistive tech. */
  hidden?: boolean;
}) {
  const internal = href.startsWith("/");
  const aria = hidden ? { "aria-hidden": true as const, tabIndex: -1 } : { tabIndex };
  const sr = !hidden && (srContext || !internal) && (
    <span className="sr-only">
      {srContext ? ` — ${srContext}` : ""}
      {internal ? "" : " (opens in a new tab)"}
    </span>
  );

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
