import Image from "next/image";
import Link from "next/link";
import { QuoteForm } from "@/components/QuoteForm";
import { company } from "@/lib/company";
import { services } from "@/lib/services";

const scopes = [
  {
    src: "/images/crane.jpg",
    alt: "Tower crane above a building under construction",
    title: "Frames",
    text: "PEB and structural frames for sheds, workshops, and extensions.",
  },
  {
    src: "/images/welding.jpg",
    alt: "Close view of welding sparks on fabricated steel",
    title: "Fabrication",
    text: "Members cut and welded to the drawing before they go to site.",
  },
  {
    src: "/images/warehouse.jpg",
    alt: "High warehouse interior with stored goods",
    title: "Sheds",
    text: "Covered industrial buildings, yards, and storage.",
  },
  {
    src: "/images/house.jpg",
    alt: "Completed house with a simple modern front",
    title: "Buildings",
    text: "Residential and commercial works, with the civil that belongs to them.",
  },
];

const steps = [
  {
    n: "01",
    title: "Send the brief",
    text: "Location, what the building is for, and any drawing you already have. A phone call works the same way.",
  },
  {
    n: "02",
    title: "Look at the site",
    text: "In and around Hyderabad we check access, levels, and what the steel has to clear.",
  },
  {
    n: "03",
    title: "Price the steel",
    text: "Span, height, crane loads, and cladding move the number more than a rough area does. The estimate follows those.",
  },
  {
    n: "04",
    title: "Fabricate and erect",
    text: "Steel is made to the agreed drawing, then erected with the civil items that are in the same order.",
  },
];

