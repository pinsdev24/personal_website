import type { Content } from "@/data/content";
import type { Locale } from "@/i18n/config";
import Reveal from "./Reveal";

export default function Skills({ c }: { c: Content; lang: Locale }) {
  const { skills } = c;
  return (
    <section
      id="skills"
      aria-labelledby="skills-title"
      className="mx-auto max-w-6xl px-5 pt-20 md:px-8 md:pt-24"
    >
      <p className="folio">{skills.kicker}</p>
      <h2 id="skills-title" className="display mt-3 text-4xl font-semibold sm:text-5xl">
        {skills.title}
      </h2>
      <div className="mt-10 grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
        {skills.groups.map((g, i) => (
          <Reveal key={g.name} delay={i * 60} className="border-t-[3px] border-double border-ink pt-4">
            <h3 className="display text-xl font-semibold">{g.name}</h3>
            <ul className="mt-3 space-y-1.5 text-[0.97rem]">
              {g.items.map((item) => (
                <li key={item} className="flex gap-2">
                  <span aria-hidden="true" className="text-vermilion">·</span>
                  {item}
                </li>
              ))}
            </ul>
          </Reveal>
        ))}
      </div>
    </section>
  );
}
