import type { Metadata } from "next";
import Link from "next/link";
import { AiProjectForm } from "@/components/ai-project-form";
import { SiteFooter } from "@/components/inner-page";

const siteUrl = process.env.NEXT_PUBLIC_SITE_URL ?? "https://www.ferrax.in";
const serviceSchema = {
  "@context": "https://schema.org",
  "@type": "Service",
  name: "AI Data Annotation and Quality Assurance",
  serviceType: ["Image annotation", "Video annotation", "Annotation quality assurance", "AI training data operations"],
  provider: { "@type": "Organization", name: "FERRAX", url: siteUrl },
  areaServed: ["United States", "United Kingdom", "United Arab Emirates", "Europe", "India"],
  description: "Pilot-first image and video annotation, quality review and managed AI training data operations.",
};

export const metadata: Metadata = {
  title: "AI Data Annotation and Quality Assurance Services",
  description: "Pilot-first image annotation, video annotation, annotation quality assurance and managed AI training data operations from FERRAX.",
  alternates: { canonical: "/ai-data-services" },
  openGraph: {
    title: "AI Data Annotation and Quality Assurance | FERRAX",
    description: "Explore pilot-first image annotation, video annotation, QA and AI training data operations.",
    url: "/ai-data-services",
    type: "website",
  },
  twitter: {
    card: "summary",
    title: "AI Data Annotation and Quality Assurance | FERRAX",
    description: "Pilot-first image annotation, video annotation, QA and AI training data operations.",
  },
};

const services = [
  {
    id: "image-annotation",
    number: "01",
    title: "Image Annotation",
    intro: "Image labelling scoped to the task definitions and guidelines agreed for your project.",
    items: ["Bounding box annotation", "Image classification", "Object identification", "Image labelling", "Dataset categorisation"],
  },
  {
    id: "video-annotation",
    number: "02",
    title: "Video Annotation",
    intro: "Frame-level visual data labelling, with tracking only where the platform and agreed workflow support it.",
    items: ["Frame-level annotation", "Object tracking where supported", "Video labelling", "Visual data categorisation"],
  },
  {
    id: "quality-assurance",
    number: "03",
    title: "Quality Assurance",
    intro: "A separate review step focused on following task guidelines and identifying inconsistencies.",
    items: ["Annotation review", "Guideline compliance checks", "Error identification", "Consistency checks", "Quality reporting"],
  },
  {
    id: "training-data",
    number: "04",
    title: "AI Training Data Operations",
    intro: "Managed execution from workflow setup through dataset review and pilot delivery.",
    items: ["Structured data preparation", "Annotation workflows", "Dataset quality review", "Managed project execution"],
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
        <h1>Human-verified annotation.<br /><em>Quality-led delivery.</em></h1>
        <p className="lede">Image and video annotation teams supporting AI companies, machine learning teams and data providers through a defined paid pilot and a clear quality-control process.</p>
        <div className="hero-actions">
          <Link className="button" href="#pilot-form">Request a Paid Pilot <i aria-hidden="true">-&gt;</i></Link>
          <a className="text-link" href="#services">Explore services <i aria-hidden="true">-&gt;</i></a>
        </div>
        <p className="ai-service-note">Pilot-first / Clear scope / Direct communication / Transparent pricing</p>
      </header>

      <section className="ai-service-section" id="services">
        <div className="shell">
          <div className="ai-section-heading">
            <p className="eyebrow">01 / Delivery capabilities</p>
            <h2>AI data services built around <em>your guidelines.</em></h2>
            <p>Capabilities are confirmed against your data, task instructions and project tools before scope and delivery are agreed.</p>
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
            <h2>A small team for <em>focused pilot work.</em></h2>
            <p>Our current delivery structure is three annotation contributors and one quality-control member. The team is available for pilot projects and potential ongoing engagements, subject to project scope and capacity.</p>
          </div>
          <div className="ai-team-details">
            <div><strong>3</strong><span>Annotation contributors</span></div>
            <div><strong>1</strong><span>Quality-control member</span></div>
            <p>Relevant QC tool and workflow exposure includes Kognic, GT Studio, Golden Algo, Canva, LDA and ZEEKR/Bosch workflow. Exposure varies by team member; this does not imply active licences, equal experience, certification or prior delivery claims.</p>
          </div>
        </div>
      </section>

      <section className="ai-pilot-section" id="paid-pilot">
        <div className="shell ai-pilot-grid">
          <div>
            <p className="eyebrow">03 / A practical first step</p>
            <h2>Start With a <em>Paid Pilot</em></h2>
            <p>Evaluate our annotation quality through a representative, guideline-driven pilot before scaling your project.</p>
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
            <p>Share the task type, expected volume and timing. We will review the requirements and discuss a suitable scope, pricing and timeline.</p>
            <p>For general business or partnership enquiries, use our <Link href="/contact">contact page</Link>.</p>
          </div>
          <AiProjectForm />
        </div>
      </section>
      <SiteFooter />
    </main>
  );
}
