import type { ReactNode } from "react";

export default function PageIntro({
  index,
  eyebrow,
  title,
  children,
}: {
  index: string;
  eyebrow: string;
  title: ReactNode;
  children: ReactNode;
}) {
  return (
    <section className="page-intro section-wrap">
      <span className="section-index">{index}</span>
      <div className="page-intro-copy">
        <p className="section-kicker">{eyebrow}</p>
        <h1>{title}</h1>
        <div className="page-lede">{children}</div>
      </div>
    </section>
  );
}
