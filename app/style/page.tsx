import type { Metadata } from "next";
import Button from "@/components/Button";
import CategoryCard from "@/components/CategoryCard";
import Icon from "@/components/Icon";
import PhotoPanel from "@/components/PhotoPanel";
import TeenCard from "@/components/TeenCard";
import { getCategory, teens } from "@/lib/content";
import "./style.css";

export const metadata: Metadata = { title: "Style guide · PuraVidaTeens" };

const colors = [
  { name: "Jungle", hex: "#1B2E1F", from: "Forest shadows", use: "Main text, dark shade on photos", dark: true },
  { name: "Canopy", hex: "#2C4720", from: "Deep leaves", use: "Price text, headings on sand", dark: true },
  { name: "Palm", hex: "#587B2F", from: "Palm leaves", use: "Small labels, icons", dark: true },
  { name: "Sunlit leaf", hex: "#7FA441", from: "Leaves in the sun", use: "Accents, focus rings" },
  { name: "Lagoon", hex: "#2F6E73", from: "Deep water", use: "Buttons and links", dark: true },
  { name: "Water", hex: "#589498", from: "Turquoise water", use: "Decoration only" , dark: true },
  { name: "Sea glass", hex: "#86AEAF", from: "Shallow water", use: "Soft details" },
  { name: "Sea mist", hex: "#DCE8E6", from: "Sky and spray", use: "Chips, soft boxes" },
  { name: "Sand", hex: "#EFE6D6", from: "The beach", use: "Price tags, notes, 2nd button" },
  { name: "Shell", hex: "#FAF7F1", from: "Clouds", use: "Page background" },
];

const plan = [
  { page: "Home", photo: "Beach (dark shade)", why: "The first thing families see: palms, sky and sea." },
  { page: "Babysitting, Cleaning, Cooking", photo: "Beach", why: "Bright and calm for indoor, family jobs." },
  { page: "House sitting, Pet sitting, Tutoring", photo: "Jungle", why: "Green and grounded for outdoor and steady jobs." },
  { page: "Teen profiles", photo: "Jungle (light shade)", why: "Soft green behind the profile card." },
  { page: "Booking form", photo: "Beach (light shade)", why: "Calm and airy so the form is easy to fill in." },
];

