"use client";

import { sendGAEvent } from "@next/third-parties/google";

/**
 * Google Analytics 4 events for the ways a visitor can reach the firm from the site. Mark
 * these as key events in GA4 (Admin > Events) to count enquiries:
 * - `generate_lead`: the enquiry form on /contact was accepted by the server,
 * - `phone_click`: a `tel:` link was tapped,
 * - `email_click`: a `mailto:` link was clicked,
 * - `zalo_click`: the link to the firm's Zalo was tapped.
 * No form content or personal data is sent, only the page and which channel was used.
 */
export type ContactEvent = "generate_lead" | "phone_click" | "email_click" | "zalo_click";

export function trackContact(event: ContactEvent, params: Record<string, string> = {}): void {
  try {
    sendGAEvent("event", event, params);
  } catch {
    // Analytics must never break the page (blocked by an extension, not loaded yet).
  }
}
