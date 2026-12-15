import Link from "next/link";
import { cityLine, company, fullAddress, streetAddress } from "@/lib/company";
import { services } from "@/lib/services";
import { Mark } from "./Logo";

export function Footer() {
  return (
    <footer className="bg-ink pb-14 text-paper md:pb-0">
      <div className="mx-auto grid max-w-6xl gap-10 px-4 py-14 sm:px-6 md:grid-cols-12">
        <div className="md:col-span-4">
          <div className="flex items-center gap-3 text-paper">
            <Mark />
            <p className="font-display text-xl tracking-wide uppercase">
              Covenant Infra
            </p>
          </div>
          <p className="mt-4 max-w-xs text-sm leading-6 text-paper/75">
            Structural steel, pre-engineered buildings, sheds, and civil works
            from Himayatnagar, Hyderabad.
          </p>
          <p className="mt-4 text-xs tracking-[0.16em] text-paper/50 uppercase">
            LLPIN {company.llpin}
          </p>
        </div>

        <div className="md:col-span-3">
          <p className="text-xs tracking-[0.16em] text-paper/50 uppercase">
            Services
          </p>
          <ul className="mt-4 space-y-2 text-sm">
            {services.map((service) => (
              <li key={service.slug}>
                <Link
                  href={`/services/${service.slug}`}
                  className="text-paper/85 hover:text-white"
                >
                  {service.title}
                </Link>
              </li>
            ))}
          </ul>
        </div>

        <div className="md:col-span-5">
          <p className="text-xs tracking-[0.16em] text-paper/50 uppercase">
            Office
          </p>
          <address className="mt-4 text-sm leading-6 not-italic text-paper/85">
            {streetAddress()}
            <br />
            {cityLine()}
          </address>
          <p className="mt-3 text-sm text-paper/75">
            {company.hours}
            <br />
            {company.hoursClosed}
          </p>
          <p className="mt-4 text-sm">
            <a href={`tel:${company.phoneTel}`} className="hover:text-white">
              {company.phoneDisplay}
            </a>
            <br />
            <a href={`mailto:${company.email}`} className="hover:text-white">
              {company.email}
            </a>
          </p>
        </div>
      </div>
      <div className="border-t border-white/10">
        <div className="mx-auto flex max-w-6xl flex-col gap-2 px-4 py-4 text-xs text-paper/50 sm:flex-row sm:justify-between sm:px-6">
          <p>
            © {new Date().getFullYear()} {company.legalName}. Registered office,{" "}
            {fullAddress()}.
          </p>
          <p>RoC Hyderabad · Status {company.status}</p>
        </div>
      </div>
    </footer>
  );
}

export function MobileActionBar() {
  return (
    <div className="fixed inset-x-0 bottom-0 z-40 grid grid-cols-2 border-t border-white/10 bg-ink text-sm md:hidden">
      <a
        href={`tel:${company.phoneTel}`}
        className="px-4 py-3 text-center text-paper"
      >
        Call
      </a>
      <a
        href={`https://wa.me/${company.whatsapp}`}
        className="bg-signal px-4 py-3 text-center font-medium text-white"
      >
        WhatsApp
      </a>
    </div>
  );
}
