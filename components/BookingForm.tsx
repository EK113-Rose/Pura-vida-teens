"use client";

import { useEffect, useState, type FormEvent } from "react";
import Button from "@/components/Button";
import Icon from "@/components/Icon";
import type { Category, Teen } from "@/lib/content";
import { WEB3FORMS_ACCESS_KEY, WEB3FORMS_URL } from "@/lib/site";

type Status = "idle" | "sending" | "sent" | "error";

function today(): string {
  const d = new Date();
  return `${d.getFullYear()}-${String(d.getMonth() + 1).padStart(2, "0")}-${String(d.getDate()).padStart(2, "0")}`;
}

// The booking form. Sends each booking to our team email through Web3Forms.
export default function BookingForm({ categories, teens }: { categories: Category[]; teens: Teen[] }) {
  const [categoryId, setCategoryId] = useState("");
  const [teenId, setTeenId] = useState("");
  const [minDate, setMinDate] = useState("");
  const [status, setStatus] = useState<Status>("idle");

  // Pick the category or teen from the link, e.g. /book/?category=pet-sitting&teen=ellie
  useEffect(() => {
    const params = new URLSearchParams(window.location.search);
    const c = params.get("category");
    const t = params.get("teen");
    if (c && categories.some((x) => x.id === c)) setCategoryId(c);
    if (t && teens.some((x) => x.id === t)) setTeenId(t);
    setMinDate(today());
  }, [categories, teens]);

  const teenChoices = categoryId ? teens.filter((t) => t.categories.includes(categoryId)) : teens;

  async function handleSubmit(e: FormEvent<HTMLFormElement>) {
    e.preventDefault();
    const form = e.currentTarget;
    if (!form.reportValidity()) return;
    const data = new FormData(form);
    if (data.get("botcheck")) return; // a spam robot filled in the hidden box

    const category = categories.find((c) => c.id === categoryId);
    const teen = teens.find((t) => t.id === teenId);
    setStatus("sending");
    try {
      const res = await fetch(WEB3FORMS_URL, {
        method: "POST",
        headers: { "Content-Type": "application/json", Accept: "application/json" },
        body: JSON.stringify({
          access_key: WEB3FORMS_ACCESS_KEY,
          subject: `New booking: ${category?.name ?? "Service"}`,
          from_name: "PuraVidaTeens website",
          category: category?.name ?? "",
          teen: teen?.name ?? "Any teen",
          date: data.get("date"),
          time: data.get("time"),
          name: data.get("name"),
          email: data.get("email"),
          message: data.get("message"),
          botcheck: "",
        }),
      });
      const result = await res.json();
      if (!result.success) throw new Error(result.message || "Not sent");
      setStatus("sent");
      window.scrollTo({ top: 0, behavior: "smooth" });
    } catch {
      setStatus("error");
    }
  }

  if (status === "sent") {
    return (
      <section className="form-card thanks" role="status" aria-live="polite">
        <span className="thanks__icon">
          <Icon name="check" size={40} />
        </span>
        <h2>Thanks! We&apos;ll get back to you within 24 hours</h2>
        <div className="thanks__next">
          <h3>What happens next</h3>
          <ol>
            <li>We read your booking with a parent.</li>
            <li>We email you to confirm the time and price.</li>
            <li>We do the job, and you pay in cash.</li>
          </ol>
        </div>
        <p className="note">
          <Icon name="card" />
          <span>
            <strong>Payments coming soon.</strong> For now, you pay in cash after the job.
          </span>
        </p>
        <Button href="/" variant="secondary">
          Back to home
        </Button>
      </section>
    );
  }

  return (
    <form className="form-card" onSubmit={handleSubmit} noValidate>
      <label className="field">
        Service
        <select
          name="category"
          required
          value={categoryId}
          onChange={(e) => {
            const next = e.target.value;
            setCategoryId(next);
            const chosen = teens.find((t) => t.id === teenId);
            if (chosen && !chosen.categories.includes(next)) setTeenId("");
          }}
        >
          <option value="" disabled>
            Choose a service
          </option>
          {categories.map((c) => (
            <option key={c.id} value={c.id}>
              {c.name} ({c.price})
            </option>
          ))}
        </select>
      </label>

      <label className="field">
        Teen <span className="field__optional">(optional)</span>
        <select name="teen" value={teenId} onChange={(e) => setTeenId(e.target.value)}>
          <option value="">Any teen, you choose</option>
          {teenChoices.map((t) => (
            <option key={t.id} value={t.id}>
              {t.name}
            </option>
          ))}
        </select>
      </label>

      <div className="field-row">
        <label className="field">
          Date
          <input name="date" type="date" required min={minDate || undefined} />
        </label>
        <label className="field">
          Time
          <input name="time" type="time" required />
        </label>
      </div>

      <label className="field">
        Your name
        <input name="name" type="text" autoComplete="name" required />
      </label>

      <label className="field">
        Your email
        <input name="email" type="email" autoComplete="email" required />
        <span className="field__hint">We&apos;ll reply here to confirm the time and price.</span>
      </label>

      <label className="field">
        Message
        <textarea name="message" required rows={4} placeholder="Tell us how long you need us, and how many kids or pets." />
      </label>

      {/* Spam trap: people never see this box, robots fill it in */}
      <label className="botcheck" aria-hidden="true">
        Leave this empty
        <input type="checkbox" name="botcheck" tabIndex={-1} autoComplete="off" />
      </label>

      <p className="note">
        <Icon name="card" />
        <span>
          <strong>Payments coming soon.</strong> No online payments yet. Prices start at $10, we agree the final price by email, and you pay in cash after the job.
        </span>
      </p>

      {status === "error" && (
        <p className="form-error" role="alert">
          Sorry, your booking didn&apos;t send. Please check your internet and try again.
        </p>
      )}

      <Button type="submit" disabled={status === "sending"}>
        {status === "sending" ? "Sending…" : "Send booking"}
      </Button>
    </form>
  );
}
