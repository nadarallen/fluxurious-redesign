"use client";

import { useEffect, useRef, useState } from "react";
import { Icon } from "@/components/Icon";
import { contact } from "@/data/site";

const rows = [
  { ...contact.whatsapp, name: "WhatsApp", icon: "chat" as const, copy: false, external: true },
  { ...contact.phone, name: "Phone", icon: "phone" as const, copy: true, external: false },
  { ...contact.email, name: "Email", icon: "mail" as const, copy: true, external: false },
];

function CopyButton({ value, name }: { value: string; name: string }) {
  const [state, setState] = useState<"idle" | "copied" | "failed">("idle");
  const timer = useRef(0);
  useEffect(() => () => window.clearTimeout(timer.current), []);

  async function copy() {
    window.clearTimeout(timer.current);
    try {
      await navigator.clipboard.writeText(value);
      setState("copied");
    } catch {
      setState("failed");
    }
    timer.current = window.setTimeout(() => setState("idle"), 2000);
  }

  const label = state === "copied" ? "Copied" : state === "failed" ? "Not copied" : "Copy";
  return (
    <>
      <button
        type="button"
        onClick={copy}
        aria-label={`Copy ${name.toLowerCase()}`}
        className="pressable btn-outline min-h-11 w-28 shrink-0 max-sm:ml-16 rounded-full border border-line-strong bg-canvas text-sm font-semibold text-ink hover:bg-tint"
      >
        {label}
      </button>
      <span role="status" className="sr-only">
        {state === "idle" ? "" : `${name}: ${label}`}
      </span>
    </>
  );
}

/** The studio's public contact details, as large rows. */
export function ContactRows() {
  return (
    <ul className="border-t border-line-strong">
      {rows.map((row) => (
        <li key={row.href} className="flex flex-wrap items-center gap-x-4 gap-y-2 border-b border-line py-4">
          <a
            href={row.href}
            {...(row.external ? { target: "_blank", rel: "noopener noreferrer" } : {})}
            className="group flex min-h-14 min-w-0 flex-1 basis-60 items-center gap-4 text-ink hover:text-gold"
          >
            <span className="flex h-12 w-12 shrink-0 items-center justify-center rounded-full border border-line-strong text-gold transition-colors group-hover:bg-tint">
              <Icon name={row.icon} className="h-5 w-5" />
            </span>
            <span className="min-w-0">
              <span className="block text-sm text-muted">{row.name}</span>
              <span className="block text-lg font-semibold wrap-anywhere">
                {row.label}
                {row.external && <span className="sr-only"> (opens in a new tab)</span>}
              </span>
            </span>
          </a>
          {row.copy && <CopyButton value={row.label} name={row.name} />}
        </li>
      ))}
    </ul>
  );
}
