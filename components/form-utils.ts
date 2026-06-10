"use client";

import { siteConfig } from "@/lib/seo";

type SubmissionResult =
  | { ok: true }
  | { ok: false; message: string };

type LeadPayload = Record<string, string>;

export async function submitLead(
  formType: string,
  payload: LeadPayload
): Promise<SubmissionResult> {
  const endpoint = process.env.NEXT_PUBLIC_LEADS_ENDPOINT || "/api/leads";

  if (!endpoint) {
    return {
      ok: false,
      message: `Lead capture is not connected yet. Before launch, set NEXT_PUBLIC_LEADS_ENDPOINT or email ${siteConfig.email}.`
    };
  }

  try {
    const response = await fetch(endpoint, {
      method: "POST",
      headers: {
        "Content-Type": "application/json"
      },
      body: JSON.stringify({
        formType,
        domain: siteConfig.domain,
        submittedAt: new Date().toISOString(),
        ...payload
      })
    });

    if (!response.ok) {
      return {
        ok: false,
        message:
          "We could not submit the form. Please email hello@5xmedia.uk and we will help right away."
      };
    }

    return { ok: true };
  } catch {
    return {
      ok: false,
      message:
        "We could not submit the form. Please email hello@5xmedia.uk and we will help right away."
    };
  }
}
