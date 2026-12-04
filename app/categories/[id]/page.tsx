import type { Metadata } from "next";
import { notFound } from "next/navigation";
import Button from "@/components/Button";
import Icon from "@/components/Icon";
import PhotoPanel from "@/components/PhotoPanel";
import TeenCard from "@/components/TeenCard";
import { categories, getCategory, teensFor } from "@/lib/content";

type Props = { params: Promise<{ id: string }> };

export const dynamicParams = false;

// Make one page per category from content/teens.json.
export function generateStaticParams() {
  return categories.map((c) => ({ id: c.id }));
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { id } = await params;
  const category = getCategory(id);
  return { title: `${category?.name ?? "Service"} · PuraVidaTeens` };
}

export default async function CategoryPage({ params }: Props) {
  const { id } = await params;
  const category = getCategory(id);
  if (!category) notFound();
  const helpers = teensFor(category.id);

  return (
    <main>
      <PhotoPanel photo={category.background} tone="dark" className="page-hero">
        <span className="category-hero__icon">
          <Icon name={category.icon} size={30} />
        </span>
        <span className="eyebrow">Service</span>
        <h1>{category.name}</h1>
        <p className="lead">{category.about}</p>
        <div className="hero-actions">
          <span className="price-tag price-tag--big">{category.price}</span>
          <Button href={`/book/?category=${category.id}`} variant="on-photo">
            Book {category.name.toLowerCase()}
          </Button>
        </div>
      </PhotoPanel>

      <div className="wrap section">
        <h2>Teens who can help</h2>
        <div className="card-grid">
          {helpers.map((t) => (
            <TeenCard key={t.id} teen={t} categoryId={category.id} />
          ))}
        </div>
        <div className="note-stack">
          <p className="note note--mist">
            <Icon name="mail" />
            <span>
              <strong>How pricing works:</strong> {category.price === "Custom" ? "this one depends on the job" : "prices start at $10"}. We agree the final price with you by email before the job.
            </span>
          </p>
          <p className="note">
            <Icon name="card" />
            <span>
              <strong>Payments coming soon.</strong> For now, you pay in cash after the job.
            </span>
          </p>
        </div>
      </div>
    </main>
  );
}
