"use client";

import { useId, useMemo, useState } from "react";
import type { Content } from "@/data/content";
import type { CategoryId, Project } from "@/data/site";
import type { Locale } from "@/i18n/config";
import ProjectCard from "./ProjectCard";

type Data = Pick<Content, "projects" | "categories"> & {
  /** Curated projects, shown first. */
  slugs: readonly string[];
  labels: { all: string; filter: string; stack: string; one: string; other: string };
};

function order(projects: readonly Project[], slugs: readonly string[]): readonly Project[] {
  return [
    ...slugs
      .map((slug) => projects.find((p) => p.slug === slug))
      .filter((p): p is Project => Boolean(p)),
    ...projects.filter((p) => !slugs.includes(p.slug)),
  ];
}

/** Every project in one grid, with a row of filter pills on top. */
export default function WorkArchive({ data, lang }: { data: Data; lang: Locale }) {
  const { projects, categories, slugs, labels } = data;
  const ordered = useMemo(() => order(projects, slugs), [projects, slugs]);
  const [active, setActive] = useState<CategoryId | "all">("all");
  const statusId = useId();

  const pills = useMemo(
    () => [
      { id: "all" as const, label: labels.all, count: ordered.length },
      ...categories
        .map((c) => ({ ...c, count: ordered.filter((p) => p.category === c.id).length }))
        .filter((c) => c.count > 0),
    ],
    [ordered, categories, labels.all],
  );
  const visible = active === "all" ? ordered : ordered.filter((p) => p.category === active);

  return (
    <div>
      <div
        role="group"
        aria-label={labels.filter}
        className="flex flex-wrap gap-2 border-y border-ink/25 py-4"
      >
        {pills.map((p) => (
          <button
            key={p.id}
            type="button"
            className="pill"
            aria-pressed={active === p.id}
            aria-describedby={statusId}
            onClick={() => setActive(p.id)}
          >
            {p.label} <span className="ml-1 opacity-60">{p.count}</span>
          </button>
        ))}
      </div>
      <p id={statusId} role="status" className="sr-only">
        {visible.length} {visible.length === 1 ? labels.one : labels.other}
      </p>

      <ul className="mt-8 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
        {visible.map((p) => (
          <li key={p.slug} id={p.slug} className="scroll-mt-24">
            <ProjectCard project={p} lang={lang} stackLabel={labels.stack} reveal={false} />
          </li>
        ))}
      </ul>
    </div>
  );
}
