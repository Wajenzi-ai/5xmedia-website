"use client";

import { useRouter } from "next/navigation";
import { useState } from "react";
import { submitLead } from "@/components/form-utils";

export function FreeAuditForm() {
  const router = useRouter();
  const [error, setError] = useState("");
  const [submitting, setSubmitting] = useState(false);

  return (
    <form
      className="grid gap-4 rounded-lg border border-white/10 bg-white p-5 shadow-premium"
      onSubmit={async (event) => {
        event.preventDefault();
        setError("");
        setSubmitting(true);
        const formData = new FormData(event.currentTarget);
        const result = await submitLead("free-audit", Object.fromEntries(formData) as Record<string, string>);
        setSubmitting(false);

        if (result.ok) {
          router.push("/thank-you/");
        } else {
          setError(result.message);
        }
      }}
    >
      <label className="grid gap-2 text-sm font-semibold text-ink">
        Name
        <input required name="name" className="rounded-lg border border-line px-4 py-3 font-normal outline-none focus:border-electric" />
      </label>
      <label className="grid gap-2 text-sm font-semibold text-ink">
        Company
        <input required name="company" className="rounded-lg border border-line px-4 py-3 font-normal outline-none focus:border-electric" />
      </label>
      <label className="grid gap-2 text-sm font-semibold text-ink">
        Website
        <input required type="url" name="website" placeholder="https://yourbrand.co.uk" className="rounded-lg border border-line px-4 py-3 font-normal outline-none focus:border-electric" />
      </label>
      <label className="grid gap-2 text-sm font-semibold text-ink">
        Email
        <input required type="email" name="email" className="rounded-lg border border-line px-4 py-3 font-normal outline-none focus:border-electric" />
      </label>
      <button type="submit" disabled={submitting} className="rounded-full bg-electric px-5 py-3 text-sm font-semibold text-white transition hover:bg-blue-500 disabled:cursor-not-allowed disabled:opacity-70">
        {submitting ? "Requesting..." : "Request Free Audit"}
      </button>
      {error ? (
        <p className="rounded-lg bg-red-50 px-4 py-3 text-sm font-semibold text-red-700">
          {error}
        </p>
      ) : null}
    </form>
  );
}
