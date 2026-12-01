import Link from "next/link";
import type { Content } from "@/data/content";
import { localeHref, type Locale } from "@/i18n/config";
import { type Project } from "@/data/site";
import ProjectCard from "./ProjectCard";

export default function SelectedWork({ c, lang }: { c: Content; lang: Locale }) {
  const { projects, selected, ui } = c;
  const L = (href: string) => localeHref(lang, href);
  const picks = selected.slugs
    .map((slug) => projects.find((p) => p.slug === slug))
    .filter((p): p is Project => Boolean(p));

  return (
    <section
      id="work"
      aria-labelledby="work-title"
      className="mx-auto max-w-6xl px-5 pt-20 md:px-8 md:pt-24"
    >
      <div className="flex flex-wrap items-end justify-between gap-x-8 gap-y-4">
        <div className="max-w-2xl">
          <p className="folio">{selected.kicker}</p>
          <h2 id="work-title" className="display mt-3 text-4xl font-semibold sm:text-5xl">
            {selected.title}
          </h2>
          <p className="mt-3 text-lg text-ink-soft">{selected.lede}</p>
        </div>
        <Link href={L("/work")} className="story-link font-semibold">
          {selected.seeMore} <span aria-hidden="true">→</span>
        </Link>
      </div>

      <div className="mt-10 grid gap-6 md:grid-cols-3">
        {picks.map((p, i) => (
          <ProjectCard key={p.slug} project={p} delay={i * 80} lang={lang} stackLabel={ui.stack} />
        ))}
      </div>
    </section>
  );
}
