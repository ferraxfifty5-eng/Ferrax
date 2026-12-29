import { InnerPage } from "@/components/inner-page";
import { createPageMetadata } from "@/lib/seo";

export const metadata = createPageMetadata(
  "Our Delivery Process | AI Data Operations",
  "Explore the FERRAX delivery approach covering project discovery, annotation guidelines, pilot execution, quality review and structured delivery.",
  "/process",
);
const steps = [["Understand", "Understand the client's business objectives, requirements and expected outcomes.", "A shared understanding"], ["Define", "Establish scope, project instructions, responsibilities and delivery expectations.", "Agreed requirements"], ["Allocate", "Assign appropriate team members and operational supervision.", "Confirmed delivery team"], ["Execute", "Carry out the agreed project workflow.", "Structured work delivery"], ["Review", "Perform quality checks based on project requirements.", "Quality-controlled output"], ["Deliver", "Return completed deliverables through the agreed delivery channel.", "Approved handoff"]];
export default function ProcessPage() { return <InnerPage eyebrow="Process / Structured project delivery" title={<>A structured approach to <em>every engagement.</em></>} intro="Every engagement begins with project requirements and ends with a clearly agreed delivery process. Workflows are adapted to the service and project rather than applied identically across every engagement."><section className="section shell"><div className="process-detail">{steps.map(([name, copy, output], index) => <article key={name}><span className="process-number">0{index + 1}</span><h2>{name}</h2><p>{copy}</p><small>{output}</small></article>)}</div></section></InnerPage>; }
