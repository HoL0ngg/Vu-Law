"use client";

import { useEffect, useRef, useState, type KeyboardEvent, type MouseEvent } from "react";
import type { Dictionary } from "../i18n/config";

type ZaloChatProps = {
  href: string;
  firmName: string;
  labels: Dictionary["chat"];
  /** Reused from the Contact form, in the Client's own words. */
  greeting: string;
  placeholder: string;
  notice: readonly string[];
};

/**
 * Copies inside the click itself: the tap also opens Zalo, and a page that has lost focus is
 * refused the asynchronous clipboard.
 */
function copyNow(field: HTMLTextAreaElement): boolean {
  field.focus({ preventScroll: true });
  field.select();
  try {
    return document.execCommand("copy");
  } catch {
    return false;
  }
}

const ChatIcon = () => (
  <svg viewBox="0 0 24 24" width="24" height="24" fill="none" stroke="currentColor" strokeWidth="1.4" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
    <path d="M12 4c-5 0-9 3.2-9 7.3 0 2.3 1.3 4.3 3.3 5.7L5.7 20.5l4-1.9c.7.1 1.5.2 2.3.2 5 0 9-3.3 9-7.5S17 4 12 4z" />
    <path d="M8.200 11.400h.01M12 11.400h.01M15.800 11.400h.01" strokeWidth="2" />
  </svg>
);

/**
 * The chat window in the corner of every page. The visitor writes here and carries on in the
 * firm's Zalo: Zalo has no way to pre-fill a message to a telephone number, so the text is
 * copied and the visitor pastes it. Nothing typed here is stored or sent by the website.
 * The Zalo link is a real link, so phones open the app and ContactClickTracking counts it.
 */
export default function ZaloChat({ href, firmName, labels, greeting, placeholder, notice }: ZaloChatProps) {
  const [open, setOpen] = useState(false);
  const [message, setMessage] = useState("");
  const [result, setResult] = useState<"none" | "copied" | "failed">("none");
  const field = useRef<HTMLTextAreaElement>(null);
  const link = useRef<HTMLAnchorElement>(null);
  const launcher = useRef<HTMLButtonElement>(null);
  const panel = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (!open) return;
    // On a phone, focusing the field would raise the keyboard over the greeting.
    if (window.matchMedia("(hover: hover)").matches) field.current?.focus({ preventScroll: true });
    else panel.current?.focus({ preventScroll: true });
    const onKey = (event: globalThis.KeyboardEvent) => {
      if (event.key === "Escape") setOpen(false);
    };
    document.addEventListener("keydown", onKey);
    return () => {
      document.removeEventListener("keydown", onKey);
      // After the panel has gone: on phones the button is hidden while it is open.
      launcher.current?.focus({ preventScroll: true });
    };
  }, [open]);

  function handleContinue(event: MouseEvent<HTMLAnchorElement>) {
    if (!field.current || !message.trim()) {
      event.preventDefault();
      field.current?.focus();
      return;
    }
    setResult(copyNow(field.current) ? "copied" : "failed");
  }

  function handleKeyDown(event: KeyboardEvent<HTMLTextAreaElement>) {
    if (event.key !== "Enter" || event.shiftKey || event.nativeEvent.isComposing) return;
    if (!window.matchMedia("(hover: hover)").matches) return;
    event.preventDefault();
    link.current?.click();
  }

  return (
    <div className="zalo-chat">
      {open ? (
        <div className="zalo-chat-panel" id="zalo-chat-panel" role="dialog" aria-labelledby="zalo-chat-title" tabIndex={-1} ref={panel}>
          <div className="zalo-chat-head">
            <p id="zalo-chat-title">{firmName}</p>
            <button type="button" onClick={() => setOpen(false)} aria-label={labels.close}>
              <svg viewBox="0 0 24 24" width="22" height="22" fill="none" stroke="currentColor" strokeWidth="1.4" strokeLinecap="round" aria-hidden="true">
                <path d="M6 6l12 12M18 6L6 18" />
              </svg>
            </button>
          </div>
          <div className="zalo-chat-body">
            <p className="zalo-chat-bubble">{greeting}</p>
            <textarea
              ref={field}
              rows={4}
              value={message}
              placeholder={placeholder}
              aria-label={placeholder}
              onChange={(event) => { setMessage(event.target.value); setResult("none"); }}
              onKeyDown={handleKeyDown}
            />
            <p className="zalo-chat-hint" role="status">
              {result === "copied" ? labels.copied : result === "failed" ? labels.failed : labels.hint}
            </p>
            <a
              ref={link}
              className="zalo-chat-send"
              href={href}
              target="_blank"
              rel="noopener noreferrer"
              aria-disabled={!message.trim()}
              onClick={handleContinue}
            >
              {labels.send}<span aria-hidden="true">→</span>
            </a>
            <div className="zalo-chat-notice">
              {notice.map((paragraph) => <p key={paragraph}>{paragraph}</p>)}
            </div>
          </div>
        </div>
      ) : null}
      <button
        type="button"
        ref={launcher}
        className="zalo-chat-launcher"
        aria-expanded={open}
        aria-controls="zalo-chat-panel"
        aria-label={labels.open}
        onClick={() => setOpen(!open)}
      >
        <ChatIcon />
        <span>{labels.open}</span>
      </button>
    </div>
  );
}
