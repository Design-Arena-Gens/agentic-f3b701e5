import Link from "next/link";

const navLinks = [
  { href: "#services", label: "Services" },
  { href: "#case-studies", label: "Case Studies" },
  { href: "#testimonials", label: "Testimonials" },
  { href: "#contact", label: "Contact" }
];

export default function Header() {
  return (
    <header className="header">
      <div className="container header__inner">
        <Link href="/" className="header__brand">
          <span className="header__logo-mark" />
          BluePeak Affiliates
        </Link>
        <nav className="header__nav">
          {navLinks.map((link) => (
            <Link key={link.href} href={link.href} className="header__nav-link">
              {link.label}
            </Link>
          ))}
        </nav>
        <Link href="#contact" className="button header__cta">
          Book a Strategy Call
        </Link>
      </div>
    </header>
  );
}
