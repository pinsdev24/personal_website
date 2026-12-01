import Image from "next/image";
import type { Project } from "@/data/site";
import type { Locale } from "@/i18n/config";
import { GridWorld } from "./art/Illustrations";
import ProjectLink, { linkArrow } from "./ProjectLink";
import Reveal from "./Reveal";

const ILLUSTRATIONS = { rl: GridWorld } as const;

/** One project as a compact card: picture, kind · year, title, one sentence, stack, links. */
export default function ProjectCard({
  project,
  lang,
  stackLabel,
  delay = 0,
  reveal = true,
}: {
  project: Project;
  lang: Locale;
  stackLabel: string;
  delay?: number;
  /** Fade in on scroll. Off in the filterable archive so a filter never shows blanks. */
  reveal?: boolean;
}) {
  const [main, ...rest] = project.links;
  const Art = project.illustration ? ILLUSTRATIONS[project.illustration] : null;
  const className = "group page-card flex h-full flex-col overflow-hidden";
  const body = (
    <>
      {project.image ? (
        <div className="overflow-hidden border-b-[1.5px] border-ink">
          <Image
            src={project.image.src}
            alt={project.image.alt}
            width={1200}
            height={750}
            sizes="(min-width: 1152px) 360px, (min-width: 768px) 31vw, (min-width: 640px) 46vw, 92vw"
            className="aspect-[16/10] w-full object-cover object-top transition-transform duration-500 group-hover:scale-[1.03]"
            style={project.image.position ? { objectPosition: project.image.position } : undefined}
          />
        </div>
      ) : Art ? (
        <div className="flex aspect-[16/10] items-center justify-center border-b-[1.5px] border-ink bg-paper-deep p-4">
          <Art className="h-full max-h-full w-auto" />
        </div>
      ) : null}
      <div className="flex flex-1 flex-col p-5">
        <p className="folio">
          {project.kind} · {project.year}
        </p>
        <h3 className="display mt-2 text-2xl font-semibold leading-tight">{project.title}</h3>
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
    </>
  );
  return reveal ? (
    <Reveal as="article" delay={delay} className={className}>
      {body}
    </Reveal>
  ) : (
    <article className={className}>{body}</article>
  );
}
