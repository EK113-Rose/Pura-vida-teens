"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import Icon from "@/components/Icon";

const items = [
  { href: "/", label: "Home", icon: "house", match: (p: string) => p === "/" },
  { href: "/categories/", label: "Services", icon: "grid", match: (p: string) => p.startsWith("/categories") },
  { href: "/teens/", label: "Our team", icon: "people", match: (p: string) => p.startsWith("/teens") },
  { href: "/book/", label: "Book", icon: "calendar", match: (p: string) => p.startsWith("/book") },
];

// The menu at the bottom of the screen on phones.
export default function BottomNav() {
  const path = usePathname() || "/";
  return (
    <nav className="bottom-nav" aria-label="Main menu">
      {items.map((item) => {
        const active = item.match(path);
        return (
          <Link key={item.href} href={item.href} aria-current={active ? "page" : undefined}>
            <span className="bottom-nav__pill">
              <Icon name={item.icon} size={22} />
            </span>
            {item.label}
          </Link>
        );
      })}
    </nav>
  );
}
