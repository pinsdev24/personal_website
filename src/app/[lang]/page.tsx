import Hero from "@/components/Hero";
import SelectedWork from "@/components/SelectedWork";
import Experience from "@/components/Experience";
import Skills from "@/components/Skills";
import Credentials from "@/components/Credentials";
import { getContent } from "@/data/content";
import { isLocale } from "@/i18n/config";
import { notFound } from "next/navigation";

export default async function Home({ params }: { params: Promise<{ lang: string }> }) {
  const { lang } = await params;
  if (!isLocale(lang)) notFound();
  const c = getContent(lang);
  return (
    <>
      <Hero c={c} lang={lang} />
      <SelectedWork c={c} lang={lang} />
      <Experience c={c} lang={lang} />
      <Skills c={c} lang={lang} />
      <Credentials c={c} lang={lang} />
    </>
  );
}
