/**
 * Search-result titles and descriptions of the articles, kept apart from the article files so
 * a re-upload through the Drive sync (which regenerates the file in `drive/`) cannot wipe
 * them. Keyed by slug, then language. A `seoTitle` / `metaDescription` in the article itself
 * wins (new articles carry them in the Word file, see scripts/drive-sync/README.md); this table
 * covers the articles published before that rule.
 *
 * Source: "IVL - Sua website hien tai cho SEO (file dev)", 2026-12-28, transcribed by script.
 * Each title is the whole <title>, at most 60 characters; descriptions run to 140-155. They
 * replace the titles Mr Vu wrote on 2026-12-07 (see git history). The headline on the page is
 * never affected.
 */
type SeoEntry = { title: string; description: string };

export const articleSeo: Readonly<Record<string, Partial<Record<"en" | "vi", SeoEntry>>>> = {
  "mua-ban-nha-dat-bang-giay-tay-co-lap-vi-bang-hieu-luc-giao-dich-va-rui-ro-phap": {
    vi: {
      title: "Mua nhà vi bằng, giấy tay có hợp pháp không? Rủi ro cần biết",
      description: "Mua nhà vi bằng hoặc giấy tay có được công nhận không? Bài viết nêu giá trị của vi bằng, khi nào Tòa án công nhận giao dịch và ba rủi ro cho người mua.",
    },
    en: {
      title: "Vi Bang in Vietnam: Is a Handwritten Property Sale Valid?",
      description: "Buying property in Vietnam with a handwritten contract and a vi bang? Learn why a bailiff’s record is not notarization and what risks the buyer carries.",
    },
  },
  "tranh-chap-dat-coc-trong-giao-dich-dan-su-va-thuong-mai-co-che-phat-coc-boi": {
    vi: {
      title: "Nghị quyết 03/2026/NQ-HĐTP về đặt cọc: phạt cọc, bồi thường",
      description: "Nghị quyết 03/2026/NQ-HĐTP hướng dẫn gì về đặt cọc? Bài viết giải thích khi nào bị phạt cọc, có được đòi thêm bồi thường, tiền lãi và thời hiệu khởi kiện.",
    },
    en: {
      title: "Deposit Dispute in Vietnam: Penalties and Resolution 03/2026",
      description: "Deposit dispute in Vietnam? See when a deposit is valid, when a penalty or damages apply, and which court hears the case under Resolution 03/2026/NQ-HĐTP.",
    },
  },
  "yeu-cau-phan-to-cua-doanh-nghiep-khi-bi-kien-can-cu-phap-ly-thoi-diem-xac-lap": {
    vi: {
      title: "Yêu cầu phản tố là gì? Doanh nghiệp bị kiện nộp khi nào?",
      description: "Yêu cầu phản tố là gì, khác gì văn bản ghi ý kiến phản bác? Bài viết giải thích điều kiện, thời điểm nộp và những điều doanh nghiệp cần lưu ý khi bị kiện.",
    },
    en: {
      title: "Counterclaim in Vietnam: Conditions and Filing Deadline",
      description: "Sued in Vietnam? Learn how a counterclaim differs from a defence, what conditions the court applies and the deadline a company must meet to file in time.",
    },
  },
  "thanh-vien-gop-von-bi-tuoc-quyen-dieu-hanh-thuong-luong-rut-von-hay-khoi-kien": {
    vi: {
      title: "Tranh chấp thành viên công ty TNHH: rút vốn hay khởi kiện?",
      description: "Tranh chấp thành viên công ty TNHH khi bị miễn nhiệm, không được mời họp: khi nào nên thương lượng, rút vốn hay khởi kiện? Bài viết so sánh từng hướng.",
    },
    en: {
      title: "LLC Member Dispute in Vietnam: Negotiate, Exit or Sue?",
      description: "Removed from management of your Vietnam LLC? See which rights a capital-contributing member keeps, and when to negotiate, withdraw capital or go to court.",
    },
  },
  "co-can-lam-lai-giay-chung-nhan-quyen-su-dung-dat-sau-khi-sap-nhap-dia-gioi-hanh": {
    vi: {
      title: "Sáp nhập tỉnh có phải đổi sổ đỏ không? Khi nào nên cập nhật?",
      description: "Sau sáp nhập tỉnh, sổ đỏ ghi địa chỉ cũ có còn giá trị không, có phải đổi không? Bài viết trả lời và nêu khi nào nên cập nhật, lưu ý khi giao dịch nhà đất.",
    },
    en: {
      title: "Land Use Right Certificate in Vietnam: Reissue After Merger?",
      description: "Does a land use right certificate (red book) in Vietnam need reissuing after the 2025 mergers? See if old place names stay valid and when to update them.",
    },
  },
  "tai-san-chung-hay-tai-san-rieng-khi-ly-hon-chung-cu-nao-bao-ve-quyen-so-huu": {
    vi: {
      title: "Cách chứng minh tài sản riêng, tài sản chung khi ly hôn",
      description: "Cách chứng minh tài sản riêng khi ly hôn: ai phải chứng minh, đứng tên một mình đã đủ chưa, cần chứng cứ nào về nguồn tiền và tài sản chung chia ra sao.",
    },
    en: {
      title: "Divorce Property Division in Vietnam: Marital or Separate?",
      description: "How does divorce property division work in Vietnam? Learn what counts as marital or separate property, who must prove it and which evidence courts look at.",
    },
  },
  "nhan-su-vi-pham-ky-luat-nghiem-trong-doanh-nghiep-sa-thai-ngay-hay-thoa-thuan": {
    vi: {
      title: "Sa thải người lao động hợp pháp khi nào? Trình tự và rủi ro",
      description: "Sa thải người lao động chỉ hợp pháp khi đủ căn cứ và đúng trình tự. Bài viết nêu các bước, hậu quả nếu làm sai và khi nào nên thỏa thuận chấm dứt hợp đồng.",
    },
    en: {
      title: "Employee Dismissal in Vietnam: Lawful Grounds and Procedure",
      description: "Planning an employee dismissal in Vietnam? Check the lawful grounds, required steps and risks of unlawful dismissal, and when mutual termination is safer.",
    },
  },
  "ky-hop-dong-voi-doi-tac-moi-5-dieu-can-kiem-tra-ve-tham-quyen-ky-truoc-khi-dat": {
    vi: {
      title: "Thẩm quyền ký hợp đồng trong công ty: 5 điều cần kiểm tra",
      description: "Ai có thẩm quyền ký hợp đồng thay mặt công ty đối tác? Bài viết nêu 5 điều cần kiểm tra trước khi ký và hậu quả pháp lý khi hợp đồng bị ký sai thẩm quyền.",
    },
    en: {
      title: "Signing Authority in Vietnam: 5 Checks Before You Sign",
      description: "Who can sign a contract for a Vietnam company? Five checks on signing authority to make with a new partner, and what happens if the wrong person signs.",
    },
  },
  "toa-an-nhan-dan-khu-vuc-thay-the-toa-an-cap-huyen-huong-dan-xac-dinh-noi-nop": {
    vi: {
      title: "Nộp đơn khởi kiện ở đâu? Thẩm quyền Tòa án nhân dân khu vực",
      description: "Nộp đơn khởi kiện ở đâu khi Tòa án cấp huyện không còn? Bài viết hướng dẫn xác định đúng Tòa án nhân dân khu vực và những điều cần lưu ý trước khi nộp đơn.",
    },
    en: {
      title: "Regional People’s Court in Vietnam: Where to File a Lawsuit",
      description: "Regional People’s Courts replaced district courts in Vietnam from 1 July 2025. Learn which court level and which location should receive your lawsuit now.",
    },
  },
  "kinh-doanh-kho-khan-doanh-nghiep-co-duoc-giam-hoac-khong-chi-thuong-tet": {
    vi: {
      title: "Thưởng Tết có bắt buộc không? Khi nào công ty được giảm?",
      description: "Thưởng Tết có bắt buộc không khi công ty kinh doanh khó khăn? Bài viết nêu khi nào được giảm hoặc không chi và cách điều chỉnh quy chế thưởng đúng luật.",
    },
    en: {
      title: "Tet Bonus in Vietnam: Is It Mandatory or Can It Be Cut?",
      description: "Is a Tet bonus mandatory in Vietnam? See when employers must pay it, when they may reduce or withhold it, and how to change the bonus policy properly.",
    },
  },
  "cho-nguoi-than-vay-tien-khong-co-giay-to-lam-sao-doi-lai-khi-ho-khong-tra": {
    vi: {
      title: "Cho vay tiền không có giấy tờ có đòi được không?",
      description: "Cho vay tiền không có giấy tờ có đòi được không? Bài viết giải thích giá trị của việc vay miệng, chứng cứ cần thu thập và các bước đòi lại tiền đúng luật.",
    },
    en: {
      title: "Loan Without Contract in Vietnam: How to Get Your Money Back",
      description: "Lent money to family or friends in Vietnam without a contract? Learn if an oral loan is valid, what evidence proves it and the legal steps to recover it.",
    },
  },
  "ban-hang-tra-cham-cho-dai-ly-nen-yeu-cau-bao-lanh-dat-coc-hay-bao-luu-quyen-so": {
    vi: {
      title: "Bán hàng trả chậm: bảo lãnh, đặt cọc, bảo lưu quyền sở hữu",
      description: "Bán hàng trả chậm cho đại lý nên yêu cầu bảo lãnh, đặt cọc hay bảo lưu quyền sở hữu? Bài viết so sánh ba biện pháp và gợi ý cách chọn theo từng giao dịch.",
    },
    en: {
      title: "Retention of Title in Vietnam vs Guarantee or Deposit",
      description: "Selling to distributors on credit in Vietnam? Compare retention of title, deposits and payment guarantees, and see which security measure fits which deal.",
    },
  },
  "tranh-chap-dan-su-hay-dau-hieu-toi-pham": {
    vi: {
      title: "Vay tiền không trả có bị đi tù không? Dân sự hay hình sự?",
      description: "Vay tiền không trả có bị đi tù không? Bài viết phân biệt nợ dân sự với lừa đảo, lạm dụng tín nhiệm chiếm đoạt tài sản và khi nào nên khởi kiện hay tố giác.",
    },
    en: {
      title: "Civil Dispute or Fraud in Vietnam: Where Is the Line?",
      description: "Is an unpaid debt in Vietnam a civil dispute or fraud? See how intent, asset transfers and evidence mark the line, and whether to sue or report a crime.",
    },
  },
  "luat-phuc-hoi-pha-san-2025-chu-no-can-luu-y-gi-khi-doanh-nghiep-buoc-vao-thu": {
    vi: {
      title: "Luật Phục hồi, phá sản 2025: chủ nợ cần lưu ý những gì?",
      description: "Luật Phục hồi, phá sản 2025 ảnh hưởng thế nào đến chủ nợ? Bài viết nêu việc tạm dừng đòi nợ, quyền biểu quyết tại Hội nghị chủ nợ và thứ tự thanh toán.",
    },
    en: {
      title: "Vietnam Bankruptcy Law 2025: What Creditors Need to Know",
      description: "Under Vietnam’s 2025 Law on Recovery and Bankruptcy, recovery comes first. See how creditors file claims, vote, treat collateral and act if recovery fails.",
    },
  },
  "thu-tuc-thi-hanh-an-dan-su-va-diem-moi-cua-luat-thi-hanh-an-dan-su-nam-2025": {
    vi: {
      title: "Luật Thi hành án dân sự 2025: thủ tục và điểm mới cần biết",
      description: "Luật Thi hành án dân sự 2025 có gì mới? Bài viết tóm tắt thủ tục từng bước, thời hạn, cách xử lý hồ sơ trước ngày 01/7/2026 và lưu ý cho doanh nghiệp.",
    },
    en: {
      title: "Civil Judgment Enforcement in Vietnam: Steps and 2025 Law",
      description: "How does civil judgment enforcement work in Vietnam? See the main steps, what the 2025 Law changes from 1 July 2026 and what happens to files already open.",
    },
  },
  "thi-hanh-an-dan-su-chien-luoc-thi-hanh-an-cho-doanh-nghiep": {
    vi: {
      title: "Thi hành án dân sự: những điều doanh nghiệp cần biết",
      description: "Thi hành án dân sự không tự động đưa tiền về tài khoản. Bài viết hướng dẫn doanh nghiệp nộp yêu cầu đúng hạn, xác minh tài sản và xử lý khi bị kéo dài.",
    },
    en: {
      title: "How to Enforce a Judgment in Vietnam: Guide for Businesses",
      description: "Want to enforce a judgment in Vietnam? Learn the time limits, how to check a debtor’s assets, and what to do about mortgaged or transferred property.",
    },
  },
  "khi-mot-nguoi-thua-ke-khong-dong-y-phan-chia-di-san-thua-ke-thi-phai-lam-gi": {
    vi: {
      title: "Một người không đồng ý chia thừa kế thì phải làm gì?",
      description: "Một người không đồng ý chia thừa kế thì những người còn lại làm gì? Bài viết hướng dẫn xác định di sản, thỏa thuận có công chứng và khởi kiện tại Tòa án.",
    },
    en: {
      title: "Inheritance Dispute in Vietnam: What If One Heir Disagrees?",
      description: "Inheritance dispute in Vietnam because one heir will not agree? Learn who is entitled, how to propose a division, settle out of court or file a lawsuit.",
    },
  },
  "hop-dong-da-hoan-thanh-cong-viec-co-can-ky-bien-ban-thanh-ly": {
    vi: {
      title: "Hợp đồng đã hoàn thành có cần ký biên bản thanh lý không?",
      description: "Hợp đồng đã hoàn thành có cần ký biên bản thanh lý không? Bài viết giải thích khi nào hợp đồng tự chấm dứt, lợi ích và rủi ro khi ký biên bản thanh lý.",
    },
    en: {
      title: "Contract Liquidation Minutes in Vietnam: Are They Required?",
      description: "Are contract liquidation minutes required in Vietnam after both sides perform? See when a contract ends by law, traps to avoid and which clauses survive.",
    },
  },
  "yeu-cau-phong-toa-tai-san-cua-ben-co-nghia-vu-dieu-kien-va-rui-ro": {
    vi: {
      title: "Phong tỏa tài sản khi khởi kiện: điều kiện, chứng cứ, rủi ro",
      description: "Phong tỏa tài sản của bên nợ khi khởi kiện cần điều kiện và chứng cứ gì? Bài viết giải thích tiền bảo đảm, tài sản đang thế chấp và rủi ro khi yêu cầu sai.",
    },
    en: {
      title: "Asset Freeze in Vietnam: When Will a Civil Court Order It?",
      description: "Need an asset freeze in Vietnam before a debtor moves property? See what the court requires, what evidence to bring, when security is due and the risks.",
    },
  },
  "cham-dut-hop-dong-lao-dong-dip-cuoi-nam-6-van-de-can-ra-soat": {
    vi: {
      title: "Chấm dứt hợp đồng lao động: 6 vấn đề cần rà soát",
      description: "Chấm dứt hợp đồng lao động cần làm những gì? Bài viết nêu 6 vấn đề: căn cứ, bàn giao, khoản phải trả, chốt sổ bảo hiểm, quyền đại diện và dữ liệu cá nhân.",
    },
    en: {
      title: "Termination of Employment Contract in Vietnam: 6 Checks",
      description: "Before termination of an employment contract in Vietnam, employers should check six things: grounds, handover, final pay, insurance, authority and data.",
    },
  },
  "doi-tac-vi-pham-tien-do-giao-hang-doanh-nghiep-nen-tiep-tuc-hop-dong-hay-xem": {
    vi: {
      title: "Chậm giao hàng có được chấm dứt hợp đồng, đòi bồi thường?",
      description: "Đối tác chậm giao hàng có được chấm dứt hợp đồng không? Bài viết nêu căn cứ theo luật, cách xác định lỗi, thiệt hại và chứng cứ cần giữ để đòi bồi thường.",
    },
    en: {
      title: "Late Delivery in Vietnam: Can You Terminate the Contract?",
      description: "Is late delivery a breach of contract that lets you terminate in Vietnam? Learn how to assess the cause, fault and losses, and what evidence to keep.",
    },
  },
  "khong-co-hop-dong-giay-chi-co-email-tin-nhan-va-chuyen-khoan-doanh-nghiep-chung": {
    vi: {
      title: "Tin nhắn Zalo, email có làm chứng cứ được không?",
      description: "Không có hợp đồng giấy, tin nhắn Zalo, email và chuyển khoản có làm chứng cứ được không? Bài viết chỉ cách thu thập, bảo toàn chứng cứ để đòi tiền đối tác.",
    },
    en: {
      title: "Electronic Evidence in Vietnam: Can Emails Prove a Contract?",
      description: "No signed contract in Vietnam? See how emails, Zalo messages and bank transfers work as electronic evidence, and how to preserve them for a payment claim.",
    },
  },
  "luat-viec-lam-2025-nhung-thay-doi-ve-bao-hiem-that-nghiep-doanh-nghiep-can-luu-y": {
    vi: {
      title: "Luật Việc làm 2025: điểm mới về bảo hiểm thất nghiệp từ 2026",
      description: "Luật Việc làm 2025 thay đổi gì về bảo hiểm thất nghiệp từ 01/01/2026? Bài nêu ai phải tham gia, mức đóng, tiền lương đóng và việc doanh nghiệp phải làm.",
    },
    en: {
      title: "Unemployment Insurance in Vietnam: Employer Rules From 2026",
      description: "Unemployment insurance in Vietnam changed on 1 January 2026. Employers can check who is covered, contribution rates, salary base and duties on termination.",
    },
  },
  "doi-tac-xin-tra-khoan-no-thanh-nhieu-dot-thanh-toan-5-dieu-can-kiem-tra-truoc": {
    vi: {
      title: "Thỏa thuận trả nợ góp, nhiều đợt: 5 điều cần kiểm tra",
      description: "Đối tác xin gia hạn nợ, trả thành nhiều đợt có nên đồng ý? Bài viết nêu 5 điều cần kiểm tra trước khi ký thỏa thuận trả nợ góp để giữ quyền khởi kiện.",
    },
    en: {
      title: "Debt Installment Agreement in Vietnam: 5 Checks to Make",
      description: "Partner wants to pay in installments? Before a debt installment agreement in Vietnam, check time limits, the balance, security, schedule and default terms.",
    },
  },
  "cuoi-nam-doanh-nghiep-nen-uu-tien-xu-ly-khoan-cong-no-nao-truoc": {
    vi: {
      title: "Thu hồi công nợ cuối năm: nên ưu tiên khoản nào trước?",
      description: "Thu hồi công nợ cuối năm nên bắt đầu từ khoản nào? Bài viết giúp doanh nghiệp xếp thứ tự theo thời hiệu, khả năng trả nợ, chứng cứ và chi phí xử lý.",
    },
    en: {
      title: "Overdue Receivables in Vietnam: Which Debts to Chase First?",
      description: "Several overdue receivables in Vietnam at year-end? Learn how to rank them by limitation period, debtor’s finances, evidence and real chance of recovery.",
    },
  },
  "xac-dinh-quyen-yeu-cau-goc-lai-phat-boi-thuong": {
    vi: {
      title: "Lãi chậm trả, phạt vi phạm, bồi thường được tính thế nào?",
      description: "Lãi chậm trả, phạt vi phạm và bồi thường thiệt hại khác nhau ra sao? Bài viết giải thích điều kiện áp dụng và cách xác định từng khoản trước khi kiện.",
    },
    en: {
      title: "Late Payment Interest, Penalties and Damages in Vietnam",
      description: "How are late payment interest, penalties and damages claimed in Vietnam? See the legal basis for each amount and how to work out what the debtor owes you.",
    },
  },
  "lua-chon-chien-luoc-phap-ly-khoan-phai-thu-qua-han": {
    vi: {
      title: "Khởi kiện đòi nợ hay thương lượng khi công nợ quá hạn?",
      description: "Khi nào nên khởi kiện đòi nợ, khi nào nên tiếp tục thương lượng? Bài viết giúp doanh nghiệp đánh giá khoản nợ, thời hiệu và chọn Tòa án hay trọng tài.",
    },
    en: {
      title: "Debt Collection in Vietnam: Negotiate, Sue or Arbitrate?",
      description: "Debt collection in Vietnam: when to keep negotiating, when to go to court or arbitration, and how time limits and evidence affect your choice of strategy.",
    },
  },
  "dam-phan-hop-dong-dieu-khoan-che-tai-co-bao-ve-doanh-nghiep": {
    vi: {
      title: "Phạt vi phạm hợp đồng thương mại: mức phạt và bồi thường",
      description: "Phạt vi phạm hợp đồng thương mại 20% có đòi được đủ không? Bài viết giải thích mức phạt, việc đòi thêm bồi thường, lãi chậm trả và quyền chấm dứt hợp đồng.",
    },
    en: {
      title: "Contract Remedies in Vietnam: Penalty, Damages, Termination",
      description: "Which contract remedies protect a business in Vietnam? Understand penalty limits, damages, late-payment interest and termination before you sign the deal.",
    },
  },
  "dam-phan-hop-dong-thoa-thuan-da-dat-duoc-nghia-vu-phap-ly-da-ro-rang": {
    vi: {
      title: "Đàm phán hợp đồng: 3 vấn đề pháp lý cần rõ trước khi ký",
      description: "Đàm phán hợp đồng xong, thống nhất giá và tiến độ đã đủ an toàn chưa? Bài viết nêu 3 vấn đề cần rõ trước khi ký: hiệu lực, thẩm quyền và nghĩa vụ mỗi bên.",
    },
    en: {
      title: "Contract Negotiation in Vietnam: 3 Checks Before Signing",
      description: "Contract negotiation in Vietnam is not over when the price is agreed. Check three points before signing: validity, authority to sign and clear obligations.",
    },
  },
  "giao-dich-khong-ky-hop-dong-nhan-dien-rui-ro-phap-ly": {
    vi: {
      title: "Hợp đồng miệng có giá trị pháp lý không? Rủi ro cần biết",
      description: "Hợp đồng miệng có giá trị pháp lý không? Bài viết giải thích khi nào giao dịch không ký hợp đồng được công nhận và rủi ro về chứng cứ, thuế, hóa đơn.",
    },
    en: {
      title: "Oral Contract in Vietnam: Is It Valid? Key Legal Risks",
      description: "Is an oral contract valid in Vietnam? See when the law accepts a deal without a signed contract, what proof to keep and the tax and invoice risks involved.",
    },
  },
  "prevailing-in-litigation-vs-recovering-the-money": {
    vi: {
      title: "Thắng kiện nhưng không đòi được tiền: vì sao, nên làm gì?",
      description: "Thắng kiện nhưng không đòi được tiền là do đâu? Bài viết chỉ ra việc cần làm ở từng giai đoạn: chứng cứ, chiến lược, bảo toàn tài sản và thi hành án.",
    },
    en: {
      title: "Winning a Lawsuit but Not Getting Paid in Vietnam: What Now?",
      description: "Winning a lawsuit but not getting paid is a real risk in Vietnam. See how evidence, strategy, asset preservation and enforcement affect what you recover.",
    },
  },
};

export function seoFor(slug: string, locale: "en" | "vi"): Partial<SeoEntry> {
  return articleSeo[slug]?.[locale] ?? {};
}
