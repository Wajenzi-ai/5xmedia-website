# 5X Media Website

Production-ready Next.js agency website for `5xmedia.uk`.

## Stack

- Next.js App Router
- TypeScript
- Tailwind CSS
- Framer Motion
- Static export for Cloudflare Pages

## Local Development

```bash
npm install
npm run dev
```

## Production Build

```bash
npm run build
```

Cloudflare Pages output directory: `out`

## Environment Variables

Create `.env.local` for local testing:

```bash
NEXT_PUBLIC_PAYSTACK_PUBLIC_KEY=pk_live_e699385e4789eeba8ee153299bf178dddf2598a5
NEXT_PUBLIC_PAYSTACK_CURRENCY=GBP
NEXT_PUBLIC_CALENDLY_URL=https://calendly.com/5xmedia/strategy-call
NEXT_PUBLIC_LEADS_ENDPOINT=/api/leads
LEADS_WEBHOOK_URL=https://your-crm-or-automation-webhook.example/submit
RESEND_API_KEY=re_replace_if_using_resend
LEADS_TO_EMAIL=hello@5xmedia.uk
LEADS_FROM_EMAIL=5X Media <leads@5xmedia.uk>
```

Lead forms submit to `/api/leads` by default. On Cloudflare Pages, configure either `LEADS_WEBHOOK_URL` to forward leads into a CRM/Zapier/Make workflow, or configure `RESEND_API_KEY` and `LEADS_TO_EMAIL` to email lead submissions. The Paystack form includes the supplied live public key by default, and `NEXT_PUBLIC_PAYSTACK_PUBLIC_KEY` can override it in Cloudflare Pages.
