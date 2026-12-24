"use client";

import { useEffect, useRef, useState } from "react";
import { contact, faqs } from "@/data/site";
import { Icon } from "@/components/Icon";

export function QuickAnswers() {
  const [open, setOpen] = useState(false);
  const [selected, setSelected] = useState<number | null>(null);
  const [footerVisible, setFooterVisible] = useState(false);
  const buttonRef = useRef<HTMLButtonElement>(null);
  const answerHeadingRef = useRef<HTMLHeadingElement>(null);
  const questionButtonRefs = useRef<Array<HTMLButtonElement | null>>([]);

  useEffect(() => {
    if (selected !== null) answerHeadingRef.current?.focus();
  }, [selected]);

  useEffect(() => {
    // The footer has its own contact buttons, so step aside as soon as it arrives.
    const footer = document.querySelector<HTMLElement>("body > footer");
    if (!footer || !("IntersectionObserver" in window)) return;
    const observer = new IntersectionObserver(
      ([entry]) => {
        setFooterVisible(entry.isIntersecting);
        if (entry.isIntersecting) setOpen(false);
      },
      { rootMargin: "0px 0px -72px 0px" },
    );
    observer.observe(footer);
    return () => observer.disconnect();
  }, []);

  useEffect(() => {
    if (!open) return;
    function onKeyDown(event: KeyboardEvent) {
      if (event.key !== "Escape") return;
      setOpen(false);
      setSelected(null);
      buttonRef.current?.focus();
    }
    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, [open]);

  return (
    <div
      className={`fixed right-4 bottom-4 z-30 transition-[opacity,visibility] duration-200 ease-out motion-reduce:transition-none sm:right-6 sm:bottom-6 ${
        footerVisible ? "invisible opacity-0" : "opacity-100"
      }`}
    >
      {open && (
        <section
          id="quick-answers-panel"
          aria-labelledby="quick-answers-title"
          className="absolute right-0 bottom-[calc(100%+0.75rem)] flex max-h-[min(32rem,calc(100dvh-8rem))] w-[min(24rem,calc(100vw-2rem))] flex-col overflow-auto rounded-3xl border border-line-strong bg-canvas p-5 shadow-warm"
        >
          <div className="flex items-start justify-between gap-4">
            <div>
              <h2 id="quick-answers-title" className="type-card text-ink">
                Quick answers
              </h2>
              <p className="mt-1 text-sm text-muted">
                Preset answers, not a live chat.
              </p>
            </div>
            <button
              type="button"
              aria-label="Close quick answers"
              onClick={() => {
                setOpen(false);
                setSelected(null);
                buttonRef.current?.focus();
              }}
              className="pressable inline-flex h-11 w-11 shrink-0 items-center justify-center rounded-full border border-line-strong text-ink hover:bg-tint"
            >
              <Icon name="close" />
            </button>
          </div>

          {selected === null ? (
            <ul className="mt-4 divide-y divide-line border-y border-line">
              {faqs.slice(0, 5).map((faq, index) => (
                <li key={faq.question}>
                  <button
                    ref={(element) => { questionButtonRefs.current[index] = element; }}
                    type="button"
                    onClick={() => setSelected(index)}
                    className="flex min-h-14 w-full items-center justify-between gap-3 py-3 text-left text-sm font-semibold text-ink hover:text-gold"
                  >
                    {faq.question}
                    <Icon name="chevron" className="h-4 w-4 -rotate-90 shrink-0" />
                  </button>
                </li>
              ))}
            </ul>
          ) : (
            <div className="mt-4">
              <button
                type="button"
                onClick={() => {
                  const previous = selected;
                  setSelected(null);
                  requestAnimationFrame(() => questionButtonRefs.current[previous]?.focus());
                }}
                className="pressable inline-flex min-h-11 items-center gap-2 text-sm font-semibold text-gold hover:underline underline-offset-4"
              >
                <Icon name="arrow-left" className="h-4 w-4" />
                Back to questions
              </button>
              <h3
                ref={answerHeadingRef}
                tabIndex={-1}
                className="type-card mt-3 text-ink"
              >
                {faqs[selected].question}
              </h3>
              <p className="mt-3 text-sm text-muted">{faqs[selected].answer}</p>
            </div>
          )}

          <a
            href={contact.whatsapp.href}
            target="_blank"
            rel="noopener noreferrer"
            className="pressable foil mt-5 inline-flex min-h-12 items-center justify-center gap-2 rounded-full px-5 text-sm font-semibold"
          >
            <Icon name="chat" className="h-5 w-5" />
            WhatsApp Direct
          </a>
        </section>
      )}
      <button
        ref={buttonRef}
        type="button"
        aria-label="Quick answers"
        aria-expanded={open}
        aria-controls="quick-answers-panel"
        onClick={() => {
          setOpen((current) => !current);
          setSelected(null);
        }}
        className="pressable foil inline-flex min-h-12 min-w-12 items-center justify-center gap-2 rounded-full px-4 font-semibold shadow-warm sm:px-5"
      >
        <Icon name="chat" className="h-5 w-5" />
        <span className="hidden sm:inline [@media(max-height:30rem)]:hidden">Quick answers</span>
      </button>
    </div>
  );
}
