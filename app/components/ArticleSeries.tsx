import Link from "next/link";
import type { Dictionary, Locale } from "../i18n/config";
import type { SeriesEntry, SeriesId } from "../content/insights/series";
import { insightPath } from "../i18n/routes";

type ArticleSeriesProps = {
  dictionary: Dictionary;
  locale: Locale;
  currentSlug: string;
  id: SeriesId;
  entries: readonly SeriesEntry[];
};

/** The anchor the article hero links to. */
export const SERIES_ANCHOR = "article-series";

/**
 * Every article of a series in reading order, so a reader can move between the introductory
 * article and the topics that follow it. The current article is marked, not linked. Each
 * entry is labelled with the article's own topic or part line (written by the Client), or
 * "introductory article" for the root.
 */
export default function ArticleSeries({ dictionary, locale, currentSlug, id, entries }: ArticleSeriesProps) {
  const labels = dictionary.insightsPage.series;
  return (
    <nav className="article-series" id={SERIES_ANCHOR} aria-labelledby="article-series-title">
      <p className="section-label" id="article-series-title">{labels.names[id]}</p>
      <ol>
        {entries.map(({ article, isRoot }) => {
          const text = article[locale];
          if (!text) return null;
          const label = isRoot ? labels.rootLabel : text.topic ?? text.kicker?.at(-1);
          const current = article.slug === currentSlug;
          const body = (
            <>
              {label ? <span className="article-series-label">{label}</span> : null}
              <span className="article-series-title">{text.title}</span>
            </>
          );
          return (
            <li key={article.slug} className={current ? "is-current" : undefined}>
              {current ? (
                <span aria-current="page">{body}</span>
              ) : (
                <Link href={insightPath(article.slug, locale)}>{body}</Link>
              )}
            </li>
          );
        })}
      </ol>
    </nav>
  );
}
