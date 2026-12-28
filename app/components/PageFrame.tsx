import type { ReactNode } from "react";
import type { Dictionary, Locale } from "../i18n/config";
import { routePath } from "../i18n/routes";
import { ZALO_URL } from "../lib/channels";
import { siteNameFor } from "../lib/site";
import { breadcrumbJsonLd } from "../lib/structured-data";
import JsonLd from "./JsonLd";
import ScrollFX from "./ScrollFX";
import SiteFooter from "./SiteFooter";
import SiteHeader from "./SiteHeader";
import ZaloChat from "./ZaloChat";

type PageFrameProps = {
  children: ReactNode;
  dictionary: Dictionary;
  locale?: Locale;
  /**
   * The page's place below Home, for search results (`Home > People > Name`). Names are the
   * menu labels and headings the page already shows. Leave out on Home and on articles, which
   * write their own trail.
   */
  breadcrumb?: readonly { name: string; path: string }[];
};

export default function PageFrame({ children, dictionary, locale = "en", breadcrumb }: PageFrameProps) {
  const { form } = dictionary.contactPage;
  // The hero picture is a CSS background, which the browser only finds after the stylesheet;
  // asking for it up front shortens the time to the largest paint. Phones get a 1280 px copy
  // (36 KB instead of 93 KB; same breakpoint as the rule at the end of globals.css), because
  // the photograph is the largest paint on most pages.

  return (
    <>
      {/* React places these in <head>. */}
      <link rel="preload" as="image" href="/images/courthouse-hero-1280.webp" media="(max-width: 900px)" fetchPriority="high" />
      <link rel="preload" as="image" href="/images/courthouse-hero.webp" media="(min-width: 901px)" fetchPriority="high" />
      {breadcrumb?.length ? (
        <JsonLd data={breadcrumbJsonLd([{ name: dictionary.navigation.home, path: routePath("home", locale) }, ...breadcrumb])} />
      ) : null}
      <ScrollFX />
      <SiteHeader dictionary={dictionary} locale={locale} />
      <main>{children}</main>
      <SiteFooter dictionary={dictionary} locale={locale} />
      {ZALO_URL ? (
        <ZaloChat
          href={ZALO_URL}
          firmName={siteNameFor(locale)}
          labels={dictionary.chat}
          greeting={form.heading}
          placeholder={form.description}
          notice={[form.notice[0], form.notice[3]]}
        />
      ) : null}
    </>
  );
}

