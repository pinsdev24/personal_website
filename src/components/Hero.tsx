import Image from "next/image";
import Link from "next/link";
import type { Content } from "@/data/content";
import { localeHref, type Locale } from "@/i18n/config";
import ProjectLink, { linkArrow } from "./ProjectLink";

export default function Hero({ c, lang }: { c: Content; lang: Locale }) {
  const { hero, profile, proofs, ui } = c;
  const L = (href: string) => localeHref(lang, href);
  return (
    <section aria-labelledby="hero-title" className="cover">
      <div className="mx-auto max-w-6xl px-5 md:px-8">
        <div className="cover-spread">
          <div className="cover-copy">
            <p className="cover-name">{profile.name}</p>
            <h1 id="hero-title" className="display cover-title font-semibold">
              {hero.headline.before && <span>{hero.headline.before} </span>}
              <em>{hero.headline.emphasis}</em> <span>{hero.headline.after}</span>
            </h1>
            <p className="cover-intro text-ink-soft">{hero.intro}</p>
            <p className="cover-status">
              <span className="status-dot" aria-hidden="true" />
              {profile.availability}
            </p>
            <div className="cover-actions">
              <Link href={L(hero.cta.primary.href)} className="btn btn-solid">
                {hero.cta.primary.label} <span aria-hidden="true">↓</span>
              </Link>
              {profile.cv ? (
                <a href={profile.cv} className="btn btn-ghost" download>
                  {hero.cta.cv} <span aria-hidden="true">↓</span>
                </a>
              ) : (
                <Link href={L(hero.cta.secondary.href)} className="btn btn-ghost">
                  {hero.cta.secondary.label}
                </Link>
              )}
            </div>
            <ul className="cover-links">
              {profile.cv && (
                <li>
                  <Link href={L(hero.cta.secondary.href)} className="story-link">
                    {hero.cta.secondary.label}
                  </Link>
                </li>
              )}
              {profile.links.map((l) => (
                <li key={l.href}>
                  <a href={l.href} target="_blank" rel="noopener noreferrer" className="story-link">
                    {l.label} <span aria-hidden="true">↗</span>
                    <span className="sr-only"> {ui.opensInNewTab}</span>
                  </a>
                </li>
              ))}
            </ul>
          </div>
          <div className="cover-portrait">
            <figure className="cover-portrait-frame tape">
              <Image
                src={profile.portrait.src}
                alt={profile.portrait.alt}
                width={800}
                height={1000}
                sizes="(min-width: 768px) 320px, 70vw"
                priority
              />
              <figcaption className="cover-portrait-caption">
                <span className="hand">{hero.portraitNote}</span>
              </figcaption>
            </figure>
          </div>
        </div>

        <ul className="proof-strip" aria-label={ui.atAGlance}>
          {proofs.map((p) => (
            <li key={p.value}>
              <ProjectLink lang={lang} href={p.href} className="proof-item">
                <span className="proof-value">{p.value}</span>
                <span className="proof-label">
                  {p.label} <span aria-hidden="true">{linkArrow(p.href)}</span>
                </span>
              </ProjectLink>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
