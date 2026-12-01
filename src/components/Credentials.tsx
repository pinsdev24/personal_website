import Image from "next/image";
import Link from "next/link";
import type { Content } from "@/data/content";
import { localeHref, type Locale } from "@/i18n/config";
import Reveal from "./Reveal";

export default function Credentials({ c, lang }: { c: Content; lang: Locale }) {
  const { certifications, credentials, research, ui } = c;
  const L = (href: string) => localeHref(lang, href);
  return (
    <section
      id="credentials"
      aria-labelledby="credentials-title"
      className="mx-auto max-w-6xl px-5 pt-20 md:px-8 md:pt-24"
    >
      <p className="folio">{credentials.kicker}</p>
      <h2 id="credentials-title" className="display mt-3 text-4xl font-semibold sm:text-5xl">
        {credentials.title}
      </h2>

      <div className="mt-10 grid gap-8 md:grid-cols-12 md:gap-10">
        <Reveal className="page-card p-6 md:col-span-7 md:p-8">
          <p className="folio text-vermilion">{credentials.paperLabel}</p>
          <h3 className="display mt-3 text-2xl font-semibold leading-tight md:text-3xl">
            {research.title}
          </h3>
          <p className="mt-3 text-sm font-semibold">{research.authors}</p>
          <p className="text-sm text-ink-soft">{research.venue}</p>
          <p className="mt-4 text-ink-soft">{credentials.paperSummary}</p>
          <div className="mt-6 flex flex-wrap items-center gap-x-5 gap-y-3">
            {research.links.map((l, i) => (
              <a
                key={l.href}
                href={l.href}
                target="_blank"
                rel="noopener noreferrer"
                className={i === 0 ? "btn btn-solid !min-h-0 !px-4 !py-1.5 !text-sm" : "story-link text-sm font-semibold"}
              >
                {l.label} <span aria-hidden="true">↗</span>
                <span className="sr-only"> {ui.opensInNewTab}</span>
              </a>
            ))}
            <Link href={L(credentials.paperMore.href)} className="story-link text-sm font-semibold">
              {credentials.paperMore.label} <span aria-hidden="true">→</span>
            </Link>
          </div>
        </Reveal>

        <div className="md:col-span-5">
          <h3 className="folio">{credentials.certsLabel}</h3>
          <ul className="mt-3 border-b border-ink/20">
            {certifications.items.map((c) => (
              <li key={c.title} className="border-t border-ink/20">
                <a
                  href={c.href}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="group flex items-center gap-4 py-4"
                >
                  <span className="relative h-14 w-14 shrink-0 overflow-hidden border border-ink/50 bg-card">
                    <Image src={c.image} alt="" fill sizes="56px" className="object-contain p-1" />
                  </span>
                  <span className="min-w-0 flex-1">
                    <span className="block font-semibold leading-snug">{c.title}</span>
                    <span className="block text-sm text-ink-soft">{c.issuer}</span>
                  </span>
                  <span className="text-sm font-semibold">
                    <span className="story-link">
                      {credentials.verify} <span aria-hidden="true">↗</span>
                    </span>
                    <span className="sr-only"> {c.title} {ui.opensInNewTab}</span>
                  </span>
                </a>
              </li>
            ))}
          </ul>
        </div>
      </div>
    </section>
  );
}
