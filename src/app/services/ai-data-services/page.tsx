import type { Metadata } from "next";
import AiDataServicesPage from "@/app/ai-data-services/page";

export const metadata: Metadata = {
  title: { absolute: "AI Data Services | Image & Video Annotation | FERRAX" },
  description: "FERRAX provides image annotation, video annotation, bounding-box annotation and quality-controlled data labelling for AI companies and data operations partners.",
  alternates: { canonical: "/services/ai-data-services" },
  openGraph: {
    title: "AI Data Services | Image & Video Annotation | FERRAX",
    description: "Image annotation, video annotation, bounding-box labelling and quality-focused annotation operations.",
    url: "/services/ai-data-services",
    type: "website",
  },
  twitter: {
    card: "summary",
    title: "AI Data Services | Image & Video Annotation | FERRAX",
    description: "Image annotation, video annotation, bounding-box labelling and annotation quality control.",
  },
};

export default AiDataServicesPage;
