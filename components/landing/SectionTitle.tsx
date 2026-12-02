import type { ReactNode } from "react";

export default function SectionTitle({
  label,
  children,
}: {
  label: string;
  children: ReactNode;
}) {
  return (
    <div className="section-title">
      <span className="micro-label">{label}</span>
      <h2>{children}</h2>
      <i />
    </div>
  );
}
