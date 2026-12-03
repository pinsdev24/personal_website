import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import type { ReactNode } from "react";
import { notFound } from "next/navigation";
import Reveal from "@/components/Reveal";
import { getStory, productUrl } from "@/data/afrikdelices";
import { profile } from "@/data/site";
import { NEW_TAB, isLocale, localeHref, type Locale } from "@/i18n/config";

type Props = { params: Promise<{ lang: string }> };

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { lang: raw } = await params;
  const lang: Locale = isLocale(raw) ? raw : "en";
  const s = getStory(lang);
  return {
    title: s.seo.title,
    description: s.seo.description,
    alternates: {
      canonical: localeHref(lang, "/afrikdelices"),
      languages: { en: "/afrikdelices", fr: "/fr/afrikdelices" },
    },
    openGraph: {
      title: `${s.seo.title} · ${profile.name}`,
      description: s.seo.description,
      type: "article",
      images: [{ url: "/images/projects/afrik-delices-hero.webp", alt: s.hero.image.alt }],
    },
  };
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

function Phone({ src, alt, sizes, priority = false }: { src: string; alt: string; sizes: string; priority?: boolean }) {
  return (
    <div className="phone">
      <Image src={src} alt={alt} width={780} height={1688} sizes={sizes} priority={priority} />
    </div>
  );
}

