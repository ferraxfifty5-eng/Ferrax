import type { Metadata } from "next";
import { AnalyticsProvider } from "@/components/analytics-provider";
import { CookieConsent } from "@/components/cookie-consent";
import { SiteNav } from "@/components/inner-page";
import "./globals.css";

const siteUrl = process.env.NEXT_PUBLIC_SITE_URL ?? "https://www.ferrax.in";

export const metadata: Metadata = {
  title: {
    default: "Digital Growth, Technology & Automation",
    template: "%s | FERRAX",
  },
  description:
    "FERRAX delivers AI data annotation, quality assurance, technology partnerships, digital growth and business automation.",
  metadataBase: new URL(siteUrl),
  openGraph: {
    title: "FERRAX",
    description: "AI data annotation, quality assurance, technology and digital growth.",
    url: siteUrl,
    siteName: "FERRAX",
    type: "website",
  },
  twitter: {
    card: "summary",
    title: "FERRAX",
    description: "AI data annotation, quality assurance, technology and digital growth.",
  },
  icons: {
    icon: [{ url: "/favicon.ico", type: "image/x-icon", sizes: "any" }],
    apple: [{ url: "/Fav icon.png?v=5", type: "image/png", sizes: "180x180" }],
  },
  other: {
    "application-name": "FERRAX",
  },
};

const organizationSchema = {
  "@context": "https://schema.org",
  "@type": "Organization",
  name: "FERRAX",
  url: siteUrl,
  description: "AI data annotation, quality assurance, technology and digital growth services.",
  areaServed: ["United States", "United Kingdom", "United Arab Emirates", "Europe", "India"],
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html lang="en" data-scroll-behavior="smooth">
      <body>
        <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(organizationSchema) }} />
        <AnalyticsProvider />
        <CookieConsent />
        <SiteNav />
        {children}
      </body>
    </html>
  );
}
