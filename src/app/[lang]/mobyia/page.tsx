import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import type { ReactNode } from "react";
import Reveal from "@/components/Reveal";
import MobyiaArchitecture from "@/components/case/MobyiaArchitecture";
import { caseStudy as cs, productUrl } from "@/data/mobyia";
import { profile } from "@/data/site";
import { notFound } from "next/navigation";
import { getContent } from "@/data/content";
import { isLocale, localeHref, type Locale } from "@/i18n/config";

export const metadata: Metadata = {
  title: cs.seo.title,
  description: cs.seo.description,
  alternates: { canonical: "/mobyia", languages: { en: "/mobyia", fr: "/fr/mobyia" } },
  openGraph: {
    title: `${cs.seo.title} · ${profile.name}`,
    description: cs.seo.description,
    type: "article",
    images: [{ url: "/images/mobyia/mobyia-card.webp", width: 1800, height: 900, alt: "Three Mobyia iPhone screens" }],
  },
};

function NewTab() {
  return <span className="sr-only"> (opens in a new tab)</span>;
}

function Section({
  id,
  meta,
  wide = false,
  children,
}: {
  id: string;
  meta: { number: string; label: string; title: string };
  wide?: boolean;
  children: ReactNode;
}) {
  const heading = (
    <>
      <p className="folio">
        <span className="text-vermilion">{meta.number}</span> · {meta.label}
      </p>
      <h2 id={`${id}-title`} className="display mt-3 text-4xl font-semibold sm:text-5xl">
        {meta.title}
      </h2>
    </>
  );
  return (
    <section id={id} aria-labelledby={`${id}-title`} className="case-section scroll-mt-20">
      {wide ? (
        <>
          <div className="max-w-3xl">{heading}</div>
          <div className="mt-10">{children}</div>
        </>
      ) : (
        <div className="grid gap-8 md:grid-cols-12 md:gap-12">
          <div className="min-w-0 md:col-span-4">
            <div className="md:sticky md:top-24">{heading}</div>
          </div>
          <div className="min-w-0 md:col-span-8">{children}</div>
        </div>
      )}
    </section>
  );
}

function Phone({
  src,
  alt,
  sizes,
  priority = false,
}: {
  src: string;
  alt: string;
  sizes: string;
  priority?: boolean;
}) {
  return (
    <div className="phone">
      <Image src={src} alt={alt} width={780} height={1688} sizes={sizes} priority={priority} />
    </div>
  );
}

