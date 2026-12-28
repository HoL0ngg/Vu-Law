import { SOCIAL_CHANNELS, type SocialChannel } from "../lib/channels";

/** Single-colour marks on a 24 x 24 grid. */
const ICONS: Record<SocialChannel["name"], string> = {
  Facebook: "M13.5 22v-8.2h2.8l.5-3.3h-3.3V8.4c0-1 .5-1.8 1.9-1.8h1.5V3.8c-.7-.1-1.5-.2-2.3-.2-2.6 0-4.2 1.6-4.2 4.4v2.5H7.500v3.3h2.9V22z",
  LinkedIn: "M4 9h3.700v11.500H4zM5.850 3.200a2.150 2.150 0 1 1 0 4.300 2.150 2.150 0 0 1 0-4.300zM10 9h3.500v1.600c.6-1 1.800-1.900 3.600-1.900 3.500 0 4.200 2.200 4.200 5.200v6.600h-3.700v-5.900c0-1.500-.2-2.700-1.900-2.700s-2 1.300-2 2.700v5.900H10z",
  TikTok: "M16.2 3H13v12.3a2.7 2.7 0 1 1-2.7-2.7c.3 0 .5 0 .8.1V9.4a6 6 0 1 0 5.1 5.9V9.1a7.3 7.3 0 0 0 4.3 1.4V7.3A4.3 4.3 0 0 1 16.2 3z",
  YouTube: "M22 8.200a3 3 0 0 0-2.100-2.100C18.100 5.600 12 5.600 12 5.600s-6.100 0-7.900.5A3 3 0 0 0 2 8.200 31 31 0 0 0 1.600 12c0 1.300.1 2.600.4 3.800a3 3 0 0 0 2.100 2.100c1.800.5 7.900.5 7.900.5s6.100 0 7.900-.5a3 3 0 0 0 2.100-2.100c.3-1.200.4-2.500.4-3.800s-.1-2.600-.4-3.800zM10 15.200V8.800l5.300 3.200z",
};

/** The firm's social pages as icons. Renders nothing until `SOCIAL_CHANNELS` has entries. */
export default function SocialLinks() {
  if (!SOCIAL_CHANNELS.length) return null;
  return (
    <p className="social-links">
      {SOCIAL_CHANNELS.map(({ name, url }) => (
        <a key={url} href={url} target="_blank" rel="noopener noreferrer" aria-label={name}>
          <svg viewBox="0 0 24 24" width="22" height="22" fill="currentColor" aria-hidden="true">
            <path d={ICONS[name]} />
          </svg>
        </a>
      ))}
    </p>
  );
}
