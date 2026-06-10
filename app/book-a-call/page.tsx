import { CheckCircle2 } from "lucide-react";
import { Container } from "@/components/container";
import { SectionHeader } from "@/components/section-header";
import { TestimonialCarousel } from "@/components/testimonial-carousel";
import { testimonials } from "@/lib/content";
import { createMetadata } from "@/lib/seo";

export const metadata = createMetadata({
  title: "Book a Free Strategy Call",
  description:
    "Book a free strategy call with 5X Media to review your social media, content, paid advertising, and growth opportunities.",
  path: "/book-a-call/"
});

export default function BookCallPage() {
  const calendlyUrl =
    process.env.NEXT_PUBLIC_CALENDLY_URL ||
    "https://calendly.com/5xmedia/strategy-call?hide_gdpr_banner=1";

  return (
    <>
      <section className="bg-ink py-20 text-white">
        <Container className="grid gap-12 lg:grid-cols-[0.85fr_1.15fr]">
          <div>
            <p className="text-sm font-semibold uppercase tracking-[0.18em] text-blue-200">
              Book a Call
            </p>
            <h1 className="mt-5 max-w-3xl text-5xl font-semibold leading-tight sm:text-6xl">
              Book a Free Strategy Call
            </h1>
            <p className="mt-6 text-lg leading-8 text-white/70">
              We will review your goals, current social channels, paid media
              opportunity, and the best path to stronger growth.
            </p>
            <div className="mt-8 grid gap-3">
              {[
                "Clear diagnosis of your current growth bottlenecks",
                "Recommended channel and content priorities",
                "A practical next step based on your goals and budget"
              ].map((item) => (
                <p key={item} className="flex gap-3 text-sm font-semibold text-white/80">
                  <CheckCircle2 aria-hidden="true" className="h-5 w-5 shrink-0 text-pulse" />
                  {item}
                </p>
              ))}
            </div>
          </div>
          <div className="overflow-hidden rounded-lg border border-white/10 bg-white">
            <iframe
              title="5X Media Calendly booking"
              src={calendlyUrl}
              className="h-[680px] w-full"
            />
          </div>
        </Container>
      </section>

      <section className="bg-ink pb-20">
        <Container className="grid gap-10 lg:grid-cols-[0.75fr_1.25fr] lg:items-center">
          <SectionHeader
            eyebrow="Client Feedback"
            title="Strategy calls are practical, direct, and commercially focused."
            description="You will leave knowing what is working, what is costing you growth, and where we would focus first."
            invert
          />
          <TestimonialCarousel testimonials={testimonials} />
        </Container>
      </section>
    </>
  );
}
