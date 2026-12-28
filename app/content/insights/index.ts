import type { Locale } from "../../i18n/config";
import { prevailingInLitigation } from "./prevailing-in-litigation";
import { contractNegotiation } from "./contract-negotiation";
import { contractRemedies } from "./contract-remedies";
import { receivablesStrategy } from "./receivables-strategy";
import { claimIdentification } from "./claim-identification";
import { yearEndReceivables } from "./year-end-receivables";
import { partnerPaymentExtension } from "./partner-payment-extension";
import { employmentLaw2025 } from "./employment-law-2025";
import { evidenceAndProof } from "./evidence-and-proof";
import { supplierDeliveryDelay } from "./supplier-delivery-delay";
import { yearEndTermination } from "./year-end-termination";
import { unsignedTransactions } from "./unsigned-transactions";
import { driveArticles } from "./drive";
import { fetchSanityArticles } from "./sanity";
import type { Article, ArticleBlock, ArticleLocale } from "./types";

/**
 * Articles kept in code, used as the fallback when Sanity is not set up or cannot be
 * reached. Once an article lives in Sanity it can be deleted from here: when both hold the
 * same slug, the Sanity version wins.
 */
const localArticles: readonly Article[] = [
  prevailingInLitigation,
  unsignedTransactions,
  contractNegotiation,
  contractRemedies,
  receivablesStrategy,
  claimIdentification,
  yearEndReceivables,
  partnerPaymentExtension,
  employmentLaw2025,
  evidenceAndProof,
  supplierDeliveryDelay,
  yearEndTermination,
  // Published automatically from Google Drive by scripts/drive-sync (see its README).
  ...driveArticles,
];

/** Every published article, newest first. Sanity articles replace local ones with the same slug. */
export async function getArticles(): Promise<readonly Article[]> {
  const fromSanity = (await fetchSanityArticles()) ?? [];
  const slugs = new Set(fromSanity.map((article) => article.slug));
  const all = [...fromSanity, ...localArticles.filter((article) => !slugs.has(article.slug))];
  return all.sort((a, b) => (a.publishedAt < b.publishedAt ? 1 : a.publishedAt > b.publishedAt ? -1 : a.slug < b.slug ? -1 : 1));
}

export async function getArticle(slug: string): Promise<Article | undefined> {
  return (await getArticles()).find((article) => article.slug === slug);
}

/** True when the article has been written in this language. */
export function hasLocale(article: Article, locale: Locale): boolean {
  return Boolean(article[locale]);
}

/** The articles that exist in one language, newest first: what that language's lists show. */
export async function getArticlesFor(locale: Locale): Promise<readonly Article[]> {
  return (await getArticles()).filter((article) => hasLocale(article, locale));
}

/** Clips text at a word boundary, preferring a full sentence in the later part of the allowance. */
function clip(text: string, maxLength: number): string {
  if (text.length <= maxLength) return text;
  const head = text.slice(0, maxLength);
  const sentenceEnd = Math.max(head.lastIndexOf(". "), head.lastIndexOf("? "), head.lastIndexOf("! "));
  if (sentenceEnd >= maxLength * 0.5) return head.slice(0, sentenceEnd + 1);
  return `${head.slice(0, maxLength - 1).replace(/\s+\S*$/, "").replace(/[\s,;:–—-]+$/, "")}…`;
}

/**
 * A short summary for lists: the standfirst when there is one, otherwise the opening
 * paragraph clipped at a word boundary. Nothing is rewritten.
 */
export function summaryOf(text: ArticleLocale, maxLength = 200): string {
  if (text.subtitle) return text.subtitle;
  const firstParagraph = text.blocks.find((block): block is Extract<ArticleBlock, { type: "p" }> => block.type === "p");
  return clip(firstParagraph?.text ?? "", maxLength);
}

/**
 * The opening of a series part that only points back to the series' introductory article.
 * Every such part starts with the same sentence, so it would make their descriptions identical.
 */
const SERIES_LEAD = /^(Tiếp nối bài viết mở đầu|Following the introductory article)/;

/** Longest meta description before search results cut it off (the SEO audit counts 160). */
export const META_DESCRIPTION_MAX = 155;

/**
 * The default meta description: the standfirst, or else the first paragraph that is not the
 * shared series lead, clipped to fit a search result. Nothing is rewritten.
 */
export function metaSummaryOf(text: ArticleLocale): string {
  if (text.subtitle) return clip(text.subtitle, META_DESCRIPTION_MAX);
  const paragraphs = text.blocks.filter((block): block is Extract<ArticleBlock, { type: "p" }> => block.type === "p");
  const first = paragraphs.find((block) => !SERIES_LEAD.test(block.text)) ?? paragraphs[0];
  return clip(first?.text ?? "", META_DESCRIPTION_MAX);
}

/** Calendar date rendered in the reader's language. UTC avoids a one-day shift in some zones. */
export function formatArticleDate(isoDate: string, locale: Locale): string {
  return new Intl.DateTimeFormat(locale === "vi" ? "vi-VN" : "en-GB", {
    day: "numeric",
    month: "long",
    year: "numeric",
    timeZone: "UTC",
  }).format(new Date(`${isoDate}T00:00:00Z`));
}

export type { Article, ArticleBlock, ArticleLocale } from "./types";
