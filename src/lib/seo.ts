import type { Metadata } from "next";

export function createPageMetadata(title: string, description: string, path: string): Metadata {
  const brandedTitle = `${title} | FERRAX`;

  return {
    title,
    description,
    alternates: { canonical: path },
    openGraph: {
      title: brandedTitle,
      description,
      url: path,
      siteName: "FERRAX",
      type: "website",
    },
    twitter: {
      card: "summary",
      title: brandedTitle,
      description,
    },
  };
}
