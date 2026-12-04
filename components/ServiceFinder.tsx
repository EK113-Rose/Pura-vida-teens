"use client";

import Link from "next/link";
import { useRouter } from "next/navigation";
import { useState } from "react";
import Icon from "@/components/Icon";
import type { Category } from "@/lib/content";

// Home page search bar + service buttons. Typing filters the buttons,
// and pressing Enter opens the first matching service.
export default function ServiceFinder({ categories }: { categories: Category[] }) {
  const [query, setQuery] = useState("");
  const router = useRouter();
  const q = query.trim().toLowerCase();
  const shown = categories.filter((c) => c.name.toLowerCase().includes(q));

  return (
    <div className="finder">
      <form
        className="search"
        role="search"
        onSubmit={(e) => {
          e.preventDefault();
          if (q && shown[0]) router.push(`/categories/${shown[0].id}/`);
        }}
      >
        <Icon name="search" size={20} />
        <label className="sr-only" htmlFor="service-search">
          Search services
        </label>
        <input
          id="service-search"
          type="search"
          placeholder="What do you need help with?"
          value={query}
          onChange={(e) => setQuery(e.target.value)}
          autoComplete="off"
        />
      </form>

      {shown.length === 0 ? (
        <p className="finder__empty">No services match. Try &quot;pet&quot;, &quot;clean&quot; or &quot;tutor&quot;.</p>
      ) : (
        <ul className="tiles">
          {shown.map((c, i) => (
            <li key={c.id}>
              <Link href={`/categories/${c.id}/`} className={`tile ${i % 2 === 0 ? "tile--mist" : "tile--sand"}`}>
                <span className="tile__icon">
                  <Icon name={c.icon} size={26} />
                </span>
                <span className="tile__name">{c.name}</span>
                <span className="tile__price">{c.price}</span>
              </Link>
            </li>
          ))}
        </ul>
      )}
    </div>
  );
}
