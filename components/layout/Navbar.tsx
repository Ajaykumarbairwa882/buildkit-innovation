import Link from "next/link";
import Image from "next/image";

const links = [
  ["Home", "/"],
  ["Our company", "/company"],
  ["Services", "/services"],
  ["Insights", "/insights"],
] as const;

export default function Navbar() {
  return (
    <header className="site-header">
      <div className="header-inner">
        <Link className="brand" href="/" aria-label="Buildkit home">
          <Image
            className="brand-logo"
            src="/images/buildkit-innovations-logo.png"
            alt="Buildkit Innovations"
            width={1536}
            height={1024}
            priority
          />
        </Link>
        <nav className="main-nav" aria-label="Main navigation">
          {links.map(([label, href]) => (
            <Link className="nav-link" href={href} key={href}>
              {label}
            </Link>
          ))}
        </nav>
        <Link className="header-contact" href="/contact">
          Let&apos;s talk <span aria-hidden="true">↗</span>
        </Link>
      </div>
    </header>
  );
}
