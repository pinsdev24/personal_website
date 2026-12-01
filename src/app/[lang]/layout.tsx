import type { Metadata, Viewport } from "next";
import { Caveat, Fraunces, Instrument_Sans } from "next/font/google";
import { Analytics } from "@vercel/analytics/next";
import { SpeedInsights } from "@vercel/speed-insights/next";
import "../globals.css";
import SiteHeader from "@/components/SiteHeader";
import SiteFooter from "@/components/SiteFooter";
import { notFound } from "next/navigation";
import { getContent } from "@/data/content";
import { isLocale, locales, type Locale } from "@/i18n/config";

const fraunces = Fraunces({
  variable: "--font-fraunces",
  subsets: ["latin"],
  axes: ["SOFT", "WONK", "opsz"],
  style: ["normal", "italic"],
  display: "swap",
});

const instrument = Instrument_Sans({
  variable: "--font-instrument",
  subsets: ["latin"],
  display: "swap",
});

const caveat = Caveat({
  variable: "--font-caveat",
  subsets: ["latin"],
  display: "swap",
});

export const dynamicParams = false;

export function generateStaticParams() {
  return locales.map((lang) => ({ lang }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ lang: string }>;
}): Promise<Metadata> {
  const { lang } = await params;
  const { profile } = getContent(isLocale(lang) ? lang : "en");
  return {
    metadataBase: new URL(profile.siteUrl),
    title: {
      default: profile.seo.title,
      template: `%s · ${profile.name}`,
    },
    description: profile.seo.description,
    openGraph: {
      title: profile.seo.title,
      description: profile.seo.description,
      siteName: profile.name,
      type: "website",
      locale: lang === "fr" ? "fr_BE" : "en_GB",
      images: [{ url: profile.portrait.src, alt: profile.portrait.alt }],
    },
    icons: { icon: "/images/profile.png" },
  };
}

export const viewport: Viewport = {
  themeColor: "#f2ebdb",
};

export default async function RootLayout({
  children,
  params,
}: Readonly<{ children: React.ReactNode; params: Promise<{ lang: string }> }>) {
  const { lang: raw } = await params;
  if (!isLocale(raw)) notFound();
  const lang: Locale = raw;
  const c = getContent(lang);
  return (
    <html
      lang={lang}
      suppressHydrationWarning
      className={`${fraunces.variable} ${instrument.variable} ${caveat.variable}`}
    >
      <head>
        <script
          dangerouslySetInnerHTML={{
            __html: "document.documentElement.classList.add('js')",
          }}
        />
      </head>
      <body>
        <a
          href="#main"
          className="sr-only focus:not-sr-only focus:fixed focus:left-3 focus:top-3 focus:z-[100] focus:rounded focus:bg-ink focus:px-4 focus:py-2 focus:text-paper"
        >
          {c.ui.skipToContent}
        </a>
        <SiteHeader
          lang={lang}
          nav={c.nav}
          navContact={c.navContact}
          cv={c.profile.cv}
          shortName={c.profile.shortName}
          ui={{
            openMenu: c.ui.openMenu,
            closeMenu: c.ui.closeMenu,
            mainNav: c.ui.mainNav,
            mobileNav: c.ui.mobileNav,
            downloadCv: c.ui.downloadCv,
            language: c.ui.language,
            switchTo: c.ui.switchTo,
            switchToShort: c.ui.switchToShort,
          }}
        />
        <main id="main">{children}</main>
        <SiteFooter c={c} lang={lang} />
        <SpeedInsights />
        <Analytics />
      </body>
    </html>
  );
}
