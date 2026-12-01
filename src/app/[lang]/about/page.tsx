import type { Metadata } from "next";
import { notFound } from "next/navigation";
import Journey from "@/components/Journey";
import Research from "@/components/Research";
import FieldNotes from "@/components/FieldNotes";
import { getContent } from "@/data/content";
import { isLocale, localeHref, type Locale } from "@/i18n/config";

type Props = { params: Promise<{ lang: string }> };

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { lang } = await params;
  const c = getContent(isLocale(lang) ? lang : "en");
  return {
    title: c.about.kicker,
    description: c.ui.aboutMeta.description,
    alternates: {
      canonical: localeHref(isLocale(lang) ? lang : "en", "/about"),
      languages: { en: "/about", fr: "/fr/about" },
    },
  };
}

export default async function AboutPage({ params }: Props) {
  const { lang: raw } = await params;
  if (!isLocale(raw)) notFound();
  const lang: Locale = raw;
  const c = getContent(lang);
  return (
    <>
      <header className="mx-auto max-w-6xl px-5 pb-12 pt-12 md:px-8 md:pb-16 md:pt-16">
        <p className="folio">{c.about.kicker}</p>
        <h1 className="display mt-3 text-5xl font-semibold sm:text-6xl">{c.about.title}</h1>
        <div className="mt-5 max-w-2xl space-y-4 text-lg text-ink-soft">
          {c.about.intro.map((para) => (
            <p key={para.slice(0, 24)}>{para}</p>
          ))}
        </div>
      </header>
      <Journey journey={c.journey} />
      <Research c={c} lang={lang} />
      <FieldNotes c={c} lang={lang} />
    </>
  );
}
