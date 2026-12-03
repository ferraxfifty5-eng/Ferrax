import { SiteFooter } from "@/components/inner-page";
import { TrackedLink } from "@/components/tracked-link";
import { featuredClients } from "@/lib/content";

import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Human-Verified Data and Quality-Driven AI Delivery | FERRAX",
  description: "Image annotation, video annotation and quality assurance teams supporting AI companies, machine learning teams and data providers with reliable data operations.",
  alternates: { canonical: "/" },
  openGraph: {
    title: "Human-Verified Data. Quality-Driven AI Delivery. | FERRAX",
    description: "Image annotation, video annotation and quality assurance teams supporting AI companies, machine learning teams and data providers.",
    url: "/",
    type: "website",
  },
  twitter: {
    card: "summary",
    title: "Human-Verified Data. Quality-Driven AI Delivery. | FERRAX",
    description: "Image annotation, video annotation and quality assurance teams supporting AI companies, machine learning teams and data providers.",
  },
};

const services = [
  ["01", "AI Data Annotation", "Human-reviewed image and video annotation for AI and machine-learning teams.", "/ai-data-services"],
  ["02", "Image and Video Annotation", "Visual data labelling scoped to your guidelines and sample data.", "/ai-data-services#image-annotation"],
  ["03", "Quality Assurance", "Guideline compliance, error identification and consistency review.", "/ai-data-services#quality-assurance"],
  ["04", "AI Training Data", "Structured preparation and managed annotation workflows.", "/ai-data-services#training-data"],
  ["05", "Technology Partnerships", "Software, SaaS, API integration and business automation.", "/technology"],
  ["06", "Digital Growth and Automation", "Digital marketing, SEO, websites, CRM and workflow automation.", "/digital-growth"],
];
const secondaryServices = [
  ["Digital marketing", "/services/digital-marketing"],
  ["Performance marketing", "/services/performance-marketing"],
  ["SEO and organic growth", "/services/seo"],
  ["Web and e-commerce", "/services/web-development"],
  ["CRM and automation", "/services/crm-automation"],
];
const journey = ["Traffic", "Content", "Advertising", "Website", "Lead capture", "CRM", "Automation", "Sales", "Retention", "Analytics"];
const process = ["Understand your market, customer and commercial context.", "Find the gaps between attention and action.", "Turn insight into a practical growth roadmap.", "Create the assets, infrastructure and flows.", "Activate the channels that fit the plan.", "Learn from the signal and improve what matters.", "Scale the parts of the system that create measurable value."];
const industries = [
  ["Real estate", "Property marketing systems and qualified enquiry flows."],
  ["Manufacturing", "B2B acquisition built around technical products and RFQs."],
  ["Healthcare", "Local visibility and clearer patient acquisition journeys."],
  ["Education", "Admission funnels designed for useful, qualified enquiries."],
  ["Retail", "E-commerce, local acquisition and customer retention systems."],
  ["Hospitality", "Direct booking, local discovery and digital acquisition."],
];
const faqs = [
  { q: "How does an AI data project start?", a: "Share your task requirements, sample data and guidelines. We will discuss feasibility, pilot scope, pricing and timeline before work begins." },
  { q: "Is the pilot free?", a: "No. FERRAX scopes paid pilots with agreed deliverables, pricing and timing before annotation starts." },
  { q: "What is the current delivery team?", a: "The current structure is three annotation contributors and one quality-control member. Capacity and fit are confirmed against each project." },
  { q: "Can a pilot lead to ongoing delivery?", a: "Potentially. After reviewing the pilot results, both sides can discuss ongoing scope, quality expectations and available capacity." },
];
const systemPillars = [
  { title: "Acquisition systems", copy: "Intent-driven acquisition built for qualified demand, not vanity traffic." },
  { title: "Creative direction", copy: "Narratives and offers designed to feel premium, coherent and impossible to ignore." },
  { title: "Conversion infrastructure", copy: "Pages, follow-up logic and automation that move leads into predictable revenue motion." },
];

