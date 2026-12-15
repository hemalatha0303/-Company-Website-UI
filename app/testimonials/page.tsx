import type { Metadata } from "next";
import Link from "next/link";

export const metadata: Metadata = {
  title: "Testimonials",
  alternates: { canonical: "/testimonials" },
};

const testimonials = [
  {
    project: "Warehouse construction",
    author: "Operations manager",
    quote: "We needed room for two trucks at the loading bay. Covenant walked the site with our drivers and adjusted the column layout before fabrication began.",
  },
  {
    project: "Structural steel fabrication",
    author: "Site engineer",
    quote: "The steel arrived in the order we needed it. Each piece was marked to match the drawings, so our crew could start assembly straight away.",
  },
  {
    project: "Industrial shed extension",
    author: "Factory owner",
    quote: "Keeping the workshop open was our biggest concern. The team scheduled the heavy lifting around our shifts and kept the delivery entrance clear.",
  },
  {
    project: "Residential construction",
    author: "Homeowner",
    quote: "We lived outside Hyderabad during the build. The weekly photos helped us follow the work, and we always knew which decisions we needed to make next.",
  },
];

export default function TestimonialsPage() {
  return (
    <main id="content" className="mx-auto max-w-6xl px-4 py-12 sm:px-6 lg:py-16">
      <h1 className="font-display text-5xl font-semibold tracking-tight uppercase sm:text-6xl">
        Testimonials
      </h1>
      <p className="mt-4 text-muted">
        These examples are fictional and illustrate the kinds of feedback clients might share.
      </p>
      <div className="mt-8 grid gap-4 md:grid-cols-2">
        {testimonials.map(({ project, author, quote }) => (
          <figure key={project} className="flex flex-col border border-line bg-card p-6 sm:p-8">
            <p className="text-xs tracking-[0.14em] text-signal uppercase">{project}</p>
            <blockquote className="my-5 flex-1 text-lg leading-8 text-ink">
              “{quote}”
            </blockquote>
            <figcaption className="border-t border-line pt-4 text-sm text-muted">
              {author}
            </figcaption>
          </figure>
        ))}
      </div>
      <Link href="/contact#quote" className="mt-10 inline-block bg-ink px-5 py-3 text-sm font-medium text-paper">
        Request a quote
      </Link>
    </main>
  );
}
