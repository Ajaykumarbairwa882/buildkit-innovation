import type { ReactNode } from "react";

export default function Arrow({ children = "↗" }: { children?: ReactNode }) {
  return (
    <span className="arrow" aria-hidden="true">
      {children}
    </span>
  );
}
