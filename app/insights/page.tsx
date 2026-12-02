import type { Metadata } from "next";
import PageIntro from "@/components/sections/PageIntro";
import Button from "@/components/ui/Button";

export const metadata: Metadata = { title: "Insights", description: "Ideas and perspectives on people, property, and progress from Buildkit." };
const notes = [
  ["Perspective", "People first is a practical strategy", "Lasting improvements begin by understanding the everyday experience of the people in a place."],
  ["Technology", "Make room for connected thinking", "The best technology makes useful work simpler and gives teams more room to focus."],
  ["Operations", "Small improvements, better places", "Meaningful change often comes from noticing friction and fixing it together."],
];

export default function InsightsPage() {
  return <main className="inner-page"><PageIntro index="03 / Insights" eyebrow="Ideas for what comes next" title={<>A different point<br/><span>of view.</span></>}><p>Notes on the people, ideas, and practical changes shaping better places to live and work.</p></PageIntro><section className="insight-list section-wrap">{notes.map(([category, title, summary], index) => <article className="insight-card" key={title}><div className={`insight-art insight-art-${index + 1}`}><span>{category}</span><b>0{index + 1}</b></div><p className="section-kicker">{category} <span>· 5 min read</span></p><h2>{title}</h2><p>{summary}</p></article>)}</section><section className="page-cta section-wrap"><p className="section-kicker">Have a perspective to share?</p><h2>Let&apos;s make progress<br/><span>together.</span></h2><Button href="/contact">Get in touch</Button></section></main>;
}
