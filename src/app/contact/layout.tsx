import type { Metadata } from "next";
import type { ReactNode } from "react";

export const metadata: Metadata = {
  title: "Business and Project Enquiries",
  description: "Contact FERRAX for AI Data Services, event promotion and distribution operations, digital growth, technology, automation or general enquiries.",
  alternates: { canonical: "/contact" },
  openGraph: {
    title: "Contact FERRAX",
    description: "Discuss an AI data or event operations project, or another FERRAX service.",
    url: "/contact",
    type: "website",
  },
  twitter: { card: "summary", title: "Contact FERRAX", description: "Discuss an AI data or event operations project, or another FERRAX service." },
};

export default function ContactLayout({ children }: { children: ReactNode }) {
  return children;
}
