import type { Metadata } from "next";

export function createPageMetadata(title: string, description: string, path: string): Metadata {
  const brandedTitle = `${title} | FERRAX`;

  return {
    title: { absolute: `${title} | FERRAX` },
    description,
    alternates: { canonical: path },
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
      title: brandedTitle,
      description,
      url: path,
      siteName: "FERRAX",
      type: "website",
      images: [{ url: "/logo.png", width: 120, height: 120, alt: "FERRAX" }],
    },
    twitter: {
      card: "summary",
      title: brandedTitle,
      description,
      images: ["/logo.png"],
    },
  };
}
