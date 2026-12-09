import type { Article } from "./types";

/**
 * Articles the Client published as a series, in reading order. Mr Vu asked (2026-12-07,
 * comment on the SEO review) that readers be able to move between an introductory article
 * and the articles that follow it. Each article in a series shows the whole list at its end
 * (`ArticleSeries`); the series name and the "introductory article" label are in the locale
 * dictionaries (`insightsPage.series`).
 *
 * Membership comes from the articles themselves: Topics 01-04 open with "Tiếp nối bài viết
 * mở đầu “Thắng kiện chưa đồng nghĩa với thu hồi được tiền”" / carry a "TOPIC 0x" line, and the
 * two contract-negotiation articles are labelled Part 1/2 and 2/2. A new topic is added by
 * appending its slug to `parts`.
 */
export type SeriesId = "recovery" | "contractNegotiation";

type Series = { id: SeriesId; root?: string; parts: readonly string[] };

export const articleSeries: readonly Series[] = [
  {
    id: "recovery",
    root: "prevailing-in-litigation-vs-recovering-the-money",
    parts: [
      "lua-chon-chien-luoc-phap-ly-khoan-phai-thu-qua-han", // Topic 01
      "xac-dinh-quyen-yeu-cau-goc-lai-phat-boi-thuong", // Topic 02
      "khong-co-hop-dong-giay-chi-co-email-tin-nhan-va-chuyen-khoan-doanh-nghiep-chung", // Topic 03
      "yeu-cau-phong-toa-tai-san-cua-ben-co-nghia-vu-dieu-kien-va-rui-ro", // Topic 04
    ],
  },
  {
    id: "contractNegotiation",
    parts: [
      "dam-phan-hop-dong-thoa-thuan-da-dat-duoc-nghia-vu-phap-ly-da-ro-rang", // Part 1/2
      "dam-phan-hop-dong-dieu-khoan-che-tai-co-bao-ve-doanh-nghiep", // Part 2/2
    ],
  },
];

export type SeriesEntry = { article: Article; isRoot: boolean };

/**
 * The series an article belongs to, with the published articles of that series in reading
 * order. Articles not yet published (or not in this language) are left out; a series of one
 * is not shown.
 */
export function seriesFor(slug: string, available: readonly Article[]): { id: SeriesId; entries: SeriesEntry[] } | null {
  const series = articleSeries.find((s) => s.root === slug || s.parts.includes(slug));
  if (!series) return null;
  const bySlug = new Map(available.map((article) => [article.slug, article]));
  const entries: SeriesEntry[] = [
    ...(series.root ? [{ slug: series.root, isRoot: true }] : []),
    ...series.parts.map((part) => ({ slug: part, isRoot: false })),
  ]
    .map(({ slug: s, isRoot }) => ({ article: bySlug.get(s), isRoot }))
    .filter((entry): entry is SeriesEntry => entry.article !== undefined);
  return entries.length > 1 ? { id: series.id, entries } : null;
}
