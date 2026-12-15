"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useState } from "react";
import { company } from "@/lib/company";
import { Mark } from "./Logo";

const links = [
  { href: "/services", label: "Services" },
  { href: "/about", label: "Company" },
  { href: "/testimonials", label: "Testimonials" },
  { href: "/contact", label: "Contact" },
];

export function Header() {
  const pathname = usePathname();
  const [open, setOpen] = useState(false);

  useEffect(() => {
    setOpen(false);
  }, [pathname]);

  useEffect(() => {
    if (!open) return;
    function onKey(event: KeyboardEvent) {
      if (event.key === "Escape") setOpen(false);
    }
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [open]);

  return (
    <header className="sticky top-0 z-50 border-b border-line bg-paper/95 backdrop-blur">
      <div className="mx-auto flex h-16 max-w-6xl items-center justify-between gap-4 px-4 sm:px-6">
        <Link href="/" className="flex items-center gap-3 text-ink">
          <Mark />
          <span className="leading-tight">
            <span className="block font-display text-lg tracking-wide uppercase">
              Covenant Infra
            </span>
            <span className="block text-[11px] tracking-[0.16em] text-muted uppercase">
              Projects LLP
            </span>
          </span>
        </Link>

        <nav className="hidden items-center gap-7 lg:flex" aria-label="Primary">
          {links.map((link) => {
            const active =
              pathname === link.href || pathname.startsWith(`${link.href}/`);
            return (
              <Link
                key={link.href}
                href={link.href}
                className={`text-sm tracking-wide uppercase ${active ? "text-signal" : "text-ink"}`}
                aria-current={active ? "page" : undefined}
              >
                {link.label}
              </Link>
            );
          })}
        </nav>

        <div className="hidden items-center gap-4 lg:flex">
          <a
            href={`tel:${company.phoneTel}`}
            className="text-sm font-medium tabular-nums"
          >
            {company.phoneDisplay}
          </a>
          <Link
            href="/contact#quote"
            className="bg-signal px-4 py-2 text-sm font-medium text-white hover:bg-signal-dark"
          >
            Request a quote
          </Link>
        </div>

        <button
          type="button"
          className="inline-flex size-10 items-center justify-center border border-line lg:hidden"
          aria-expanded={open}
          aria-controls="mobile-nav"
          onClick={() => setOpen((value) => !value)}
        >
          <span className="sr-only">{open ? "Close menu" : "Open menu"}</span>
          <span className="flex w-4 flex-col gap-1.5" aria-hidden="true">
            <span className="h-px bg-ink" />
            <span className="h-px bg-ink" />
            <span className="h-px bg-ink" />
          </span>
        </button>
      </div>

      {open ? (
        <nav
          id="mobile-nav"
          className="border-t border-line bg-paper px-4 py-4 lg:hidden"
          aria-label="Mobile"
        >
          <ul className="flex flex-col">
            {links.map((link) => (
              <li key={link.href}>
                <Link
                  href={link.href}
                  className="block border-b border-line py-3 font-display text-2xl tracking-wide uppercase"
                >
                  {link.label}
                </Link>
              </li>
            ))}
            <li>
              <Link
                href="/contact#quote"
                className="mt-4 block bg-signal px-4 py-3 text-center text-sm font-medium text-white"
              >
                Request a quote
              </Link>
            </li>
          </ul>
        </nav>
      ) : null}
    </header>
  );
}
