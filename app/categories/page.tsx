import type { Metadata } from "next";
import CategoryCard from "@/components/CategoryCard";
import Icon from "@/components/Icon";
import PhotoPanel from "@/components/PhotoPanel";
import { categories } from "@/lib/content";

export const metadata: Metadata = { title: "Services and prices · PuraVidaTeens" };

export default function CategoriesPage() {
  return (
    <main>
      <PhotoPanel photo="forest" tone="dark" className="page-hero">
        <span className="eyebrow">Services</span>
        <h1>What we can help with</h1>
        <p className="lead">Prices start at $10. We agree the final price with you by email before the job.</p>
      </PhotoPanel>
      <div className="wrap section">
        <div className="card-grid card-grid--3">
          {categories.map((c) => (
            <CategoryCard key={c.id} category={c} />
          ))}
        </div>
        <p className="note pay-note">
          <Icon name="card" />
          <span>
            <strong>Payments coming soon.</strong> For now, you pay us in cash after the job.
          </span>
        </p>
      </div>
    </main>
  );
}
