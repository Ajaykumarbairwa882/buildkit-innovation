"use client";

import type { FormEvent } from "react";
import Brand from "./Brand";

export default function SiteFooter() {
  function handleNewsletterSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
  }

  return (
    <footer className="site-footer" id="footer">
      <div className="section-wrap">
        <div className="footer-main">
          <div className="footer-brand-col"><Brand /><p>Innovate. Build. Scale.<br />Thoughtfully engineered for what’s next.</p><div className="social-links"><a href="https://www.linkedin.com" aria-label="LinkedIn">in</a><a href="https://www.instagram.com" aria-label="Instagram">◎</a><a href="https://x.com" aria-label="X">𝕏</a></div></div>
          <div className="footer-column"><b>SERVICES</b><a href="#services">Mobile apps</a><a href="#services">AI &amp; automation</a><a href="#services">Web development</a><a href="#services">Multi-platform</a></div>
          <div className="footer-column"><b>COMPANY</b><a href="#about">About us</a><a href="#portfolio">Portfolio</a><a href="#contact">Get a quote</a><a href="#home">Our approach</a></div>
          <div className="footer-column"><b>RESOURCES</b><a href="#capabilities">Capabilities</a><a href="#footer">Privacy</a><a href="#footer">Terms</a><a href="mailto:hello@buildkit.com">Say hello</a></div>
          <div className="footer-contact"><b>CONTACT</b><a href="mailto:hello@buildkit.com">hello@buildkit.com</a><span>India · Working worldwide</span><form onSubmit={handleNewsletterSubmit}><label className="sr-only" htmlFor="newsletter">Email address</label><input id="newsletter" type="email" placeholder="Your email address" required /><button aria-label="Subscribe to newsletter">→</button></form><small>Get the occasional note on building better products.</small></div>
        </div>
        <div className="footer-bottom"><span>© 2025 BuildKit Innovation. All rights reserved.</span><span>INNOVATE. BUILD. SCALE.</span><a href="#home">BACK TO TOP ↑</a></div>
      </div>
    </footer>
  );
}
