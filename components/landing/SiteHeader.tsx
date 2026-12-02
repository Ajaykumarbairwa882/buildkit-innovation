"use client";

import { useEffect, useState } from "react";
import Arrow from "./Arrow";
import Brand from "./Brand";
import QuoteModal from "./QuoteModal";
import QuoteSuccessToast from "./QuoteSuccessToast";

const links = [
  ["Home", "#home"],
  ["Services", "#services"],
  ["Solutions", "#capabilities"],
  ["Portfolio", "#portfolio"],
  ["About us", "#about"],
  ["Contact", "#contact"],
];

export default function SiteHeader() {
  const [menuOpen, setMenuOpen] = useState(false);
  const [theme, setTheme] = useState<"light" | "dark">("light");
  const [quoteOpen, setQuoteOpen] = useState(false);
  const [quoteSuccess, setQuoteSuccess] = useState(false);

  useEffect(() => {
    const savedTheme = window.localStorage.getItem("buildkit-theme");
    if (savedTheme === "dark" || savedTheme === "light") {
      setTheme(savedTheme);
      document.documentElement.dataset.theme = savedTheme;
    }
  }, []);

  useEffect(() => {
    function openQuoteForm() {
      setQuoteSuccess(false);
      setQuoteOpen(true);
    }

    window.addEventListener("buildkit:open-quote", openQuoteForm);
    return () => window.removeEventListener("buildkit:open-quote", openQuoteForm);
  }, []);

  function openQuote() {
    setQuoteSuccess(false);
    setQuoteOpen(true);
  }

  function toggleTheme() {
    const nextTheme = theme === "light" ? "dark" : "light";
    setTheme(nextTheme);
    document.documentElement.dataset.theme = nextTheme;
    window.localStorage.setItem("buildkit-theme", nextTheme);
  }

  return (
    <>
      <header className="site-header">
        <div className="header-inner">
          <Brand />
          <nav
            className={`main-nav${menuOpen ? " is-open" : ""}`}
            aria-label="Main navigation"
          >
            {links.map(([label, href], index) => (
              <a
                className={index === 0 ? "active" : ""}
                href={href}
                key={label}
                onClick={() => setMenuOpen(false)}
              >
                {label}
              </a>
            ))}
          </nav>
          <div className="header-actions">
            <a
              className="icon-link"
              href="#portfolio"
              aria-label="Search projects"
            >
              ⌕
            </a>
            <button
              className="theme-toggle"
              onClick={toggleTheme}
              aria-label={`Switch to ${theme === "light" ? "dark" : "light"} mode`}
              title={`Switch to ${theme === "light" ? "dark" : "light"} mode`}
            >
              {theme === "light" ? "☾" : "☀"}
            </button>
            <a
              className="icon-link user-icon"
              href="#contact"
              aria-label="Contact BuildKit"
            >
              ◉
            </a>
            <button
              className="button button-outline button-small"
              type="button"
              onClick={openQuote}
            >
              Get a quote <Arrow />
            </button>
          </div>
          <button
            className="menu-toggle"
            aria-label={menuOpen ? "Close menu" : "Open menu"}
            aria-expanded={menuOpen}
            onClick={() => setMenuOpen(!menuOpen)}
          >
            <span />
            <span />
          </button>
        </div>
      </header>
      <QuoteModal
        open={quoteOpen}
        onClose={() => setQuoteOpen(false)}
        onSuccess={() => setQuoteSuccess(true)}
      />
      <QuoteSuccessToast
        open={quoteSuccess}
        onClose={() => setQuoteSuccess(false)}
      />
    </>
  );
}
