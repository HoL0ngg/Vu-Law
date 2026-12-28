import type { Article } from "./types";

/**
 * The articles offered at the end of an article: `count` others from the same list (one
 * language, newest first), same category before the rest. Within the category they are the ones
 * published just before it, going round to the newest after the oldest. Always taking the
 * newest would point every page at the same few articles and leave the older ones without a
 * single link, and links between articles are what brings search engines back to them.
 *
 * `exclude` holds slugs the page already links to (its own series).
 */
export function relatedArticles(
  current: Article,
  available: readonly Article[],
  exclude: readonly string[] = [],
  count = 3,
): Article[] {
  const at = available.findIndex((article) => article.slug === current.slug);
  const others = available.filter((article) => article.slug !== current.slug && !exclude.includes(article.slug));
  const olderFirst = [...available.slice(at + 1), ...available.slice(0, at)];
  const sameCategory = olderFirst.filter((article) => article.category === current.category && others.includes(article));
  const rest = others.filter((article) => article.category !== current.category);
  return [...sameCategory, ...rest].slice(0, count);
}
