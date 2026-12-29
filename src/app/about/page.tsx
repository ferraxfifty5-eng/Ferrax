import Link from "next/link";
import type { Metadata } from "next";
import { InnerPage } from "@/components/inner-page";

export const metadata: Metadata = {
  title: { absolute: "About FERRAX | AI Data Services & Outsourcing Partner" },
  description: "Discover FERRAX, an AI data services and specialized outsourcing partner providing annotation, medical transcription and US property title search operations.",
  alternates: { canonical: "/about" },
  openGraph: {
    title: "About FERRAX | AI Data Services & Outsourcing Partner",
    description: "Discover FERRAX, an AI data services and specialized outsourcing partner providing annotation, medical transcription and US property title search operations.",
    url: "/about",
    type: "website",
  },
  twitter: {
    card: "summary",
    title: "About FERRAX | AI Data Services & Outsourcing Partner",
    description: "AI data annotation and specialized outsourcing operations supported by defined teams and quality review.",
  },
};

const coreBusinesses = [
  {
    number: "01",
    title: "AI Data Services",
    description: "AI Data Services are the primary business focus of FERRAX.",
    items: ["Image Annotation", "Video Annotation", "Bounding-Box Annotation", "Image and Video Data Labelling", "Annotation Quality Control"],
    team: "3 Annotation Workers + 1 Dedicated QC Professional",
  },
  {
    number: "02",
    title: "Medical Transcription Services",
    description: "Support for general medical documentation workflows with a separate quality process.",
    items: ["English Medical Audio Transcription", "General Medical Transcription", "Clinical Notes Transcription", "Medical Report Transcription", "Proofreading", "Independent Quality Review"],
    team: "5+ Available Team Members with a Separate QC Process",
  },
  {
    number: "03",
    title: "US Property Title Search Operations",
    description: "Property-record research and structured documentation support for US mortgage and title service organizations.",
    items: ["Property Ownership Record Research", "Historical Property Record Review", "Property Information Extraction", "Documentation and Data Processing", "Quality Control"],
    team: "2 Title Search Associates + 1 Team Lead + 1 QC Professional",
  },
];

const principles = [
  ["Transparent Capabilities", "We communicate our actual experience, team structure and operational readiness."],
  ["Defined Workflows", "Every engagement begins with agreed requirements and project instructions."],
  ["Quality Focus", "Quality review is built into appropriate delivery workflows."],
  ["Accountable Execution", "We establish responsibilities and communication expectations before starting projects."],
  ["Long-Term Collaboration", "We value structured partnerships and consistent operational improvement."],
];

