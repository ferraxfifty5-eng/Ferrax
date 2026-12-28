import type { Metadata } from "next";
import Link from "next/link";
import { SiteFooter } from "@/components/inner-page";
import { HeroVideo } from "@/components/hero-video";

export const metadata: Metadata = {
  title: "FERRAX | AI Data Services & Business Operations Partner",
  description: "FERRAX provides image annotation, video annotation, bounding-box annotation and quality-controlled data services, alongside specialized outsourcing operations.",
  alternates: { canonical: "/" },
  openGraph: {
    title: "FERRAX | AI Data Services & Business Operations Partner",
    description: "FERRAX provides image annotation, video annotation, bounding-box annotation and quality-controlled data services.",
    url: "/",
    type: "website",
  },
  twitter: {
    card: "summary",
    title: "FERRAX | AI Data Services & Business Operations Partner",
    description: "FERRAX provides image annotation, video annotation, bounding-box annotation and quality-controlled data services.",
  },
};

const annotationServices = [
  {
    id: "image-annotation",
    number: "01",
    title: "Image Annotation",
    summary: "Structured image labelling and bounding-box annotation to support AI and computer vision datasets.",
    detail: "Image labelling is carried out against supplied project instructions, with task scope and quality expectations agreed before work begins.",
  },
  {
    id: "video-annotation",
    number: "02",
    title: "Video Annotation",
    summary: "Frame-based video labelling and annotation support for structured visual datasets.",
    detail: "Frame-level annotation workflows are scoped to your data, guidelines and requested outputs.",
  },
  {
    id: "bounding-box-annotation",
    number: "03",
    title: "Bounding-Box Annotation",
    summary: "Object localisation and bounding-box labelling according to supplied project instructions.",
    detail: "Bounding boxes are prepared to the definitions and review criteria agreed for each project.",
  },
  {
    id: "annotation-qc",
    number: "04",
    title: "Annotation Quality Control",
    summary: "Review and quality checks to identify inconsistencies and improve annotation reliability.",
    detail: "A dedicated QC professional reviews completed work against the project guidelines and agreed checks.",
  },
  {
    id: "image-video-data-labelling",
    number: "05",
    title: "Image & Video Data Labelling",
    summary: "Structured visual data labelling across image and video tasks according to supplied specifications.",
    detail: "Labelling instructions and review criteria are agreed before each engagement.",
  },
];

const secondaryServices = [
  {
    number: "08",
    title: "Medical Transcription",
    description: "Experienced medical transcription professionals and independent quality review for general medical documentation workflows.",
    href: "/medical-transcription",
  },
  {
    number: "09",
    title: "US Property Title Search",
    description: "Dedicated property record research, structured documentation and quality review support for US mortgage operations.",
    href: "/us-property-title-search",
  },
  {
    number: "10",
    title: "Digital Growth",
    description: "Digital growth services remain available as a secondary FERRAX capability.",
    href: "/digital-growth",
  },
  {
    number: "11",
    title: "Technology",
    description: "Technology partnerships and software support, scoped to the needs of each engagement.",
    href: "/technology",
  },
  {
    number: "12",
    title: "Automation",
    description: "CRM and workflow automation support for business operations.",
    href: "/services/crm-automation",
  },
];

