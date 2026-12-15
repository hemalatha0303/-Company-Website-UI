import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { cityLine, company, streetAddress } from "@/lib/company";

export const metadata: Metadata = {
  title: "Company",
  description: `${company.name} is an active limited liability partnership (LLPIN ${company.llpin}), incorporated on ${company.incorporatedLabel} and registered with RoC Hyderabad. Office: ${streetAddress()}, ${cityLine()}.`,
  alternates: { canonical: "/about" },
};

const facts = [
  ["Legal name", company.legalName],
  ["LLPIN", company.llpin],
  ["Status", company.status],
  ["Type", "Limited Liability Partnership"],
  ["Incorporated", company.incorporatedLabel],
  ["Registrar", company.roc],
  ["Registered office", `${streetAddress()}, ${cityLine()}`],
  ["Charges on record", "None listed in the public extract we checked"],
];

export default function AboutPage() {
  return (
    <main id="content">
      <section className="mx-auto grid max-w-6xl gap-10 px-4 py-12 sm:px-6 lg:grid-cols-12 lg:py-16">
        <div className="lg:col-span-7">
          <p className="text-xs tracking-[0.2em] text-muted uppercase">
            Company
          </p>
          <h1 className="mt-3 font-display text-5xl leading-none font-semibold tracking-tight uppercase sm:text-6xl">
            A Hyderabad LLP for steel and building work.
          </h1>
          <div className="mt-6 max-w-xl space-y-4 text-base leading-7 text-steel">
            <p>
              {company.name} was incorporated on {company.incorporatedLabel}{" "}
              and is registered with the {company.roc}. The LLPIN is{" "}
              {company.llpin}. Public records list the firm as {company.status}.
            </p>
            <p>
              The work is construction, fabrication, and structural steel:
              pre-engineered buildings, industrial sheds, gates, civil works,
              and residential and commercial building. The registered office
              is {streetAddress()}, {cityLine()}, above the TVS showroom.
            </p>
            <p>
              Call {company.phoneDisplay} on weekdays and Saturdays,{" "}
              {company.hours.replace("Monday–Saturday, ", "")}.{" "}
              {company.hoursClosed}.
            </p>
          </div>
        </div>
        <div className="relative min-h-72 lg:col-span-5">
          <Image
            src="/images/site-build.jpg"
            alt="Building under construction with workers on site"
            fill
            sizes="(min-width: 1024px) 40vw, 100vw"
            className="object-cover"
          />
        </div>
      </section>

      <section className="border-y border-line bg-card">
        <div className="mx-auto max-w-6xl px-4 py-12 sm:px-6">
          <h2 className="font-display text-3xl tracking-wide uppercase">
            Public registration
          </h2>
          <p className="mt-2 max-w-2xl text-sm leading-6 text-muted">
            Figures below are taken from the incorporation record and public
            company extracts (ZaubaCorp, as of 13 July 2026, and partner lists
            that name the same two designated partners). They are not a credit
            opinion.
          </p>
          <dl className="mt-8 divide-y divide-line border-y border-line">
            {facts.map(([label, value]) => (
              <div
                key={label}
                className="grid gap-1 py-4 sm:grid-cols-12 sm:gap-6"
              >
                <dt className="text-xs tracking-[0.14em] text-muted uppercase sm:col-span-4">
                  {label}
                </dt>
                <dd className="text-sm leading-6 sm:col-span-8">{value}</dd>
              </div>
            ))}
          </dl>
          <p className="mt-4 text-sm">
            <a
              href={company.filingsUrl}
              className="underline decoration-signal underline-offset-4"
              target="_blank"
              rel="noreferrer"
            >
              View the ZaubaCorp extract for {company.llpin}
            </a>
          </p>
        </div>
      </section>

      <section className="mx-auto max-w-6xl px-4 py-14 sm:px-6">
        <h2 className="font-display text-3xl tracking-wide uppercase">
          Designated partners
        </h2>
        <p className="mt-2 max-w-2xl text-sm leading-6 text-muted">
          Appointed on the date of incorporation, as listed on the public
          record.
        </p>
        <ul className="mt-8 grid gap-4 md:grid-cols-2">
          {company.partners.map((partner) => (
            <li key={partner.din} className="border border-line bg-card p-5">
              <div className="flex flex-col gap-4 border-b border-line pb-5 sm:flex-row sm:items-center">
                {partner.photo ? (
                  <Image
                    src={partner.photo}
                    alt=""
                    width={112}
                    height={112}
                    className="size-28 shrink-0 object-cover"
                  />
                ) : (
                  <span aria-hidden="true" className="grid size-28 shrink-0 place-items-center border border-line bg-paper font-display text-4xl text-muted">
                    {partner.name.split(" ").map((word) => word[0]).join("")}
                  </span>
                )}
                <p className="font-display text-3xl tracking-wide uppercase">
                  {partner.name}
                </p>
              </div>
              <dl className="mt-4 grid grid-cols-2 gap-4 text-sm">
                <div>
                  <dt className="text-xs tracking-[0.14em] text-muted uppercase">
                    Role
                  </dt>
                  <dd className="mt-1">{partner.role}</dd>
                </div>
                <div>
                  <dt className="text-xs tracking-[0.14em] text-muted uppercase">
                    DIN
                  </dt>
                  <dd className="mt-1 tabular-nums">{partner.din}</dd>
                </div>
                <div className="col-span-2">
                  <dt className="text-xs tracking-[0.14em] text-muted uppercase">
                    Appointed
                  </dt>
                  <dd className="mt-1">{partner.appointed}</dd>
                </div>
              </dl>
            </li>
          ))}
        </ul>
        <Link
          href="/contact"
          className="mt-10 inline-block bg-ink px-5 py-3 text-sm font-medium text-paper"
        >
          Visit or write to the office
        </Link>
      </section>
    </main>
  );
}
