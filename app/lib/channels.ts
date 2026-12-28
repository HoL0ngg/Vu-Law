/**
 * The firm's official channels outside the website. Nothing is shown, linked or added to the
 * structured data until its address is filled in here, so a page never carries a placeholder
 * or a guessed link.
 */

/**
 * The firm's official Zalo link. Shown beside the telephone on Contact and in the footer;
 * taps are reported as `zalo_click`, which expects the address to start with `https://zalo.me/`
 * (see ContactClickTracking). The number is the firm's own telephone, 0938 2020 99.
 */
export const ZALO_URL: string = "https://zalo.me/0938202099";

/**
 * Mr Vu's own LinkedIn profile, for his card on Contact. The line is hidden while this is empty.
 * TODO(client): only the firm's page has been supplied (2026-12-28); it is in SOCIAL_CHANNELS.
 */
export const LAWYER_LINKEDIN_URL: string = "";

export type SocialChannel = { name: "Facebook" | "LinkedIn" | "TikTok" | "YouTube"; url: string };

/**
 * The firm's own social pages, supplied 2026-12-28: icons in the footer and `sameAs` in the
 * LegalService data. The LinkedIn page is also named in the firm's card on Contact.
 */
export const SOCIAL_CHANNELS: readonly SocialChannel[] = [
  { name: "Facebook", url: "https://www.facebook.com/profile.php?id=61595405197274" },
  { name: "LinkedIn", url: "https://www.linkedin.com/company/integritas-vu-legal/" },
  { name: "TikTok", url: "https://www.tiktok.com/@integritas.v.legal" },
];
