import type { Metadata } from "next";
import Link from "next/link";
import { InnerPage } from "@/components/inner-page";

export const metadata: Metadata = {
  title: "Technology & Automation Services | FERRAX",
  description: "FERRAX technology partnerships for AI development, software and SaaS development, API integration, business automation and CRM implementation.",
  alternates: { canonical: "/technology" },
  openGraph: {
    title: "Technology Partnerships | FERRAX",
    description: "Software, SaaS, API integration, automation and CRM implementation shaped around your business.",
    url: "/technology",
    type: "website",
    images: [{ url: "/logo.png", width: 120, height: 120, alt: "FERRAX" }],
  },
  twitter: { card: "summary", title: "Technology Partnerships | FERRAX", description: "Software, SaaS, API integration, automation and CRM implementation.", images: ["/logo.png"] },
};

const capabilities = [
  ["AI development partnerships", "Practical AI features and workflow automation, scoped to available data, tools and review requirements."],
  ["Software development", "Purpose-built web software and internal tools aligned to operational needs."],
  ["SaaS development", "Product planning, application development and integration support for SaaS teams."],
  ["API integration", "Connect existing systems and services with clearly defined data flows."],
  ["Business automation", "Map repetitive tasks and automate suitable handoffs with human oversight where needed."],
  ["CRM implementation", "Configure lead capture, routing, follow-up and reporting around the sales process."],
];

export default function TechnologyPage() {
  return (
    <InnerPage eyebrow="Technology / Software + integration + automation" title={<>Technology that fits the <em>way you work.</em></>} intro="FERRAX supports AI development partnerships, software delivery and business systems with practical scope, clear communication and a defined handoff.">
      <section className="section shell">
        <div className="technology-grid">
          {capabilities.map(([title, copy], index) => (
            <article className="technology-card" key={title}>
              <span>{String(index + 1).padStart(2, "0")} / CAPABILITY</span>
              <h2>{title}</h2>
              <p>{copy}</p>
            </article>
          ))}
        </div>
        <div className="technology-cta">
          <div><p className="eyebrow">Talk through a project</p><h2>Start with the problem, then agree on <em>scope.</em></h2></div>
          <Link className="button" href="/contact">Discuss a partnership <i aria-hidden="true">-&gt;</i></Link>
        </div>
      </section>
    </InnerPage>
  );
}