export default function HomePage() {
  return (
    <main id="content">
      <section className="mx-auto grid max-w-6xl items-stretch gap-8 px-4 py-10 sm:px-6 lg:grid-cols-12 lg:py-16">
        <div className="lg:col-span-7">
          <p className="text-xs tracking-[0.2em] text-muted uppercase">
            {company.address.area}, {company.address.city}
          </p>
          <h1 className="mt-3 font-display text-5xl leading-[0.95] font-semibold tracking-tight uppercase sm:text-7xl">
            Structural steel, PEB sheds, and civil works.
          </h1>
          <p className="mt-6 max-w-xl text-lg leading-8 text-steel">
            {company.name} fabricates steel and builds pre-engineered
            buildings, industrial sheds, gates, and the civil work that sits
            under them. The office is on the 2nd floor of LKR Arcade, above
            the TVS showroom in Himayatnagar.
          </p>
          <div className="mt-8 flex flex-wrap gap-3">
            <Link
              href="/contact#quote"
              className="bg-signal px-5 py-3 text-sm font-medium text-white hover:bg-signal-dark"
            >
              Request a quote
            </Link>
            <a
              href={`tel:${company.phoneTel}`}
              className="border border-ink px-5 py-3 text-sm font-medium"
            >
              {company.phoneDisplay}
            </a>
          </div>
        </div>
        <div className="relative min-h-80 lg:col-span-5">
          <Image
            src="/images/beams.jpg"
            alt="Steel structure seen from below, showing beams and connections"
            fill
            priority
            sizes="(min-width: 1024px) 40vw, 100vw"
            className="object-cover"
          />
          <p className="absolute right-0 bottom-0 left-0 bg-ink/90 px-4 py-3 text-sm text-paper">
            Registered office · {company.address.floor}, {company.address.area}
          </p>
        </div>
      </section>

      <section className="border-y border-line bg-card" aria-label="Registration">
        <dl className="mx-auto grid max-w-6xl grid-cols-2 md:grid-cols-4">
          {[
            ["LLPIN", company.llpin],
            ["Status", company.status],
            ["Incorporated", company.incorporatedLabel],
            ["Registrar", "RoC Hyderabad"],
          ].map(([label, value], index) => (
            <div
              key={label}
              className={`px-4 py-5 sm:px-6 ${index > 0 ? "border-line md:border-l" : ""} ${index % 2 === 1 ? "border-l border-line md:border-l" : ""}`}
            >
              <dt className="text-[11px] tracking-[0.16em] text-muted uppercase">
                {label}
              </dt>
              <dd className="mt-1 font-display text-2xl tracking-wide uppercase">
                {value}
              </dd>
            </div>
          ))}
        </dl>
      </section>

      <section className="mx-auto max-w-6xl px-4 py-16 sm:px-6">
        <div className="flex items-end justify-between gap-6">
          <div>
            <p className="text-xs tracking-[0.2em] text-muted uppercase">
              Scope
            </p>
            <h2 className="mt-2 font-display text-4xl tracking-wide uppercase sm:text-5xl">
              What we take on
            </h2>
          </div>
          <Link
            href="/services"
            className="hidden text-sm underline decoration-signal underline-offset-4 sm:inline"
          >
            All services
          </Link>
        </div>
        <ul className="mt-8 border-t border-ink">
          {services.map((service) => (
            <li key={service.slug} className="border-b border-line">
              <Link
                href={`/services/${service.slug}`}
                className="grid gap-2 py-5 sm:grid-cols-12 sm:items-baseline sm:gap-6"
              >
                <span className="font-display text-2xl text-signal sm:col-span-1">
                  {service.index}
                </span>
                <span className="font-display text-3xl tracking-wide uppercase sm:col-span-5">
                  {service.title}
                </span>
                <span className="text-sm leading-6 text-muted sm:col-span-6">
                  {service.summary}
                </span>
              </Link>
            </li>
          ))}
        </ul>
      </section>

      <section className="bg-ink text-paper">
        <div className="mx-auto grid max-w-6xl gap-10 px-4 py-16 sm:px-6 lg:grid-cols-2">
          <div>
            <p className="text-xs tracking-[0.2em] text-paper/50 uppercase">
              How a job runs
            </p>
            <h2 className="mt-2 font-display text-4xl tracking-wide uppercase sm:text-5xl">
              From a phone call to steel on site.
            </h2>
            <p className="mt-4 max-w-md text-sm leading-6 text-paper/70">
              Office hours are {company.hours}. {company.hoursClosed}.
            </p>
          </div>
          <ol className="divide-y divide-white/15">
            {steps.map((step) => (
              <li key={step.n} className="grid grid-cols-[auto_1fr] gap-4 py-5">
                <span className="font-display text-2xl text-signal">{step.n}</span>
                <div>
                  <h3 className="font-display text-2xl tracking-wide uppercase">
                    {step.title}
                  </h3>
                  <p className="mt-1 text-sm leading-6 text-paper/75">{step.text}</p>
                </div>
              </li>
            ))}
          </ol>
        </div>
      </section>

      <section className="mx-auto max-w-6xl px-4 py-16 sm:px-6">
        <p className="text-xs tracking-[0.2em] text-muted uppercase">
          Reference
        </p>
        <h2 className="mt-2 max-w-2xl font-display text-4xl tracking-wide uppercase sm:text-5xl">
          The kind of work, not a claimed project list.
        </h2>
        <p className="mt-4 max-w-2xl text-sm leading-6 text-muted">
          These photographs show structural and building work of the type we
          do. They are not photos of Covenant Infra jobs. Send site pictures
          with a quote request if you want us to look at a real plot.
        </p>
        <ul className="mt-8 grid gap-4 sm:grid-cols-2">
          {scopes.map((item) => (
            <li key={item.title} className="bg-card">
              <div className="relative aspect-[16/10]">
                <Image
                  src={item.src}
                  alt={item.alt}
                  fill
                  sizes="(min-width: 640px) 50vw, 100vw"
                  className="object-cover"
                />
              </div>
              <div className="px-4 py-4">
                <h3 className="font-display text-2xl tracking-wide uppercase">
                  {item.title}
                </h3>
                <p className="mt-1 text-sm leading-6 text-muted">{item.text}</p>
              </div>
            </li>
          ))}
        </ul>
      </section>

      <section className="border-t border-line bg-card">
        <div className="mx-auto grid max-w-6xl gap-10 px-4 py-16 sm:px-6 lg:grid-cols-2">
          <div>
            <p className="text-xs tracking-[0.2em] text-muted uppercase">
              Quote
            </p>
            <h2 className="mt-2 font-display text-4xl tracking-wide uppercase sm:text-5xl">
              Tell us the span. We will tell you if we can build it.
            </h2>
            <p className="mt-4 text-sm leading-6 text-muted">
              The form opens WhatsApp on {company.phoneDisplay} with your
              brief filled in. Nothing is saved on this website.
            </p>
          </div>
          <QuoteForm />
        </div>
      </section>
    </main>
  );
}
