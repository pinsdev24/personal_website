import Image from "next/image";
import Link from "next/link";
import { hero, profile, proofs } from "@/data/site";
import ProjectLink, { linkArrow } from "./ProjectLink";

export default function Hero() {
  return (
    <section aria-labelledby="hero-title" className="cover">
      <div className="mx-auto max-w-6xl px-5 md:px-8">
        <div className="cover-spread">
          <div className="cover-copy">
            <p className="cover-name">{profile.name}</p>
            <h1 id="hero-title" className="display cover-title font-semibold">
              <em>{hero.headline.emphasis}</em> <span>{hero.headline.after}</span>
            </h1>
            <p className="cover-intro text-ink-soft">{hero.intro}</p>
            <p className="cover-status">
              <span className="status-dot" aria-hidden="true" />
              {profile.availability}
            </p>
            <div className="cover-actions">
              <Link href={hero.cta.primary.href} className="btn btn-solid">
                {hero.cta.primary.label} <span aria-hidden="true">↓</span>
              </Link>
              {profile.cv ? (
                <a href={profile.cv} className="btn btn-ghost" download>
                  {hero.cta.cv} <span aria-hidden="true">↓</span>
                </a>
              ) : (
                <Link href={hero.cta.secondary.href} className="btn btn-ghost">
                  {hero.cta.secondary.label}
                </Link>
              )}
            </div>
            <ul className="cover-links">
              {profile.cv && (
                <li>
                  <Link href={hero.cta.secondary.href} className="story-link">
                    {hero.cta.secondary.label}
                  </Link>
                </li>
              )}
              {profile.links.map((l) => (
                <li key={l.href}>
                  <a href={l.href} target="_blank" rel="noopener noreferrer" className="story-link">
                    {l.label} <span aria-hidden="true">↗</span>
                    <span className="sr-only"> (opens in a new tab)</span>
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

        <ul className="proof-strip" aria-label="At a glance">
          {proofs.map((p) => (
            <li key={p.value}>
              <ProjectLink href={p.href} className="proof-item">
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
