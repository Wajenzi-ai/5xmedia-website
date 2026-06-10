import { Container } from "@/components/container";
import { createMetadata, siteConfig } from "@/lib/seo";

export const metadata = createMetadata({
  title: "Terms & Conditions",
  description:
    "Read the 5X Media agency terms covering services, proposals, payments, client responsibilities, intellectual property, and limitations.",
  path: "/terms-conditions/"
});

const sections = [
  {
    title: "1. Introduction",
    body:
      "These Terms & Conditions govern use of 5xmedia.uk and the engagement of 5X Media for agency services. By using the website, requesting a proposal, paying a deposit, or approving a scope of work, you agree to these terms unless a signed agreement states otherwise."
  },
  {
    title: "2. Services",
    body:
      "5X Media provides social media management, paid advertising, content creation, influencer marketing, branding, strategy consulting, reporting, and related growth services. Exact deliverables, timelines, fees, and responsibilities are confirmed in a proposal, statement of work, or written agreement."
  },
  {
    title: "3. Proposals and Scope",
    body:
      "Proposals are valid for the period stated in the proposal. Work outside the agreed scope may require a separate estimate, change order, or revised timeline. We may decline work that conflicts with platform policies, legal obligations, or our professional standards."
  },
  {
    title: "4. Client Responsibilities",
    body:
      "Clients must provide timely access, approvals, brand assets, accurate information, platform permissions, payment details, and feedback. Delays in client input may affect timelines, delivery dates, campaign performance, or launch windows."
  },
  {
    title: "5. Fees, Deposits, and Payment",
    body:
      "Fees are payable as stated in the proposal or invoice. Deposits may be required before onboarding or production begins. Retainers are usually billed monthly in advance. Late payment may pause work, delay delivery, or incur reasonable recovery costs."
  },
  {
    title: "6. Paid Media and Third-Party Costs",
    body:
      "Agency fees exclude advertising spend, creator fees, licensing, stock assets, software, production costs, travel, and third-party platform charges unless explicitly stated. Clients remain responsible for approving and funding paid media budgets."
  },
  {
    title: "7. Performance and Results",
    body:
      "We use reasonable skill, strategic judgment, and professional care, but we cannot guarantee revenue, rankings, impressions, engagement, follower growth, platform approvals, ad delivery, or specific commercial outcomes. Performance depends on many factors outside our control."
  },
  {
    title: "8. Intellectual Property",
    body:
      "Unless agreed otherwise, clients receive usage rights to final approved deliverables once all related invoices are paid. 5X Media retains ownership of pre-existing methods, systems, templates, know-how, drafts, unused concepts, and internal processes."
  },
  {
    title: "9. Portfolio Use",
    body:
      "We may reference client work, campaign results, creative examples, and testimonials in our portfolio or marketing unless a written confidentiality restriction is agreed."
  },
  {
    title: "10. Confidentiality",
    body:
      "Both parties must protect confidential business, financial, technical, creative, and customer information shared during an engagement. Confidentiality obligations do not apply to information already public or independently developed."
  },
  {
    title: "11. Termination",
    body:
      "Either party may terminate according to the notice period in the proposal or written agreement. Fees for completed work, committed third-party costs, and notice periods remain payable."
  },
  {
    title: "12. Liability",
    body:
      "To the fullest extent permitted by law, 5X Media is not liable for indirect, consequential, or loss-of-profit damages. Our total liability is limited to fees paid for the relevant services giving rise to the claim, except where liability cannot legally be limited."
  },
  {
    title: "13. Website Use",
    body:
      "Website content is provided for general information and does not create an agency-client relationship until a proposal or agreement is accepted. You must not misuse the website, attempt unauthorised access, or copy content without permission."
  },
  {
    title: "14. Governing Law",
    body:
      "These terms are governed by the laws of England and Wales, unless a signed agreement specifies another jurisdiction."
  }
];

export default function TermsConditionsPage() {
  return (
    <section className="bg-white py-20">
      <Container className="max-w-4xl">
        <p className="text-sm font-semibold uppercase tracking-[0.18em] text-electric">
          Legal
        </p>
        <h1 className="mt-5 text-5xl font-semibold text-ink">Terms & Conditions</h1>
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
