"use client";

import Script from "next/script";
import { useMemo, useState } from "react";
import { useRouter } from "next/navigation";
import { services } from "@/lib/content";
import { siteConfig } from "@/lib/seo";

declare global {
  interface Window {
    PaystackPop?: {
      setup: (options: {
        key: string;
        email: string;
        amount: number;
        currency: string;
        ref: string;
        metadata: Record<string, unknown>;
        callback: (response: { reference: string }) => void;
        onClose: () => void;
      }) => { openIframe: () => void };
    };
  }
}

type PaymentState = {
  clientName: string;
  companyName: string;
  email: string;
  phone: string;
  service: string;
  amount: string;
};

const initialState: PaymentState = {
  clientName: "",
  companyName: "",
  email: "",
  phone: "",
  service: "Social Media Management",
  amount: "500"
};

const defaultPaystackPublicKey = "pk_live_e699385e4789eeba8ee153299bf178dddf2598a5";

export function PaystackForm() {
  const [values, setValues] = useState(initialState);
  const [error, setError] = useState("");
  const router = useRouter();
  const publicKey =
    process.env.NEXT_PUBLIC_PAYSTACK_PUBLIC_KEY || defaultPaystackPublicKey;
  const currency = process.env.NEXT_PUBLIC_PAYSTACK_CURRENCY || "USD";
  const amountNumber = useMemo(() => Number(values.amount || 0), [values.amount]);

  function update(field: keyof PaymentState, value: string) {
    setValues((current) => ({ ...current, [field]: value }));
  }

  function submit(event: React.FormEvent<HTMLFormElement>) {
    event.preventDefault();
    setError("");

    if (!values.clientName || !values.email || amountNumber <= 0) {
      setError("Please complete the required fields and enter a valid deposit amount.");
      return;
    }

    if (!publicKey) {
      setError(
        `Paystack is not connected yet. Add NEXT_PUBLIC_PAYSTACK_PUBLIC_KEY before launch or email ${siteConfig.email}.`
      );
      return;
    }

    if (!window.PaystackPop) {
      setError("Paystack could not load. Please refresh the page or contact the 5X Media team.");
      return;
    }

    const handler = window.PaystackPop.setup({
      key: publicKey,
      email: values.email,
      amount: Math.round(amountNumber * 100),
      currency,
      ref: `5XM-${Date.now()}`,
      metadata: {
        custom_fields: [
          { display_name: "Client Name", variable_name: "client_name", value: values.clientName },
          { display_name: "Company Name", variable_name: "company_name", value: values.companyName },
          { display_name: "Phone", variable_name: "phone", value: values.phone },
          { display_name: "Service", variable_name: "service", value: values.service }
        ]
      },
      callback: () => router.push("/payment-success/"),
      onClose: () => router.push("/payment-failed/")
    });

    handler.openIframe();
  }

  return (
    <>
      <Script src="https://js.paystack.co/v1/inline.js" strategy="lazyOnload" />
      <form onSubmit={submit} className="grid gap-4 rounded-lg border border-line bg-white p-5 shadow-premium">
        <div className="grid gap-4 sm:grid-cols-2">
          <label className="grid gap-2 text-sm font-semibold text-ink">
            Client Name
            <input required value={values.clientName} onChange={(event) => update("clientName", event.target.value)} className="rounded-lg border border-line px-4 py-3 font-normal outline-none focus:border-electric" />
          </label>
          <label className="grid gap-2 text-sm font-semibold text-ink">
            Company Name
            <input required value={values.companyName} onChange={(event) => update("companyName", event.target.value)} className="rounded-lg border border-line px-4 py-3 font-normal outline-none focus:border-electric" />
          </label>
        </div>
        <div className="grid gap-4 sm:grid-cols-2">
          <label className="grid gap-2 text-sm font-semibold text-ink">
            Email
            <input required type="email" value={values.email} onChange={(event) => update("email", event.target.value)} className="rounded-lg border border-line px-4 py-3 font-normal outline-none focus:border-electric" />
          </label>
          <label className="grid gap-2 text-sm font-semibold text-ink">
            Phone
            <input required type="tel" value={values.phone} onChange={(event) => update("phone", event.target.value)} className="rounded-lg border border-line px-4 py-3 font-normal outline-none focus:border-electric" />
          </label>
        </div>
        <label className="grid gap-2 text-sm font-semibold text-ink">
          Service Selected
          <select value={values.service} onChange={(event) => update("service", event.target.value)} className="rounded-lg border border-line px-4 py-3 font-normal outline-none focus:border-electric">
            {services.map((service) => (
              <option key={service.slug}>{service.title}</option>
            ))}
          </select>
        </label>
        <label className="grid gap-2 text-sm font-semibold text-ink">
          Deposit Amount
          <input required min="100" step="50" type="number" value={values.amount} onChange={(event) => update("amount", event.target.value)} className="rounded-lg border border-line px-4 py-3 font-normal outline-none focus:border-electric" />
        </label>
        <button type="submit" className="rounded-full bg-electric px-5 py-3 text-sm font-semibold text-white transition hover:bg-blue-500">
          Pay Deposit
        </button>
        {error ? <p className="rounded-lg bg-red-50 px-4 py-3 text-sm font-semibold text-red-700">{error}</p> : null}
      </form>
    </>
  );
}
