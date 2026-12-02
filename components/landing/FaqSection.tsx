"use client";

import { useState } from "react";
import { faqs } from "./data";
import Arrow from "./Arrow";
import SectionTitle from "./SectionTitle";

export default function FaqSection() {
  const [openFaq, setOpenFaq] = useState<number | null>(0);

  return (
    <section className="faq-section section-wrap" data-reveal>
      <div><SectionTitle label="Common questions">Before we<br /><em>get started.</em></SectionTitle><p>More detail on estimates, timelines and getting a project underway.</p><a className="text-link" href="mailto:hello@buildkit.com">Ask a question <Arrow /></a></div>
      <div className="faq-list">{faqs.map(([question, answer], index) => <article className={`faq-item${openFaq === index ? " open" : ""}`} key={question}>
        <button aria-expanded={openFaq === index} onClick={() => setOpenFaq(openFaq === index ? null : index)}><span>0{index + 1}</span><b>{question}</b><i>{openFaq === index ? "−" : "+"}</i></button>
        {openFaq === index && <p>{answer}</p>}
      </article>)}</div>
    </section>
  );
}
