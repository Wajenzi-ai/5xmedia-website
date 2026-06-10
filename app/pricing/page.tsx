import { CheckCircle2 } from "lucide-react";
import { Container } from "@/components/container";
import { LinkButton } from "@/components/link-button";
import { PricingCard } from "@/components/pricing-card";
import { SectionHeader } from "@/components/section-header";
import { pricingPackages } from "@/lib/content";
import { createMetadata } from "@/lib/seo";

export const metadata = createMetadata({
  title: "Pricing",
  description:
    "View 5X Media monthly packages for social media management, content creation, paid advertising, and growth strategy.",
  path: "/pricing/"
});

export default function PricingPage() {
  return (
    <>
      <section className="bg-ink py-20 text-white">
        <Container>
          <p className="text-sm font-semibold uppercase tracking-[0.18em] text-blue-200">
            Pricing
          </p>
          <h1 className="mt-5 max-w-4xl text-5xl font-semibold leading-tight sm:text-6xl">
            Premium growth retainers with clear monthly scope.
          </h1>
          <p className="mt-6 max-w-2xl text-lg leading-8 text-white/70">
            Packages are designed to create a reliable operating rhythm across
            strategy, content, campaign execution, and reporting.
          </p>
        </Container>
      </section>

      <section className="bg-mist py-20">
        <Container>
          <div className="grid gap-6 lg:grid-cols-3">
            {pricingPackages.map((plan) => (
              <PricingCard key={plan.name} plan={plan} />
            ))}
          </div>
          <p className="mt-6 text-center text-sm text-neutral-600">
            Monthly pricing excludes paid media spend, creator fees, specialist
            production costs, and VAT where applicable.
          </p>
        </Container>
      </section>

      <section className="bg-white py-20">
        <Container className="grid gap-10 lg:grid-cols-[0.8fr_1.2fr]">
          <SectionHeader
            eyebrow="Included"
            title="Every package is built around momentum."
            description="You get a clear strategy, visible priorities, consistent production, and reporting that explains what to do next."
          />
          <div className="grid gap-3 sm:grid-cols-2">
            {[
              "Senior onboarding and channel audit",
              "Monthly content or campaign roadmap",
              "Conversion-focused creative direction",
              "Reporting dashboard and insights",
              "Strategy calls with clear action items",
              "Access to deposit payment flow"
            ].map((item) => (
              <div key={item} className="flex gap-3 rounded-lg border border-line bg-white p-5">
                <CheckCircle2 aria-hidden="true" className="mt-0.5 h-5 w-5 shrink-0 text-pulse" />
                <p className="text-sm font-semibold leading-6 text-ink">{item}</p>
              </div>
            ))}
          </div>
        </Container>
      </section>

      <section className="bg-electric py-16 text-white">
        <Container className="grid gap-8 lg:grid-cols-[1fr_auto] lg:items-center">
          <div>
            <h2 className="text-3xl font-semibold sm:text-4xl">
              Need a custom growth plan?
            </h2>
            <p className="mt-4 max-w-2xl text-white/80">
              Larger campaigns, multi-market launches, and production-heavy
              retainers are scoped after a strategy call.
            </p>
          </div>
          <div className="flex flex-col gap-3 sm:flex-row">
            <LinkButton href="/book-a-call/" variant="secondary">
              Book a Call
            </LinkButton>
            <LinkButton href="/pay-deposit/" variant="dark">
              Pay Deposit
            </LinkButton>
          </div>
        </Container>
      </section>
    </>
  );
}