export default function Home() {
  return (
    <main className="motion-page home-page">
      <section className="hero shell home-hero" id="top">
        <div className="hero-copy">
          <p className="eyebrow"><span className="pulse" /> FERRAX / AI Data Services</p>
          <h1>AI Data Services Built for <em>Reliable Data Operations</em></h1>
          <p className="lede">FERRAX supports AI companies, data providers and technology teams with image annotation, video annotation, bounding-box labelling and quality-focused annotation operations.</p>
          <div className="hero-actions">
            <Link className="button" href="/services/ai-data-services#pilot-form">Discuss an AI Data Project <i aria-hidden="true">-&gt;</i></Link>
            <Link className="text-link" href="/services/ai-data-services">Explore our AI data services <i aria-hidden="true">-&gt;</i></Link>
          </div>
          <div className="hero-trust-row" aria-label="AI annotation delivery summary">
            <div><strong>3</strong><span>Annotation workers</span></div>
            <div><strong>1</strong><span>Dedicated QC professional</span></div>
            <div><strong>Pilot</strong><span>Scoped before delivery</span></div>
          </div>
        </div>

        <div className="hero-visual data-hero-visual">
          <div className="hero-video-frame">
            <HeroVideo />
            <div className="hero-video-shade" aria-hidden="true" />
            <div className="hero-video-topline" aria-hidden="true">
              <span>FERRAX / VISUAL DATA</span>
              <span className="hero-video-live"><i /> MOTION PREVIEW</span>
            </div>
            <div className="hero-video-caption" aria-hidden="true">
              <span>AI DATA SERVICES</span>
              <strong>Image &amp; Video Annotation</strong>
              <small>Structured labelling · Quality review</small>
            </div>
          </div>
        </div>
      </section>

      <section className="section home-overview" id="ai-data-services" aria-labelledby="home-ai-title">
        <div className="shell">
          <div className="section-heading">
            <p className="eyebrow">02 / Primary business</p>
            <h2 id="home-ai-title">AI Data Services</h2>
            <p>Image and video annotation operations supported by a dedicated three-person annotation team and one QC professional. Project scope and available capacity are confirmed before work begins.</p>
          </div>
          <div className="home-annotation-grid">
            {annotationServices.map((service) => (
              <article className="home-annotation-card" key={service.id}>
                <span>{service.number} / SERVICE</span>
                <h3>{service.title}</h3>
                <p>{service.summary}</p>
                <Link href={`/services/ai-data-services#${service.id}`}>Service details <i aria-hidden="true">-&gt;</i></Link>
              </article>
            ))}
          </div>
          <Link className="text-link home-overview-link" href="/services/ai-data-services">Explore all AI Data Services <i aria-hidden="true">-&gt;</i></Link>
        </div>
      </section>

      {annotationServices.map((service, index) => (
        <section className={`home-service-detail${index % 2 === 1 ? " home-service-detail-alt" : ""}`} id={`home-${service.id}`} key={`detail-${service.id}`}>
          <div className="shell home-service-detail-inner">
            <span className="home-service-number">{service.number} / AI DATA SERVICES</span>
            <div>
              <h2>{service.title}</h2>
              <p>{service.detail}</p>
              <Link href={`/services/ai-data-services#${service.id}`}>Explore {service.title.toLowerCase()} <i aria-hidden="true">-&gt;</i></Link>
            </div>
          </div>
        </section>
      ))}

      <section className="section home-why" id="why-ferrax">
        <div className="shell">
          <div className="section-heading">
            <p className="eyebrow">07 / Why FERRAX</p>
            <h2>Focused delivery, <em>clear expectations.</em></h2>
            <p>We keep scope, workflow and available team capacity visible from the first project conversation.</p>
          </div>
          <div className="home-why-grid">
            {[
              ["Dedicated annotation delivery team", "Three annotation workers are currently assigned to annotation delivery."],
              ["Dedicated QC support", "One QC professional supports review against agreed project guidelines."],
              ["Structured annotation workflow", "Task instructions, sample data, scope and review criteria are discussed before delivery."],
              ["Accuracy and consistency focus", "Quality checks are shaped around the supplied guidelines; outcomes are not assumed in advance."],
              ["Paid pilot discussions", "A paid pilot can be scoped before considering a longer-term engagement."],
            ].map(([title, copy], index) => (
              <article className="home-why-card" key={title}>
                <span>{String(index + 1).padStart(2, "0")}</span>
                <h3>{title}</h3>
                <p>{copy}</p>
              </article>
            ))}
          </div>
        </div>
      </section>

      <section className="section home-pilot" id="paid-pilot">
        <div className="shell home-pilot-inner">
          <div>
            <p className="eyebrow">08 / A practical first step</p>
            <h2>Start with a <em>Defined AI Data Pilot.</em></h2>
            <p>Discuss your annotation requirements, sample data, labelling guidelines and quality expectations. FERRAX can review the project scope and propose an appropriate pilot engagement.</p>
          </div>
          <Link className="button" href="/services/ai-data-services#pilot-form">Discuss a Paid AI Data Pilot <i aria-hidden="true">-&gt;</i></Link>
        </div>
      </section>

      <section className="section home-event" id="event-operations">
        <div className="shell home-event-inner">
          <div>
            <p className="eyebrow">09 / Secondary service</p>
            <h2>Event Promotion &amp; Distribution Operations</h2>
            <p>Operational support for event research, listing submissions, verification and calendar updates—delivered by a separate dedicated five-member event operations team.</p>
          </div>
          <Link className="button" href="/services/event-promotion-distribution">Explore Event Operations <i aria-hidden="true">-&gt;</i></Link>
        </div>
      </section>

      {secondaryServices.map((service) => (
        <section className="home-secondary-service" id={service.title.toLowerCase().replaceAll(" ", "-")} key={service.title}>
          <div className="shell home-secondary-inner">
            <span>{service.number} / SECONDARY CAPABILITY</span>
            <div><h2>{service.title}</h2><p>{service.description}</p></div>
            <Link href={service.href}>Explore {service.title} <i aria-hidden="true">-&gt;</i></Link>
          </div>
        </section>
      ))}

      <section className="section home-contact" id="contact">
        <div className="shell home-contact-inner">
          <div>
            <p className="eyebrow">13 / Contact</p>
            <h2>Discuss your <em>project requirements.</em></h2>
            <p>Tell us about the work you need support with. AI data projects and event operations are handled through separate service enquiries.</p>
          </div>
          <div className="home-contact-actions">
            <Link className="button" href="/contact">Contact FERRAX <i aria-hidden="true">-&gt;</i></Link>
            <a className="text-link" href="mailto:parthikrishna@ferrax.in">parthikrishna@ferrax.in</a>
          </div>
        </div>
      </section>

      <SiteFooter />
    </main>
  );
}
