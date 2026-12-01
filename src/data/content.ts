import type { Locale } from "@/i18n/config";
import { en, type Content } from "./site";
import { fr } from "./site.fr";

export type { Content };

export function getContent(lang: Locale): Content {
  return lang === "fr" ? fr : en;
}
