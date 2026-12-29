import type { Metadata } from "next";
import { AnalyticsProvider } from "@/components/analytics-provider";
import { CookieConsent } from "@/components/cookie-consent";
import { SiteNav } from "@/components/inner-page";
import "./globals.css";

const siteUrl = process.env.NEXT_PUBLIC_SITE_URL ?? "https://www.ferrax.in";

export const metadata: Metadata = {
  title: {
    default: "FERRAX | AI Data Services & Business Solutions",
    template: "%s | FERRAX",
  },
  description:
    "FERRAX provides AI data annotation, digital marketing, B2B lead generation, website development, technology solutions and specialized business operations.",
  metadataBase: new URL(siteUrl),
  robots: {
    index: true,
    follow: true,
    googleBot: {
      index: true,
      follow: true,
      "max-image-preview": "large",
      "max-snippet": -1,
      "max-video-preview": -1,
    },
  },
  openGraph: {
    title: "FERRAX | AI Data Services & Business Solutions",
    description: "FERRAX provides AI data annotation, digital marketing, B2B lead generation, website development, technology solutions and specialized business operations.",
    url: siteUrl,
    siteName: "FERRAX",
    type: "website",
    images: [{ url: "/logo.png", width: 120, height: 120, alt: "FERRAX" }],
  },
  twitter: {
    card: "summary",
    title: "FERRAX AI Data Services",
    description: "Image annotation, video annotation, bounding-box labelling and data annotation quality control.",
    images: ["/logo.png"],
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
  logo: `${siteUrl}/logo.png`,
  description: "FERRAX is an AI Data Services and Business Solutions brand providing specialized data operations and a broader portfolio of digital, technology, business and operational services.",
  areaServed: ["United States", "United Kingdom", "United Arab Emirates", "Europe", "India"],
  email: "parthikrishna@ferrax.in",
  contactPoint: {
    "@type": "ContactPoint",
    contactType: "sales",
    email: "parthikrishna@ferrax.in",
    areaServed: ["United States", "United Kingdom", "United Arab Emirates", "Europe", "India"],
  },
};
const websiteSchema = {
  "@context": "https://schema.org",
  "@type": "WebSite",
  name: "FERRAX",
  url: siteUrl,
  inLanguage: "en",
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html lang="en" data-scroll-behavior="smooth">
      <body>
        <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(organizationSchema) }} />
        <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(websiteSchema) }} />
        <AnalyticsProvider />
        <CookieConsent />
        <SiteNav />
        {children}
      </body>
    </html>
  );
}