export default function Home() {
  return <main className="motion-page home-page">
    <section className="hero shell home-hero" id="top">
      <div className="hero-copy">
        <p className="eyebrow"><span className="pulse" /> Digital growth / Technology / Automation</p>
        <h1>Human-Verified Data.<br /><em>Quality-Driven AI Delivery.</em></h1>
        <p className="lede">Image annotation, video annotation and quality assurance teams supporting AI companies, machine learning teams and data providers with reliable data operations.</p>
        <div className="hero-actions">
          <TrackedLink className="button" href="/ai-data-services#pilot-form" location="hero_primary" page="home">Request a Paid Pilot <i>-&gt;</i></TrackedLink>
          <TrackedLink className="text-link" href="/ai-data-services" location="hero_secondary" page="home">Explore AI Data Services <i>-&gt;</i></TrackedLink>
        </div>
      </div>

      <div className="hero-visual data-hero-visual" aria-label="FERRAX AI data annotation and quality assurance workflow">
        <div className="visual-noise" /><div className="visual-grid" aria-hidden="true" /><div className="visual-scan" /><div className="visual-sweep" aria-hidden="true" />
        <div className="visual-header"><span>FERRAX / DATA OPERATIONS</span><span>PILOT-FIRST</span></div>
        <div className="data-visual-orbit" aria-hidden="true"><span /><span /><span /></div>
        <div className="data-visual-core"><small>HUMAN</small><strong>VERIFIED</strong><span>Guideline-led delivery</span></div>
        <div className="data-node data-node-top">ANNOTATE <b>01</b></div>
        <div className="data-node data-node-right">REVIEW <b>02</b></div>
        <div className="data-node data-node-bottom">DELIVER <b>03</b></div>
        <div className="data-node data-node-left">GUIDELINES <b>00</b></div>
        <div className="visual-footer"><span>Quality process</span><strong>Scoped to your project</strong></div>
      </div>
    </section>
    <section className="signal-band"><div className="shell signal-inner"><span>Pilot-first delivery.</span><strong>Quality-led data operations.</strong><span>FERRAX / AI DATA</span></div></section>
    <section className="marquee-shell"><div className="marquee-track">{["Image annotation", "Video annotation", "Quality assurance", "Training data", "Guideline-led QC", "Managed workflows"].concat(["Image annotation", "Video annotation", "Quality assurance", "Training data", "Guideline-led QC", "Managed workflows"]).map((item, index) => <span key={`${item}-${index}`}>{item}</span>)}</div></section>
    <section className="section shell" id="system"><div className="section-heading"><p className="eyebrow">01 / The connected advantage</p><h2>One partner for your <em>digital ecosystem.</em></h2><p>Your website should not operate separately from your marketing. Your leads should not disappear after submitting a form. We connect the journey from first impression to repeat business.</p></div><div className="pillars-grid">{systemPillars.map((pillar, index) => <article className="pillar-card" key={pillar.title}><span>0{index + 1}</span><h3>{pillar.title}</h3><p>{pillar.copy}</p></article>)}</div><div className="journey">{journey.map((item, index) => <div className="journey-step" key={item}><span>{String(index + 1).padStart(2, "0")}</span><strong>{item}</strong>{index < journey.length - 1 && <b>-&gt;</b>}</div>)}</div></section>
    <section className="section section-dark home-capabilities" id="services"><div className="shell"><div className="section-heading split"><div><p className="eyebrow">02 / AI data services</p><h2>Reliable data operations for <em>AI delivery.</em></h2></div><p>Start with a defined pilot. Align on guidelines, scope and quality review before discussing ongoing delivery.</p></div><div className="service-grid">{services.map(([number, title, copy, href], index) => <article className={`service-card${index === 0 ? " service-card-featured" : ""}`} key={number}><span>{number}</span><h3>{title}</h3><p>{copy}</p><a href={href}>Explore <i>-&gt;</i></a></article>)}</div><div className="secondary-capabilities"><p className="eyebrow">Other FERRAX capabilities</p><div>{secondaryServices.map(([title, href]) => <a href={href} key={title}>{title}<i>-&gt;</i></a>)}</div></div></div></section>
    <section className="section shell" id="process"><div className="section-heading"><p className="eyebrow">03 / How we work</p><h2>Clear thinking. <em>Useful momentum.</em></h2></div><div className="process-grid">{["Discover", "Diagnose", "Strategize", "Build", "Launch", "Optimize", "Scale"].map((step, index) => <div className="process-step" key={step}><span>{String(index + 1).padStart(2, "0")}</span><h3>{step}</h3><p>{process[index]}</p></div>)}</div></section>
    <section className="section section-dark" id="industries"><div className="shell"><div className="section-heading split"><div><p className="eyebrow">04 / Industry context</p><h2>Built around how <em>businesses buy.</em></h2></div><p>Useful growth systems respect the decision cycle, language and constraints of each market.</p></div><div className="service-grid industry-home-grid">{industries.map(([name, copy], index) => <article className="service-card" key={name}><span>{String(index + 1).padStart(2, "0")}</span><h3>{name}</h3><p>{copy}</p><a href={`/industries/${name.toLowerCase().replaceAll(" ", "-")}`}>Explore <i>-&gt;</i></a></article>)}</div></div></section>
    <section className="section proof-section"><div className="shell proof-grid"><div><p className="eyebrow">05 / Selected work</p><h2>Built with <em>real businesses.</em></h2><p>Meet a featured client. Detailed case studies and verified outcomes are shared only when approved.</p></div><div className="proof-preview">{featuredClients.map((client) => <article className="proof-card" key={client.name}><span>FEATURED CLIENT / {client.industry.toUpperCase()}</span><h3>{client.name}</h3><p>{client.description}</p><a href={client.website} target="_blank" rel="noopener noreferrer">Visit website <i>-&gt;</i></a></article>)}</div></div></section>
    <section className="section shell faq-section"><div className="section-heading"><p className="eyebrow">05 / FAQs</p><h2>Questions before starting an annotation project.</h2></div><div className="faq-grid">{faqs.map((item) => <article className="faq-item" key={item.q}><h3>{item.q}</h3><p>{item.a}</p></article>)}</div></section>
    <section className="cta shell" id="contact"><div><p className="eyebrow">Start with clarity</p><h2>Ready to scope your <em>data project?</em></h2><p>Share your task guidelines, sample data and expected volume. We will discuss a practical paid-pilot scope.</p></div><div className="cta-actions"><TrackedLink className="button" href="/ai-data-services#pilot-form" location="footer_pilot" page="home">Request a Paid Pilot <i>-&gt;</i></TrackedLink><TrackedLink className="text-link" href="/contact" location="business_enquiry" page="home">Contact FERRAX <i>-&gt;</i></TrackedLink></div></section>
    <SiteFooter />
  </main>;
}
