import type { Content } from "@/data/content";
import ImageSlot from "./ImageSlot";
import Reveal from "./Reveal";

/**
 * The thread on /about: one compact row per chapter along a vermilion stitch.
 * Year, what happened, what it taught, and a small photo.
 */
export default function Journey({ journey }: { journey: Content["journey"] }) {
  return (
    <section
      id="journey"
      aria-labelledby="journey-title"
      className="mx-auto max-w-6xl px-5 pt-4 md:px-8"
    >
      <Reveal className="max-w-3xl">
        <p className="folio">{journey.kicker}</p>
        <h2 id="journey-title" className="display mt-3 text-4xl font-semibold sm:text-5xl">
          {journey.title}
        </h2>
        <p className="mt-3 text-lg text-ink-soft">{journey.lede}</p>
      </Reveal>

      <ol className="journey-list mt-10 md:mt-14">
        {journey.stops.map((stop, i) => (
          <li key={stop.year + stop.title} className="journey-row">
            <span className="journey-knot" aria-hidden="true" />
            <Reveal delay={i * 60} className="journey-row-inner">
              <p className="journey-year">{stop.year}</p>
              <div className="journey-copy">
                <h3 className="display text-2xl font-semibold sm:text-3xl">{stop.title}</h3>
                <p className="folio mt-2 text-vermilion">{stop.tag}</p>
                <p className="mt-3 text-ink-soft">{stop.body}</p>
                <p className="journey-lesson">
                  <span className="journey-lesson-label">{journey.lessonLabel}</span>
                  {stop.lesson}
                </p>
              </div>
              {stop.image && (
                <ImageSlot
                  slot={stop.image}
                  sizes="(min-width: 768px) 15rem, 80vw"
                  className="journey-photo"
                  captionClassName="hand mt-2 text-center text-lg leading-tight text-vermilion"
                />
              )}
            </Reveal>
          </li>
        ))}
      </ol>
    </section>
  );
}
