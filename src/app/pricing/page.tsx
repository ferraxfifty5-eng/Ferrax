import { InnerPage } from "@/components/inner-page";
import { createPageMetadata } from "@/lib/seo";

export const metadata = createPageMetadata(
  "FERRAX Pricing | Project-Based Service Engagements",
  "Discuss project-based AI data annotation, outsourcing and digital service requirements with FERRAX. Pricing depends on scope, volume and delivery needs.",
  "/pricing",
);

const plans: Array<[string, string, string, string[]]> = [
  ["Foundation", "Starting from INR 20,000/month", "For businesses building their digital foundation.", ["Digital strategy", "Competitor analysis", "Google Business optimization", "Social media", "12 posts", "4 Reels", "Basic local SEO", "Analytics", "Monthly reporting"]],
  ["Growth", "Starting from INR 40,000/month", "For businesses connecting acquisition to conversion.", ["Strategy", "Social media", "SEO", "Google Ads management", "Meta Ads management", "Landing page", "Lead-generation funnel", "WhatsApp integration", "CRM setup", "Lead tracking", "Remarketing", "Conversion tracking", "Monthly strategy review"]],
  ["Scale", "Starting from INR 75,000/month", "For larger clients building operational leverage.", ["Full-funnel strategy", "Advanced SEO", "Paid acquisition", "Social", "CRM", "WhatsApp automation", "Email automation", "Lead qualification", "Remarketing", "CRO", "Analytics", "Weekly optimization", "Strategic reporting"]],
];

export default function PricingPage() {
  return (
    <InnerPage
      eyebrow="Pricing / Indicative scope"
      title={
        <>
          Choose the level of <em>momentum.</em>
        </>
      }
      intro="Pricing is shaped around goals, scope, channels and technology requirements. These starting points make the conversation easier."
    >
      <section className="section shell pricing-section">
        <div className="pricing-grid">
          {plans.map(([name, price, copy, items], index) => (
            <article className={`price-card${index === 1 ? " price-card-featured" : ""}`} key={name}>
              {index === 1 && <span className="featured-label">Popular choice</span>}
              <div className="price-card-header">
                <p className="eyebrow">{name}</p>
                <h2>{price}</h2>
                <p className="price-copy">{copy}</p>
              </div>
              <ul>
                {items.map((item) => (
                  <li key={item}>{item}</li>
                ))}
              </ul>
              <a className="button price-button" href="/contact">
                Discuss scope <i>-&gt;</i>
              </a>
            </article>
          ))}
        </div>
        <p className="fine-print">
          Pricing is indicative. Final pricing depends on business goals, scope, channels, advertising requirements and technology requirements. Advertising spend is charged separately.
        </p>
      </section>
    </InnerPage>
  );
}
