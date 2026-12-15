"use client";

import { FormEvent, useState } from "react";
import { company, whatsappUrl } from "@/lib/company";
import { services } from "@/lib/services";

type Brief = {
  text: string;
  mailto: string;
};

export function QuoteForm({
  preset,
}: {
  preset?: string;
}) {
  const [brief, setBrief] = useState<Brief | null>(null);
  const [error, setError] = useState("");

  function onSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    setError("");
    const form = event.currentTarget;
    const data = new FormData(form);
    if (String(data.get("website") || "").trim()) return;

    const name = String(data.get("name") || "").trim();
    const phone = String(data.get("phone") || "").trim();
    const email = String(data.get("email") || "").trim();
    const place = String(data.get("place") || "").trim();
    const project = String(data.get("project") || "").trim();
    const size = String(data.get("size") || "").trim();
    const drawing = String(data.get("drawing") || "").trim();
    const message = String(data.get("message") || "").trim();

    const digits = phone.replace(/\D/g, "");
    if (digits.length < 10) {
      setError("Enter a phone number we can call back on.");
      return;
    }

    const lines = [
      "Quote request — Covenant Infra Projects LLP",
      `Name: ${name}`,
      `Phone: ${phone}`,
      email ? `Email: ${email}` : null,
      `Site: ${place}`,
      `Work: ${project}`,
      size ? `Approx. size: ${size}` : null,
      `Drawing: ${drawing}`,
      message ? `Notes: ${message}` : null,
    ].filter(Boolean);

    const text = lines.join("\n");
    const mailto = `mailto:${company.email}?subject=${encodeURIComponent(
      `Quote request from ${name}`,
    )}&body=${encodeURIComponent(text)}`;

    setBrief({ text, mailto });
    window.open(whatsappUrl(text), "_blank", "noopener,noreferrer");
    form.reset();
  }

  return (
    <div id="quote">
      {brief ? (
        <div
          className="mb-6 border border-ink bg-card p-4"
          role="status"
          aria-live="polite"
        >
          <p className="font-medium">Brief ready.</p>
          <p className="mt-1 text-sm leading-6 text-muted">
            WhatsApp should have opened with this message. If it did not, use
            the links below. This page does not store the enquiry.
          </p>
          <pre className="mt-3 overflow-x-auto text-sm leading-6 whitespace-pre-wrap">
            {brief.text}
          </pre>
          <div className="mt-4 flex flex-wrap gap-3 text-sm">
            <a
              href={whatsappUrl(brief.text)}
              className="bg-signal px-4 py-2 font-medium text-white"
              target="_blank"
              rel="noreferrer"
            >
              Open WhatsApp
            </a>
            <a href={brief.mailto} className="border border-ink px-4 py-2">
              Email instead
            </a>
          </div>
        </div>
      ) : null}

      <form onSubmit={onSubmit} className="grid gap-4" noValidate>
        <p className="text-sm leading-6 text-muted">
          Steel rates move. We price after span, height, and site are clear —
          not from a square-foot guess on this page.
        </p>
        <div className="grid gap-4 sm:grid-cols-2">
          <Field label="Name" name="name" required autoComplete="name" />
          <Field
            label="Phone"
            name="phone"
            required
            type="tel"
            autoComplete="tel"
            placeholder="10-digit mobile"
          />
        </div>
        <div className="grid gap-4 sm:grid-cols-2">
          <Field
            label="Email"
            name="email"
            type="email"
            autoComplete="email"
            placeholder="Optional"
          />
          <Field
            label="Site location"
            name="place"
            required
            placeholder="Area, city"
            autoComplete="address-level2"
          />
        </div>
        <label className="block text-sm">
          <span className="mb-1.5 block font-medium">Type of work</span>
          <select
            name="project"
            defaultValue={preset ?? services[0].title}
            className="w-full border border-line bg-card px-3 py-3"
            required
          >
            {services.map((service) => (
              <option key={service.slug}>{service.title}</option>
            ))}
            <option>Not sure yet</option>
          </select>
        </label>
        <div className="grid gap-4 sm:grid-cols-2">
          <Field
            label="Approximate size"
            name="size"
            placeholder="Optional, e.g. 8,000 sq.ft"
          />
          <label className="block text-sm">
            <span className="mb-1.5 block font-medium">Drawing ready?</span>
            <select
              name="drawing"
              defaultValue="Not yet"
              className="w-full border border-line bg-card px-3 py-3"
            >
              <option>Not yet</option>
              <option>Yes, I can share it</option>
              <option>Only a sketch</option>
            </select>
          </label>
        </div>
        <label className="block text-sm">
          <span className="mb-1.5 block font-medium">What should the building do?</span>
          <textarea
            name="message"
            rows={4}
            className="w-full border border-line bg-card px-3 py-3"
            placeholder="Use, crane, mezzanine, timeline — whatever you already know."
          />
        </label>
        <label className="absolute -left-[9999px]" aria-hidden="true">
          Website
          <input name="website" tabIndex={-1} autoComplete="off" />
        </label>
        {error ? (
          <p className="text-sm text-signal" role="alert">
            {error}
          </p>
        ) : null}
        <button
          type="submit"
          className="bg-signal px-5 py-3 text-sm font-medium text-white hover:bg-signal-dark"
        >
          Send brief on WhatsApp
        </button>
      </form>
    </div>
  );
}

function Field({
  label,
  name,
  type = "text",
  required,
  placeholder,
  autoComplete,
}: {
  label: string;
  name: string;
  type?: string;
  required?: boolean;
  placeholder?: string;
  autoComplete?: string;
}) {
  return (
    <label className="block text-sm">
      <span className="mb-1.5 block font-medium">
        {label}
        {required ? <span className="text-signal"> *</span> : null}
      </span>
      <input
        name={name}
        type={type}
        required={required}
        placeholder={placeholder}
        autoComplete={autoComplete}
        className="w-full border border-line bg-card px-3 py-3"
      />
    </label>
  );
}
