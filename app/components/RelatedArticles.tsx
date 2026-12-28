import Link from "next/link";
import type { Dictionary, Locale } from "../i18n/config";
import { formatArticleDate, type Article } from "../content/insights";
import { insightPath } from "../i18n/routes";

type RelatedArticlesProps = {
  dictionary: Dictionary;
  locale: Locale;
  articles: readonly Article[];
};

/** Links to other articles in the same language, at the end of every article. */
export default function RelatedArticles({ dictionary, locale, articles }: RelatedArticlesProps) {
  if (!articles.length) return null;
  return (
    <nav className="article-related" aria-labelledby="article-related-title">
      <p className="section-label" id="article-related-title">{dictionary.insightsPage.relatedTitle}</p>
      <ul>
        {articles.map((article) => (
          <li key={article.slug}>
            <Link href={insightPath(article.slug, locale)}>
              <time dateTime={article.publishedAt}>{formatArticleDate(article.publishedAt, locale)}</time>
              <span>{article[locale]?.title}</span>
            </Link>
          </li>
        ))}
      </ul>
    </nav>
  );
}
