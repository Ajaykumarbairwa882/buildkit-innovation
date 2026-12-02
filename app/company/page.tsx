import type { Metadata } from "next";
import PageIntro from "@/components/sections/PageIntro";
import Button from "@/components/ui/Button";

export const metadata: Metadata = {
  title: "Our company",
  description: "Meet Buildkit: people-first thinking for a better built world.",
};

export default function CompanyPage() {
  return (
    <main className="inner-page">
      <PageIntro
        index="01 / Our company"
        eyebrow="At Buildkit"
        title={
          <>
            Better places start
            <br />
            <span>with better questions.</span>
          </>
        }
      >
        <p>
          We bring people, property, and technology together to help the places
          around us work better.
        </p>
        <p>
          Our work starts with listening. By understanding the people who live,
          work, and care for buildings, we turn complex challenges into clear,
          practical progress.
        </p>
      </PageIntro>
      <section className="page-feature section-wrap">
        <div className="feature-art" aria-hidden="true">
          <div className="crystal crystal-back" />
          <div className="crystal crystal-front" />
        </div>
        <div>
          <span className="section-index">How we work</span>
          <h2>
            Practical by nature.
            <br />
            <span>Optimistic by design.</span>
          </h2>
          <p>
            We connect thoughtful leadership, useful technology, and day-to-day
            operations. The result is change people can feel, and teams can keep
            building on.
          </p>
          <Button href="/contact">Let&apos;s talk</Button>
        </div>
      </section>
    </main>
  );
}
