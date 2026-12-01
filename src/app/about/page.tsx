import type { Metadata } from "next";
import JourneyThread from "@/components/JourneyThread";
import Research from "@/components/Research";
import FieldNotes from "@/components/FieldNotes";
import { about } from "@/data/site";

export const metadata: Metadata = {
  title: "About",
  description:
    "The longer story: founding, shipping and research chapters, the published paper in detail, and the topics I keep coming back to.",
  alternates: { canonical: "/about" },
};

export default function AboutPage() {
  return (
    <>
      <header className="mx-auto max-w-6xl px-5 pb-12 pt-12 md:px-8 md:pb-16 md:pt-16">
        <p className="folio">{about.kicker}</p>
        <h1 className="display mt-3 text-5xl font-semibold sm:text-6xl">{about.title}</h1>
        <p className="mt-4 max-w-2xl text-lg text-ink-soft">{about.lede}</p>
      </header>
      <JourneyThread />
      <Research />
      <FieldNotes />
    </>
  );
}
