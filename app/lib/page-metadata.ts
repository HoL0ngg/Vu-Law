import type { Metadata } from "next";
import type { Locale } from "../i18n/config";
import { localePath } from "../i18n/routes";
import { absoluteUrl, siteNameFor } from "./site";

/**
 * Search and sharing metadata shared by every ordinary page: a self-referencing canonical
 * URL, the EN/VI hreflang pair with `x-default`, Open Graph and Twitter tags.
 *
 * Titles and descriptions are never written here: they come from `meta` and
 * `peoplePage.members` in the locale dictionaries. A title is used whole; no suffix is added.
 */
type PageMetadataInput = {
  title: string;
  description?: string;
  /** The English path of the page, e.g. `/about` or `/people/truc-nguyen`. */
  path: string;
  locale: Locale;
  /** Placeholder pages that carry no content yet stay out of the index. */
  noindex?: boolean;
};

export function pageMetadata({ title, description, path, locale, noindex }: PageMetadataInput): Metadata {
  const url = absoluteUrl(localePath(path, locale));
  const english = absoluteUrl(localePath(path, "en"));

  return {
    title,
    description,
    ...(noindex ? { robots: { index: false, follow: true } } : {}),
    alternates: {
      canonical: url,
      languages: { en: english, vi: absoluteUrl(localePath(path, "vi")), "x-default": english },
    },
    openGraph: {
      type: "website",
      siteName: siteNameFor(locale),
      title,
      description,
      url,
      locale: locale === "vi" ? "vi_VN" : "en_GB",
      images: [{ url: absoluteUrl("/images/logo.png"), width: 480, height: 410, alt: siteNameFor(locale) }],
    },
    twitter: { card: "summary", title, description },
  };
}
