import type { Metadata } from "next";
import Link from "next/link";
import { SiteFooter } from "@/components/inner-page";

const siteUrl = process.env.NEXT_PUBLIC_SITE_URL ?? "https://www.ferrax.in";
const serviceSchema = {
  "@context": "https://schema.org",
  "@type": "Service",
  name: "US Property Title Search Services",
  serviceType: ["Property ownership record research", "Historical property record review", "Property information extraction", "Documentation and data processing", "Quality control"],
  provider: { "@type": "Organization", name: "FERRAX", url: siteUrl },
  description: "US property record research and structured documentation support for mortgage BPOs and title service providers.",
};

export const metadata: Metadata = {
  title: "US Property Title Search Services",
  description: "FERRAX provides US property title search support, property record research, structured documentation and quality control for mortgage BPOs and title service providers.",
  alternates: { canonical: "/us-property-title-search" },
  openGraph: {
    title: "US Property Title Search Services | FERRAX",
    description: "Property record research, structured documentation and quality review support for US mortgage operations.",
    url: "/us-property-title-search",
    type: "website",
    images: [{ url: "/logo.png", width: 120, height: 120, alt: "FERRAX" }],
  },
  twitter: {
    card: "summary",
    title: "US Property Title Search Services | FERRAX",
    description: "Property record research, structured documentation and quality review support for US mortgage operations.",
    images: ["/logo.png"],
  },
};

const capabilityGroups = [
  {
    title: "US Property Title Search",
    items: ["Property ownership record research", "Historical property record review", "Identification and documentation of relevant title records", "Structured title search reporting"],
  },
  {
    title: "Documentation & Data Processing",
    items: ["Property information extraction", "Record organization and documentation", "Data entry and verification", "Standardized reporting based on client requirements"],
  },
  {
    title: "Quality Control",
    items: ["Title search output review", "Data accuracy checks", "Documentation completeness verification", "Error identification and correction support"],
  },
];

