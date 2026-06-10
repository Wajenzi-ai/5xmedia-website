import Image from "next/image";
import { CheckCircle2 } from "lucide-react";
import { AnimatedSection } from "@/components/animated-section";
import { Container } from "@/components/container";
import { LinkButton } from "@/components/link-button";
import { SectionHeader } from "@/components/section-header";
import { team } from "@/lib/content";
import { createMetadata } from "@/lib/seo";

export const metadata = createMetadata({
  title: "About 5X Media",
  description:
    "Learn about 5X Media, a premium social media agency helping ambitious brands scale through content, paid advertising, and strategic growth systems.",
  path: "/about/"
});

const values = [
  "Commercial clarity before creative output",
  "Premium execution without slow agency theatre",
  "Transparent reporting and accountable decisions",
  "Long-term brand equity and short-term performance",
  "Respectful partnership with ambitious client teams"
];

const reasons = [
  "Senior strategy on every account, not junior-only delivery.",
  "Creative and media teams working from the same growth plan.",
  "A practical operating rhythm built around weekly priorities.",
  "Conversion-focused copy, creative, and reporting standards.",
  "UK-based perspective with international campaign experience."
];

export default function AboutPage() {
  return (
    <>
      <section className="bg-ink py-20 text-white">
        <Container className="grid gap-12 lg:grid-cols-[0.9fr_1.1fr] lg:items-center">
          <AnimatedSection>
            <p className="text-sm font-semibold uppercase tracking-[0.18em] text-blue-200">
              About 5X Media
            </p>
            <h1 className="mt-5 max-w-3xl text-5xl font-semibold leading-tight sm:text-6xl">
              A social media agency built for brands that want sharper growth.
            </h1>
            <p className="mt-6 text-lg leading-8 text-white/70">
              5X Media was created for businesses that have outgrown inconsistent
              posting, disconnected campaigns, and unclear reporting. We combine
              strategic thinking, social-first creative, and paid media discipline
              to help brands scale with confidence.
            </p>
          </AnimatedSection>
          <AnimatedSection delay={0.1}>
            <div className="relative h-[420px] overflow-hidden rounded-lg">
              <Image
                src="https://images.unsplash.com/photo-1556761175-b413da4baf72?auto=format&fit=crop&w=1400&q=80"
                alt="5X Media strategy team collaborating"
                fill
                priority
                className="object-cover"
                sizes="(min-width: 1024px) 50vw, 100vw"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-black/60 to-transparent" />
            </div>
          </AnimatedSection>
        </Container>
      </section>

      <section className="bg-white py-20">
        <Container className="grid gap-10 lg:grid-cols-3">
          {[
            {
              title: "Company Story",
              text:
                "We saw too many capable brands treating social as a content chore instead of a growth channel. 5X Media brings together strategy, creative, and performance so every post, ad, and campaign has a job to do."
            },
            {
              title: "Mission",
              text:
                "To help ambitious brands turn social attention into measurable revenue, stronger trust, and a repeatable growth system."
            },
            {
              title: "Vision",
              text:
                "To become the agency businesses choose when they need premium creative standards and serious commercial accountability in one partner."
            }
          ].map((item) => (
            <article key={item.title} className="rounded-lg border border-line bg-white p-6 shadow-sm">
              <h2 className="text-2xl font-semibold text-ink">{item.title}</h2>
              <p className="mt-4 text-sm leading-7 text-neutral-600">{item.text}</p>
            </article>
          ))}
        </Container>
      </section>

      <section className="bg-mist py-20">
        <Container className="grid gap-12 lg:grid-cols-2">
          <div>
            <SectionHeader
              eyebrow="Core Values"
              title="The standards behind the work."
              description="These principles shape how we think, collaborate, report, and make decisions for clients."
            />
            <div className="mt-8 grid gap-3">
              {values.map((value) => (
                <div key={value} className="flex gap-3 rounded-lg bg-white p-4 text-sm font-semibold text-ink">
                  <CheckCircle2 aria-hidden="true" className="h-5 w-5 shrink-0 text-pulse" />
                  {value}
                </div>
              ))}
            </div>
          </div>
          <div>
            <SectionHeader
              eyebrow="Why Choose 5X Media"
              title="Built for brands that need both polish and performance."
              description="We keep the relationship senior, focused, and tied to the numbers that matter."
            />
            <div className="mt-8 grid gap-3">
              {reasons.map((reason) => (
                <div key={reason} className="flex gap-3 rounded-lg bg-white p-4 text-sm font-semibold text-ink">
                  <CheckCircle2 aria-hidden="true" className="h-5 w-5 shrink-0 text-electric" />
                  {reason}
                </div>
              ))}
            </div>
          </div>
        </Container>
      </section>

      <section className="bg-white py-20">
        <Container>
          <SectionHeader
            eyebrow="Team"
            title="Meet the people behind the growth system."
            description="A senior, multidisciplinary team covering strategy, paid media, creative production, and client growth."
          />
          <div className="mt-10 grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
            {team.map((member) => (
              <article key={member.name} className="overflow-hidden rounded-lg border border-line bg-white shadow-sm">
                <div className="relative aspect-[4/5]">
                  <Image
                    src={member.image}
                    alt={member.name}
                    fill
                    className="object-cover"
                    sizes="(min-width: 1024px) 25vw, (min-width: 640px) 50vw, 100vw"
                  />
                </div>
                <div className="p-5">
                  <h3 className="text-lg font-semibold text-ink">{member.name}</h3>
                  <p className="mt-1 text-sm font-semibold text-electric">{member.role}</p>
                  <p className="mt-3 text-sm leading-6 text-neutral-600">{member.bio}</p>
                </div>
              </article>
            ))}
          </div>
        </Container>
      </section>

      <section className="bg-ink py-16 text-white">
        <Container className="grid gap-8 lg:grid-cols-[1fr_auto] lg:items-center">
          <div>
            <h2 className="text-3xl font-semibold sm:text-4xl">
              Want a sharper social growth partner?
            </h2>
            <p className="mt-4 max-w-2xl text-white/70">
              Book a free strategy call and we will show you where your content,
              paid media, and funnel can improve fastest.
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
