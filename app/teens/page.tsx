import type { Metadata } from "next";
import PhotoPanel from "@/components/PhotoPanel";
import TeenCard from "@/components/TeenCard";
import { teens } from "@/lib/content";

export const metadata: Metadata = { title: "Our team · PuraVidaTeens" };

export default function TeensPage() {
  return (
    <main>
      <PhotoPanel photo="forest" tone="dark" className="page-hero">
        <span className="eyebrow">Our team</span>
        <h1>Meet the teens</h1>
        <p className="lead">Two teens from Ojochal. We both do all six services, after school and on weekends.</p>
      </PhotoPanel>
      <div className="wrap section">
        <div className="card-grid">
          {teens.map((t) => (
            <TeenCard key={t.id} teen={t} />
          ))}
        </div>
      </div>
    </main>
  );
}
