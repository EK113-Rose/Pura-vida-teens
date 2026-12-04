import Link from "next/link";
import Button from "@/components/Button";
import Icon from "@/components/Icon";
import PhotoPanel from "@/components/PhotoPanel";
import ServiceFinder from "@/components/ServiceFinder";
import { categories, teens } from "@/lib/content";

const steps = [
  { icon: "search", title: "Pick a service", text: "Choose what you need and send us a booking." },
  { icon: "mail", title: "We reply by email", text: "Within 24 hours, to agree the time and price." },
  { icon: "check", title: "Get things done", text: "We do the job. You pay in cash after." },
];

export default function Home() {
  return (
    <main>
      <PhotoPanel photo="beach" tone="dark" className="home-hero">
        <span className="eyebrow">Ojochal, Costa Rica</span>
        <h1>Help from teens you can trust</h1>
        <p className="lead">Babysitting, pet sitting, cleaning, cooking, tutoring and house sitting, after school and on weekends.</p>
        <div className="hero-actions">
          <Button href="/book/" variant="on-photo">
            Book a teen <Icon name="arrow" size={18} />
          </Button>
        </div>
      </PhotoPanel>

      <section className="wrap home-services" aria-labelledby="popular">
        <div className="section-head">
          <h2 id="popular">Popular services</h2>
          <Link className="text-link" href="/categories/">
            All services and prices <Icon name="arrow" size={16} />
          </Link>
        </div>
        <ServiceFinder categories={categories} />
      </section>

      <section className="wrap section" aria-labelledby="how">
        <h2 id="how">How it works</h2>
        <ol className="steps">
          {steps.map((s, i) => (
            <li key={s.title} className="step">
              <span className="step__num">{i + 1}</span>
              <span className="step__icon">
                <Icon name={s.icon} size={26} />
              </span>
              <strong>{s.title}</strong>
              <span>{s.text}</span>
            </li>
          ))}
        </ol>
        <p className="note note--mist trust-note">
          <Icon name="shield" />
          <span>
            <strong>A parent knows about every job we take.</strong> No online payments: you pay in cash after the job. Online payments are coming soon.
          </span>
        </p>
      </section>

      <PhotoPanel photo="forest" tone="dark" className="home-team">
        <span className="eyebrow">Our team</span>
        <h2>Two teens from Ojochal</h2>
        <ul className="team-mini">
          {teens.map((t) => (
            <li key={t.id}>
              <Link href={`/teens/${t.id}/`} className="team-mini__card">
                <span className="team-mini__initial" aria-hidden="true">
                  {t.name.charAt(0)}
                </span>
                <span>
                  <strong>{t.name}</strong>
                  <span className="team-mini__sub">See profile</span>
                </span>
              </Link>
            </li>
          ))}
        </ul>
      </PhotoPanel>
    </main>
  );
}
