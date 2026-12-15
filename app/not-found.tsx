import Link from "next/link";

export default function NotFound() {
  return (
    <main id="content" className="mx-auto max-w-6xl px-4 py-20 sm:px-6">
      <p className="text-xs tracking-[0.2em] text-muted uppercase">404</p>
      <h1 className="mt-3 font-display text-5xl tracking-wide uppercase">
        That page is not on this site.
      </h1>
      <p className="mt-4 text-sm text-muted">
        The services list and the office details are still here.
      </p>
      <Link
        href="/"
        className="mt-8 inline-block bg-ink px-5 py-3 text-sm text-paper"
      >
        Back to the start
      </Link>
    </main>
  );
}
