import type { NextConfig } from "next";

// Lumen's recorded demo is a static site on GitHub Pages, served here at /lumen.
// Override the origin to test against a local copy (e.g. http://localhost:4000).
const lumenOrigin = process.env.LUMEN_DEMO_ORIGIN ?? "https://pinsdev24.github.io";

const nextConfig: NextConfig = {
  // The Lumen pages end in a slash (/lumen/documents/<id>/), which GitHub Pages needs to
  // serve them without a redirect. Next would strip it before the rewrite, so the
  // automatic redirect is off and src/proxy.ts strips slashes for this site's own pages.
  skipTrailingSlashRedirect: true,
  async rewrites() {
    return [
      { source: "/lumen", destination: `${lumenOrigin}/lumen/` },
      // (.*) keeps the trailing slash, which :path* would drop.
      { source: "/lumen/:path(.*)", destination: `${lumenOrigin}/lumen/:path` },
    ];
  },
};

export default nextConfig;
