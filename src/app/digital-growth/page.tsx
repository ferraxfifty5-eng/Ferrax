import type { Metadata } from "next";
import Link from "next/link";
import { InnerPage } from "@/components/inner-page";

export const metadata: Metadata = {
  title: "Digital Growth & Website Services | FERRAX",
  description: "FERRAX digital growth services include digital marketing, SEO, performance marketing, social media and website development.",
  alternates: { canonical: "/digital-growth" },
  openGraph: {
    title: "Digital Growth Services | FERRAX",
    description: "Digital marketing, SEO, performance marketing, social media and website development.",
    url: "/digital-growth",
    type: "website",
    images: [{ url: "/logo.png", width: 120, height: 120, alt: "FERRAX" }],
  },
  twitter: { card: "summary", title: "Digital Growth Services | FERRAX", description: "Digital marketing, SEO, performance marketing, social media and website development." },
};

const services = [
  ["Digital marketing", "Planning and execution aligned to commercial goals and a clear audience."],
  ["SEO", "Technical foundations, useful content and search discovery shaped around relevant intent."],
  ["Performance marketing", "Paid campaign setup and optimisation with a clear path to qualified enquiries."],
  ["Social media", "Content planning and creative direction that support consistent communication."],
  ["Website development", "Responsive, accessible websites designed to explain the offer and make next steps clear."],
];

export default function DigitalGrowthPage() {
  return (
    <InnerPage eyebrow="Digital Growth / Marketing + search + web" title={<>Digital growth built around <em>the next step.</em></>} intro="FERRAX helps businesses connect discovery, useful content, paid campaigns and websites into a clearer path from attention to enquiry.">
      <section className="section shell">
        <div className="digital-growth-list">
          {services.map(([title, copy], index) => (
            <article key={title}>
              <span>{String(index + 1).padStart(2, "0")}</span>
              <div><h2>{title}</h2><p>{copy}</p></div>
            </article>
          ))}
        </div>
        <div className="technology-cta">
          <div><p className="eyebrow">Growth and technology</p><h2>Need an integrated <em>delivery partner?</em></h2></div>
          <Link className="button" href="/contact">Discuss a project <i aria-hidden="true">-&gt;</i></Link>
        </div>
      </section>
    </InnerPage>
  );
}
