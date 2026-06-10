type Env = {
  LEADS_WEBHOOK_URL?: string;
  RESEND_API_KEY?: string;
  LEADS_TO_EMAIL?: string;
  LEADS_FROM_EMAIL?: string;
};

type PagesContext = {
  request: Request;
  env: Env;
};

const corsHeaders = {
  "Access-Control-Allow-Origin": "*",
  "Access-Control-Allow-Methods": "POST, OPTIONS",
  "Access-Control-Allow-Headers": "Content-Type"
};

function jsonResponse(body: unknown, init: ResponseInit = {}) {
  return new Response(JSON.stringify(body), {
    ...init,
    headers: {
      "Content-Type": "application/json",
      ...corsHeaders,
      ...(init.headers || {})
    }
  });
}

function formatLeadEmail(payload: Record<string, unknown>) {
  return Object.entries(payload)
    .map(([key, value]) => `${key}: ${String(value || "")}`)
    .join("\n");
}

async function sendWebhook(url: string, payload: Record<string, unknown>) {
  const response = await fetch(url, {
    method: "POST",
    headers: {
      "Content-Type": "application/json"
    },
    body: JSON.stringify(payload)
  });

  if (!response.ok) {
    throw new Error("Lead webhook rejected the submission.");
  }
}

async function sendResendEmail(env: Env, payload: Record<string, unknown>) {
  if (!env.RESEND_API_KEY || !env.LEADS_TO_EMAIL) {
    throw new Error("Email provider is not configured.");
  }

  const response = await fetch("https://api.resend.com/emails", {
    method: "POST",
    headers: {
      Authorization: `Bearer ${env.RESEND_API_KEY}`,
      "Content-Type": "application/json"
    },
    body: JSON.stringify({
      from: env.LEADS_FROM_EMAIL || "5X Media <leads@5xmedia.uk>",
      to: [env.LEADS_TO_EMAIL],
      subject: `New 5X Media ${String(payload.formType || "lead")} enquiry`,
      text: formatLeadEmail(payload)
    })
  });

  if (!response.ok) {
    throw new Error("Email provider rejected the submission.");
  }
}

export async function onRequestOptions() {
  return new Response(null, { status: 204, headers: corsHeaders });
}

export async function onRequestPost({ request, env }: PagesContext) {
  let payload: Record<string, unknown>;

  try {
    payload = (await request.json()) as Record<string, unknown>;
  } catch {
    return jsonResponse({ ok: false, message: "Invalid form payload." }, { status: 400 });
  }

  const email = String(payload.email || "");
  const formType = String(payload.formType || "");

  if (!email.includes("@") || !formType) {
    return jsonResponse(
      { ok: false, message: "Please include a valid email address." },
      { status: 400 }
    );
  }

  try {
    if (env.LEADS_WEBHOOK_URL) {
      await sendWebhook(env.LEADS_WEBHOOK_URL, payload);
    } else {
      await sendResendEmail(env, payload);
    }

    return jsonResponse({ ok: true });
  } catch (error) {
    return jsonResponse(
      {
        ok: false,
        message:
          error instanceof Error
            ? error.message
            : "Lead capture is not configured."
      },
      { status: 502 }
    );
  }
}
