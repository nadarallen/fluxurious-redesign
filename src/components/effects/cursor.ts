// When cursor effects may run, and the events they run on. All delegated, no per-element listeners.

const CURSOR_QUERIES = [
  "(hover: hover) and (pointer: fine)",
  "(prefers-reduced-motion: no-preference)",
];

/** Starts an effect while a fine pointer is present and motion is welcome, and stops it otherwise. */
export function withFinePointer(start: () => () => void): () => void {
  const queries = CURSOR_QUERIES.map((query) => window.matchMedia(query));
  let stop: (() => void) | null = null;

  function update() {
    const allowed = queries.every((query) => query.matches);
    if (allowed && !stop) {
      stop = start();
    } else if (!allowed && stop) {
      stop();
      stop = null;
    }
  }

  update();
  queries.forEach((query) => query.addEventListener("change", update));
  return () => {
    queries.forEach((query) => query.removeEventListener("change", update));
    stop?.();
    stop = null;
  };
}

export interface CursorHandlers {
  move: (x: number, y: number, target: Element | null) => void;
  /** The element under a still pointer changed. */
  over?: (target: Element | null) => void;
  /** The pointer left, or the visitor switched to keyboard or touch. */
  hide: () => void;
  press?: (down: boolean) => void;
  scroll?: () => void;
}

const MODIFIERS = new Set(["Shift", "Control", "Alt", "Meta", "CapsLock"]);
const asElement = (target: EventTarget | null) => (target instanceof Element ? target : null);

export function listenCursor(handlers: CursorHandlers): () => void {
  const controller = new AbortController();
  const options = { passive: true, signal: controller.signal } as const;
  let lastX = Number.NaN;
  let lastY = Number.NaN;

  window.addEventListener(
    "pointermove",
    (event) => {
      if (event.pointerType === "touch") return handlers.hide();
      if (event.clientX === lastX && event.clientY === lastY) return;
      lastX = event.clientX;
      lastY = event.clientY;
      handlers.move(lastX, lastY, asElement(event.target));
    },
    options,
  );
  document.addEventListener("pointerover", (event) => handlers.over?.(asElement(event.target)), options);
  window.addEventListener(
    "pointerdown",
    (event) => (event.pointerType === "touch" ? handlers.hide() : handlers.press?.(true)),
    options,
  );
  window.addEventListener("pointerup", () => handlers.press?.(false), options);
  window.addEventListener("pointercancel", () => handlers.press?.(false), options);
  window.addEventListener(
    "keydown",
    (event) => {
      if (!MODIFIERS.has(event.key)) handlers.hide();
    },
    { capture: true, signal: controller.signal },
  );
  document.documentElement.addEventListener("mouseleave", () => handlers.hide(), options);
  window.addEventListener("blur", () => handlers.hide(), options);
  window.addEventListener("scroll", () => handlers.scroll?.(), options);

  return () => controller.abort();
}
