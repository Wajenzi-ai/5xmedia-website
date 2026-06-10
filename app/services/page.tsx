import Image from "next/image";
import { CheckCircle2 } from "lucide-react";
import { CaseStudyCard } from "@/components/case-study-card";
import { Container } from "@/components/container";
import { LinkButton } from "@/components/link-button";
import { SectionHeader } from "@/components/section-header";
import { ServiceCard } from "@/components/service-card";
import { caseStudies, services } from "@/lib/content";
import { createMetadata } from "@/lib/seo";

export const metadata = createMetadata({
  title: "Services",
  description:
    "Explore 5X Media services including social media management, paid advertising, content creation, influencer marketing, branding, and strategy consulting.",
  path: "/services/"
});

export default function ServicesPage() {
  return (
    <>
      <section className="bg-ink py-20 text-white">
        <Container className="grid gap-12 lg:grid-cols-[0.95fr_1.05fr] lg:items-center">
          <div>
            <p className="text-sm font-semibold uppercase tracking-[0.18em] text-blue-200">
              Services
            </p>
            <h1 className="mt-5 max-w-3xl text-5xl font-semibold leading-tight sm:text-6xl">
              Growth services built for social-first brands.
            </h1>
            <p className="mt-6 max-w-2xl text-lg leading-8 text-white/70">
              From content and community to paid acquisition and brand strategy,
              5X Media gives you the system, creative, and senior thinking needed
              to scale.
            </p>
            <div className="mt-8 flex flex-col gap-3 sm:flex-row">
              <LinkButton href="/book-a-call/" variant="primary">
                Book a Free Strategy Call
              </LinkButton>
              <LinkButton href="/pricing/" variant="secondary">
                View Packages
              </LinkButton>
            </div>
          </div>
          <div className="relative h-[420px] overflow-hidden rounded-lg">
            <Image
              src="https://images.unsplash.com/photo-1551434678-e076c223a692?auto=format&fit=crop&w=1400&q=80"
              alt="Marketing team planning a campaign"
              fill
              priority
              className="object-cover"
              sizes="(min-width: 1024px) 50vw, 100vw"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-black/60 to-transparent" />
          </div>
        </Container>
      </section>

      <section className="bg-mist py-20">
        <Container>
          <SectionHeader
            eyebrow="Capabilities"
            title="Choose a focused service or an integrated growth retainer."
            description="Each service is designed to stand alone, but the strongest results usually come when strategy, content, and paid media work together."
          />
          <div className="mt-10 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
            {services.map((service) => (
              <ServiceCard key={service.slug} service={service} />
            ))}
          </div>
        </Container>
      </section>

      <section className="bg-white py-20">
        <Container>
          <SectionHeader
            eyebrow="Service Breakdown"
            title="What every engagement includes."
            description="A premium growth partnership needs more than deliverables. We build strategic context, production systems, campaign execution, and optimisation into the rhythm."
          />
          <div className="mt-10 grid gap-6 lg:grid-cols-3">
            {[
              "Discovery, audit, and opportunity mapping",
              "90-day roadmap with channel priorities",
              "Creative direction and content production",
              "Paid campaign setup and optimisation",
              "Reporting dashboard and insight reviews",
              "Senior strategy calls and next-step planning"
            ].map((item) => (
              <div key={item} className="flex gap-3 rounded-lg border border-line bg-white p-5">
                <CheckCircle2 aria-hidden="true" className="mt-0.5 h-5 w-5 shrink-0 text-pulse" />
                <p className="text-sm font-semibold leading-6 text-ink">{item}</p>
              </div>
            ))}
          </div>
        </Container>
      </section>

      <section className="bg-mist py-20">
        <Container>
          <SectionHeader
            eyebrow="Related Results"
            title="Service work connected to commercial outcomes."
            description="See how the service mix changes by market, offer, and growth stage."
          />
          <div className="mt-10 grid gap-6 lg:grid-cols-3">
            {caseStudies.slice(0, 3).map((study) => (
              <CaseStudyCard key={study.slug} study={study} />
            ))}
          </div>
        </Container>
      </section>
    </>
  );
}