export default function PropertyTitleSearchPage() {
  return (
    <main className="specialized-service-page">
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(serviceSchema) }} />
      <header className="specialized-hero specialized-hero-animated shell">
        <div className="specialized-hero-content">
          <p className="eyebrow"><span className="pulse" /> FERRAX / Specialized Operations</p>
          <h1>US Property Title Search Operations</h1>
          <h2>Reliable Property Title Search Support for US Mortgage Operations</h2>
          <p className="lede">FERRAX provides dedicated US Property Title Search support to mortgage service providers, title companies, BPO organizations and outsourcing partners.</p>
          <p className="specialized-hero-copy">Our delivery approach focuses on accurate property record research, structured documentation, process compliance and quality-focused operations.</p>
          <div className="hero-actions">
            <Link className="button" href="/contact?service=US%20Property%20Title%20Search">Discuss a Title Search Project <i aria-hidden="true">-&gt;</i></Link>
            <Link className="text-link" href="/services">Explore Our Services <i aria-hidden="true">-&gt;</i></Link>
          </div>
        </div>
        <figure className="specialized-hero-visual property-search-visual" role="img" aria-label="Animated property parcel research and title record review workflow illustration">
          <div className="specialized-visual-topline"><span>FERRAX / RECORD RESEARCH</span><span className="specialized-visual-status"><i /> SEARCH FLOW</span></div>
          <div className="property-workspace">
            <div className="property-map">
              <span className="visual-label">PARCEL / RECORD INDEX</span>
              <svg aria-hidden="true" viewBox="0 0 360 245">
                <path className="map-road" d="M-10 202 365 38M42 -10l198 265M-5 72l370 92M188 -12 90 255" />
                <path className="parcel parcel-one" d="m27 51 84-36 41 54-89 38z" />
                <path className="parcel parcel-two" d="m154 69 67-35 42 57-68 38z" />
                <path className="parcel parcel-three" d="m73 127 89-37 37 61-91 39z" />
                <path className="parcel parcel-focus" d="m203 145 79-39 49 54-84 43z" />
                <path className="parcel parcel-four" d="m-2 188 85-38 34 61-92 42z" />
                <circle className="parcel-pin" cx="250" cy="158" r="6" />
                <circle className="parcel-pin-halo" cx="250" cy="158" r="15" />
              </svg>
              <span className="map-coordinate">RECORD SET / 04</span>
            </div>
            <div className="property-record-card">
              <div className="record-card-heading"><span>PROPERTY RECORD</span><b>REVIEW</b></div>
              <div className="record-file-icon"><i /><i /><i /></div>
              <div className="record-line record-line-wide" />
              <div className="record-line record-line-mid" />
              <div className="record-line record-line-short" />
              <div className="record-divider" />
              <div className="record-index-row"><span>OWNERSHIP</span><i>01</i></div>
              <div className="record-index-row"><span>HISTORICAL</span><i>02</i></div>
              <div className="record-index-row record-index-active"><span>DOCUMENTATION</span><i>03</i></div>
            </div>
          </div>
          <figcaption className="specialized-visual-caption"><span>PROPERTY OPERATIONS</span><strong>Research → Documentation → QC</strong></figcaption>
        </figure>
      </header>

      <section className="specialized-section">
        <div className="shell">
          <div className="specialized-heading">
            <p className="eyebrow">01 / Service capabilities</p>
            <h2>Research and documentation support.</h2>
          </div>
          <div className="specialized-service-grid">
            {capabilityGroups.map((group, index) => (
              <article className="specialized-service-card specialized-service-card-wide" key={group.title}>
                <span>{String(index + 1).padStart(2, "0")} / Capability</span>
                <h3>{group.title}</h3>
                <ul>{group.items.map((item) => <li key={item}>{item}</li>)}</ul>
              </article>
            ))}
          </div>
        </div>
      </section>

      <section className="specialized-section specialized-team-section">
        <div className="shell specialized-team-grid">
          <div>
            <p className="eyebrow">02 / Verified delivery structure</p>
            <h2>Dedicated project execution and quality review.</h2>
            <p>FERRAX follows a focused delivery structure for US property record research and documentation support. The verified team structure supports dedicated project execution, operational supervision and quality review.</p>
            <p><strong>Important:</strong> FERRAX is not a law firm, title insurer or legal adviser. This service provides research and documentation support only, not legal advice or certification of title.</p>
          </div>
          <ul className="specialized-check-list">
            <li>Property record research</li>
            <li>Operational supervision</li>
            <li>Documentation review</li>
            <li>Quality-control workflow</li>
          </ul>
        </div>
      </section>

      <section className="specialized-section">
        <div className="shell specialized-team-grid">
          <div>
            <p className="eyebrow">03 / Partnership opportunities</p>
            <h2>Let&apos;s Discuss Your Project</h2>
            <p>Looking for a reliable US Property Title Search delivery partner? Let&apos;s discuss your workflow, project requirements, expected volumes and delivery model.</p>
          </div>
          <ul className="specialized-check-list">
            <li>US Mortgage BPO Companies</li>
            <li>Title Search Service Providers</li>
            <li>Mortgage Processing Companies</li>
            <li>Real Estate Data Service Providers</li>
            <li>International BPO Delivery Partners</li>
          </ul>
        </div>
      </section>

      <section className="specialized-section specialized-team-section">
        <div className="shell specialized-cta-grid">
          <div>
            <p className="eyebrow">04 / Project enquiry</p>
            <h2>Discuss a Title Search Project</h2>
            <p>Website: <a href="https://www.ferrax.in/">https://www.ferrax.in/</a><br />Email: <a href="mailto:parthikrishna@ferrax.in">parthikrishna@ferrax.in</a></p>
          </div>
          <Link className="button" href="/contact?service=US%20Property%20Title%20Search">Discuss a Title Search Project <i aria-hidden="true">-&gt;</i></Link>
        </div>
      </section>

      <section className="specialized-section specialized-links">
        <div className="shell specialized-link-row">
          <Link href="/">Homepage</Link>
          <Link href="/services">Services</Link>
          <Link href="/medical-transcription">Medical Transcription</Link>
          <Link href="/contact?service=US%20Property%20Title%20Search">Contact</Link>
        </div>
      </section>
      <SiteFooter />
    </main>
  );
}