export default function AboutPage() {
  const personSchema = {
    "@context": "https://schema.org",
    "@type": "Person",
    name: "Parthi Krishna",
    jobTitle: "Founder, FERRAX",
    worksFor: { "@type": "Organization", name: "FERRAX", url: "https://www.ferrax.in" },
  };

  return (
    <InnerPage
      eyebrow="ABOUT FERRAX"
      title={<>Building Reliable AI Data and <em>Specialized Outsourcing Operations</em></>}
      intro="FERRAX is an AI Data Services and specialized business operations partner supporting organizations with data annotation, medical transcription, US property title search and structured outsourcing workflows. We combine dedicated teams, defined processes and quality-focused delivery to support business operations and long-term partnerships."
    >
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(personSchema) }} />
      <section className="section about-section about-who">
        <div className="shell about-who-grid">
          <div className="section-heading">
            <p className="eyebrow">Who we are</p>
            <h2>A Focused Partner for <em>Data and Business Operations</em></h2>
          </div>
          <div className="about-body-copy">
            <p>FERRAX works with organizations seeking dependable operational support across AI data services and specialized business processes.</p>
            <p>Our primary focus is AI Data Services, including image annotation, video annotation, bounding-box annotation, image and video data labelling, and independent quality control.</p>
            <p>Alongside AI data operations, we support selected outsourcing requirements through medical transcription and US property title search services.</p>
            <p>Our approach emphasizes transparent capabilities, project-specific workflows, team accountability and quality review.</p>
            <div className="hero-actions">
              <Link className="button" href="/contact">Discuss a Partnership</Link>
              <Link className="text-link" href="/services">Explore Our Services</Link>
            </div>
          </div>
        </div>
      </section>

      <section className="section about-section about-capabilities">
        <div className="shell">
          <div className="section-heading"><p className="eyebrow">Our core business</p><h2>Three Principal <em>Business Areas</em></h2></div>
          <div className="about-capability-grid">
            {coreBusinesses.map((business) => (
              <article className="about-capability" key={business.number}>
                <span>{business.number}</span>
                <h3>{business.title}</h3>
                <p>{business.description}</p>
                <ul className="detail-list">{business.items.map((item) => <li key={item}>{item}</li>)}</ul>
                <p><strong>{business.team}</strong></p>
              </article>
            ))}
          </div>
        </div>
      </section>

      <section className="section about-section ai-about-team">
        <div className="shell ai-team-grid">
          <div><p className="eyebrow">Additional capabilities</p><h2>Additional Business and <em>Technology Operations</em></h2></div>
          <div className="about-body-copy">
            <p>Event Promotion &amp; Distribution Operations</p>
            <p>Digital Growth</p>
            <p>Website and Technology Services</p>
            <p>Workflow Automation</p>
            <p>AI Solutions</p>
          </div>
        </div>
      </section>

      <section className="section about-section">
        <div className="shell">
          <div className="section-heading"><p className="eyebrow">How we work</p><h2>A Structured Approach to <em>Every Engagement</em></h2></div>
          <div className="about-reasons-grid">
            {[["01", "Understand", "Understand the client's business objectives, requirements and expected outcomes."], ["02", "Define", "Establish scope, project instructions, responsibilities and delivery expectations."], ["03", "Allocate", "Assign appropriate team members and operational supervision."], ["04", "Execute", "Carry out the agreed project workflow."], ["05", "Review", "Perform quality checks based on project requirements."], ["06", "Deliver", "Return completed deliverables through the agreed delivery channel."]].map(([number, title, copy]) => (
              <article key={number}><span>{number}</span><h3>{title}</h3><p>{copy}</p></article>
            ))}
          </div>
        </div>
      </section>

      <section className="section about-section about-philosophy">
        <div className="shell about-philosophy-grid">
          <div><p className="eyebrow">Our team</p><h2>People, Accountability and <em>Quality Review</em></h2></div>
          <div className="about-flow">
            <p>FERRAX uses focused team structures for different business operations. Team assignments depend on project requirements, scope and confirmed availability.</p>
            <div className="about-flow-list">
              <span><b>AI</b> 3 Annotation Workers + 1 QC Professional</span>
              <span><b>Medical</b> 5+ Available Team Members with a Separate QC Process</span>
              <span><b>Title</b> 2 Associates + 1 Team Lead + 1 QC Professional</span>
            </div>
          </div>
        </div>
      </section>

      <section className="section about-section about-reasons">
        <div className="shell">
          <div className="section-heading"><p className="eyebrow">Operating principles</p><h2>What <em>Guides Our Work</em></h2></div>
          <div className="about-reasons-grid">
            {principles.map(([title, copy], index) => <article key={title}><span>{String(index + 1).padStart(2, "0")}</span><h3>{title}</h3><p>{copy}</p></article>)}
          </div>
        </div>
      </section>

      <section className="section about-section about-purpose">
        <div className="shell about-purpose-grid">
          <article>
            <p className="eyebrow">Our business structure</p>
            <h2>A Clear Business and <em>Delivery Structure</em></h2>
            <p>FERRAX is the customer-facing operating brand for services delivered under TheDark8 Tech, a registered partnership firm in India.</p>
            <p>TheDark8 Tech serves as the registered billing entity for applicable business engagements.</p>
          </article>
          <article>
            <p className="eyebrow">Partnership opportunities</p>
            <h2>Let&apos;s Build a Reliable <em>Working Partnership</em></h2>
            <p>FERRAX welcomes discussions with AI data companies, computer vision companies, AI technology providers, healthcare BPO organizations, medical transcription companies, US mortgage BPOs, property title service providers and international outsourcing partners.</p>
          </article>
        </div>
      </section>

      <section className="section shell about-founder">
        <div className="about-founder-kicker"><span>FERRAX / PEOPLE</span><span>01 — 01</span></div>
        <div className="about-founder-grid">
          <div className="about-founder-profile">
            <p className="eyebrow"><span className="pulse" /> Meet the founder</p>
            <h2 className="about-founder-name">Parthi <em>Krishna</em></h2>
            <p className="about-founder-role">Founder, FERRAX</p>
          </div>
          <div>
            <p>Parthi Krishna leads FERRAX&apos;s business development, service positioning and partnership initiatives, with a focus on building structured AI data and specialized outsourcing operations.</p>
          </div>
        </div>
      </section>

      <section className="about-end-band">
        <div className="shell">
          <p className="eyebrow">FERRAX / AI data and operations</p>
          <h2>Looking for a Dedicated <em>Business Operations Partner?</em></h2>
          <p>Discuss your requirements with FERRAX and explore an appropriate project scope, delivery approach and partnership model.</p>
          <Link className="button" href="/contact">Discuss Your Project</Link>
          <Link className="text-link" href="/services">Explore Our Services</Link>
        </div>
      </section>
    </InnerPage>
  );
}
