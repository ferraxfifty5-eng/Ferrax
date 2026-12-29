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
    team: "Annotation execution with separate quality-control review",
  },
  {
    number: "02",
    title: "Medical Transcription Services",
    description: "Support for general medical documentation workflows with a separate quality process.",
    items: ["English Medical Audio Transcription", "General Medical Transcription", "Clinical Notes Transcription", "Medical Report Transcription", "Proofreading", "Independent Quality Review"],
    team: "Specialized medical transcription team with 13+ years of experience and separate quality-control review",
  },
  {
    number: "03",
    title: "US Property Title Search Operations",
    description: "Property-record research and structured documentation support for US mortgage and title service organizations.",
    items: ["Property Ownership Record Research", "Historical Property Record Review", "Property Information Extraction", "Documentation and Data Processing", "Quality Control"],
    team: "Dedicated project execution, supervision and quality review",
  },
];

const principles = [
  ["Transparent Capabilities", "We communicate our actual experience, team structure and operational readiness."],
  ["Defined Workflows", "Every engagement begins with agreed requirements and project instructions."],
  ["Quality Focus", "Quality review is built into appropriate delivery workflows."],
  ["Accountable Execution", "We establish responsibilities and communication expectations before starting projects."],
  ["Long-Term Collaboration", "We value structured partnerships and consistent operational improvement."],
];

const additionalServiceCategories = [
  ["02", "Digital Marketing", "Strategy, SEO, social media, performance marketing and digital campaign management."],
  ["03", "B2B Lead Generation", "Prospect research, decision-maker identification, qualification and appointment-setting support."],
  ["04", "Branding & Creative", "Brand identity, logo and graphic design, marketing collateral and business presentations."],
  ["05", "Website Development", "Responsive website design, implementation, maintenance, landing pages and SEO foundations."],
  ["06", "E-commerce Solutions", "Store development, catalogue structure, setup and e-commerce improvements."],
  ["07", "Technology Solutions", "AI, custom software partnerships, CRM, API integrations, SaaS and web applications."],
  ["08", "Business Process Automation", "Workflow, CRM and repetitive-task automation with API and AI-assisted approaches."],
  ["09", "Technology Partnerships", "AI project, software delivery and enterprise technology collaboration partnerships."],
  ["10", "Event Promotion & Distribution", "Event research, listing submissions, verification, calendar distribution and reporting."],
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
      title={<>Built for clarity. <em>Driven by quality.</em></>}
      intro="FERRAX is an AI Data Services and business solutions brand supporting organizations across data operations, specialized outsourcing, digital growth and technology partnerships. Every engagement begins with clear scope, accountable delivery and a practical quality workflow."
    >
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(personSchema) }} />
      <section className="section about-section about-who">
        <div className="shell about-who-grid">
          <div className="section-heading">
            <p className="eyebrow">Who we are</p>
            <h2>A focused partner for <em>important business operations.</em></h2>
          </div>
          <div className="about-body-copy">
            <p className="about-lead">FERRAX helps organizations turn complex requirements into structured, dependable delivery.</p>
            <p>AI Data Services remain our primary focus, spanning image and video annotation, bounding-box workflows, data labelling and quality control.</p>
            <p>Our broader portfolio includes digital marketing, lead generation, creative services, web and e-commerce development, technology partnerships, automation, event operations, medical transcription and US property record research.</p>
            <p>We work transparently—confirming scope, responsibilities, quality expectations and delivery approach before projects begin.</p>
            <div className="hero-actions">
              <Link className="button" href="/contact">Discuss a Partnership</Link>
              <Link className="text-link" href="/services">Explore Our Services</Link>
            </div>
          </div>
        </div>
        <div className="shell about-intro-points" aria-label="FERRAX operating principles">
          <div><span>01</span><strong>Clear scope</strong><p>Requirements and responsibilities agreed before delivery.</p></div>
          <div><span>02</span><strong>Quality built in</strong><p>Dedicated review workflows aligned to the project.</p></div>
          <div><span>03</span><strong>Practical partnerships</strong><p>Direct communication and scope-led collaboration.</p></div>
        </div>
      </section>

      <section className="section about-section about-capabilities">
        <div className="shell">
          <div className="section-heading"><p className="eyebrow">Our core business</p><h2>Principal <em>Data and Outsourcing Operations</em></h2></div>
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
          <div><p className="eyebrow">Additional capabilities</p><h2>Complete business and <em>technology solutions.</em></h2></div>
          <div className="about-service-directory">
            {additionalServiceCategories.map(([number, title, copy]) => (
              <article key={title}>
                <span>{number}</span>
                <div><h3>{title}</h3><p>{copy}</p></div>
              </article>
            ))}
          </div>
        </div>
      </section>

      <section className="section about-section about-workflow">
        <div className="shell">
          <div className="section-heading"><p className="eyebrow">How we work</p><h2>A structured approach to <em>every engagement.</em></h2></div>
          <div className="about-process-grid">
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
              <span><b>AI</b> Annotation execution with dedicated quality-control review</span>
              <span><b>Medical</b> Specialized transcription team with 13+ years of experience and separate quality-control review</span>
              <span><b>Title</b> Property research, supervision and quality review</span>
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
            <blockquote>Build trust through clear scope, honest capability and consistent delivery.</blockquote>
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
