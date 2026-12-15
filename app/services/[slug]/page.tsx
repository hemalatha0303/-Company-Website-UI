import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";
import { QuoteForm } from "@/components/QuoteForm";
import { company } from "@/lib/company";
import { getService, services } from "@/lib/services";

type Params = { slug: string };

export function generateStaticParams() {
  return services.map((service) => ({ slug: service.slug }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<Params>;
}): Promise<Metadata> {
  const { slug } = await params;
  const service = getService(slug);
  if (!service) return { title: "Service" };
  return {
    title: `${service.title} in Hyderabad`,
    description: service.summary,
    alternates: { canonical: `/services/${service.slug}` },
  };
}

export default async function ServicePage({
  params,
}: {
  params: Promise<Params>;
}) {
  const { slug } = await params;
  const service = getService(slug);
  if (!service) notFound();

  const others = services.filter((item) => item.slug !== service.slug);

  return (
    <main id="content">
      <article className="mx-auto grid max-w-6xl gap-10 px-4 py-12 sm:px-6 lg:grid-cols-12 lg:py-16">
        <div className="lg:col-span-7">
          <p className="text-xs tracking-[0.2em] text-muted uppercase">
            <Link href="/services" className="hover:text-ink">
              Services
            </Link>
            <span aria-hidden="true"> / </span>
            {service.index}
          </p>
          <h1 className="mt-3 font-display text-5xl leading-none font-semibold tracking-tight uppercase sm:text-6xl">
            {service.title}
          </h1>
          <p className="mt-5 max-w-xl text-base leading-7 text-steel">
            {service.lead}
          </p>
          <div className="relative mt-8 aspect-[16/10]">
            <Image
              src={service.image}
              alt={service.imageAlt}
              fill
              priority
              sizes="(min-width: 1024px) 55vw, 100vw"
              className="object-cover"
            />
          </div>
          <div className="mt-10 grid gap-8 sm:grid-cols-2">
            <section>
              <h2 className="text-xs tracking-[0.16em] text-muted uppercase">
                What this covers
              </h2>
              <ul className="mt-3 space-y-2 text-sm leading-6">
                {service.covers.map((item) => (
                  <li key={item} className="border-b border-line pb-2">
                    {item}
                  </li>
                ))}
              </ul>
            </section>
            <section>
              <h2 className="text-xs tracking-[0.16em] text-muted uppercase">
                Typical sites
              </h2>
              <ul className="mt-3 space-y-2 text-sm leading-6">
                {service.suitedTo.map((item) => (
                  <li key={item} className="border-b border-line pb-2">
                    {item}
                  </li>
                ))}
              </ul>
              <h2 className="mt-8 text-xs tracking-[0.16em] text-muted uppercase">
                Useful to send
              </h2>
              <ul className="mt-3 space-y-2 text-sm leading-6">
                {service.bring.map((item) => (
                  <li key={item} className="border-b border-line pb-2">
                    {item}
                  </li>
                ))}
              </ul>
            </section>
          </div>
        </div>
        <aside className="h-fit border border-line bg-card p-5 lg:sticky lg:top-24 lg:col-span-5">
          <h2 className="font-display text-3xl tracking-wide uppercase">
            Ask for this scope
          </h2>
          <p className="mt-2 text-sm leading-6 text-muted">
            Or call {company.phoneDisplay}. {company.hours}.
          </p>
          <div className="mt-5">
            <QuoteForm preset={service.title} />
          </div>
        </aside>
      </article>
      <section className="border-t border-line">
        <div className="mx-auto max-w-6xl px-4 py-10 sm:px-6">
          <h2 className="text-xs tracking-[0.16em] text-muted uppercase">
            Other work
          </h2>
          <ul className="mt-4 grid gap-3 sm:grid-cols-2 lg:grid-cols-3">
            {others.map((item) => (
              <li key={item.slug}>
                <Link
                  href={`/services/${item.slug}`}
                  className="block border border-line px-4 py-3 hover:border-ink"
                >
                  <span className="text-xs text-signal">{item.index}</span>
                  <span className="mt-1 block font-display text-xl tracking-wide uppercase">
                    {item.title}
                  </span>
                </Link>
              </li>
            ))}
          </ul>
        </div>
      </section>
    </main>
  );
}
