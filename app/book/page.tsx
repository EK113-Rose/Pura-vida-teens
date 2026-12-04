import type { Metadata } from "next";
import BookingForm from "@/components/BookingForm";
import PhotoPanel from "@/components/PhotoPanel";
import { categories, teens } from "@/lib/content";

export const metadata: Metadata = { title: "Book a service · PuraVidaTeens" };

export default function BookPage() {
  return (
    <main className="book-page">
      <PhotoPanel photo="beach" tone="light" className="book-hero">
        <span className="eyebrow">Booking</span>
        <h1>Book a service</h1>
        <p className="lead">Tell us what you need. We&apos;ll get back to you within 24 hours.</p>
      </PhotoPanel>
      <div className="wrap book-wrap">
        <BookingForm categories={categories} teens={teens} />
      </div>
    </main>
  );
}
