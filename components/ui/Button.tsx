import Link from "next/link";
import type { ReactNode } from "react";

export default function Button({
  href,
  children,
  light = false,
}: {
  href: string;
  children: ReactNode;
  light?: boolean;
}) {
  return (
    <Link
      className={`button ${light ? "button-light" : "button-primary"}`}
      href={href}
    >
      {children}
      <span aria-hidden="true">↗</span>
    </Link>
  );
}
