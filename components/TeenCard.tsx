import Link from "next/link";
import Button from "@/components/Button";
import { categories, type Teen } from "@/lib/content";

// A teen profile card: first name only, a short bio and what they offer.
export default function TeenCard({ teen, categoryId }: { teen: Teen; categoryId?: string }) {
  const offers = categories.filter((c) => teen.categories.includes(c.id));
  const bookHref = categoryId ? `/book/?category=${categoryId}&teen=${teen.id}` : `/book/?teen=${teen.id}`;
  return (
    <article className="teen-card">
      <div className="teen-card__top">
        <span className="teen-card__initial" aria-hidden="true">
          {teen.name.charAt(0)}
        </span>
        <div>
          <h3 className="teen-card__name">{teen.name}</h3>
          <span className="teen-card__where">Ojochal · after school &amp; weekends</span>
        </div>
      </div>
      <p className="teen-card__bio">{teen.bio}</p>
      <ul className="chips" aria-label={`What ${teen.name} offers`}>
        {offers.map((c) => (
          <li key={c.id} className="chip">
            {c.name}
          </li>
        ))}
      </ul>
      <div className="teen-card__actions">
        <Button href={bookHref}>Book {teen.name}</Button>
        <Link className="text-link" href={`/teens/${teen.id}/`}>
          See profile
        </Link>
      </div>
    </article>
  );
}
