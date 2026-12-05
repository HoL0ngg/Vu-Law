/** Canonical origin, used for absolute URLs in canonical links, hreflang, Open Graph and the sitemap. */
export const SITE_URL = "https://www.integritasvulegal.com";

export const SITE_NAME = "Integritas Vu Legal";

/** The firm name as each language writes it (AGENTS.md rule 8: the Vietnamese keeps the "ũ"). */
export function siteNameFor(locale: "en" | "vi"): string {
  return locale === "vi" ? "Integritas Vũ Legal" : SITE_NAME;
}

/** `/insights/x` -> `https://www.integritasvulegal.com/insights/x` */
export function absoluteUrl(path: string): string {
  return `${SITE_URL}${path === "/" ? "" : path}`;
}

/** Google Analytics 4 measurement ID. Public by design: it is printed in every page's HTML. */
export const GA_MEASUREMENT_ID = "G-SWN3MTLV5L";
