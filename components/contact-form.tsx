"use client";

import { useState } from "react";
import { submitLead } from "@/components/form-utils";

export function ContactForm() {
  const [sent, setSent] = useState(false);
  const [error, setError] = useState("");
  const [submitting, setSubmitting] = useState(false);

  return (
    <form
      className="grid gap-4 rounded-lg border border-line bg-white p-5 shadow-sm"
      onSubmit={async (event) => {
        event.preventDefault();
        setError("");
        setSubmitting(true);
        const formData = new FormData(event.currentTarget);
        const result = await submitLead("contact", Object.fromEntries(formData) as Record<string, string>);
        setSubmitting(false);

        if (result.ok) {
          setSent(true);
          event.currentTarget.reset();
        } else {
          setError(result.message);
        }
      }}
    >
      <div className="grid gap-4 sm:grid-cols-2">
        <label className="grid gap-2 text-sm font-semibold text-ink">
          Name
          <input required name="name" className="rounded-lg border border-line px-4 py-3 font-normal outline-none focus:border-electric" />
        </label>
        <label className="grid gap-2 text-sm font-semibold text-ink">
          Company
          <input required name="company" className="rounded-lg border border-line px-4 py-3 font-normal outline-none focus:border-electric" />
        </label>
      </div>
      <div className="grid gap-4 sm:grid-cols-2">
        <label className="grid gap-2 text-sm font-semibold text-ink">
          Email
          <input required type="email" name="email" className="rounded-lg border border-line px-4 py-3 font-normal outline-none focus:border-electric" />
        </label>
        <label className="grid gap-2 text-sm font-semibold text-ink">
          Phone
          <input required type="tel" name="phone" className="rounded-lg border border-line px-4 py-3 font-normal outline-none focus:border-electric" />
        </label>
      </div>
      <label className="grid gap-2 text-sm font-semibold text-ink">
        Budget
        <select name="budget" className="rounded-lg border border-line px-4 py-3 font-normal outline-none focus:border-electric">
          <option>£1,500 - £3,000/month</option>
          <option>£3,000 - £6,000/month</option>
          <option>£6,000 - £10,000/month</option>
          <option>£10,000+/month</option>
        </select>
      </label>
      <label className="grid gap-2 text-sm font-semibold text-ink">
        Message
        <textarea required name="message" rows={5} className="rounded-lg border border-line px-4 py-3 font-normal outline-none focus:border-electric" />
      </label>
      <button type="submit" disabled={submitting} className="rounded-full bg-electric px-5 py-3 text-sm font-semibold text-white transition hover:bg-blue-500 disabled:cursor-not-allowed disabled:opacity-70">
        {submitting ? "Sending..." : "Send Enquiry"}
      </button>
      {sent ? (
        <p className="rounded-lg bg-green-50 px-4 py-3 text-sm font-semibold text-green-700">
          Thank you. Your enquiry has been captured for the 5X Media team.
        </p>
      ) : null}
      {error ? (
        <p className="rounded-lg bg-red-50 px-4 py-3 text-sm font-semibold text-red-700">
          {error}
        </p>
      ) : null}
    </form>
  );
}
