import type { Metadata } from "next";
import Link from "next/link";
import { InnerPage } from "@/components/inner-page";
import { Form } from "@/components/contact-form";
import { whatsappUrl } from "@/lib/contact";

export const metadata: Metadata = {
  title: { absolute: "Contact FERRAX | AI Data & Outsourcing Partnerships" },
  description: "Contact FERRAX to discuss AI data annotation, medical transcription, US property title search and specialized outsourcing partnerships.",
  alternates: { canonical: "/contact" },
  openGraph: {
    title: "Contact FERRAX",
    description: "Discuss an AI data, event operations, technology or digital growth project with FERRAX.",
    url: "/contact",
    type: "website",
  },
  twitter: { card: "summary", title: "Contact FERRAX", description: "Discuss an AI data, event operations, technology or digital growth project with FERRAX." },
};

const serviceCategories = [
  "AI Data Services",
  "Digital Marketing",
  "B2B Lead Generation",
  "Branding & Creative",
  "Website Development",
  "E-commerce",
  "Technology Solutions",
  "Business Process Automation",
  "Technology Partnerships",
  "Event Promotion & Distribution Operations",
  "Medical Transcription",
  "US Property Title Search",
  "Other Enquiries",
];

export default async function ContactPage({
  searchParams,
}: {
  searchParams: Promise<{ service?: string | string[] }>;
}) {
  const { service } = await searchParams;
  const requestedService = Array.isArray(service) ? service[0] : service;
  const initialService = requestedService && serviceCategories.includes(requestedService) ? requestedService : "AI Data Services";

  return (
    <InnerPage
      eyebrow="Contact / Start a conversation"
      title={<>Let’s talk about <em>your next project.</em></>}
      intro="AI Data Services is the default enquiry category. Choose a separate event operations, digital growth, technology or automation path where relevant."
    >
      <section className="shell contact-project-link">
        <p>Planning an AI data project?</p>
        <Link className="text-link" href="/services/ai-data-services#pilot-form">Discuss an AI Data Project <i aria-hidden="true">-&gt;</i></Link>
        <Link className="text-link" href="/medical-transcription">Medical Transcription <i aria-hidden="true">-&gt;</i></Link>
        <Link className="text-link" href="/us-property-title-search">US Property Title Search <i aria-hidden="true">-&gt;</i></Link>
        <Link className="text-link" href="/services/event-promotion-distribution">Event Promotion &amp; Distribution Operations <i aria-hidden="true">-&gt;</i></Link>
        <a className="text-link" href={whatsappUrl} rel="noopener noreferrer" target="_blank">WhatsApp FERRAX: +91 73585 60943 <i aria-hidden="true">-&gt;</i></a>
      </section>
      <Form title="Contact enquiry" initialService={initialService} />
    </InnerPage>
  );
}
