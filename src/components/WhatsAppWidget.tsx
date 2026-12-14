"use client";

import { useEffect, useRef, useState, type FormEvent } from "react";
import styles from "./WhatsAppWidget.module.css";

const WHATSAPP_NUMBER = "254711855558";

export function WhatsAppWidget() {
  const [isOpen, setIsOpen] = useState(false);
  const [showQuestion, setShowQuestion] = useState(false);
  const [message, setMessage] = useState("");
  const launcherRef = useRef<HTMLButtonElement>(null);
  const panelRef = useRef<HTMLElement>(null);
  const messageInputRef = useRef<HTMLInputElement>(null);

  useEffect(() => {
    if (!isOpen) return;

    const timer = window.setTimeout(() => setShowQuestion(true), 700);
    const frame = window.requestAnimationFrame(() => messageInputRef.current?.focus());

    return () => {
      window.clearTimeout(timer);
      window.cancelAnimationFrame(frame);
    };
  }, [isOpen]);

  useEffect(() => {
    if (!isOpen) return;

    const handleOutsideClick = (event: PointerEvent) => {
      if (!(event.target instanceof Node)) return;
      if (
        !panelRef.current?.contains(event.target) &&
        !launcherRef.current?.contains(event.target)
      ) {
        setIsOpen(false);
      }
    };

    const handleEscape = (event: KeyboardEvent) => {
      if (event.key === "Escape") {
        setIsOpen(false);
        launcherRef.current?.focus();
      }
    };

    document.addEventListener("pointerdown", handleOutsideClick);
    document.addEventListener("keydown", handleEscape);
    return () => {
      document.removeEventListener("pointerdown", handleOutsideClick);
      document.removeEventListener("keydown", handleEscape);
    };
  }, [isOpen]);

  function sendMessage(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    const text = message.trim();
    if (!text) return;

    const url = `https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(text)}`;
    window.open(url, "_blank", "noopener,noreferrer");
  }

  function openChat() {
    setShowQuestion(false);
    setIsOpen(true);
  }

  function closeChat() {
    setIsOpen(false);
  }

  return (
    <div className={styles.widget}>
      {isOpen ? (
        <section
          ref={panelRef}
          className={styles.panel}
          id="prosig-whatsapp-panel"
          role="dialog"
          aria-labelledby="prosig-whatsapp-title"
        >
          <div className={styles.header}>
            <div className={styles.avatar} aria-hidden="true">P</div>
            <div className={styles.headerCopy}>
              <h2 id="prosig-whatsapp-title">Chat with ProSig</h2>
              <p>WhatsApp</p>
            </div>
            <button
              type="button"
              className={styles.closeButton}
              onClick={closeChat}
              aria-label="Close WhatsApp chat"
            >
              <svg viewBox="0 0 24 24" aria-hidden="true">
                <path d="m6 6 12 12M18 6 6 18" />
              </svg>
            </button>
          </div>

          <div className={styles.conversation} aria-live="polite" aria-relevant="additions">
            <p className={styles.greeting}>Hi there 👋 Welcome to ProSig!</p>
            {showQuestion ? (
              <p className={`${styles.greeting} ${styles.followUp}`}>
                What would you like help with today?
              </p>
            ) : null}
          </div>

          <form className={styles.composer} onSubmit={sendMessage}>
            <label className={styles.visuallyHidden} htmlFor="prosig-whatsapp-message">
              Your message to ProSig
            </label>
            <input
              ref={messageInputRef}
              id="prosig-whatsapp-message"
              name="message"
              type="text"
              autoComplete="off"
              placeholder="Type your message…"
              value={message}
              onChange={(event) => setMessage(event.target.value)}
              required
            />
            <button
              type="submit"
              className={styles.sendButton}
              disabled={!message.trim()}
              aria-label="Continue to WhatsApp"
              title="Continue to WhatsApp"
            >
              <svg viewBox="0 0 24 24" aria-hidden="true">
                <path d="M3 20.5 21 12 3 3.5l2.1 7.1L15 12l-9.9 1.4L3 20.5Z" />
              </svg>
            </button>
          </form>
          <p className={styles.footerNote}>Opens WhatsApp in a new tab</p>
        </section>
      ) : null}

      <button
        ref={launcherRef}
        type="button"
        className={styles.launcher}
        onClick={isOpen ? closeChat : openChat}
        aria-label={isOpen ? "Close WhatsApp chat" : "Chat with ProSig on WhatsApp"}
        aria-expanded={isOpen}
        aria-controls="prosig-whatsapp-panel"
      >
        {isOpen ? (
          <svg className={styles.launcherClose} viewBox="0 0 24 24" aria-hidden="true">
            <path d="m6 6 12 12M18 6 6 18" />
          </svg>
        ) : (
          <svg className={styles.whatsappIcon} viewBox="0 0 32 32" aria-hidden="true">
            <path d="M16.04 2.67A13.27 13.27 0 0 0 4.62 22.7L2.8 29.33l6.79-1.78A13.27 13.27 0 1 0 16.04 2.67Zm0 24.1c-2.01 0-3.98-.54-5.7-1.56l-.41-.24-4.02 1.05 1.08-3.92-.27-.42a10.8 10.8 0 1 1 9.32 5.09Zm5.93-8.09c-.32-.16-1.9-.94-2.2-1.05-.3-.11-.51-.16-.73.16-.21.32-.83 1.05-1.02 1.27-.19.21-.38.24-.7.08-.32-.16-1.35-.5-2.57-1.59-.95-.85-1.59-1.9-1.78-2.22-.19-.32-.02-.49.14-.65.14-.14.32-.38.49-.57.16-.19.21-.32.32-.54.11-.21.05-.4-.03-.57-.08-.16-.73-1.76-1-2.41-.26-.63-.53-.54-.73-.55h-.62c-.21 0-.57.08-.87.4-.3.32-1.14 1.11-1.14 2.7 0 1.6 1.17 3.14 1.33 3.35.16.21 2.3 3.51 5.58 4.92.78.34 1.39.54 1.86.69.78.25 1.49.22 2.05.13.63-.09 1.9-.78 2.17-1.54.27-.76.27-1.41.19-1.54-.08-.13-.3-.21-.62-.38Z" />
          </svg>
        )}
        <span className={styles.launcherLabel}>WhatsApp</span>
      </button>
    </div>
  );
}
