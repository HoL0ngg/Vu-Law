"use client";

import { useEffect } from "react";
import { trackContact } from "../lib/analytics";

/**
 * Reports taps on telephone, email and Zalo links to Google Analytics. One listener on the
 * document covers every such link (footer, Contact page, lawyer profiles) without changing
 * any of them. Renders nothing.
 */
export default function ContactClickTracking() {
  useEffect(() => {
    const onClick = (event: MouseEvent) => {
      // The chat window refuses to open Zalo while its message is empty.
      if (event.defaultPrevented) return;
      const target = event.target as Element | null;
      const link = target?.closest?.("a[href^='tel:'], a[href^='mailto:'], a[href^='https://zalo.me/']");
      if (!link) return;
      const href = link.getAttribute("href") ?? "";
      const name = href.startsWith("tel:") ? "phone_click" : href.startsWith("mailto:") ? "email_click" : "zalo_click";
      trackContact(name, {
        link_location: link.closest("footer") ? "footer" : link.closest(".zalo-chat") ? "chat" : window.location.pathname,
      });
    };
    document.addEventListener("click", onClick);
    return () => document.removeEventListener("click", onClick);
  }, []);

  return null;
}
