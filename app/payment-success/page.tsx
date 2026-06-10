import { CheckCircle2 } from "lucide-react";
import { Container } from "@/components/container";
import { LinkButton } from "@/components/link-button";
import { createMetadata } from "@/lib/seo";

export const metadata = createMetadata({
  title: "Payment Successful",
  description: "Your 5X Media deposit payment was successful.",
  path: "/payment-success/"
});

export default function PaymentSuccessPage() {
  return (
    <section className="bg-ink py-24 text-white">
      <Container className="max-w-3xl text-center">
        <CheckCircle2 aria-hidden="true" className="mx-auto h-14 w-14 text-pulse" />
        <h1 className="mt-6 text-5xl font-semibold leading-tight">Payment successful.</h1>
        <p className="mt-6 text-lg leading-8 text-white/70">
          Your deposit has been recorded. The 5X Media team will confirm the
          next onboarding steps shortly.
        </p>
        <div className="mt-8">
          <LinkButton href="/" variant="secondary">
            Return Home
          </LinkButton>
        </div>
      </Container>
    </section>
  );
}
