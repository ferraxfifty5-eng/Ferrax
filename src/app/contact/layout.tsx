import type { Metadata } from "next";
import type { ReactNode } from "react";

export const metadata: Metadata = {
  title: "Business and Project Enquiries",
  description: "Contact FERRAX for general business enquiries, technology partnerships, digital growth projects and AI data annotation enquiries.",
  alternates: { canonical: "/contact" },
  openGraph: {
    title: "Contact FERRAX",
    description: "Discuss a technology, digital growth or AI data project with FERRAX.",
    url: "/contact",
    type: "website",
  },
  twitter: { card: "summary", title: "Contact FERRAX", description: "Discuss a technology, digital growth or AI data project with FERRAX." },
};

export default function ContactLayout({ children }: { children: ReactNode }) {
  return children;
}
