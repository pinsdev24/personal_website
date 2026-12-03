import type { MetadataRoute } from "next";
import { profile } from "@/data/site";

const paths = ["", "/work", "/mobyia", "/afrikdelices", "/about"];

export default function sitemap(): MetadataRoute.Sitemap {
  return paths.map((path) => ({
    url: `${profile.siteUrl}${path}`,
    alternates: {
      languages: {
        en: `${profile.siteUrl}${path}`,
        fr: `${profile.siteUrl}/fr${path}`,
      },
    },
  }));
}
