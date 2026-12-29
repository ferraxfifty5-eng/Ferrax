import type { Metadata } from "next";
import Link from "next/link";
import { SiteFooter } from "@/components/inner-page";

const siteUrl = process.env.NEXT_PUBLIC_SITE_URL ?? "https://www.ferrax.in";
const serviceSchema = {
  "@context": "https://schema.org",
  "@type": "Service",
  name: "Medical Transcription Services",
  serviceType: ["English medical audio transcription", "General medical transcription", "Clinical notes transcription", "Medical report transcription", "Independent quality review"],
  provider: { "@type": "Organization", name: "FERRAX", url: siteUrl },
  description: "English medical audio transcription and independent quality review for general medical documentation workflows.",
};

export const metadata: Metadata = {
  title: "Medical Transcription Services",
  description: "FERRAX provides English medical audio transcription, general medical documentation, clinical report transcription and independent quality review for healthcare outsourcing partners.",
  alternates: { canonical: "/medical-transcription" },
  openGraph: {
    title: "Medical Transcription Services | FERRAX",
    description: "English medical audio transcription and independent quality review for healthcare outsourcing partners.",
    url: "/medical-transcription",
    type: "website",
    images: [{ url: "/logo.png", width: 120, height: 120, alt: "FERRAX" }],
  },
  twitter: {
    card: "summary",
    title: "Medical Transcription Services | FERRAX",
    description: "English medical audio transcription and independent quality review for healthcare outsourcing partners.",
    images: ["/logo.png"],
  },
};

const capabilities = [
  "English Medical Audio Transcription",
  "General Medical Transcription",
  "Clinical Notes Transcription",
  "Medical Report Transcription",
  "Medical Document Formatting",
  "Transcript Proofreading",
  "Independent Quality Review",
];

export default function MedicalTranscriptionPage() {
  return (
    <main className="specialized-service-page">
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(serviceSchema) }} />
      <header className="specialized-hero specialized-hero-animated shell">
        <div className="specialized-hero-content">
          <p className="eyebrow"><span className="pulse" /> FERRAX / Specialized Operations</p>
          <h1>Medical Transcription Services</h1>
          <h2>Reliable Medical Documentation Support for Healthcare Organizations</h2>
          <p className="lede">FERRAX provides a specialized medical transcription team with 13+ years of experience, English audio transcription capability and independent quality review for healthcare documentation workflows and outsourcing partnerships.</p>
          <div className="hero-actions">
            <Link className="button" href="/contact?service=Medical%20Transcription">Discuss a Medical Transcription Project <i aria-hidden="true">-&gt;</i></Link>
            <Link className="text-link" href="/services">Explore Our Services <i aria-hidden="true">-&gt;</i></Link>
          </div>
        </div>
        <figure className="specialized-hero-visual transcription-visual" role="img" aria-label="Animated medical audio transcription and quality review workflow illustration">
          <div className="specialized-visual-topline"><span>FERRAX / DOCUMENTATION</span><span className="specialized-visual-status"><i /> REVIEW FLOW</span></div>
          <div className="transcription-workspace">
            <div className="transcription-audio">
              <span className="visual-label">AUDIO / ENGLISH</span>
              <div className="audio-waveform" aria-hidden="true">
                {Array.from({ length: 24 }, (_, index) => <i key={index} />)}
              </div>
              <div className="audio-track"><i /></div>
              <span className="audio-time">00:18 <b>/</b> 02:46</span>
            </div>
            <div className="transcription-document">
              <div className="document-heading"><span>TRANSCRIPT / DRAFT</span><i aria-hidden="true" /></div>
              <div className="document-line document-line-long" />
              <div className="document-line document-line-medium" />
              <div className="document-line document-line-short" />
              <div className="document-divider" />
              <div className="document-line document-line-long" />
              <div className="document-line document-line-medium" />
              <div className="document-line document-line-short" />
              <div className="document-review"><span className="review-check">✓</span><span>Independent quality review</span></div>
            </div>
          </div>
          <figcaption className="specialized-visual-caption"><span>TRANSCRIPTION WORKFLOW</span><strong>Audio → Documentation → Review</strong></figcaption>
        </figure>
      </header>

      <section className="specialized-section">
        <div className="shell">
          <div className="specialized-heading">
            <p className="eyebrow">01 / Service capabilities</p>
            <h2>General medical transcription with <em>separate quality review.</em></h2>
          </div>
          <div className="specialized-service-grid">
            {capabilities.map((capability, index) => (
              <article className="specialized-service-card" key={capability}>
                <span>{String(index + 1).padStart(2, "0")} / Capability</span>
                <h3>{capability}</h3>
              </article>
            ))}
          </div>
        </div>
      </section>

      <section className="specialized-section specialized-team-section">
        <div className="shell specialized-team-grid">
          <div>
            <p className="eyebrow">02 / Confirmed team information</p>
            <h2>An experienced team structure.</h2>
            <p>FERRAX has a specialized medical transcription team with 13+ years of experience. We offer English medical audio transcription capability, general medical transcription specialization and a separate quality-control workflow.</p>
            <p className="draft-notice"><strong>Security and sensitive-data notice:</strong> appropriate security infrastructure, privacy controls, access controls and contractual arrangements still need to be established. Do not submit or transmit sensitive patient data unless those arrangements are in place and explicitly approved.</p>
          </div>
          <ul className="specialized-check-list">
            <li>Experienced medical transcription team</li>
            <li>English medical audio capability</li>
            <li>General medical transcription specialization</li>
            <li>Separate quality-control process</li>
          </ul>
        </div>
      </section>

      <section className="specialized-section">
        <div className="shell">
          <p className="eyebrow">03 / Workflow</p>
          <h2>Documented project workflow.</h2>
          <ol className="specialized-steps">
            {[
              "Receive authorized audio recordings and instructions.",
              "Allocate recordings to trained transcription professionals.",
              "Transcribe and format medical documentation.",
              "Perform independent quality review.",
              "Return completed documents through an approved delivery channel.",
            ].map((step, index) => <li key={step}><span>{String(index + 1).padStart(2, "0")}</span>{step}</li>)}
          </ol>
        </div>
      </section>

      <section className="specialized-section specialized-team-section">
        <div className="shell specialized-cta-grid">
          <div>
            <p className="eyebrow">04 / Partnership</p>
            <h2>Your Medical Transcription Outsourcing Partner</h2>
            <p>FERRAX welcomes collaboration with healthcare organizations, medical transcription companies, healthcare BPOs and medical documentation providers seeking reliable transcription delivery partnerships.</p>
          </div>
          <Link className="button" href="/contact?service=Medical%20Transcription">Discuss Your Project <i aria-hidden="true">-&gt;</i></Link>
        </div>
      </section>

      <section className="specialized-section specialized-links">
        <div className="shell specialized-link-row">
          <Link href="/">Homepage</Link>
          <Link href="/services">Services</Link>
          <Link href="/us-property-title-search">US Property Title Search</Link>
          <Link href="/contact?service=Medical%20Transcription">Contact</Link>
        </div>
      </section>
      <SiteFooter />
    </main>
  );
}