export default async function MobyiaCaseStudy({ params }: { params: Promise<{ lang: string }> }) {
  const { lang: raw } = await params;
  if (!isLocale(raw)) notFound();
  const lang: Locale = raw;
  const { ui } = getContent(lang);
  const { hero, sections, labels } = cs;

  return (
    // The case study is written in English only for now.
    <article lang="en" className="mx-auto max-w-6xl px-5 pt-8 md:px-8 md:pt-10">
      {ui.caseStudyInEnglish && (
        <p lang={lang} className="mb-6 rounded border border-ink/30 bg-card px-4 py-2 text-sm">
          {ui.caseStudyInEnglish}
        </p>
      )}
      {/* Running head */}
      <div className="flex items-center justify-between gap-4 border-b-[3px] border-double border-ink pb-3">
        <p className="folio">{cs.folio}</p>
        <Link href={localeHref(lang, "/work")} className="folio story-link">
          <span aria-hidden="true">←</span> {cs.back}
        </Link>
      </div>

      {/* Opening spread */}
      <header className="grid items-center gap-12 py-12 md:grid-cols-12 md:gap-10 md:py-16">
        <div className="md:col-span-7">
          <p className="folio">{hero.kicker}</p>
          <h1 className="display mt-4 text-5xl font-semibold sm:text-6xl lg:text-7xl">
            {hero.titleStart} <em className="font-medium text-vermilion">{hero.titleEmphasis}</em>
          </h1>
          <p className="mt-6 max-w-xl text-lg text-ink-soft md:text-xl md:leading-relaxed">{hero.lede}</p>
          <p className="mt-4 max-w-xl text-[0.97rem] font-semibold">{hero.note}</p>
          <div className="mt-8 flex flex-wrap items-center gap-x-7 gap-y-4">
            <a href={hero.cta.href} target="_blank" rel="noopener noreferrer" className="btn btn-solid">
              {hero.cta.label} <span aria-hidden="true">↗</span>
              <NewTab />
            </a>
            <a href="#decisions" className="story-link text-[0.95rem] font-semibold">
              Skip to the hard parts <span aria-hidden="true">↓</span>
            </a>
          </div>
        </div>
        <div className="md:col-span-5">
          <figure className="case-hero-figure">
            <div className="folio mb-4 flex justify-between gap-4 px-1">
              <span className="text-vermilion">Fig. 0</span>
              <span>The home screen</span>
            </div>
            <Phone
              src={hero.image.src}
              alt={hero.image.alt}
              sizes="(min-width: 768px) 320px, 70vw"
              priority
            />
          </figure>
        </div>
      </header>

      {/* Facts */}
      <dl className="grid gap-px border-y border-ink bg-ink/25 sm:grid-cols-2 lg:grid-cols-4">
        {cs.meta.map((m) => (
          <div key={m.label} className="bg-paper py-4 sm:px-4">
            <dt className="folio">{m.label}</dt>
            <dd className="mt-1 text-[0.97rem] leading-snug">{m.value}</dd>
          </div>
        ))}
      </dl>

      {/* Numbers */}
      <Reveal>
        <dl
          aria-label="Mobyia in numbers"
          className="mt-12 grid grid-cols-1 gap-px overflow-hidden border border-ink/50 bg-ink/30 sm:grid-cols-2 lg:grid-cols-3"
        >
          {cs.stats.map((s) => (
            <div key={s.label} className="flex flex-col bg-paper px-5 py-5 md:px-6 md:py-6">
              <dt className="order-2 mt-2 font-semibold leading-snug">{s.label}</dt>
              <dd className="order-1 display whitespace-nowrap text-4xl font-semibold md:text-5xl">{s.value}</dd>
              <dd className="order-3 mt-1 text-sm text-ink-soft">{s.note}</dd>
            </div>
          ))}
        </dl>
      </Reveal>

      {/* 01 · Brief */}
      <Section id="brief" meta={sections.brief}>
        <div className="space-y-5 text-lg leading-relaxed">
          {cs.brief.paragraphs.map((p, i) => (
            <p key={i} className={i === 0 ? "text-ink-soft" : "font-semibold"}>
              {p}
            </p>
          ))}
        </div>
        <ul className="mt-10 grid gap-px overflow-hidden border border-ink/50 bg-ink/30 sm:grid-cols-3">
          {cs.brief.constraints.map((c) => (
            <li key={c.title} className="bg-card p-5">
              <p className="font-semibold">{c.title}</p>
              <p className="mt-2 text-[0.95rem] text-ink-soft">{c.body}</p>
            </li>
          ))}
        </ul>
      </Section>

      {/* 02 · Product */}
      <Section id="product" meta={sections.product} wide>
        <ul className="case-screens">
          {cs.screens.items.map((s, i) => (
            <li key={s.src}>
              <figure>
                <Phone src={s.src} alt={s.alt} sizes="(min-width: 1024px) 300px, (min-width: 640px) 42vw, 72vw" />
                <figcaption className="mt-4 text-[0.95rem] leading-snug">
                  <span className="folio mr-2 text-vermilion">{String(i + 1).padStart(2, "0")}</span>
                  {s.caption}
                </figcaption>
              </figure>
            </li>
          ))}
        </ul>
        <p className="mt-6 text-sm italic text-ink-soft">{cs.screens.note}</p>
      </Section>

      {/* 03 · System */}
      <Section id="system" meta={sections.system} wide>
        <p className="max-w-3xl text-lg text-ink-soft">{cs.system.lede}</p>
        <figure aria-labelledby="arch-caption" className="mt-10">
          <figcaption className="mb-4 flex flex-wrap items-baseline justify-between gap-x-6 gap-y-1">
            <p id="arch-caption" className="display text-2xl font-semibold">
              <span className="folio mr-3 align-middle text-vermilion">{cs.system.figure}</span>
              {cs.system.figureTitle}
            </p>
            <p className="text-xs italic text-ink-soft">{cs.system.figureNote}</p>
          </figcaption>
          <div className="page-card overflow-x-auto p-4 md:p-6">
            <MobyiaArchitecture className="h-auto w-full min-w-[720px]" />
          </div>
          <p className="mt-2 text-xs italic text-ink-soft md:hidden">Swipe the figure sideways to see all of it.</p>
          <ol className="mt-10 grid gap-8 sm:grid-cols-2 lg:grid-cols-4 lg:gap-10">
            {cs.system.steps.map((s, i) => (
              <li key={s.title}>
                <span
                  aria-hidden="true"
                  className="flex h-7 w-7 items-center justify-center rounded-full bg-vermilion text-sm font-bold text-paper"
                >
                  {i + 1}
                </span>
                <p className="mt-3 font-semibold">{s.title}</p>
                <p className="mt-1 text-[0.95rem] text-ink-soft">{s.body}</p>
              </li>
            ))}
          </ol>
        </figure>
        <p className="mt-10 max-w-3xl border-l-2 border-ink pl-5 text-[0.97rem] text-ink-soft">
          {cs.system.transit}
        </p>
      </Section>

      {/* 04 · Decisions */}
      <Section id="decisions" meta={sections.decisions} wide>
        <ol className="border-t border-ink">
          {cs.decisions.map((d, i) => (
            <li key={d.title} className="border-b border-ink py-10 md:py-14">
              <Reveal as="article" className="grid gap-6 md:grid-cols-12 md:gap-12">
                <header className="self-start md:sticky md:top-24 md:col-span-4">
                  <p aria-hidden="true" className="case-number">
                    {String(i + 1).padStart(2, "0")}
                  </p>
                  <h3 className="display mt-3 text-3xl font-semibold md:text-[2.1rem]">{d.title}</h3>
                </header>
                <dl className="case-spec md:col-span-8">
                  <div>
                    <dt className="folio">{labels.problem}</dt>
                    <dd className="text-ink-soft">{d.problem}</dd>
                  </div>
                  <div>
                    <dt className="folio">{labels.action}</dt>
                    <dd className="text-ink-soft">{d.action}</dd>
                  </div>
                  <div>
                    <dt className="folio">{labels.result}</dt>
                    <dd className="font-semibold">{d.result}</dd>
                  </div>
                  <div>
                    <dt className="folio">{labels.tradeoff}</dt>
                    <dd className="text-ink-soft">{d.tradeoff}</dd>
                  </div>
                </dl>
              </Reveal>
            </li>
          ))}
        </ol>
      </Section>

      {/* 05 · Evaluation */}
      <Section id="evaluation" meta={sections.evaluation}>
        <p className="text-lg text-ink-soft">{cs.evaluation.lede}</p>
        <div className="mt-8 overflow-x-auto">
          <table className="case-table">
            <caption className="sr-only">Model comparison for the assistant, 21 November 2026</caption>
            <thead>
              <tr>
                {cs.evaluation.columns.map((c, i) => (
                  <th key={i} scope="col">
                    {c}
                  </th>
                ))}
              </tr>
            </thead>
            <tbody>
              {cs.evaluation.rows.map((r) => (
                <tr key={r[0]}>
                  <th scope="row">{r[0]}</th>
                  <td>{r[1]}</td>
                  <td>{r[2]}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
        <p className="mt-3 text-xs italic text-ink-soft">{cs.evaluation.caption}</p>
        <p className="mt-6 text-[1.02rem]">{cs.evaluation.reading}</p>
      </Section>

      {/* 06 · Errata */}
      <Section id="errata" meta={sections.errata}>
        <ol className="grid gap-5 sm:grid-cols-2">
          {cs.errata.map((e, i) => (
            <li key={e.title} className="page-card p-5 md:p-6">
              <p className="folio text-vermilion">Erratum {i + 1}</p>
              <h3 className="display mt-2 text-2xl font-semibold leading-tight">{e.title}</h3>
              <p className="mt-3 text-[0.95rem] text-ink-soft">{e.body}</p>
            </li>
          ))}
        </ol>
      </Section>

      {/* 07 · Timeline */}
      <Section id="timeline" meta={sections.timeline}>
        <ol className="divide-y divide-ink/20 border-y border-ink">
          {cs.timeline.map((t) => (
            <li key={t.date} className="grid grid-cols-[6.5rem_1fr] gap-4 py-3.5 sm:grid-cols-[8rem_1fr]">
              <span className="font-display text-xl italic leading-tight text-vermilion">{t.date}</span>
              <span className="text-[0.97rem]">{t.text}</span>
            </li>
          ))}
        </ol>
        <p className="mt-3 text-xs italic text-ink-soft">All dates November 2026.</p>
      </Section>

      {/* 08 · Next */}
      <Section id="next" meta={sections.next}>
        <ol className="space-y-4">
          {cs.next.map((n, i) => (
            <li key={n} className="flex gap-4 text-[1.02rem]">
              <span aria-hidden="true" className="folio mt-1 w-6 shrink-0 text-vermilion">
                {String(i + 1).padStart(2, "0")}
              </span>
              <span>{n}</span>
            </li>
          ))}
        </ol>
      </Section>

      {/* Close */}
      <Reveal>
        <section
          aria-labelledby="close-title"
          className="page-card mt-20 flex flex-col items-start justify-between gap-6 p-6 md:mt-28 md:flex-row md:items-center md:p-10"
        >
          <div>
            <h2 id="close-title" className="display text-3xl font-semibold md:text-4xl">
              {cs.closing.title}
            </h2>
            <p className="mt-3 max-w-xl text-ink-soft">{cs.closing.body}</p>
          </div>
          <div className="flex shrink-0 flex-wrap gap-3">
            <a href={productUrl} target="_blank" rel="noopener noreferrer" className="btn btn-solid">
              {cs.closing.product} <span aria-hidden="true">↗</span>
              <NewTab />
            </a>
            <a href={`mailto:${profile.email}`} className="btn btn-ghost">
              {cs.closing.contact}
            </a>
          </div>
        </section>
      </Reveal>

      <p className="mt-10 text-right">
        <Link href={localeHref(lang, "/work")} className="folio story-link">
          <span aria-hidden="true">←</span> Back to all work
        </Link>
      </p>
    </article>
  );
}
