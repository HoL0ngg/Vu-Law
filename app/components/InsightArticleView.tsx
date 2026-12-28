import Link from "next/link";
import type { Dictionary, Locale } from "../i18n/config";
import { formatArticleDate, getArticlesFor, metaSummaryOf, type Article, type ArticleBlock, type ArticleLocale } from "../content/insights";
import { relatedArticles } from "../content/insights/related";
import { seriesFor } from "../content/insights/series";
import ArticleSeries, { SERIES_ANCHOR } from "./ArticleSeries";
import { insightPath, routePath } from "../i18n/routes";
import { SITE_NAME, absoluteUrl } from "../lib/site";
import { breadcrumbJsonLd } from "../lib/structured-data";
import { seoFor } from "../content/insights/seo";
import JsonLd from "./JsonLd";
import PageFrame from "./PageFrame";
import RelatedArticles from "./RelatedArticles";

type InsightArticleViewProps = {
  dictionary: Dictionary;
  article: Article;
  locale?: Locale;
};

/** schema.org Article data, so search engines can read the page as an article. */
function articleJsonLd(article: Article, text: ArticleLocale, locale: Locale) {
  const url = absoluteUrl(insightPath(article.slug, locale));
  return {
    "@context": "https://schema.org",
    "@type": "Article",
    headline: text.title,
    description: text.metaDescription ?? seoFor(article.slug, locale).description ?? metaSummaryOf(text),
    ...(article.coverImage ? { image: article.coverImage } : {}),
    inLanguage: locale === "vi" ? "vi-VN" : "en",
    datePublished: article.publishedAt,
    dateModified: article.updatedAt ?? article.publishedAt,
    mainEntityOfPage: { "@type": "WebPage", "@id": url },
    url,
    // No individual author is named in the Client's material, so the firm is the author.
    author: { "@type": "Organization", name: SITE_NAME, url: absoluteUrl("/") },
    publisher: {
      "@type": "Organization",
      name: SITE_NAME,
      url: absoluteUrl("/"),
      logo: { "@type": "ImageObject", url: absoluteUrl("/images/logo.png") },
    },
  };
}

/** Words the Client wrapped in double asterisks (Markdown bold) are shown in bold. */
function inline(text: string) {
  return text.split(/(\*\*[^*]+\*\*)/).map((part, index) =>
    part.startsWith("**") && part.endsWith("**") && part.length > 4
      ? <strong key={index}>{part.slice(2, -2)}</strong>
      : part,
  );
}

type Section = { heading?: string; blocks: Exclude<ArticleBlock, { type: "h2" }>[] };

/** Splits the body at each heading, so each heading and its text can be laid out as a unit. */
function toSections(blocks: readonly ArticleBlock[]): Section[] {
  const sections: Section[] = [{ blocks: [] }];
  for (const block of blocks) {
    if (block.type === "h2") sections.push({ heading: block.text, blocks: [] });
    else sections[sections.length - 1].blocks.push(block);
  }
  // An article that opens with a heading has no lead section.
  return sections.filter((section) => section.heading !== undefined || section.blocks.length > 0);
}

