"use client";

import { useEffect } from "react";

/**
 * The two things scrolling changes on a page: blocks fade in as they arrive, and the header
 * gets a solid background once the page has moved. Nothing here runs per frame: an earlier
 * version wrote a CSS variable on <html> on every scroll event, which made the browser
 * recompute the style of the whole page each time.
 */
export default function ScrollFX() {
  useEffect(() => {
    const targets = document.querySelectorAll<HTMLElement>(".reveal, .reveal-line, .reveal-zoom");
    const observer = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) {
          // Also show what a jump (an anchor, the browser's Back) has already passed.
          if (!entry.isIntersecting && entry.boundingClientRect.top > 0) continue;
          entry.target.classList.add("is-visible");
          observer.unobserve(entry.target);
        }
      },
      { rootMargin: "0px 0px -6% 0px" },
    );
    targets.forEach((target) => observer.observe(target));

    const nav = document.querySelector<HTMLElement>(".nav");
    let scrolled: boolean | undefined;
    const onScroll = () => {
      const next = window.scrollY > 24;
      if (next === scrolled) return;
      scrolled = next;
      nav?.classList.toggle("is-scrolled", next);
    };
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });

    return () => {
      observer.disconnect();
      window.removeEventListener("scroll", onScroll);
    };
  }, []);

  return null;
}
