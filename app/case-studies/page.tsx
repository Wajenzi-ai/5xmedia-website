import { CaseStudyCard } from "@/components/case-study-card";
import { Container } from "@/components/container";
import { LinkButton } from "@/components/link-button";
import { SectionHeader } from "@/components/section-header";
import { caseStudies } from "@/lib/content";
import { createMetadata } from "@/lib/seo";

export const metadata = createMetadata({
  title: "Case Studies",
  description:
    "Explore 5X Media case studies across paid advertising, social media management, content creation, branding, and growth strategy.",
  path: "/case-studies/"
});

export default function CaseStudiesPage() {
  return (
    <>
      <section className="bg-ink py-20 text-white">
        <Container>
          <p className="text-sm font-semibold uppercase tracking-[0.18em] text-blue-200">
            Case Studies
          </p>
          <h1 className="mt-5 max-w-4xl text-5xl font-semibold leading-tight sm:text-6xl">
            Campaigns built around commercial outcomes.
          </h1>
          <p className="mt-6 max-w-2xl text-lg leading-8 text-white/70">
            Six sample engagements showing how 5X Media approaches strategy,
            content, paid media, and brand growth for different markets.
          </p>
        </Container>
      </section>

      <section className="bg-mist py-20">
        <Container>
          <div className="grid gap-6 lg:grid-cols-3">
            {caseStudies.map((study) => (
              <CaseStudyCard key={study.slug} study={study} />
            ))}
          </div>
        </Container>
      </section>

      <section className="bg-white py-16">
        <Container className="grid gap-8 rounded-lg border border-line bg-white p-8 shadow-sm lg:grid-cols-[1fr_auto] lg:items-center">
          <SectionHeader
            title="Want a similar growth system for your brand?"
            description="Book a free strategy call and we will identify the content, campaign, and conversion opportunities most likely to move the numbers."
          />
          <LinkButton href="/book-a-call/" variant="dark">
            Book a Free Strategy Call
          </LinkButton>
        </Container>
      </section>
    </>
  );
}
