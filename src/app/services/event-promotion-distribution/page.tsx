import type { Metadata } from "next";
import Link from "next/link";
import { SiteFooter } from "@/components/inner-page";

const siteUrl = process.env.NEXT_PUBLIC_SITE_URL ?? "https://www.ferrax.in";
const serviceSchema = {
  "@context": "https://schema.org",
  "@type": "Service",
  name: "Event Promotion & Distribution Operations",
  provider: { "@type": "Organization", name: "FERRAX", url: siteUrl },
  description: "Event research, listing preparation, directory submissions, verification and ongoing event calendar operations.",
  areaServed: ["United States", "United Kingdom", "United Arab Emirates", "Europe", "India"],
};

export const metadata: Metadata = {
  title: "Event Promotion & Distribution Services | FERRAX",
  description: "FERRAX provides event promotion and distribution operations, event listing submissions and structured event calendar management support.",
  alternates: { canonical: "/services/event-promotion-distribution" },
  openGraph: {
    title: "Event Promotion & Distribution Operations | FERRAX",
    description: "Structured event research, distribution, listing verification and calendar operations support.",
    url: "/services/event-promotion-distribution",
    type: "website",
    images: [{ url: "/logo.png", width: 120, height: 120, alt: "FERRAX" }],
  },
  twitter: {
    card: "summary",
    title: "Event Promotion & Distribution Operations | FERRAX",
    description: "Structured event research, distribution, listing verification and calendar operations support.",
    images: ["/logo.png"],
  },
};

const services = [
  {
    title: "Event Research & Discovery",
    items: [
      "Research relevant event directories and community calendars.",
      "Identify suitable distribution channels.",
      "Collect event information and submission requirements.",
    ],
  },
  {
    title: "Event Listing & Submission",
    items: [
      "Prepare structured event listing information.",
      "Submit events to relevant directories and calendars.",
      "Maintain consistent event details across platforms.",
    ],
  },
  {
    title: "Listing Verification & Quality Control",
    items: [
      "Verify submitted event listings.",
      "Check categorisation and duplicate entries.",
      "Identify incomplete or inconsistent information.",
      "Perform data cleanup and quality checks.",
    ],
  },
  {
    title: "Event Calendar Management",
    items: [
      "Update event information and schedules.",
      "Monitor published listings.",
      "Support ongoing calendar maintenance.",
    ],
  },
  {
    title: "Reporting & Operations Support",
    items: [
      "Track submission and publication status.",
      "Maintain structured campaign records.",
      "Provide operational progress and quality reports.",
    ],
  },
];

const audiences = [
  "Event promotion and distribution platforms",
  "Event management companies",
  "Digital marketing agencies",
  "Event organisers",
  "Community calendar and directory operators",
];

const engagementModels = [
  "Paid pilot projects",
  "Per-approved-listing engagements",
  "Monthly operational support",
  "Long-term fulfilment partnerships",
];

const eventEnquiryHref = `/contact?service=${encodeURIComponent("Event Promotion & Distribution Operations")}`;

export default function EventPromotionDistributionPage() {
  return (
    <main className="event-operations-page">
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(serviceSchema) }} />
      <header className="event-hero shell">
        <p className="eyebrow"><span className="pulse" /> FERRAX / Event Operations</p>
        <h1>Event Promotion &amp; Distribution Operations</h1>
        <h2>Expand Your Event Reach Through Structured Distribution</h2>
        <p className="lede">FERRAX provides event promotion and distribution operations support to event organisers, marketing agencies, event platforms and businesses looking to improve the visibility and discoverability of their events.</p>
        <p className="event-hero-copy">Our team supports the operational work behind event distribution—from event research and listing preparation to directory submissions, verification and ongoing updates.</p>
        <div className="hero-actions">
          <Link className="button" href={eventEnquiryHref}>Discuss an Event Operations Project <i aria-hidden="true">-&gt;</i></Link>
          <a className="text-link" href="#event-services">Explore our services <i aria-hidden="true">-&gt;</i></a>
        </div>
      </header>

      <section className="event-services-section" id="event-services">
        <div className="shell">
          <div className="event-section-heading">
            <p className="eyebrow">01 / Our Services</p>
            <h2>Structured support across the <em>distribution workflow.</em></h2>
          </div>
          <div className="event-service-grid">
            {services.map((service, index) => (
              <article className="event-service-card" key={service.title}>
                <span>0{index + 1} / OPERATIONS</span>
                <h3>{service.title}</h3>
                <ul>{service.items.map((item) => <li key={item}>{item}</li>)}</ul>
              </article>
            ))}
          </div>
        </div>
      </section>

      <section className="event-audience-section">
        <div className="shell event-two-column">
          <div>
            <p className="eyebrow">02 / Who We Work With</p>
            <h2>Operations support for <em>event teams.</em></h2>
          </div>
          <ul className="event-check-list">{audiences.map((audience) => <li key={audience}>{audience}</li>)}</ul>
        </div>
      </section>

      <section className="event-approach-section">
        <div className="shell event-two-column">
          <div>
            <p className="eyebrow">03 / Our Delivery Approach</p>
            <h2>Structured event <em>operations.</em></h2>
            <p>Event research and distribution workflows are organized separately from AI annotation delivery.</p>
          </div>
          <div className="event-engagement">
            <h3>Available engagement models</h3>
            <ul className="event-check-list">{engagementModels.map((model) => <li key={model}>{model}</li>)}</ul>
            <p>Project scope, listing volume, platform requirements, quality standards and commercial terms can be agreed before starting.</p>
          </div>
        </div>
      </section>

      <section className="event-cta-section">
        <div className="shell event-cta-inner">
          <div>
            <p className="eyebrow">04 / Start a conversation</p>
            <h2>Let&apos;s discuss your event distribution requirements</h2>
            <p>Looking for a reliable operations partner for event research, listing submissions and distribution support?</p>
          </div>
          <div className="event-contact-actions">
            <Link className="button" href={eventEnquiryHref}>Discuss an Event Operations Project <i aria-hidden="true">-&gt;</i></Link>
            <a className="text-link" href="mailto:parthikrishna@ferrax.in">parthikrishna@ferrax.in</a>
            <a className="text-link" href="https://www.ferrax.in/">https://www.ferrax.in/</a>
          </div>
        </div>
      </section>
      <SiteFooter />
    </main>
  );
}
