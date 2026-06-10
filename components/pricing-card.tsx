import Link from "next/link";
import { Check } from "lucide-react";
import { formatCurrency, cn } from "@/lib/utils";

type PricingCardProps = {
  plan: {
    name: string;
    price: number;
    description: string;
    features: string[];
    cta: string;
    highlighted?: boolean;
  };
};

export function PricingCard({ plan }: PricingCardProps) {
  return (
    <div
      className={cn(
        "rounded-lg border bg-white p-6 shadow-sm",
        plan.highlighted
          ? "border-electric shadow-glow ring-2 ring-electric/20"
          : "border-line"
      )}
    >
      {plan.highlighted ? (
        <p className="mb-4 inline-flex rounded-full bg-blue-50 px-3 py-1 text-xs font-bold uppercase tracking-[0.18em] text-electric">
          Most Popular
        </p>
      ) : null}
      <h3 className="text-2xl font-semibold text-ink">{plan.name}</h3>
      <p className="mt-3 min-h-16 text-sm leading-6 text-neutral-600">{plan.description}</p>
      <div className="mt-6 flex items-end gap-2">
        <p className="text-4xl font-bold text-ink">{formatCurrency(plan.price)}</p>
        <p className="pb-1 text-sm text-neutral-500">/ month</p>
      </div>
      <ul className="mt-6 space-y-3">
        {plan.features.map((feature) => (
          <li key={feature} className="flex gap-3 text-sm leading-6 text-neutral-700">
            <Check aria-hidden="true" className="mt-1 h-4 w-4 shrink-0 text-pulse" />
            <span>{feature}</span>
          </li>
        ))}
      </ul>
      <Link
        href="/book-a-call/"
        className={cn(
          "mt-8 inline-flex w-full items-center justify-center rounded-full px-5 py-3 text-sm font-semibold transition",
          plan.highlighted
            ? "bg-electric text-white hover:bg-blue-500"
            : "bg-ink text-white hover:bg-neutral-800"
        )}
      >
        {plan.cta}
      </Link>
    </div>
  );
}
