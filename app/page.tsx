import Link from "next/link";
import { ArrowUpRight, CheckCircle2 } from "lucide-react";
import { AnimatedSection } from "@/components/animated-section";
import { CaseStudyCard } from "@/components/case-study-card";
import { Container } from "@/components/container";
import { FaqList } from "@/components/faq-list";
import { HeroVisual } from "@/components/hero-visual";
import { LinkButton } from "@/components/link-button";
import { PricingCard } from "@/components/pricing-card";
import { SectionHeader } from "@/components/section-header";
import { ServiceCard } from "@/components/service-card";
import { TestimonialCarousel } from "@/components/testimonial-carousel";
import {
  caseStudies,
  clientLogos,
  homeFaqs,
  metrics,
  pricingPackages,
  processSteps,
  services,
  testimonials
} from "@/lib/content";
import { createMetadata } from "@/lib/seo";

export const metadata = createMetadata({
  title: "5X Media | Premium Social Media Agency",
  description:
    "Scale your brand 5X faster with a premium social media agency for content creation, paid advertising, influencer marketing, branding, and growth strategy.",
  path: "/"
});

export default function HomePage() {
  return (
    <>
      <section className="relative overflow-hidden bg-ink py-20 text-white sm:py-24 lg:py-28">
        <div className="absolute inset-0 bg-radial-grid bg-[size:24px_24px] opacity-30" />
        <Container className="relative grid items-center gap-12 lg:grid-cols-[1.05fr_0.95fr]">
          <AnimatedSection>
            <p className="inline-flex rounded-full border border-white/15 bg-white/10 px-4 py-2 text-sm font-semibold text-blue-100">
              {`5xmedia.uk · UK & international growth agency`}
            </p>
            <h1 className="mt-7 max-w-4xl text-5xl font-semibold leading-[1.02] tracking-normal text-balance sm:text-6xl lg:text-7xl">
              Scale Your Brand 5X Faster
            </h1>
            <p className="mt-6 max-w-2xl text-lg leading-8 text-white/70 sm:text-xl">
              We help ambitious brands generate more leads, sales, and visibility
              through social media management, content creation, and paid
              advertising.
            </p>
            <div className="mt-8 flex flex-col gap-3 sm:flex-row">
              <LinkButton href="/book-a-call/" variant="primary">
                Book a Free Strategy Call
              </LinkButton>
              <LinkButton href="/case-studies/" variant="secondary">
                View Case Studies
              </LinkButton>
            </div>
            <div className="mt-10 grid gap-4 sm:grid-cols-3">
              {["Senior strategy", "Premium creative", "Transparent reporting"].map((item) => (
                <div key={item} className="flex items-center gap-2 text-sm text-white/70">
                  <CheckCircle2 aria-hidden="true" className="h-4 w-4 text-pulse" />
                  {item}
                </div>
              ))}
            </div>
          </AnimatedSection>
          <AnimatedSection delay={0.12}>
            <HeroVisual />
          </AnimatedSection>
        </Container>
      </section>

      <section className="border-b border-line bg-white py-10">
        <Container>
          <div className="grid gap-8 lg:grid-cols-[0.9fr_1.1fr] lg:items-center">
            <div>
              <p className="text-sm font-semibold uppercase tracking-[0.18em] text-neutral-500">
                Trusted growth partner
              </p>
              <div className="mt-5 grid grid-cols-2 gap-3 sm:grid-cols-3">
                {clientLogos.map((logo) => (
                  <div
                    key={logo}
                    className="rounded-lg border border-line bg-neutral-50 px-4 py-3 text-center text-sm font-bold text-neutral-500"
                  >
                    {logo}
                  </div>
                ))}
              </div>
            </div>
            <div className="grid grid-cols-2 gap-3 sm:grid-cols-4">
              {metrics.map((metric) => (
                <div key={metric.label} className="rounded-lg border border-line bg-white p-4">
                  <p className="text-3xl font-bold text-ink">{metric.value}</p>
                  <p className="mt-2 text-sm leading-5 text-neutral-600">{metric.label}</p>
                </div>
              ))}
            </div>
          </div>
        </Container>
      </section>

      <section className="bg-mist py-20">
        <Container>
          <SectionHeader
            eyebrow="Services"
            title="Everything your brand needs to turn social attention into growth."
            description="Choose one focused service or build an integrated growth retainer across content, paid media, influencer partnerships, and strategy."
          />
          <div className="mt-10 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
            {services.map((service) => (
              <AnimatedSection key={service.slug}>
                <ServiceCard service={service} />
              </AnimatedSection>
            ))}
          </div>
        </Container>
      </section>

      <section className="bg-white py-20">
        <Container>
          <div className="flex flex-col gap-6 sm:flex-row sm:items-end sm:justify-between">
            <SectionHeader
              eyebrow="Case Studies"
              title="Proof-led campaigns for ambitious brands."
              description="A look at how 5X Media connects creative, media, and strategy to measurable outcomes."
            />
            <Link
              href="/case-studies/"
              className="inline-flex items-center gap-2 text-sm font-semibold text-electric"
            >
              View all case studies
              <ArrowUpRight aria-hidden="true" className="h-4 w-4" />
            </Link>
          </div>
          <div className="mt-10 grid gap-6 lg:grid-cols-3">
            {caseStudies.slice(0, 3).map((study) => (
              <CaseStudyCard key={study.slug} study={study} />
            ))}
          </div>
        </Container>
      </section>

      <section className="bg-ink py-20 text-white">
        <Container>
          <SectionHeader
            eyebrow="Process"
            title="A clear growth system from first call to scale."
            description="No vague retainers. Every engagement is built around a practical operating rhythm, visible priorities, and measurable performance."
            invert
          />
          <div className="mt-12 grid gap-4 lg:grid-cols-5">
            {processSteps.map((step, index) => (
              <div key={step.title} className="rounded-lg border border-white/10 bg-white/10 p-5">
                <p className="text-sm font-bold text-pulse">Step {index + 1}</p>
                <h3 className="mt-4 text-xl font-semibold">{step.title}</h3>
                <p className="mt-3 text-sm leading-6 text-white/60">{step.text}</p>
              </div>
            ))}
          </div>
        </Container>
      </section>

      <section className="bg-ink pb-20">
        <Container className="grid gap-10 lg:grid-cols-[0.8fr_1.2fr] lg:items-center">
          <SectionHeader
            eyebrow="Testimonials"
            title="Clients choose us for strategy, pace, and commercial clarity."
            description="The work is polished enough for premium brands and direct enough for growth teams that need results."
            invert
          />
          <TestimonialCarousel testimonials={testimonials} />
        </Container>
      </section>

      <section className="bg-mist py-20">
        <Container>
          <div className="flex flex-col gap-6 sm:flex-row sm:items-end sm:justify-between">
            <SectionHeader
              eyebrow="Pricing"
              title="Premium retainers designed for momentum."
              description="Start with a focused content engine or build a full growth programme with paid media, creative, and strategic consulting."
            />
            <LinkButton href="/pricing/" variant="dark">
              View Pricing
            </LinkButton>
          </div>
          <div className="mt-10 grid gap-6 lg:grid-cols-3">
            {pricingPackages.map((plan) => (
              <PricingCard key={plan.name} plan={plan} />
            ))}
          </div>
        </Container>
      </section>

      <section className="bg-white py-20">
        <Container className="grid gap-10 lg:grid-cols-[0.75fr_1.25fr]">
          <SectionHeader
            eyebrow="FAQ"
            title="Questions before the strategy call."
            description="Here are the questions ambitious teams usually ask before choosing a social media growth partner."
          />
          <FaqList faqs={homeFaqs} />
        </Container>
      </section>

      <section className="bg-electric py-16 text-white">
        <Container className="grid gap-8 lg:grid-cols-[1fr_auto] lg:items-center">
          <div>
            <p className="text-sm font-semibold uppercase tracking-[0.18em] text-blue-100">
              Ready to scale
            </p>
            <h2 className="mt-3 max-w-3xl text-3xl font-semibold leading-tight sm:text-5xl">
              Book Your Free Growth Strategy Session
            </h2>
            <p className="mt-4 max-w-2xl text-base leading-7 text-white/80">
              Get a senior review of your social presence, paid media opportunity,
              and the fastest path to better leads, sales, and visibility.
            </p>
          </div>
          <LinkButton href="/book-a-call/" variant="secondary">
            Book a Free Strategy Call
          </LinkButton>
        </Container>
      </section>
    </>
  );
}
