import { InnerPage } from "@/components/inner-page";
import { createPageMetadata } from "@/lib/seo";

export const metadata = createPageMetadata(
  "Delivery Process",
  "Learn how FERRAX scopes, builds, reviews and improves technology, digital growth and AI data projects.",
  "/process",
);
const steps = [["Discover", "Understand business, market, customers and competitors.", "Context and research"], ["Diagnose", "Identify digital, funnel and conversion gaps.", "A focused diagnosis"], ["Strategize", "Create the roadmap that connects the moving parts.", "A practical plan"], ["Build", "Develop the assets, systems and infrastructure required.", "Working foundations"], ["Launch", "Activate the right acquisition channels and workflows.", "Live systems"], ["Optimize", "Measure signal, learn quickly and improve conversion.", "Compounding progress"], ["Scale", "Expand the parts of the system that create measurable business value.", "A stronger operating model"]];
export default function ProcessPage() { return <InnerPage eyebrow="Process / From signal to system" title={<>A process with room for <em>good thinking.</em></>} intro="Every engagement begins with context and ends with a clearly defined scope and an understandable delivery approach."><section className="section shell"><div className="process-detail">{steps.map(([name, copy, output], index) => <article key={name}><span className="process-number">0{index + 1}</span><h2>{name}</h2><p>{copy}</p><small>{output}</small></article>)}</div></section></InnerPage>; }
