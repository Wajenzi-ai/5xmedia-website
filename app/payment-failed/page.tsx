import { AlertCircle } from "lucide-react";
import { Container } from "@/components/container";
import { LinkButton } from "@/components/link-button";
import { createMetadata } from "@/lib/seo";

export const metadata = createMetadata({
  title: "Payment Failed",
  description: "Your 5X Media deposit payment could not be completed.",
  path: "/payment-failed/"
});

export default function PaymentFailedPage() {
  return (
    <section className="bg-ink py-24 text-white">
      <Container className="max-w-3xl text-center">
        <AlertCircle aria-hidden="true" className="mx-auto h-14 w-14 text-red-300" />
        <h1 className="mt-6 text-5xl font-semibold leading-tight">Payment could not be completed.</h1>
        <p className="mt-6 text-lg leading-8 text-white/70">
          The payment window was closed or the transaction did not complete.
          You can try again or contact the 5X Media team for support.
        </p>
        <div className="mt-8 flex flex-col justify-center gap-3 sm:flex-row">
          <LinkButton href="/pay-deposit/" variant="primary">
            Try Again
          </LinkButton>
          <LinkButton href="/contact/" variant="secondary">
            Contact Support
          </LinkButton>
        </div>
      </Container>
    </section>
  );
}
