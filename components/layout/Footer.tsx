import Link from "next/link";
import Image from "next/image";

export default function Footer() {
  return (
    <footer className="site-footer section-wrap">
      <Link className="brand" href="/" aria-label="Buildkit home">
        <Image
          className="brand-logo footer-logo"
          src="/images/buildkit-innovations-logo.png"
          alt="Buildkit Innovations"
          width={1536}
          height={1024}
        />
      </Link>
      <span>Better places, built together.</span>
      <span>© Buildkit</span>
    </footer>
  );
}
