import type { Metadata } from "next";
import PageIntro from "@/components/sections/PageIntro";
import ContactForm from "@/components/sections/ContactForm";

export const metadata: Metadata = {
  title: "Contact",
  description:
    "Tell Buildkit what you are working on. We would love to hear from you.",
};

export default function ContactPage() {
  return (
    <main className="inner-page">
      <PageIntro
        index="04 / Contact"
        eyebrow="A good place to start"
        title={
          <>
            Let&apos;s build
            <br />
            <span>what&apos;s next.</span>
          </>
        }
      >
        <p>
          Tell us a little about what you have in mind. We’ll get back to you as
          soon as we can.
        </p>
      </PageIntro>
      <section className="contact-content section-wrap">
        <div>
          <span className="section-index">Start a conversation</span>
          <h2>
            Big plans or
            <br />
            <span>small questions.</span>
          </h2>
          <p>
            We’re always happy to talk through a challenge and explore what
            might be possible.
          </p>
          <a className="contact-email" href="mailto:hello@buildkit.com">
            hello@buildkit.com ↗
          </a>
        </div>
        <ContactForm />
      </section>
    </main>
  );
}
