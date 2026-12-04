import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import Button from "@/components/Button";
import Icon from "@/components/Icon";
import PhotoPanel from "@/components/PhotoPanel";
import { categories, getTeen, teens } from "@/lib/content";

type Props = { params: Promise<{ id: string }> };

export const dynamicParams = false;

// Make one profile page per teen from content/teens.json.
export function generateStaticParams() {
  return teens.map((t) => ({ id: t.id }));
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { id } = await params;
  return { title: `${getTeen(id)?.name ?? "Teen"} · PuraVidaTeens` };
}

export default async function TeenPage({ params }: Props) {
  const { id } = await params;
  const teen = getTeen(id);
  if (!teen) notFound();
  const offers = categories.filter((c) => teen.categories.includes(c.id));

  return (
    <main>
      <PhotoPanel photo="forest" tone="light" className="profile-hero">
        <span className="profile-hero__initial" aria-hidden="true">
          {teen.name.charAt(0)}
        </span>
        <span className="eyebrow">Teen profile</span>
        <h1>{teen.name}</h1>
        <p className="profile-hero__meta">
          <Icon name="pin" size={18} /> Ojochal <span aria-hidden="true">·</span> <Icon name="clock" size={18} /> After school &amp; weekends
        </p>
      </PhotoPanel>

      <div className="wrap section profile-body">
        <section aria-labelledby="about">
          <h2 id="about">About {teen.name}</h2>
          <p className="lead">{teen.bio}</p>
        </section>

        <section aria-labelledby="offers">
          <h2 id="offers">What {teen.name} can help with</h2>
          <ul className="offer-list">
            {offers.map((c) => (
              <li key={c.id}>
                <Link href={`/categories/${c.id}/`} className="offer">
                  <span className="offer__icon">
                    <Icon name={c.icon} size={24} />
                  </span>
                  <span className="offer__name">{c.name}</span>
                  <span className="price-tag">{c.price}</span>
                </Link>
              </li>
            ))}
          </ul>
        </section>

        <p className="note note--mist">
          <Icon name="shield" />
          <span>
            <strong>A parent knows about every job.</strong> We reply by email within 24 hours. Payments coming soon: for now, you pay in cash after the job.
          </span>
        </p>

        <div>
          <Button href={`/book/?teen=${teen.id}`}>Book {teen.name}</Button>
        </div>
      </div>
    </main>
  );
}
