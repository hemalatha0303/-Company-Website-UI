import type { Metadata } from "next";
import { QuoteForm } from "@/components/QuoteForm";
import {
  cityLine,
  company,
  mapEmbedUrl,
  mapsUrl,
  streetAddress,
} from "@/lib/company";

export const metadata: Metadata = {
  title: "Contact",
  description: `Call ${company.phoneDisplay} or visit ${company.name} at ${streetAddress()}, ${cityLine()}. Open ${company.hours}.`,
  alternates: { canonical: "/contact" },
};

export default function ContactPage() {
  return (
    <main id="content">
      <section className="mx-auto grid max-w-6xl gap-10 px-4 py-12 sm:px-6 lg:grid-cols-2 lg:py-16">
        <div>
          <p className="text-xs tracking-[0.2em] text-muted uppercase">
            Contact
          </p>
          <h1 className="mt-3 font-display text-5xl leading-none font-semibold tracking-tight uppercase sm:text-6xl">
            The office is above the TVS showroom.
          </h1>
          <address className="mt-6 text-base leading-7 not-italic">
            {company.name}
            <br />
            {streetAddress()}
            <br />
            {cityLine()}
          </address>
          <dl className="mt-6 space-y-4 text-sm">
            <div>
              <dt className="text-xs tracking-[0.14em] text-muted uppercase">
                Phone
              </dt>
              <dd className="mt-1">
                <a href={`tel:${company.phoneTel}`} className="text-lg font-medium">
                  {company.phoneDisplay}
                </a>
              </dd>
            </div>
            <div>
              <dt className="text-xs tracking-[0.14em] text-muted uppercase">
                WhatsApp
              </dt>
              <dd className="mt-1">
                <a
                  href={`https://wa.me/${company.whatsapp}`}
                  className="underline decoration-signal underline-offset-4"
                >
                  Message {company.phoneDisplay}
                </a>
              </dd>
            </div>
            <div>
              <dt className="text-xs tracking-[0.14em] text-muted uppercase">
                Email
              </dt>
              <dd className="mt-1">
                <a
                  href={`mailto:${company.email}`}
                  className="underline decoration-signal underline-offset-4"
                >
                  {company.email}
                </a>
              </dd>
            </div>
            <div>
              <dt className="text-xs tracking-[0.14em] text-muted uppercase">
                Hours
              </dt>
              <dd className="mt-1">
                {company.hours}
                <br />
                {company.hoursClosed}
              </dd>
            </div>
          </dl>
          <p className="mt-6">
            <a
              href={mapsUrl()}
              className="inline-block border border-ink px-4 py-2 text-sm"
              target="_blank"
              rel="noreferrer"
            >
              Get directions
            </a>
          </p>
        </div>
        <div className="border border-line bg-card p-5">
          <h2 className="font-display text-3xl tracking-wide uppercase">
            Request a quote
          </h2>
          <div className="mt-4">
            <QuoteForm />
          </div>
        </div>
      </section>
      <section className="border-t border-line" aria-label="Map">
        <div className="relative h-80 w-full">
          <iframe
            title="Map of Covenant Infra Projects LLP, LKR Arcade, Himayatnagar"
            src={mapEmbedUrl()}
            className="h-full w-full border-0"
            loading="lazy"
            referrerPolicy="no-referrer-when-downgrade"
          />
        </div>
        <p className="mx-auto max-w-6xl px-4 py-3 text-xs text-muted sm:px-6">
          Map marker is the published Himayatnagar listing point for LKR
          Arcade. Use Get directions if your maps app places the pin on the
          wrong building.
        </p>
      </section>
    </main>
  );
}
