import Button from "@/components/Button";
import { categories, type Teen } from "@/lib/content";

// A teen profile card: first name only, a short bio and what they offer.
export default function TeenCard({ teen }: { teen: Teen }) {
  const offers = categories.filter((c) => teen.categories.includes(c.id));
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
      <Button href={`/book/?teen=${teen.id}`}>Book {teen.name}</Button>
    </article>
  );
}
