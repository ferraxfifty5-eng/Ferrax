import type { Metadata } from "next";
import AiDataServicesPage from "@/app/ai-data-services/page";

export const metadata: Metadata = {
  title: "AI Data Services | Image & Video Annotation",
  description: "FERRAX provides image annotation services, video annotation services, bounding-box labelling and data annotation quality control for AI teams and data providers.",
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
