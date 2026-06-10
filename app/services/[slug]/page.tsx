import Image from "next/image";
import { notFound } from "next/navigation";
import { CheckCircle2 } from "lucide-react";
import { Container } from "@/components/container";
import { FaqList } from "@/components/faq-list";
import { LinkButton } from "@/components/link-button";
import { SectionHeader } from "@/components/section-header";
import { services } from "@/lib/content";
import { createMetadata } from "@/lib/seo";

type ServicePageProps = {
  params: Promise<{ slug: string }>;
};

export function generateStaticParams() {
  return services.map((service) => ({ slug: service.slug }));
}

export async function generateMetadata({ params }: ServicePageProps) {
  const { slug } = await params;
  const service = services.find((item) => item.slug === slug);

  if (!service) {
    return createMetadata({
      title: "Service",
      description: "Explore 5X Media growth services.",
      path: "/services/"
    });
  }

  return createMetadata({
    title: service.title,
    description: service.short,
    path: `/services/${service.slug}/`
  });
}

export default async function ServiceDetailPage({ params }: ServicePageProps) {
  const { slug } = await params;
  const service = services.find((item) => item.slug === slug);

  if (!service) {
    notFound();
  }

  return (
    <>
      <section className="bg-ink py-20 text-white">
        <Container className="grid gap-12 lg:grid-cols-[0.95fr_1.05fr] lg:items-center">
          <div>
            <p className="text-sm font-semibold uppercase tracking-[0.18em] text-blue-200">
              Service
            </p>
            <h1 className="mt-5 max-w-3xl text-5xl font-semibold leading-tight sm:text-6xl">
              {service.title}
            </h1>
            <p className="mt-6 max-w-2xl text-lg leading-8 text-white/70">
              {service.overview}
            </p>
            <div className="mt-8 flex flex-col gap-3 sm:flex-row">
              <LinkButton href="/book-a-call/" variant="primary">
                Book a Free Strategy Call
              </LinkButton>
              <LinkButton href="/case-studies/" variant="secondary">
                View Case Studies
              </LinkButton>
            </div>
          </div>
          <div className="relative h-[420px] overflow-hidden rounded-lg">
            <Image
              src={service.image}
              alt={service.title}
              fill
              priority
              className="object-cover"
              sizes="(min-width: 1024px) 50vw, 100vw"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-black/60 to-transparent" />
          </div>
        </Container>
      </section>

      <section className="bg-white py-20">
        <Container className="grid gap-10 lg:grid-cols-[0.8fr_1.2fr]">
          <SectionHeader
            eyebrow="Benefits"
            title={`Why brands invest in ${service.title.toLowerCase()}.`}
            description="The work is designed to improve visibility, conversion quality, and the consistency of your growth engine."
          />
          <div className="grid gap-3">
            {service.benefits.map((benefit) => (
              <div key={benefit} className="flex gap-3 rounded-lg border border-line bg-white p-5">
                <CheckCircle2 aria-hidden="true" className="mt-0.5 h-5 w-5 shrink-0 text-pulse" />
                <p className="text-sm leading-6 text-neutral-700">{benefit}</p>
              </div>
            ))}
          </div>
        </Container>
      </section>

      <section className="bg-mist py-20">
        <Container>
          <SectionHeader
            eyebrow="Deliverables"
            title="What you receive."
            description="Clear outputs, ownership, and reporting so you know exactly what is being produced and why."
          />
          <div className="mt-10 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
            {service.deliverables.map((deliverable) => (
              <div key={deliverable} className="rounded-lg border border-line bg-white p-5">
                <p className="text-sm font-semibold leading-6 text-ink">{deliverable}</p>
              </div>
            ))}
          </div>
        </Container>
      </section>

      <section className="bg-white py-20">
        <Container>
          <SectionHeader
            eyebrow="Process"
            title="How the service runs."
            description="A practical workflow keeps momentum high and decisions grounded in performance."
          />
          <div className="mt-10 grid gap-4 lg:grid-cols-5">
            {service.process.map((step, index) => (
              <div key={step} className="rounded-lg border border-line bg-white p-5">
                <p className="text-sm font-bold text-electric">0{index + 1}</p>
                <p className="mt-4 text-sm leading-6 text-neutral-700">{step}</p>
              </div>
            ))}
          </div>
        </Container>
      </section>

      <section className="bg-mist py-20">
        <Container className="grid gap-10 lg:grid-cols-[0.75fr_1.25fr]">
          <SectionHeader
            eyebrow="FAQ"
            title={`${service.title} questions.`}
            description="A few details teams usually want to clarify before starting."
          />
          <FaqList faqs={service.faq} />
        </Container>
      </section>

      <section className="bg-electric py-16 text-white">
        <Container className="grid gap-8 lg:grid-cols-[1fr_auto] lg:items-center">
          <div>
            <h2 className="text-3xl font-semibold sm:text-4xl">
              Ready to improve your {service.title.toLowerCase()}?
            </h2>
            <p className="mt-4 max-w-2xl text-white/80">
              Book a free strategy call and we will map the fastest route from
              current performance to stronger growth.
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
