import { Container } from "@/components/container";
import { LinkButton } from "@/components/link-button";
import { PortfolioFilter } from "@/components/portfolio-filter";
import { SectionHeader } from "@/components/section-header";
import { portfolioItems } from "@/lib/content";
import { createMetadata } from "@/lib/seo";

export const metadata = createMetadata({
  title: "Portfolio",
  description:
    "View 5X Media portfolio examples across Instagram posts, Facebook ads, TikTok campaigns, branding projects, and video content.",
  path: "/portfolio/"
});

export default function PortfolioPage() {
  return (
    <>
      <section className="bg-ink py-20 text-white">
        <Container>
          <p className="text-sm font-semibold uppercase tracking-[0.18em] text-blue-200">
            Portfolio
          </p>
          <h1 className="mt-5 max-w-4xl text-5xl font-semibold leading-tight sm:text-6xl">
            Social creative built to look premium and perform.
          </h1>
          <p className="mt-6 max-w-2xl text-lg leading-8 text-white/70">
            Browse sample work across social media, advertising, branding, and
            content production.
          </p>
        </Container>
      </section>

      <section className="bg-mist py-20">
        <Container>
          <PortfolioFilter items={portfolioItems} />
        </Container>
      </section>

      <section className="bg-white py-16">
        <Container className="grid gap-8 rounded-lg border border-line bg-white p-8 shadow-sm lg:grid-cols-[1fr_auto] lg:items-center">
          <SectionHeader
            title="Want creative built around your offer?"
            description="Book a strategy call and we will identify the content formats most likely to improve reach, trust, and conversion."
          />
          <LinkButton href="/book-a-call/" variant="dark">
            Book a Free Strategy Call
          </LinkButton>
        </Container>
      </section>
    </>
  );
}
