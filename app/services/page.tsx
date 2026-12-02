import type { Metadata } from "next";
import PageIntro from "@/components/sections/PageIntro";
import Button from "@/components/ui/Button";

export const metadata: Metadata = {
  title: "Services",
  description:
    "Buildkit helps property teams lead, connect technology, improve resident experience, and run better operations.",
};
const services = [
  [
    "01",
    "Leadership",
    "Make confident decisions with a clear view of your people, properties, and performance.",
  ],
  [
    "02",
    "Technology",
    "Bring your tools together with thoughtful technology built around the way you work.",
  ],
  [
    "03",
    "Resident experience",
    "Create more considered moments across every step of the resident journey.",
  ],
  [
    "04",
    "Operations",
    "Replace friction with practical systems that make better work feel effortless.",
  ],
];

export default function ServicesPage() {
  return (
    <main className="inner-page">
      <PageIntro
        index="02 / Services"
        eyebrow="What we bring"
        title={
          <>
            The right pieces,
            <br />
            <span>working together.</span>
          </>
        }
      >
        <p>
          Progress takes more than a single tool or idea. We help you connect
          the decisions, systems, and experiences that make places thrive.
        </p>
      </PageIntro>
      <section className="service-list section-wrap">
        {services.map(([n, title, description]) => (
          <article className="service-row" key={n}>
            <span className="section-index">{n}</span>
            <h2>{title}</h2>
            <p>{description}</p>
            <span className="service-symbol" aria-hidden="true">
              ↗
            </span>
          </article>
        ))}
      </section>
      <section className="page-cta section-wrap">
        <p className="section-kicker">Make your next move</p>
        <h2>
          Start with the challenge
          <br />
          <span>in front of you.</span>
        </h2>
        <Button href="/contact">Talk to our team</Button>
      </section>
    </main>
  );
}
