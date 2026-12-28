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

  return (
    <>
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

