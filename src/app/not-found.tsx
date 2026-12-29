import Link from "next/link";

export default function NotFound() {
  return (
    <main className="shell inner-page">
      <section className="inner-hero">
        <p className="eyebrow">404 / Page not found</p>
        <h1>We could not find <em>that page.</em></h1>
        <p className="lede">Return to FERRAX or explore our primary AI data and specialized outsourcing services.</p>
        <div className="hero-actions">
          <Link className="button" href="/">Return to Homepage</Link>
          <Link className="text-link" href="/services">Explore Our Services</Link>
        </div>
      </section>
    </main>
  );
}
