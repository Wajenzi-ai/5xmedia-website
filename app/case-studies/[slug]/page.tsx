import Image from "next/image";
import { notFound } from "next/navigation";
import { CheckCircle2 } from "lucide-react";
import { Container } from "@/components/container";
import { LinkButton } from "@/components/link-button";
import { SectionHeader } from "@/components/section-header";
import { caseStudies } from "@/lib/content";
import { createMetadata, siteConfig } from "@/lib/seo";

type CaseStudyPageProps = {
  params: Promise<{ slug: string }>;
};

export function generateStaticParams() {
  return caseStudies.map((study) => ({ slug: study.slug }));
}

export async function generateMetadata({ params }: CaseStudyPageProps) {
  const { slug } = await params;
  const study = caseStudies.find((item) => item.slug === slug);

  if (!study) {
    return createMetadata({
      title: "Case Study",
      description: "Explore 5X Media case studies.",
      path: "/case-studies/"
    });
  }

  return createMetadata({
    title: `${study.client} Case Study`,
    description: study.summary,
    path: `/case-studies/${study.slug}/`
  });
}

export default async function CaseStudyDetailPage({ params }: CaseStudyPageProps) {
  const { slug } = await params;
  const study = caseStudies.find((item) => item.slug === slug);

  if (!study) {
    notFound();
  }

  const schema = {
    "@context": "https://schema.org",
    "@type": "CreativeWork",
    name: `${study.client} Case Study`,
    headline: study.headline,
    description: study.summary,
    url: `${siteConfig.url}/case-studies/${study.slug}/`,
    provider: {
      "@type": "Organization",
      name: siteConfig.name,
      url: siteConfig.url
    }
  };

  return (
    <>
      <section className="bg-ink py-20 text-white">
        <Container className="grid gap-12 lg:grid-cols-[0.95fr_1.05fr] lg:items-center">
          <div>
            <p className="text-sm font-semibold uppercase tracking-[0.18em] text-blue-200">
              {study.client} · {study.industry}
            </p>
            <h1 className="mt-5 max-w-3xl text-5xl font-semibold leading-tight sm:text-6xl">
              {study.headline}
            </h1>
            <p className="mt-6 max-w-2xl text-lg leading-8 text-white/70">
              {study.summary}
            </p>
          </div>
          <div className="relative h-[420px] overflow-hidden rounded-lg">
            <Image
              src={study.image}
              alt={`${study.client} campaign image`}
              fill
              priority
              className="object-cover"
              sizes="(min-width: 1024px) 50vw, 100vw"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-black/60 to-transparent" />
          </div>
        </Container>
      </section>

      <section className="bg-white py-14">
        <Container>
          <div className="grid gap-4 sm:grid-cols-3">
            {study.metrics.map((metric) => (
              <div key={metric.label} className="rounded-lg border border-line bg-white p-6 text-center shadow-sm">
                <p className="text-4xl font-bold text-ink">{metric.value}</p>
                <p className="mt-2 text-sm text-neutral-600">{metric.label}</p>
              </div>
            ))}
          </div>
        </Container>
      </section>

      <section className="bg-mist py-20">
        <Container className="grid gap-8 lg:grid-cols-3">
          {[
            { title: "Client Overview", text: `${study.client} is a ${study.industry.toLowerCase()} brand that needed a sharper growth system across social and paid channels.` },
            { title: "Problem", text: study.challenge },
            { title: "Strategy", text: study.strategy }
          ].map((item) => (
            <article key={item.title} className="rounded-lg border border-line bg-white p-6">
              <h2 className="text-2xl font-semibold text-ink">{item.title}</h2>
              <p className="mt-4 text-sm leading-7 text-neutral-600">{item.text}</p>
            </article>
          ))}
        </Container>
      </section>

      <section className="bg-white py-20">
        <Container className="grid gap-12 lg:grid-cols-2">
          <div>
            <SectionHeader
              eyebrow="Execution"
              title="What we delivered."
              description="The campaign plan was translated into focused creative, media, and reporting actions."
            />
            <div className="mt-8 grid gap-3">
              {study.execution.map((item) => (
                <div key={item} className="flex gap-3 rounded-lg border border-line bg-white p-5">
                  <CheckCircle2 aria-hidden="true" className="mt-0.5 h-5 w-5 shrink-0 text-electric" />
                  <p className="text-sm leading-6 text-neutral-700">{item}</p>
                </div>
              ))}
            </div>
          </div>
          <div>
            <SectionHeader
              eyebrow="Results"
              title="The outcome."
              description="A stronger growth system created more useful data, better creative decisions, and measurable business impact."
            />
            <div className="mt-8 grid gap-3">
              {study.results.map((item) => (
                <div key={item} className="flex gap-3 rounded-lg border border-line bg-white p-5">
                  <CheckCircle2 aria-hidden="true" className="mt-0.5 h-5 w-5 shrink-0 text-pulse" />
                  <p className="text-sm leading-6 text-neutral-700">{item}</p>
                </div>
              ))}
            </div>
          </div>
        </Container>
      </section>

      <section className="bg-ink py-16 text-white">
        <Container className="grid gap-8 lg:grid-cols-[1fr_auto] lg:items-center">
          <div>
            <p className="text-sm font-semibold uppercase tracking-[0.18em] text-blue-200">
              Services used
            </p>
            <h2 className="mt-3 text-3xl font-semibold sm:text-4xl">
              {study.services.join(", ")}
            </h2>
            <p className="mt-4 max-w-2xl text-white/70">
              Build a similar campaign system with a focused strategy call.
            </p>
          </div>
          <LinkButton href="/book-a-call/" variant="secondary">
            Book a Free Strategy Call
          </LinkButton>
        </Container>
      </section>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(schema) }}
      />
    </>
  );
}
