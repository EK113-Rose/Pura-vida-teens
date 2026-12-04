import Link from "next/link";

const links = [
  { href: "/", label: "Home" },
  { href: "/categories/", label: "Services" },
  { href: "/teens/", label: "Our team" },
  { href: "/book/", label: "Book" },
];

// Top bar: our logo, plus the menu on laptops (phones use the bottom menu).
export default function SiteHeader() {
  return (
    <header className="site-header">
      <div className="site-header__inner">
        <Link href="/" className="logo" aria-label="PuraVidaTeens home">
          PuraVida<span>Teens</span>
        </Link>
        <nav className="top-nav" aria-label="Main menu">
          {links.map((l) => (
            <Link key={l.href} href={l.href}>
              {l.label}
            </Link>
          ))}
        </nav>
      </div>
    </header>
  );
}
