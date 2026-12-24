import type { ReactNode } from "react";
import { GoldThreads } from "./GoldThreads";

/**
 * A page opening with gold threads behind it. "right" keeps them clear of a left-hand text column,
 * "full" spans the width and fades behind the middle. Sections placed directly inside lose their
 * background so the threads show through.
 */
export function HeroShell({
  threads = "right",
  className = "",
  children,
}: {
  threads?: "right" | "full";
  className?: string;
  children: ReactNode;
}) {
  return (
    <div className={`relative isolate overflow-clip [&>section]:bg-transparent ${className}`}>
      <GoldThreads mask={threads} className="-z-10" />
      {children}
    </div>
  );
}

export default HeroShell;
