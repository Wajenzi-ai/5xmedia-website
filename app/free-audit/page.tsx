import { CheckCircle2 } from "lucide-react";
import { Container } from "@/components/container";
import { FreeAuditForm } from "@/components/free-audit-form";
import { SectionHeader } from "@/components/section-header";
import { createMetadata } from "@/lib/seo";

export const metadata = createMetadata({
  title: "Free Social Media Growth Audit",
  description:
    "Request a free social media growth audit from 5X Media and uncover opportunities to improve content, paid ads, and lead generation.",
  path: "/free-audit/"
});

export default function FreeAuditPage() {
  return (
    <>
      <section className="bg-ink py-20 text-white">
        <Container className="grid gap-12 lg:grid-cols-[0.95fr_1.05fr] lg:items-center">
          <div>
            <p className="text-sm font-semibold uppercase tracking-[0.18em] text-blue-200">
              Free Audit
            </p>
            <h1 className="mt-5 max-w-3xl text-5xl font-semibold leading-tight sm:text-6xl">
              Free Social Media Growth Audit
            </h1>
            <p className="mt-6 max-w-2xl text-lg leading-8 text-white/70">
              Get a senior review of your social channels, content quality, paid
              media opportunity, and the fastest route to better leads and sales.
            </p>
            <div className="mt-8 grid gap-3">
              {[
                "Channel positioning and content quality review",
                "Paid media opportunity and funnel recommendations",
                "Three priority actions for the next 30 days"
              ].map((item) => (
                <p key={item} className="flex gap-3 text-sm font-semibold text-white/80">
                  <CheckCircle2 aria-hidden="true" className="h-5 w-5 shrink-0 text-pulse" />
                  {item}
                </p>
              ))}
            </div>
          </div>
          <FreeAuditForm />
        </Container>
      </section>

      <section className="bg-white py-20">
        <Container>
          <SectionHeader
            eyebrow="What You Receive"
            title="A concise audit built for action."
            description="We focus on the bottlenecks that are most likely to improve commercial performance, not generic social media advice."
            align="center"
          />
        </Container>
      </section>
    </>
  );
}
