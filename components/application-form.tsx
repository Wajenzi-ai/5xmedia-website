"use client";

import { useState } from "react";
import { submitLead } from "@/components/form-utils";

export function ApplicationForm() {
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
        const result = await submitLead("careers", Object.fromEntries(formData) as Record<string, string>);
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
          Email
          <input required type="email" name="email" className="rounded-lg border border-line px-4 py-3 font-normal outline-none focus:border-electric" />
        </label>
      </div>
      <label className="grid gap-2 text-sm font-semibold text-ink">
        Role
        <select name="role" className="rounded-lg border border-line px-4 py-3 font-normal outline-none focus:border-electric">
          <option>Paid Social Strategist</option>
          <option>Short-Form Video Editor</option>
          <option>Account Growth Manager</option>
          <option>General Application</option>
        </select>
      </label>
      <label className="grid gap-2 text-sm font-semibold text-ink">
        Portfolio or LinkedIn URL
        <input required type="url" name="portfolio" className="rounded-lg border border-line px-4 py-3 font-normal outline-none focus:border-electric" />
      </label>
      <label className="grid gap-2 text-sm font-semibold text-ink">
        Why 5X Media?
        <textarea required name="message" rows={5} className="rounded-lg border border-line px-4 py-3 font-normal outline-none focus:border-electric" />
      </label>
      <button type="submit" disabled={submitting} className="rounded-full bg-ink px-5 py-3 text-sm font-semibold text-white transition hover:bg-neutral-800 disabled:cursor-not-allowed disabled:opacity-70">
        {submitting ? "Submitting..." : "Submit Application"}
      </button>
      {sent ? (
        <p className="rounded-lg bg-green-50 px-4 py-3 text-sm font-semibold text-green-700">
          Application received. We will review your details and follow up if there is a strong fit.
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
