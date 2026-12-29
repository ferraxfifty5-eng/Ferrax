import { InnerPage } from "@/components/inner-page";
import Link from "next/link";
import type { Metadata } from "next";

export const metadata: Metadata = {
  title: { absolute: "FERRAX Services | AI Data, Digital & Business Solutions" },
  description: "Explore FERRAX services across AI data operations, digital marketing, lead generation, creative, web, e-commerce, technology, automation and specialized outsourcing.",
  alternates: { canonical: "/services" },
  openGraph: { title: "FERRAX Services | AI Data, Digital & Business Solutions", description: "AI data operations, digital marketing, lead generation, creative, web, e-commerce, technology, automation and specialized outsourcing.", url: "/services", type: "website", images: [{ url: "/logo.png", width: 120, height: 120, alt: "FERRAX" }] },
  twitter: { card: "summary", title: "FERRAX Services", description: "Explore FERRAX AI data, digital and specialized business solutions.", images: ["/logo.png"] },
};

const primaryServiceLinks = [
  ["01", "AI Data Services", "Image annotation, video annotation, bounding-box labelling and annotation QC.", "/services/ai-data-services"],
  ["02", "Digital Marketing", "Digital strategy, SEO, social media, performance marketing and campaign management.", "/services/digital-marketing"],
  ["03", "B2B Lead Generation & Appointment Setting", "Prospect research, decision-maker identification, qualification and appointment setting.", "/services/lead-generation"],
  ["04", "Branding & Creative Services", "Brand identity, logo design, marketing creatives, presentations and promotional materials.", "/services/branding"],
  ["05", "Website Development", "Responsive business websites, landing pages, maintenance and SEO foundations.", "/services/web-development"],
  ["06", "E-commerce Solutions", "Online store development, catalogue structure and digital commerce improvements.", "/services/e-commerce"],
  ["07", "Technology Solutions", "AI, CRM, API integrations, SaaS and web application partnership support.", "/technology"],
  ["08", "Business Process Automation", "Workflow, CRM, repetitive-task and AI-assisted process automation.", "/services/crm-automation"],
  ["09", "Technology Partnership Development", "AI, software and enterprise technology project collaboration.", "/technology"],
  ["10", "Event Promotion & Distribution Operations", "Event research, listing submissions, verification, distribution and reporting.", "/services/event-promotion-distribution"],
  ["11", "Medical Transcription", "General English medical transcription with an independent quality-review workflow.", "/medical-transcription"],
  ["12", "US Property Title Search Operations", "Property record research, documentation and quality-focused review.", "/us-property-title-search"],
];

export default function ServicesPage() {
  return (
    <InnerPage
      eyebrow="FERRAX / Complete Service Portfolio"
      title={<>One partner. <em>Multiple capabilities.</em></>}
      intro="FERRAX brings AI data operations together with digital, creative, technology and specialized business services—organized around clear scope and accountable delivery."
    >
      <section className="section services-page-section">
        <div className="shell">
          <div className="services-overview-heading">
            <div>
              <p className="eyebrow">Explore our expertise</p>
              <h2>Built around <em>what your project needs.</em></h2>
            </div>
            <p>From data-intensive work to digital growth and technology partnerships, each service is scoped around a clear business objective.</p>
          </div>

          <div className="services-primary-links">
            {primaryServiceLinks.map(([number, title, description, href], index) => (
              <Link
                className={`portfolio-service-card${index === 0 ? " portfolio-service-featured" : ""}`}
                href={href}
                key={title}
              >
                <div className="portfolio-service-meta">
                  <span>{number}</span>
                  <span>{index === 0 ? "Primary business" : "Service"}</span>
                </div>
                <h3>{title}</h3>
                <p>{description}</p>
                <div className="portfolio-service-link"><span>Explore service</span><i aria-hidden="true">-&gt;</i></div>
              </Link>
            ))}
          </div>

          <div className="services-approach">
            <div>
              <p className="eyebrow">A consistent delivery model</p>
              <h2>Clear scope. <em>Focused execution.</em></h2>
            </div>
            <div className="services-approach-grid">
              <article><span>01</span><h3>Understand</h3><p>We clarify the objective, audience, requirements and constraints.</p></article>
              <article><span>02</span><h3>Define</h3><p>We agree on scope, responsibilities, workflow, quality expectations and timing.</p></article>
              <article><span>03</span><h3>Deliver</h3><p>Work is executed through a structured process and communicated clearly.</p></article>
            </div>
          </div>
        </div>
      </section>
    </InnerPage>
  );
}
