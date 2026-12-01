import type { Metadata } from "next";
import WorkArchive from "@/components/WorkArchive";
import { notFound } from "next/navigation";
import { getContent } from "@/data/content";
import { isLocale, localeHref, type Locale } from "@/i18n/config";

type Props = { params: Promise<{ lang: string }> };

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { lang } = await params;
  const l: Locale = isLocale(lang) ? lang : "en";
  const { ui } = getContent(l);
  return {
    title: ui.workMeta.title,
    description: ui.workMeta.description,
    alternates: { canonical: localeHref(l, "/work"), languages: { en: "/work", fr: "/fr/work" } },
  };
}

export default async function WorkPage({ params }: Props) {
  const { lang: raw } = await params;
  if (!isLocale(raw)) notFound();
  const lang: Locale = raw;
  const c = getContent(lang);
  const { githubArchive, work, ui } = c;
  return (
    <div className="mx-auto max-w-6xl px-5 pb-8 pt-12 md:px-8 md:pt-16">
      <header className="max-w-3xl">
        <p className="folio">{work.kicker}</p>
        <h1 className="display mt-3 text-5xl font-semibold sm:text-6xl">{work.title}</h1>
        <p className="mt-4 text-lg text-ink-soft">{work.lede}</p>
      </header>

      <div className="mt-10">
        <WorkArchive
          lang={lang}
          data={{
            projects: c.projects,
            categories: c.categories,
            slugs: c.selected.slugs,
            labels: {
              all: ui.all,
              filter: work.filterLabel,
              stack: ui.stack,
              one: ui.projectsShown.one,
              other: ui.projectsShown.other,
            },
          }}
        />
      </div>

      <section
        aria-labelledby="github-title"
        className="mt-16 flex flex-col items-start justify-between gap-6 border-t-[3px] border-double border-ink pt-8 sm:flex-row sm:items-center"
      >
        <div>
          <h2 id="github-title" className="display text-3xl font-semibold">
            {work.githubTitle}
          </h2>
          <p className="mt-2 text-ink-soft">{work.githubBody}</p>
        </div>
        <a href={githubArchive} target="_blank" rel="noopener noreferrer" className="btn btn-ghost shrink-0">
          {work.githubCta} <span aria-hidden="true">↗</span>
          <span className="sr-only"> {ui.opensInNewTab}</span>
        </a>
      </section>
    </div>
  );
}
