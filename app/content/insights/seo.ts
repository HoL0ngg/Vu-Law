/**
 * Search-result titles and descriptions the Client approved for individual articles, kept
 * apart from the article files so a re-upload through the Drive sync (which regenerates the
 * file in `drive/`) cannot wipe them. Keyed by slug, then language. An entry here wins over
 * the article's own `seoTitle` / `metaDescription`; anything not listed keeps the default
 * (the headline, and a clip of the opening paragraph).
 *
 * Source: `Feedbacks/IVL-SEO-tieu-de-mo-ta-can-duyet_07.12.2026_Vu cmt.docx` (Mr Vu's review
 * of the SEO report's proposals, 2026-12-07). Only the lines he wrote under "Sửa thành" are
 * here; he ticked no "Đồng ý" box, so the report's other proposals were not applied. Spaces
 * before "?" and ":" in his entries were removed; the wording is his.
 */
type SeoOverride = { title?: string; description?: string };

export const articleSeo: Readonly<Record<string, { en?: SeoOverride; vi?: SeoOverride }>> = {
  "yeu-cau-phong-toa-tai-san-cua-ben-co-nghia-vu-dieu-kien-va-rui-ro": {
    en: { title: "Provisional Emergency Measures: Conditions And Risks" },
  },
  "cham-dut-hop-dong-lao-dong-dip-cuoi-nam-6-van-de-can-ra-soat": {
    // Mr Vu wrote "Employer"; corrected to "Employers" with the Client's agreement (2026-12-09).
    en: { title: "Year-End Employment Termination: 6 Issues Employers Should Review" },
    vi: { title: "Chấm Dứt Hợp Đồng Lao Động Cuối Năm: 6 Vấn Đề Doanh Nghiệp Cần Rà Soát" },
  },
  "prevailing-in-litigation-vs-recovering-the-money": {
    en: { title: "Winning in Litigation Does Not Guarantee Recovery" },
    vi: { title: "Thắng Kiện Không Đồng Nghĩa Với Thu Hồi Được Tiền" },
  },
  "tranh-chap-dan-su-hay-dau-hieu-toi-pham": {
    vi: { title: "Tranh Chấp Dân Sự Hay Hình Sự? Ranh Giới Pháp Lý" },
  },
  "khong-co-hop-dong-giay-chi-co-email-tin-nhan-va-chuyen-khoan-doanh-nghiep-chung": {
    vi: { title: "Không Có Hợp Đồng Giấy: Email, Tin Nhắn, Chuyển Khoản Có Giá Trị Gì?" },
  },
  "xac-dinh-quyen-yeu-cau-goc-lai-phat-boi-thuong": {
    // Drafted by us from the article's six section headings at the site owner's request
    // (the Client left this line blank); approved by the site owner on 2026-12-09.
    // TODO(client): confirm.
    vi: {
      description:
        "Trước khi khởi kiện đòi nợ, cần xác định đúng quan hệ tranh chấp, chủ thể chịu trách nhiệm, khoản gốc, lãi, phạt vi phạm và bồi thường thiệt hại.",
    },
  },
  "thu-tuc-thi-hanh-an-dan-su-va-diem-moi-cua-luat-thi-hanh-an-dan-su-nam-2025": {
    vi: {
      description:
        "Tổng quan thủ tục thi hành án dân sự và các điểm mới của Luật Thi hành án dân sự 2025, giúp bên yêu cầu thi hành án chủ động bảo vệ quyền lợi theo bản án.",
    },
  },
};

export function seoFor(slug: string, locale: "en" | "vi"): SeoOverride {
  return articleSeo[slug]?.[locale] ?? {};
}
