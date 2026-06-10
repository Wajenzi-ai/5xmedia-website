import type { MetadataRoute } from "next";
import { blogPosts, caseStudies, services } from "@/lib/content";
import { siteConfig } from "@/lib/seo";

export const dynamic = "force-static";

const staticRoutes = [
  "/",
  "/about/",
  "/services/",
  "/case-studies/",
  "/pricing/",
  "/portfolio/",
  "/blog/",
  "/careers/",
  "/contact/",
  "/free-audit/",
  "/thank-you/",
  "/book-a-call/",
  "/pay-deposit/",
  "/payment-success/",
  "/payment-failed/",
  "/privacy-policy/",
  "/terms-conditions/",
  "/cookie-policy/"
];

export default function sitemap(): MetadataRoute.Sitemap {
  const lastModified = new Date("2026-06-10");
  const dynamicRoutes = [
    ...services.map((service) => `/services/${service.slug}/`),
    ...caseStudies.map((study) => `/case-studies/${study.slug}/`),
    ...blogPosts.map((post) => `/blog/${post.slug}/`)
  ];

  return [...staticRoutes, ...dynamicRoutes].map((route) => ({
    url: `${siteConfig.url}${route}`,
    lastModified,
    changeFrequency: route === "/" ? "weekly" : "monthly",
    priority: route === "/" ? 1 : route.includes("privacy") || route.includes("terms") ? 0.3 : 0.7
  }));
}
