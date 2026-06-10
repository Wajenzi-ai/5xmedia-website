import { ShieldCheck } from "lucide-react";
import { Container } from "@/components/container";
import { PaystackForm } from "@/components/paystack-form";
import { SectionHeader } from "@/components/section-header";
import { createMetadata } from "@/lib/seo";

export const metadata = createMetadata({
  title: "Pay Deposit",
  description:
    "Pay your 5X Media onboarding deposit securely through the Paystack inline payment flow.",
  path: "/pay-deposit/"
});

export default function PayDepositPage() {
  return (
    <>
      <section className="bg-ink py-20 text-white">
        <Container className="grid gap-12 lg:grid-cols-[0.85fr_1.15fr] lg:items-start">
          <div>
            <p className="text-sm font-semibold uppercase tracking-[0.18em] text-blue-200">
              Client Deposit
            </p>
            <h1 className="mt-5 max-w-3xl text-5xl font-semibold leading-tight sm:text-6xl">
              Secure your onboarding slot.
            </h1>
            <p className="mt-6 text-lg leading-8 text-white/70">
              Use this page after your proposal has been agreed. Deposits are
              processed through Paystack Inline Payment and linked to your client
              details.
            </p>
            <div className="mt-8 rounded-lg border border-white/10 bg-white/10 p-5">
              <div className="flex gap-3">
                <ShieldCheck aria-hidden="true" className="h-6 w-6 text-pulse" />
                <div>
                  <h2 className="font-semibold">Secure payment flow</h2>
                  <p className="mt-2 text-sm leading-6 text-white/70">
                    Payments are processed through Paystack using encrypted
                    checkout. Your onboarding deposit is matched to the client
                    details submitted on this page.
                  </p>
                </div>
              </div>
            </div>
          </div>
          <PaystackForm />
        </Container>
      </section>

      <section className="bg-white py-16">
        <Container>
          <SectionHeader
            title="After payment"
            description="The team confirms your deposit, finalises onboarding documents, and schedules the discovery and strategy sessions for your engagement."
            align="center"
          />
        </Container>
      </section>
    </>
  );
}
