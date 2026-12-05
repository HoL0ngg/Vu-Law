import type { CSSProperties } from "react";
import Link from "next/link";
import type { Dictionary, Locale } from "../i18n/config";
import { personPath, routePath } from "../i18n/routes";
import PageFrame from "./PageFrame";
import PageHero from "./PageHero";
import ReadingBand from "./ReadingBand";
import Portrait from "./Portrait";

const stagger = (index: number) => ({ "--d": index }) as CSSProperties;

type PeoplePageViewProps = {
  dictionary: Dictionary;
  locale?: Locale;
};

/**
 * The index shows each lawyer's portrait, name and role only. The Client asked that the
 * biography live behind a click, so the whole card - photo, name and role together - is
 * one link to `/people/<slug>`.
 */
export default function PeoplePageView({ dictionary, locale = "en" }: PeoplePageViewProps) {
  const page = dictionary.peoplePage;

  return (
    <PageFrame dictionary={dictionary} locale={locale} breadcrumb={[{ name: dictionary.navigation.people, path: routePath("people", locale) }]}>
      <PageHero view="people" title={dictionary.pages.people} paragraphs={page.paragraphs.slice(0, 1)} />

      {/* The remaining paragraphs sit beside the two portraits (from 1280 px; below that the
          text comes first and the cards follow). DOM order is text, then cards, as before. */}
      <ReadingBand paragraphs={page.paragraphs.slice(1)} side="end" tone="paper" wide className="people-band">
        <div className="people-grid">
          {page.members.map((member, index) => (
            <Link
              className="lawyer-card reveal"
              href={personPath(member.slug, locale)}
              key={member.slug}
              style={stagger(index)}
            >
              <Portrait
                src={member.photo}
                alt={member.photoAlt || page.portraitAlt}
                initials={member.initials}
                sizes="(max-width: 900px) 92vw, 34vw"
              />
              <span className="lawyer-card-copy">
                <span className="lawyer-name">
                  {member.name}
                  {member.nameAlt ? <><br />{member.nameAlt}</> : null}
                </span>
                {/* The index carries the short title; the profile page shows the full one. */}
                <span className="lawyer-role">{member.shortRole}</span>
                <span className="lawyer-more">{page.viewProfile}<i aria-hidden="true">→</i></span>
              </span>
            </Link>
          ))}
        </div>
      </ReadingBand>
    </PageFrame>
  );
}
