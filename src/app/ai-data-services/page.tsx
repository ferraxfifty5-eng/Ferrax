import type { Metadata } from "next";
import Link from "next/link";
import { AiProjectForm } from "@/components/ai-project-form";
import { SiteFooter } from "@/components/inner-page";

const siteUrl = process.env.NEXT_PUBLIC_SITE_URL ?? "https://www.ferrax.in";
const serviceSchema = {
  "@context": "https://schema.org",
  "@type": "Service",
  name: "AI Data Services",
  serviceType: ["Image annotation", "Video annotation", "Bounding-box annotation", "Data annotation quality control"],
  provider: { "@type": "Organization", name: "FERRAX", url: siteUrl },
  description: "Image annotation, video annotation, bounding-box labelling and quality-focused annotation operations.",
  areaServed: ["United States", "United Kingdom", "United Arab Emirates", "Europe", "India"],
};

export const metadata: Metadata = {
  title: "AI Data Services | Image & Video Annotation",
  description: "FERRAX provides image annotation services, video annotation services, bounding-box labelling and data annotation quality control for AI teams and data providers.",
  alternates: { canonical: "/services/ai-data-services" },
  openGraph: {
    title: "AI Data Services | Image & Video Annotation | FERRAX",
    description: "Image annotation, video annotation, bounding-box labelling and quality-focused annotation operations.",
    url: "/services/ai-data-services",
    type: "website",
    images: [{ url: "/logo.png", width: 120, height: 120, alt: "FERRAX" }],
  },
  twitter: {
    card: "summary",
    title: "AI Data Services | Image & Video Annotation | FERRAX",
    description: "Image annotation, video annotation, bounding-box labelling and annotation quality control.",
    images: ["/logo.png"],
  },
};

const services = [
  {
    id: "image-annotation",
    number: "01",
    title: "Image Annotation",
    intro: "Structured image labelling to support AI and computer vision datasets.",
    items: ["Image labelling", "Bounding-box annotation", "Project-specific instructions"],
  },
  {
    id: "video-annotation",
    number: "02",
    title: "Video Annotation",
    intro: "Frame-based video labelling for structured visual datasets.",
    items: ["Video labelling", "Frame-based annotation", "Project-specific instructions"],
  },
  {
    id: "bounding-box-annotation",
    number: "03",
    title: "Bounding-Box Annotation",
    intro: "Object localisation and bounding-box labelling according to supplied project instructions.",
    items: ["Object localisation", "Bounding-box labelling", "Guideline-based annotation"],
  },
  {
    id: "annotation-qc",
    number: "04",
    title: "Annotation Quality Control",
    intro: "Review and quality checks to identify inconsistencies and improve annotation reliability.",
    items: ["Annotation review", "Guideline checks", "Consistency checks"],
  },
  {
    id: "image-video-data-labelling",
    number: "05",
    title: "Image & Video Data Labelling",
    intro: "Structured visual data labelling across image and video tasks according to supplied specifications.",
    items: ["Image labelling", "Video labelling", "Guideline-based data preparation"],
  },
];

const pilotSteps = [
  "Submit project requirements.",
  "Share sample data and guidelines.",
  "Agree on pilot scope, pricing and timeline.",
  "Complete annotation.",
  "Perform QC review.",
  "Deliver pilot results.",
  "Discuss ongoing project delivery.",
];

export default function AiDataServicesPage() {
  return (
    <main className="ai-data-page">
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(serviceSchema) }} />
      <header className="ai-page-hero shell">
        <p className="eyebrow"><span className="pulse" /> FERRAX / AI Data Services</p>
        <h1>AI Data Services Built for<br /><em>Reliable Data Operations</em></h1>
        <p className="lede">FERRAX supports AI companies, data providers and technology teams with image annotation, video annotation, bounding-box labelling and quality-focused annotation operations.</p>
        <div className="hero-actions">
          <Link className="button" href="#pilot-form">Discuss an AI Data Project <i aria-hidden="true">-&gt;</i></Link>
          <a className="text-link" href="#services">Explore our AI data services <i aria-hidden="true">-&gt;</i></a>
        </div>
        <p className="ai-service-note">Image annotation / Video annotation / Bounding boxes / Annotation QC</p>
      </header>

      <section className="ai-service-section" id="services">
        <div className="shell">
          <div className="ai-section-heading">
            <p className="eyebrow">01 / Delivery capabilities</p>
            <h2>AI Data Services built around <em>your guidelines.</em></h2>
            <p>Image and video annotation delivery is scoped against your data, task instructions and quality requirements before work begins.</p>
          </div>
          <div className="ai-service-grid">
            {services.map((service) => (
              <article className="ai-service-card" id={service.id} key={service.id}>
                <span>{service.number} / SERVICE</span>
                <h3>{service.title}</h3>
                <p>{service.intro}</p>
                <ul>{service.items.map((item) => <li key={item}>{item}</li>)}</ul>
              </article>
            ))}
          </div>
        </div>
      </section>

      <section className="ai-team-section">
        <div className="shell ai-team-grid">
          <div>
            <p className="eyebrow">02 / Delivery team</p>
            <h2>A dedicated team for <em>focused delivery.</em></h2>
            <p>Annotation execution is organized separately from dedicated quality-control review. Project fit, availability, workflow and scope are confirmed before work begins.</p>
          </div>
          <div className="ai-team-details">
            <div><strong>Execution</strong><span>Annotation delivery</span></div>
            <div><strong>Review</strong><span>Quality control</span></div>
            <p>Project availability is assessed against the requested volume and timeline. No certification or prior project history is implied.</p>
          </div>
        </div>
      </section>

      <section className="ai-pilot-section" id="paid-pilot">
        <div className="shell ai-pilot-grid">
          <div>
            <p className="eyebrow">03 / A practical first step</p>
            <h2>Start with a <em>paid pilot.</em></h2>
            <p>Agree on a representative scope, guidelines, pricing and timeline before a paid pilot begins. After reviewing the work, both sides can discuss any longer-term engagement.</p>
            <Link className="button" href="#pilot-form">Request a Paid Pilot <i aria-hidden="true">-&gt;</i></Link>
          </div>
          <ol className="ai-pilot-steps">
            {pilotSteps.map((step, index) => <li key={step}><span>{String(index + 1).padStart(2, "0")}</span>{step}</li>)}
          </ol>
        </div>
      </section>

      <section className="ai-enquiry-section" aria-labelledby="pilot-form-title">
        <div className="shell ai-enquiry-grid">
          <div className="ai-enquiry-intro">
            <p className="eyebrow">04 / Project enquiry</p>
            <h2 id="pilot-form-title">Tell us what your <em>data needs.</em></h2>
            <p>Share the task type, expected volume, guidelines and timing. We will review the requirements and discuss a suitable scope, pricing and timeline.</p>
            <p>For general business enquiries, use our <Link href="/contact">contact page</Link>. You can also email <a href="mailto:parthikrishna@ferrax.in">parthikrishna@ferrax.in</a>.</p>
            <p>Website: <a href="https://www.ferrax.in/">https://www.ferrax.in/</a></p>
          </div>
          <AiProjectForm />
        </div>
      </section>
      <SiteFooter />
    </main>
  );
}
