import type { Content } from "@/data/content";
import type { Locale } from "@/i18n/config";
import Reveal from "./Reveal";
import { ControlLoop, GridWorld, RoverLidar } from "./art/Illustrations";
import ThreadMachine from "./art/ThreadMachine";

const ART = {
  control: ControlLoop,
  rover: RoverLidar,
  rl: GridWorld,
} as const;

export default function FieldNotes({ c }: { c: Content; lang: Locale }) {
  const { fieldNotes, ui } = c;
  return (
    <section
      id="field-notes"
      aria-labelledby="notes-title"
      className="mx-auto max-w-6xl px-5 pt-20 md:px-8 md:pt-28"
    >
      <Reveal className="max-w-3xl">
        <p className="folio">{fieldNotes.kicker}</p>
        <h2
          id="notes-title"
          className="display mt-3 text-4xl font-semibold sm:text-5xl md:text-6xl"
        >
          {fieldNotes.title}
        </h2>
      </Reveal>

      <ul className="mt-10 grid gap-6 md:grid-cols-3 md:gap-8">
        {fieldNotes.figures.map((f, i) => {
          const Art = ART[f.id as keyof typeof ART];
          return (
            <li key={f.id}>
              <Reveal delay={i * 90}>
                <figure className="page-card h-full p-4">
                  <div className="bg-paper-deep/70 p-2">
                    <Art className="h-auto w-full" />
                  </div>
                  <figcaption className="mt-4">
                    <p className="folio">{f.fig}</p>
                    <p className="display mt-1 text-2xl font-semibold">
                      {f.title}
                    </p>
                    <p className="mt-2 text-[0.97rem] text-ink-soft">{f.body}</p>
                  </figcaption>
                </figure>
              </Reveal>
            </li>
          );
        })}
      </ul>

      <Reveal className="field-experiment">
        <div className="field-experiment-art">
          <ThreadMachine t={ui.machine} />
        </div>
        <div className="field-experiment-copy">
          <p className="folio">{fieldNotes.experiment.kicker}</p>
          <h3 className="display mt-3 text-3xl font-semibold sm:text-4xl">
            {fieldNotes.experiment.title}
          </h3>
          <p className="mt-4 max-w-md text-ink-soft">{fieldNotes.experiment.body}</p>
          <p className="field-experiment-instruction">{fieldNotes.experiment.instruction}</p>
          <p className="hand mt-5 text-2xl">{fieldNotes.experiment.note}</p>
        </div>
      </Reveal>
    </section>
  );
}
