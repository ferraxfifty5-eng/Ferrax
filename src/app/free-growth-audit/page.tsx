import { InnerPage } from "@/components/inner-page";
import { Form } from "@/components/contact-form";
import { createPageMetadata } from "@/lib/seo";

export const metadata = createPageMetadata(
  "Digital Growth Audit Enquiry",
  "Share your business context with FERRAX to frame a useful first conversation about digital growth, technology and automation.",
  "/free-growth-audit",
);

export default function AuditPage() { return <InnerPage eyebrow="Free growth audit / Find the signal" title={<>See where your digital system can <em>work harder.</em></>} intro="Share a little context and we will use it to frame a useful first conversation. No automated score is claimed until a real methodology exists."><Form audit /></InnerPage>; }