export default function StylePage() {
  const pet = getCategory("pet-sitting");
  const baby = getCategory("babysitting");

  return (
    <main>
      <PhotoPanel photo="beach" tone="dark" className="style-hero">
        <span className="eyebrow">Style guide · v1</span>
        <h1>
          PuraVida<span className="logo-teens">Teens</span>
        </h1>
        <p className="lead">
          Our colors, fonts and building blocks, all pulled from our beach and jungle photos. Tell us
          what to change, then we build the real pages.
        </p>
      </PhotoPanel>

      <div className="wrap">
        <section className="section" aria-labelledby="colors">
          <span className="eyebrow">01</span>
          <h2 id="colors">Colors</h2>
          <p className="lead">Jungle greens, lagoon teals and warm sand, taken straight from our two photos.</p>
          <ul className="swatches">
            {colors.map((c) => (
              <li key={c.hex} className="swatch">
                <span className="swatch__color" style={{ background: c.hex, color: c.dark ? "#fff" : "#1B2E1F" }}>
                  Aa
                </span>
                <span className="swatch__name">{c.name}</span>
                <code>{c.hex}</code>
                <span className="swatch__meta">From: {c.from}</span>
                <span className="swatch__meta">Use: {c.use}</span>
              </li>
            ))}
          </ul>
        </section>

        <section className="section" aria-labelledby="fonts">
          <span className="eyebrow">02</span>
          <h2 id="fonts">Fonts</h2>
          <div className="font-grid">
            <div className="font-card">
              <span className="font-card__label">Headings · Fraunces</span>
              <p className="font-card__display">Pura vida, Ojochal!</p>
              <p className="font-card__why">Soft, rounded and a little playful, like the beach. Warm but still grown-up enough for parents.</p>
            </div>
            <div className="font-card">
              <span className="font-card__label">Text · Figtree</span>
              <p className="font-card__body">
                Two teens from Ojochal who help with babysitting, pet sitting, cleaning, cooking, tutoring and house sitting.
              </p>
              <p className="font-card__why">Friendly and very easy to read on a phone, even small.</p>
            </div>
          </div>
        </section>

        <section className="section" aria-labelledby="buttons">
          <span className="eyebrow">03</span>
          <h2 id="buttons">Buttons</h2>
          <div className="button-row">
            <Button href="/style/">Book now</Button>
            <Button href="/style/" variant="secondary">See prices</Button>
            <a className="text-link" href="#buttons">
              Text link <Icon name="arrow" size={16} />
            </a>
          </div>
          <PhotoPanel photo="forest" tone="dark" className="mini-panel">
            <p className="mini-panel__text">On a photo, buttons turn white:</p>
            <Button href="/style/" variant="on-photo">Book now</Button>
          </PhotoPanel>
        </section>

        <section className="section" aria-labelledby="cards">
          <span className="eyebrow">04</span>
          <h2 id="cards">Category card</h2>
          <p className="lead">Each card shows a strip of that category&apos;s photo.</p>
          <div className="card-grid">
            {pet && <CategoryCard category={pet} />}
            {baby && <CategoryCard category={baby} />}
          </div>
        </section>

        <section className="section" aria-labelledby="teen">
          <span className="eyebrow">05</span>
          <h2 id="teen">Teen profile card</h2>
          <p className="lead">First names only. No last names, phone numbers or addresses.</p>
          <div className="card-grid">
            <TeenCard teen={teens[0]} />
          </div>
        </section>

        <section className="section" aria-labelledby="note">
          <span className="eyebrow">06</span>
          <h2 id="note">Notes</h2>
          <div className="note-stack">
            <p className="note">
              <Icon name="card" />
              <span>
                <strong>Payments coming soon.</strong> For now, you pay in cash after the job. We agree the final price with you by email first.
              </span>
            </p>
            <p className="note note--mist">
              <Icon name="shield" />
              <span>
                <strong>A parent knows about every job we take.</strong> We reply within 24 hours.
              </span>
            </p>
          </div>
        </section>
      </div>

      <section className="section" aria-labelledby="backgrounds">
        <div className="wrap">
          <span className="eyebrow">07</span>
          <h2 id="backgrounds">Backgrounds</h2>
          <p className="lead">Full width on every phone, with a soft shade so text is always easy to read.</p>
        </div>
      </section>

      <PhotoPanel photo="beach" tone="dark">
        <span className="eyebrow">Beach · dark shade · Home</span>
        <h2>Help from teens you can trust</h2>
        <p className="lead">Babysitting, pet sitting, cleaning and more in Ojochal.</p>
      </PhotoPanel>
      <PhotoPanel photo="beach" tone="light">
        <span className="eyebrow">Beach · light shade · Booking form</span>
        <h2>Book a service</h2>
        <p className="lead">Tell us what you need. We&apos;ll get back to you within 24 hours.</p>
      </PhotoPanel>
      <PhotoPanel photo="forest" tone="dark">
        <span className="eyebrow">Jungle · dark shade · Pet sitting, House sitting, Tutoring</span>
        <h2>Pet sitting</h2>
        <p className="lead">Feeding, walking and cuddling your pets. From $10.</p>
      </PhotoPanel>
      <PhotoPanel photo="forest" tone="light">
        <span className="eyebrow">Jungle · light shade · Teen profiles</span>
        <h2>Meet Frosya</h2>
        <p className="lead">Two teens from Ojochal, after school and weekends.</p>
      </PhotoPanel>

      <div className="wrap">
        <section className="section" aria-labelledby="plan">
          <span className="eyebrow">08</span>
          <h2 id="plan">Where each background goes</h2>
          <ul className="plan">
            {plan.map((p) => (
              <li key={p.page}>
                <strong>{p.page}</strong>
                <span className="plan__photo">{p.photo}</span>
                <span className="plan__why">{p.why}</span>
              </li>
            ))}
          </ul>
        </section>
      </div>
    </main>
  );
}
