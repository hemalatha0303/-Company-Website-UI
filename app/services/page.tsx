import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { services } from "@/lib/services";

export const metadata: Metadata = {
  title: "Services",
  description:
    "Pre-engineered buildings, structural steel fabrication, industrial sheds and gates, civil construction, and residential and commercial building works in Hyderabad.",
  alternates: { canonical: "/services" },
};

export default function ServicesPage() {
  return (
    <main id="content" className="mx-auto max-w-6xl px-4 py-12 sm:px-6 lg:py-16">
      <p className="text-xs tracking-[0.2em] text-muted uppercase">Services</p>
      <h1 className="mt-3 max-w-3xl font-display text-5xl leading-none font-semibold tracking-tight uppercase sm:text-6xl">
        Steel first. Civil and buildings with it.
      </h1>
      <p className="mt-5 max-w-2xl text-base leading-7 text-steel">
        Each service below is work the firm actually takes. Open one for what
        to send with a quote request. We do not publish a rate card: steel
        price and span decide the number.
      </p>
      <ul className="mt-12 space-y-12">
        {services.map((service, index) => (
          <li
            key={service.slug}
            className="grid items-center gap-6 border-t border-line pt-8 lg:grid-cols-12"
          >
            <div className={`relative aspect-[4/3] lg:col-span-5 ${index % 2 ? "lg:order-2" : ""}`}>
              <Image
                src={service.image}
                alt={service.imageAlt}
                fill
                sizes="(min-width: 1024px) 40vw, 100vw"
                className="object-cover"
              />
            </div>
            <div className="lg:col-span-7">
              <p className="font-display text-2xl text-signal">{service.index}</p>
              <h2 className="mt-1 font-display text-4xl tracking-wide uppercase">
                <Link href={`/services/${service.slug}`}>{service.title}</Link>
              </h2>
              <p className="mt-3 max-w-xl text-sm leading-6 text-muted">
                {service.lead}
              </p>
              <Link
                href={`/services/${service.slug}`}
                className="mt-4 inline-block text-sm underline decoration-signal underline-offset-4"
              >
                Scope and what to send
              </Link>
            </div>
          </li>
        ))}
      </ul>
    </main>
  );
}
