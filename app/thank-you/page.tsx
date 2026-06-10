import { Container } from "@/components/container";
import { LinkButton } from "@/components/link-button";
import { createMetadata } from "@/lib/seo";

export const metadata = createMetadata({
  title: "Thank You",
  description: "Thank you for requesting a 5X Media social media growth audit.",
  path: "/thank-you/"
});

export default function ThankYouPage() {
  return (
    <section className="bg-ink py-24 text-white">
      <Container className="max-w-3xl text-center">
        <p className="text-sm font-semibold uppercase tracking-[0.18em] text-blue-200">
          Request Received
        </p>
        <h1 className="mt-5 text-5xl font-semibold leading-tight">
          Thank you. Your free growth audit request is in.
        </h1>
        <p className="mt-6 text-lg leading-8 text-white/70">
          The 5X Media team will review your website and social presence, then
          follow up with the strongest opportunities we see.
        </p>
        <div className="mt-8">
          <LinkButton href="/book-a-call/" variant="secondary">
            Book a Strategy Call
          </LinkButton>
        </div>
      </Container>
    </section>
  );
}