export default async function InsightArticleView({ dictionary, article, locale = "en" }: InsightArticleViewProps) {
  const text = article[locale];
  // The route only renders an article in a language it has; this keeps the type honest.
  if (!text) return null;
  const category = dictionary.insightsPage.cards[article.category].category;
  const sections = toSections(text.blocks);
  const headings = sections.flatMap((section, index) => (section.heading ? [{ id: `section-${index}`, text: section.heading }] : []));
  const available = await getArticlesFor(locale);
  const series = seriesFor(article.slug, available);
  const related = relatedArticles(article, available, series?.entries.map((entry) => entry.article.slug));
  const jsonLd = JSON.stringify(articleJsonLd(article, text, locale)).replace(/</g, "\\u003c");

  return (
    <PageFrame dictionary={dictionary} locale={locale}>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: jsonLd }} />
      <JsonLd
        data={breadcrumbJsonLd([
          { name: dictionary.navigation.home, path: routePath("home", locale) },
          { name: dictionary.navigation.insights, path: routePath("insights", locale) },
          { name: text.title, path: insightPath(article.slug, locale) },
        ])}
      />

      <article className="article-page">
        <header className="article-hero">
          {/* No reveal classes in the first screen: the headline is usually the largest paint, and
              waiting for the reveal script delayed it by seconds on phones. */}
          <div className="article-hero-copy">
            <Link className="article-back" href={routePath("insights", locale)}>
              <span aria-hidden="true">←</span>{dictionary.navigation.insights}
            </Link>
            <p className="article-meta">
              <span>{category}</span>
              <time dateTime={article.publishedAt}>{formatArticleDate(article.publishedAt, locale)}</time>
            </p>
            {text.kicker?.map((line) => <p className="article-kicker" key={line}>{line}</p>)}
            <h1>{text.title}</h1>
            {text.topic ? <p className="article-topic">{text.topic}</p> : null}
            {text.subtitle ? <p className="article-standfirst">{text.subtitle}</p> : null}
            {series ? (
              <a className="article-series-jump" href={`#${SERIES_ANCHOR}`}>
                <span aria-hidden="true">↓</span>{dictionary.insightsPage.series.names[series.id]}
              </a>
            ) : null}
          </div>
        </header>

        <div className="article-body section-paper">
          {/* Desktop only (CSS): the article's own headings as links, beside the text. */}
          {headings.length > 2 ? (
            <nav className="article-toc" aria-label={text.title}>
              <ol>
                {headings.map((heading) => <li key={heading.id}><a href={`#${heading.id}`}>{heading.text}</a></li>)}
              </ol>
            </nav>
          ) : null}
          <div className="article-text">
          {sections.map((section, sectionIndex) => (
            <section className={section.heading ? "article-section" : "article-lead"} id={section.heading ? `section-${sectionIndex}` : undefined} key={`${sectionIndex}-${section.heading ?? "lead"}`}>
              {section.heading ? <h2>{section.heading}</h2> : null}
              <div className="article-section-text">
                {section.blocks.map((block, index) => {
                  const key = `${block.type}-${index}`;
                  if (block.type === "list") {
                    return (
                      <ul className="article-list" key={key}>
                        {block.items.map((item) => <li key={item}>{inline(item)}</li>)}
                      </ul>
                    );
                  }
                  if (block.type === "table") {
                    return (
                      <div className="article-table-wrap" key={key}>
                        <table className="article-table">
                          <thead>
                            <tr>{block.head.map((cell) => <th key={cell} scope="col">{cell}</th>)}</tr>
                          </thead>
                          <tbody>
                            {block.rows.map((row, rowIndex) => (
                              <tr key={rowIndex}>
                                {row.map((cell, cellIndex) => (
                                  // data-label lets narrow screens show each cell under its column name.
                                  <td key={cellIndex} data-label={block.head[cellIndex]}>{cell}</td>
                                ))}
                              </tr>
                            ))}
                          </tbody>
                        </table>
                      </div>
                    );
                  }
                  if (block.type === "h3") return <h3 className="article-subheading" key={key}>{block.text}</h3>;
                  if (block.type === "aside") return <p className="article-aside" key={key}>{inline(block.text)}</p>;
                  if (block.type === "note") return <p className="article-note" key={key}>{inline(block.text)}</p>;
                  return <p key={key}>{inline(block.text)}</p>;
                })}
              </div>
            </section>
          ))}
          {series ? (
            <ArticleSeries dictionary={dictionary} locale={locale} currentSlug={article.slug} id={series.id} entries={series.entries} />
          ) : null}
          </div>
          <RelatedArticles dictionary={dictionary} locale={locale} articles={related} />
        </div>
      </article>
    </PageFrame>
  );
}
