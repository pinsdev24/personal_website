import Image from "next/image";
import Link from "next/link";
import type { Content } from "@/data/content";
import { localeHref, type Locale } from "@/i18n/config";
import { type Project } from "@/data/site";
import ProjectLink, { linkArrow } from "./ProjectLink";
import Reveal from "./Reveal";

function Card({ project, delay, lang, stackLabel }: { project: Project; delay: number; lang: Locale; stackLabel: string }) {
  const [main, ...rest] = project.links;
  return (
    <Reveal as="article" delay={delay} className="group page-card flex h-full flex-col">
      {project.image && (
        <div className="overflow-hidden border-b-[1.5px] border-ink">
          <Image
            src={project.image.src}
            alt={project.image.alt}
            width={1200}
            height={750}
            sizes="(min-width: 1152px) 360px, (min-width: 768px) 31vw, 92vw"
            className="aspect-[16/10] w-full object-cover object-top transition-transform duration-500 group-hover:scale-[1.03]"
            style={project.image.position ? { objectPosition: project.image.position } : undefined}
          />
        </div>
      )}
      <div className="flex flex-1 flex-col p-5">
        <p className="folio">
          {project.kind} · {project.year}
        </p>
        <h3 className="display mt-2 text-2xl font-semibold">{project.title}</h3>
        <p className="mt-2 text-[0.97rem] text-ink-soft">{project.blurb}</p>
        <ul className="mt-4 flex flex-wrap gap-1.5" aria-label={stackLabel}>
          {project.tags.slice(0, 4).map((t) => (
            <li key={t} className="rounded-full border border-ink/40 px-2.5 py-0.5 text-xs font-semibold">
              {t}
            </li>
          ))}
        </ul>
        {main && (
          <div className="mt-auto flex flex-wrap items-center gap-x-5 gap-y-2 pt-5">
            <ProjectLink
              lang={lang}
              href={main.href}
              srContext={project.title}
              className="btn btn-solid !min-h-0 !px-4 !py-1.5 !text-sm"
            >
              {main.label} <span aria-hidden="true">{linkArrow(main.href)}</span>
            </ProjectLink>
            {rest.map((l) => (
              <ProjectLink
              lang={lang}
                key={l.href}
                href={l.href}
                srContext={project.title}
                className="story-link text-sm font-semibold"
              >
                {l.label} <span aria-hidden="true">{linkArrow(l.href)}</span>
              </ProjectLink>
            ))}
          </div>
        )}
      </div>
    </Reveal>
  );
}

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
          <Card key={p.slug} project={p} delay={i * 80} lang={lang} stackLabel={ui.stack} />
        ))}
      </div>
    </section>
  );
}
