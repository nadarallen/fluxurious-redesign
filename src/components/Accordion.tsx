import type { ReactNode } from "react";
import { Icon } from "@/components/Icon";

export function Accordion({
  items,
}: {
  items: { title: string; content: ReactNode }[];
}) {
  return (
    <div className="divide-y divide-line border-y border-line">
      {items.map((item) => (
        <details key={item.title} className="group py-1">
          <summary className="flex min-h-14 cursor-pointer list-none items-center justify-between gap-4 py-4 font-semibold text-ink focus-visible:rounded-xl [&::-webkit-details-marker]:hidden">
            {item.title}
            <Icon
              name="plus"
              className="h-5 w-5 shrink-0 text-gold transition-transform duration-200 group-open:rotate-45"
            />
          </summary>
          <div className="max-w-[62ch] pb-5 pr-8 text-muted">{item.content}</div>
        </details>
      ))}
    </div>
  );
}
