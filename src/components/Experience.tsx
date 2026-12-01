import Link from "next/link";
import type { Content } from "@/data/content";
import { localeHref, type Locale } from "@/i18n/config";
import Reveal from "./Reveal";

type Row = {
  period: string;
  role: string;
  org: string;
  href?: string;
  body: string;
  tags?: readonly string[];
};

function Entry({ row, newTab, tagsLabel }: { row: Row; newTab: string; tagsLabel: string }) {
  return (
    <li className="grid gap-1 border-t border-ink/20 py-6 md:grid-cols-[10rem_1fr] md:gap-8">
      <p className="folio pt-1">{row.period}</p>
      <div>
        <h3 className="display text-2xl font-semibold">
          {row.role}
          <span className="text-ink-soft"> · </span>
          {row.href ? (
            <a href={row.href} target="_blank" rel="noopener noreferrer" className="story-link">
              {row.org}
              <span className="sr-only"> {newTab}</span>
            </a>
          ) : (
            row.org
          )}
        </h3>
        <p className="mt-2 max-w-2xl text-ink-soft">{row.body}</p>
        {row.tags && (
          <ul className="mt-3 flex flex-wrap gap-1.5" aria-label={tagsLabel}>
            {row.tags.map((t) => (
              <li key={t} className="rounded-full border border-ink/40 px-2.5 py-0.5 text-xs font-semibold">
                {t}
              </li>
            ))}
          </ul>
        )}
      </div>
    </li>
  );
}

export default function Experience({ c, lang }: { c: Content; lang: Locale }) {
  const { experience, ui } = c;
  const L = (href: string) => localeHref(lang, href);
  return (
    <section
      id="experience"
      aria-labelledby="experience-title"
      className="mx-auto max-w-6xl px-5 pt-20 md:px-8 md:pt-24"
    >
      <Reveal className="flex flex-wrap items-end justify-between gap-x-8 gap-y-4">
        <div>
          <p className="folio">{experience.kicker}</p>
          <h2 id="experience-title" className="display mt-3 text-4xl font-semibold sm:text-5xl">
            {experience.title}
          </h2>
        </div>
        <Link href={L(experience.more.href)} className="story-link font-semibold">
          {experience.more.label} <span aria-hidden="true">→</span>
        </Link>
      </Reveal>

      <ol className="mt-8 border-b border-ink/20">
        {experience.roles.map((r) => (
          <Entry key={r.org} row={r} newTab={ui.opensInNewTab} tagsLabel={ui.stack} />
        ))}
      </ol>

      <h3 className="folio mt-10">{ui.education}</h3>
      <ol className="mt-2 border-b border-ink/20">
        <Entry row={experience.education} newTab={ui.opensInNewTab} tagsLabel={ui.stack} />
      </ol>
    </section>
  );
}
