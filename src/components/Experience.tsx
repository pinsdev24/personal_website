import Link from "next/link";
import { experience } from "@/data/site";
import Reveal from "./Reveal";

type Row = {
  period: string;
  role: string;
  org: string;
  href?: string;
  body: string;
  tags?: readonly string[];
};

function Entry({ row }: { row: Row }) {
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
              <span className="sr-only"> (opens in a new tab)</span>
            </a>
          ) : (
            row.org
          )}
        </h3>
        <p className="mt-2 max-w-2xl text-ink-soft">{row.body}</p>
        {row.tags && (
          <ul className="mt-3 flex flex-wrap gap-1.5" aria-label="Focus">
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

export default function Experience() {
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
        <Link href={experience.more.href} className="story-link font-semibold">
          {experience.more.label} <span aria-hidden="true">→</span>
        </Link>
      </Reveal>

      <ol className="mt-8 border-b border-ink/20">
        {experience.roles.map((r) => (
          <Entry key={r.org} row={r} />
        ))}
      </ol>

      <h3 className="folio mt-10">Education</h3>
      <ol className="mt-2 border-b border-ink/20">
        <Entry row={experience.education} />
      </ol>
    </section>
  );
}
