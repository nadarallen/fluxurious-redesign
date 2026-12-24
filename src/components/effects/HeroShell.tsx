import type { ReactNode } from "react";
import { CircuitField } from "./CircuitField";

/**
 * A page opening with gold circuit traces behind it. "right" keeps them clear of a left-hand text column,
 * "full" spans the width and fades behind the middle. Sections placed directly inside lose their
 * background so the traces show through.
 */
export function HeroShell({
  traces = "right",
  className = "",
  children,
}: {
  traces?: "right" | "full";
  className?: string;
  children: ReactNode;
}) {
  return (
    <div className={`relative isolate overflow-clip [&>section]:bg-transparent ${className}`}>
      <CircuitField mask={traces} className="-z-10" />
      {children}
    </div>
  );
}

export default HeroShell;
