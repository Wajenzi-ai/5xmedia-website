import { Container } from "@/components/container";
import { createMetadata, siteConfig } from "@/lib/seo";

export const metadata = createMetadata({
  title: "Privacy Policy",
  description:
    "Read the 5X Media privacy policy explaining how personal data is collected, used, protected, and managed under UK GDPR principles.",
  path: "/privacy-policy/"
});

const sections = [
  {
    title: "1. Who We Are",
    body:
      "5X Media operates the website 5xmedia.uk and provides social media, content, paid advertising, branding, influencer marketing, and growth strategy services. For privacy questions, contact hello@5xmedia.uk."
  },
  {
    title: "2. Personal Data We Collect",
    body:
      "We may collect your name, company name, email address, phone number, website URL, budget range, message content, role application details, payment reference information, and information you voluntarily provide through forms, calls, email, or client onboarding."
  },
  {
    title: "3. How We Use Personal Data",
    body:
      "We use personal data to respond to enquiries, provide proposals, deliver services, manage client relationships, process deposits, improve website performance, recruit team members, send relevant business communications, and meet legal or accounting obligations."
  },
  {
    title: "4. Lawful Bases",
    body:
      "We process personal data where it is necessary for pre-contract or contract activity, where we have a legitimate interest in running and improving our agency, where we need to comply with legal obligations, or where you have given consent for a specific use."
  },
  {
    title: "5. Cookies and Analytics",
    body:
      "We may use essential cookies, analytics tools, advertising pixels, and similar technologies to understand website usage and improve marketing performance. Non-essential cookies should be managed in accordance with our Cookie Policy and any consent tools implemented on the website."
  },
  {
    title: "6. Payments",
    body:
      "Deposit payments may be processed through Paystack. Payment card details are handled by the payment provider and are not stored by 5X Media. We may store payment references, invoice details, and client contact information for accounting and service administration."
  },
  {
    title: "7. Sharing Data",
    body:
      "We may share personal data with service providers that help us operate the website, manage forms, process payments, deliver marketing services, provide analytics, host files, communicate with clients, or meet legal obligations. We do not sell personal data."
  },
  {
    title: "8. International Transfers",
    body:
      "Some service providers may process data outside the UK or European Economic Area. Where required, we rely on appropriate safeguards such as adequacy regulations, standard contractual clauses, or provider data protection terms."
  },
  {
    title: "9. Data Retention",
    body:
      "We keep personal data only for as long as necessary for the purpose it was collected, including service delivery, legal, accounting, dispute, and operational requirements. Enquiry and marketing data is reviewed periodically."
  },
  {
    title: "10. Your Rights",
    body:
      "Subject to applicable law, you may request access, correction, deletion, restriction, portability, objection to processing, or withdrawal of consent. You may also complain to the UK Information Commissioner's Office if you believe your data rights have been breached."
  },
  {
    title: "11. Security",
    body:
      "We use reasonable technical and organisational measures to protect personal data against unauthorised access, misuse, loss, alteration, or disclosure. No online service can guarantee absolute security."
  },
  {
    title: "12. Updates",
    body:
      "We may update this Privacy Policy to reflect legal, operational, or service changes. The latest version will be published on this page."
  }
];

export default function PrivacyPolicyPage() {
  return (
    <section className="bg-white py-20">
      <Container className="max-w-4xl">
        <p className="text-sm font-semibold uppercase tracking-[0.18em] text-electric">
          Legal
        </p>
        <h1 className="mt-5 text-5xl font-semibold text-ink">Privacy Policy</h1>
        <p className="mt-5 text-sm text-neutral-500">
          Effective date: 10 June 2026 · Website: {siteConfig.domain}
        </p>
        <div className="mt-10 space-y-8">
          {sections.map((section) => (
            <section key={section.title}>
              <h2 className="text-2xl font-semibold text-ink">{section.title}</h2>
              <p className="mt-3 text-base leading-8 text-neutral-700">{section.body}</p>
            </section>
          ))}
        </div>
      </Container>
    </section>
  );
}
