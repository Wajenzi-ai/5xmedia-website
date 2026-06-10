import type { Metadata } from "next";

export const siteConfig = {
  name: "5X Media",
  domain: "5xmedia.uk",
  url: "https://5xmedia.uk",
  tagline:
    "Helping Brands Scale 5X Faster Through Social Media, Content & Paid Advertising",
  description:
    "5X Media is a premium social media agency helping UK and international brands scale with content, paid advertising, influencer partnerships, and growth strategy.",
  email: "hello@5xmedia.uk",
  phone: "+44 20 4571 0225",
  socials: {
    instagram: "https://instagram.com/5xmedia",
    linkedin: "https://linkedin.com/company/5xmedia",
    tiktok: "https://tiktok.com/@5xmedia",
    x: "https://x.com/5xmedia"
  }
};

type MetadataInput = {
  title: string;
  description: string;
  path?: string;
  image?: string;
};

export function createMetadata({
  title,
  description,
  path = "/",
  image = "/og-default.svg"
}: MetadataInput): Metadata {
  const url = `${siteConfig.url}${path}`;
  const fullTitle = title.includes(siteConfig.name)
    ? title
    : `${title} | ${siteConfig.name}`;

  return {
    title: title.includes(siteConfig.name) ? { absolute: title } : title,
    description,
    metadataBase: new URL(siteConfig.url),
    alternates: {
      canonical: url
    },
    openGraph: {
      title: fullTitle,
      description,
      url,
      siteName: siteConfig.name,
      type: "website",
      images: [
        {
          url: image,
          width: 1200,
          height: 630,
          alt: fullTitle
        }
      ]
    },
    twitter: {
      card: "summary_large_image",
      title: fullTitle,
      description,
      images: [image]
    }
  };
}
