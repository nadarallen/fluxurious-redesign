"use client";

/** Last resort when the page frame itself fails, so it cannot rely on the site's styles. */
export default function GlobalError({ reset }: { error: Error; reset: () => void }) {
  return (
    <html lang="en">
      <body style={{ margin: 0, padding: "12vh 24px", background: "#ffffff", color: "#17130b", fontFamily: "system-ui, sans-serif" }}>
        <title>This page did not load</title>
        <p>Assignment redesign by Allen, not the official Fluxurious Tech site</p>
        <h1>This page did not load</h1>
        <p>Something went wrong on our side. Please try again.</p>
        <button
          type="button"
          onClick={reset}
          style={{ minHeight: 48, padding: "0 24px", border: 0, borderRadius: 999, background: "#d9b75f", color: "#17130b", font: "inherit", fontWeight: 600, cursor: "pointer" }}
        >
          Try again
        </button>
      </body>
    </html>
  );
}
