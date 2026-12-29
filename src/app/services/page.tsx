import { InnerPage, serviceGroups } from "@/components/inner-page";
import Link from "next/link";
import type { Metadata } from "next";

const slugs: Record<string, string> = { "Digital Marketing": "digital-marketing", SEO: "seo", "Local SEO": "seo", "Social Media": "social-media-marketing", "Content Marketing": "digital-marketing", "Performance Marketing": "performance-marketing", "Lead Generation": "lead-generation", "Website Development": "web-development", "E-commerce": "e-commerce", "Landing Pages": "web-development", "Business Software": "web-development", "API Integrations": "crm-automation", CRM: "crm-automation", "WhatsApp Automation": "crm-automation", "Email Automation": "crm-automation", "Workflow Automation": "crm-automation", "AI Agents": "ai-solutions", "Lead Qualification": "lead-generation", Branding: "branding", "Graphic Design": "branding", Video: "branding", Reels: "branding", "Ad Creatives": "branding", Copywriting: "digital-marketing" };
export const metadata: Metadata = {
  title: { absolute: "Our Services | AI Data & Business Outsourcing | FERRAX" },
  description: "Explore FERRAX services including AI data annotation, medical transcription, US property title search, event operations and technology solutions.",
  alternates: { canonical: "/services" },
  openGraph: { title: "Our Services | AI Data & Business Outsourcing | FERRAX", description: "AI data annotation, medical transcription, US property title search, event operations and technology solutions.", url: "/services", type: "website" },
  twitter: { card: "summary", title: "Our Services | AI Data & Business Outsourcing | FERRAX", description: "Explore FERRAX AI data and specialized business outsourcing services." },
};

const primaryServiceLinks = [
  ["01", "AI Data Services", "Image annotation, video annotation, bounding-box labelling and annotation QC.", "/services/ai-data-services"],
  ["02", "Medical Transcription", "General medical documentation and independent quality review.", "/medical-transcription"],
  ["03", "US Property Title Search", "Property record research, documentation and quality-focused review.", "/us-property-title-search"],
  ["04", "Event Promotion & Distribution Operations", "Event research, listing submissions, verification and calendar operations.", "/services/event-promotion-distribution"],
  ["05", "Digital Growth", "Digital growth services for businesses.", "/digital-growth"],
  ["06", "Technology & Automation", "Technology partnerships and CRM or workflow automation support.", "/technology"],
];

export default function ServicesPage() {
  return (
    <InnerPage
      eyebrow="Services / AI data + event operations + business services"
      title={<>The capabilities behind <em>reliable operations.</em></>}
      intro="AI Data Services is FERRAX’s primary business. Event promotion and distribution operations are a separate secondary service, alongside digital growth, technology and automation."
    >
      <section className="section shell">
        <div className="services-primary-links">
          {primaryServiceLinks.map(([number, title, description, href], index) => (
            <Link className={`list-row${index === 0 ? " services-primary-featured" : ""}`} href={href} key={title}>
              <span>{number}</span><div><strong>{title}</strong><p>{description}</p></div><i aria-hidden="true">-&gt;</i>
            </Link>
          ))}
        </div>
        <div className="service-groups services-groups">
          {Object.entries(serviceGroups).map(([group, items], groupIndex) => (
            <div className="group" key={group}>
              <div className="group-heading"><p className="eyebrow">0{groupIndex + 1} / {group}</p><span>{items.length} capabilities</span></div>
              <div>{items.map((item, index) => <Link className="list-row" href={`/services/${slugs[item]}`} key={item}><span>0{index + 1}</span><strong>{item}</strong><i aria-hidden="true">-&gt;</i></Link>)}</div>
            </div>
          ))}
        </div>
      </section>
    </InnerPage>
  );
}
