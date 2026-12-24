"use client";

import { useEffect } from "react";

export default function Reveals() {
  useEffect(() => {
    const reducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)");
    if (reducedMotion.matches || !("IntersectionObserver" in window)) return;

    const observed = new WeakSet<Element>();
    const observer = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) {
          if (!entry.isIntersecting) continue;
          entry.target.classList.remove("reveal-pending");
          observer.unobserve(entry.target);
        }
      },
      { rootMargin: "0px 0px -8% 0px" },
    );

    function revealOnFocus(event: FocusEvent) {
      const target = event.target;
      if (!(target instanceof Element)) return;
      const pending = target.closest(".reveal-pending");
      pending?.classList.remove("reveal-pending");
      if (pending) observer.unobserve(pending);
    }

    function observeBelowViewport(root: ParentNode) {
      const elements: Element[] = [];
      if (root instanceof Element && root.matches("[data-reveal]")) {
        elements.push(root);
      }
      elements.push(...root.querySelectorAll("[data-reveal]"));

      for (const element of elements) {
        if (observed.has(element)) continue;
        observed.add(element);
        if (element.getBoundingClientRect().top <= window.innerHeight) continue;
        element.classList.add("reveal-pending");
        observer.observe(element);
      }
    }

    observeBelowViewport(document);
    const mutationObserver = new MutationObserver((records) => {
      for (const record of records) {
        for (const node of record.addedNodes) {
          if (node instanceof Element) observeBelowViewport(node);
        }
      }
    });
    mutationObserver.observe(document.body, { childList: true, subtree: true });
    document.addEventListener("focusin", revealOnFocus, true);

    return () => {
      observer.disconnect();
      mutationObserver.disconnect();
      document.removeEventListener("focusin", revealOnFocus, true);
    };
  }, []);

  return null;
}
