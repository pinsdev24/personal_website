import type { Content } from "@/data/content";
import type { Locale } from "@/i18n/config";

export default function SiteFooter({ c }: { c: Content; lang: Locale }) {
  const { contact, profile, ui } = c;
  return (
    <footer id="contact" className="mt-24 border-t-[3px] border-double border-ink">
      <div className="mx-auto max-w-6xl px-5 py-16 md:px-8 md:py-20">
        <p className="folio">{contact.kicker}</p>
        <h2 className="display mt-3 text-4xl sm:text-5xl md:text-6xl">{contact.title}</h2>
        <p className="mt-5 max-w-2xl text-lg text-ink-soft">{contact.body}</p>
        <p className="mt-7">
          <a
            href={`mailto:${profile.email}`}
            className="story-link font-display text-2xl break-all sm:text-3xl"
          >
            {profile.email}
          </a>
        </p>
        <ul className="mt-6 flex flex-wrap items-center gap-x-6 gap-y-3 font-semibold">
          {profile.cv && (
            <li>
              <a href={profile.cv} download className="btn btn-solid">
                {ui.downloadCv} <span aria-hidden="true">↓</span>
              </a>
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

      <div className="border-t border-ink/80">
        <div className="mx-auto flex max-w-6xl flex-wrap items-center justify-between gap-3 px-5 py-4 md:px-8">
          <p className="folio">
            © {new Date().getFullYear()} {profile.name} · {profile.location}
          </p>
          <a href="#main" className="folio story-link">
            {ui.backToTop} ↑
          </a>
        </div>
      </div>
    </footer>
  );
}