export default async function AfrikDelicesStory({ params }: Props) {
  const { lang: raw } = await params;
  if (!isLocale(raw)) notFound();
  const lang: Locale = raw;
  const s = getStory(lang);
  const newTab = <span className="sr-only"> {NEW_TAB[lang]}</span>;

  return (
    <article lang={lang} className="mx-auto max-w-6xl px-5 pt-8 md:px-8 md:pt-10">
      {/* Running head */}
      <div className="flex items-center justify-between gap-4 border-b-[3px] border-double border-ink pb-3">
        <p className="folio">{s.folio}</p>
        <Link href={localeHref(lang, "/work")} className="folio story-link">
          <span aria-hidden="true">←</span> {s.back}
        </Link>
      </div>

      {/* Opening spread */}
      <header className="grid items-center gap-12 py-12 md:grid-cols-12 md:gap-10 md:py-16">
        <div className="md:col-span-7">
          <p className="folio">{s.hero.kicker}</p>
          <h1 className="display mt-4 text-5xl font-semibold sm:text-6xl lg:text-7xl">
            {s.hero.titleStart} <em className="font-medium text-vermilion">{s.hero.titleEmphasis}</em>
          </h1>
          <p className="mt-6 max-w-xl text-lg text-ink-soft md:text-xl md:leading-relaxed">{s.hero.lede}</p>
          <p className="mt-4 max-w-xl text-[0.97rem] font-semibold">{s.hero.note}</p>
          <div className="mt-8 flex flex-wrap items-center gap-x-7 gap-y-4">
            <a href={productUrl} target="_blank" rel="noopener noreferrer" className="btn btn-solid">
              {s.hero.cta} <span aria-hidden="true">↗</span>
              {newTab}
            </a>
            <a href="#roots" className="story-link text-[0.95rem] font-semibold">
              {s.hero.skip} <span aria-hidden="true">↓</span>
            </a>
          </div>
        </div>
        <div className="md:col-span-5">
          <figure className="case-hero-figure">
            <div className="folio mb-4 flex justify-between gap-4 px-1">
              <span className="text-vermilion">{s.hero.figure}</span>
              <span>{s.hero.figureLabel}</span>
            </div>
            <Phone src={s.hero.image.src} alt={s.hero.image.alt} sizes="(min-width: 768px) 320px, 70vw" priority />
          </figure>
        </div>
      </header>

      {/* Facts */}
      <dl className="grid gap-px border-y border-ink bg-ink/25 sm:grid-cols-2 lg:grid-cols-4">
        {s.meta.map((m) => (
          <div key={m.label} className="bg-paper py-4 sm:px-4">
            <dt className="folio">{m.label}</dt>
            <dd className="mt-1 text-[0.97rem] leading-snug">{m.value}</dd>
          </div>
        ))}
      </dl>

      {/* 01 · Roots */}
      <Section id="roots" meta={s.sections.roots}>
        <div className="space-y-5 text-lg leading-relaxed">
          {s.roots.paragraphs.map((p, i, all) =>
            i === all.length - 1 ? (
              <p key={i} className="display pt-3 text-2xl font-semibold leading-snug md:text-3xl">
                {p}
              </p>
            ) : (
              <p key={i} className="text-ink-soft">
                {p}
              </p>
            ),
          )}
        </div>
      </Section>

      {/* 02 · The name */}
      <Section id="name" meta={s.sections.name}>
        <dl className="grid gap-px overflow-hidden border border-ink/50 bg-ink/30 sm:grid-cols-2">
          {s.name.parts.map((p) => (
            <div key={p.word} className="bg-card p-5 md:p-6">
              <dt className="display text-3xl font-semibold italic text-vermilion">{p.word}</dt>
              <dd className="mt-3 text-[0.97rem] leading-relaxed text-ink-soft">{p.body}</dd>
            </div>
          ))}
        </dl>
        <p className="folio mt-10">{s.name.dishesLabel}</p>
        <ul className="mt-4 grid gap-5 sm:grid-cols-3">
          {s.name.dishes.map((d) => (
            <li key={d.src}>
              <figure>
                <div className="relative aspect-[4/3] overflow-hidden border-[1.5px] border-ink bg-paper-deep">
                  <Image src={d.src} alt={d.alt} fill sizes="(min-width: 640px) 30vw, 90vw" className="object-cover" />
                </div>
                <figcaption className="mt-2 text-[0.95rem] leading-snug">
                  <span className="folio mr-2 text-vermilion">{d.country}</span>
                  {d.dish}
                </figcaption>
              </figure>
            </li>
          ))}
        </ul>
      </Section>

      {/* 03 · Values */}
      <Section id="values" meta={s.sections.values} wide>
        <p className="max-w-3xl text-lg leading-relaxed text-ink-soft">{s.values.lede}</p>
        <div className="mt-10 grid items-start gap-10 md:grid-cols-12 md:gap-12">
          <ol className="space-y-8 md:col-span-6">
            {s.values.items.map((v, i) => (
              <li key={v.title} className="grid grid-cols-[3.5rem_1fr] gap-4">
                <span aria-hidden="true" className="case-number !text-5xl">
                  {String(i + 1).padStart(2, "0")}
                </span>
                <div>
                  <h3 className="display text-2xl font-semibold">{v.title}</h3>
                  <p className="mt-2 text-[0.97rem] leading-relaxed text-ink-soft">{v.body}</p>
                </div>
              </li>
            ))}
          </ol>
          <figure className="md:col-span-6">
            <div className="relative aspect-[3/2] overflow-hidden border-[1.5px] border-ink bg-paper-deep">
              <Image
                src={s.values.photo.src}
                alt={s.values.photo.alt}
                fill
                sizes="(min-width: 768px) 45vw, 90vw"
                className="object-cover"
              />
            </div>
            <figcaption className="mt-2 text-sm italic text-ink-soft">{s.values.photo.caption}</figcaption>
          </figure>
        </div>
      </Section>

      {/* 04 · Product */}
      <Section id="product" meta={s.sections.product} wide>
        <p className="max-w-3xl text-lg leading-relaxed text-ink-soft">{s.product.lede}</p>
        <ul className="case-screens mt-10">
          {s.product.screens.map((sc, i) => (
            <li key={sc.src}>
              <figure>
                <Phone src={sc.src} alt={sc.alt} sizes="(min-width: 1024px) 300px, (min-width: 640px) 42vw, 72vw" />
                <figcaption className="mt-4 text-[0.95rem] leading-snug">
                  <span className="folio mr-2 text-vermilion">{String(i + 1).padStart(2, "0")}</span>
                  {sc.caption}
                </figcaption>
              </figure>
            </li>
          ))}
        </ul>
        <p className="mt-6 text-sm italic text-ink-soft">{s.product.note}</p>

        <Reveal>
          <dl
            aria-label={s.stats.label}
            className="mt-14 grid grid-cols-1 gap-px overflow-hidden border border-ink/50 bg-ink/30 sm:grid-cols-3"
          >
            {s.stats.items.map((st) => (
              <div key={st.label} className="flex flex-col bg-paper px-5 py-5 md:px-6 md:py-6">
                <dt className="order-2 mt-2 font-semibold leading-snug">{st.label}</dt>
                <dd className="order-1 display whitespace-nowrap text-4xl font-semibold md:text-5xl">{st.value}</dd>
                <dd className="order-3 mt-1 text-sm text-ink-soft">{st.note}</dd>
              </div>
            ))}
          </dl>
        </Reveal>
      </Section>

      {/* 05 · Vision */}
      <Section id="vision" meta={s.sections.vision}>
        <div className="space-y-5 text-lg leading-relaxed">
          {s.vision.paragraphs.map((p, i) => (
            <p key={i} className={i === 0 ? "font-semibold" : "text-ink-soft"}>
              {p}
            </p>
          ))}
        </div>
        <ol className="mt-8 space-y-4 border-t border-ink pt-6">
          {s.vision.horizon.map((h, i) => (
            <li key={h} className="flex gap-4 text-[1.02rem]">
              <span aria-hidden="true" className="folio mt-1 w-6 shrink-0 text-vermilion">
                {String(i + 1).padStart(2, "0")}
              </span>
              <span>{h}</span>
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
            <h2 id="close-title" className="display text-3xl font-semibold italic md:text-4xl">
              {s.closing.quote}
            </h2>
            <p className="mt-3 max-w-xl text-ink-soft">{s.closing.body}</p>
          </div>
          <div className="flex shrink-0 flex-wrap gap-3">
            <a href={productUrl} target="_blank" rel="noopener noreferrer" className="btn btn-solid">
              {s.closing.product} <span aria-hidden="true">↗</span>
              {newTab}
            </a>
            <a href={`mailto:${profile.email}`} className="btn btn-ghost">
              {s.closing.contact}
            </a>
          </div>
        </section>
      </Reveal>

      <p className="mt-10 text-right">
        <Link href={localeHref(lang, "/work")} className="folio story-link">
          <span aria-hidden="true">←</span> {s.closing.allWork}
        </Link>
      </p>
    </article>
  );
}
