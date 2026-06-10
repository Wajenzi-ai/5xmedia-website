import { Container } from "@/components/container";
import { createMetadata, siteConfig } from "@/lib/seo";

export const metadata = createMetadata({
  title: "Cookie Policy",
  description:
    "Read the 5X Media cookie policy explaining essential, analytics, advertising, and functional cookies used on 5xmedia.uk.",
  path: "/cookie-policy/"
});

const sections = [
  {
    title: "1. What Cookies Are",
    body:
      "Cookies are small text files placed on your device when you visit a website. They help websites function, remember preferences, understand usage, and support marketing or analytics."
  },
  {
    title: "2. How We Use Cookies",
    body:
      "5X Media may use cookies and similar technologies to keep the website secure, understand visitor behaviour, measure campaign performance, improve user experience, and support advertising or remarketing activity."
  },
  {
    title: "3. Essential Cookies",
    body:
      "Essential cookies are required for core website functionality, security, page navigation, form reliability, and payment or booking integrations. These cookies cannot usually be switched off without affecting the service."
  },
  {
    title: "4. Analytics Cookies",
    body:
      "Analytics cookies help us understand pages visited, traffic sources, device types, engagement patterns, and website performance. This information is used to improve the website and marketing content."
  },
  {
    title: "5. Advertising Cookies",
    body:
      "Advertising cookies or pixels may be used to measure paid campaign performance, build remarketing audiences, control ad delivery, and understand how visitors interact with our website after seeing an advert."
  },
  {
    title: "6. Functional Cookies",
    body:
      "Functional cookies may support embedded tools such as Calendly, video players, forms, or other third-party integrations that improve website functionality."
  },
  {
    title: "7. Third-Party Cookies",
    body:
      "Third-party services such as analytics providers, advertising platforms, payment processors, or booking tools may set their own cookies. Their use is governed by their own privacy and cookie policies."
  },
  {
    title: "8. Managing Cookies",
    body:
      "You can manage cookies through your browser settings and, where implemented, through the website cookie consent tool. Blocking some cookies may affect website features or measurement accuracy."
  },
  {
    title: "9. Updates",
    body:
      "We may update this Cookie Policy if our website, tools, or legal requirements change. The latest version will be published on this page."
  }
];

export default function CookiePolicyPage() {
  return (
    <section className="bg-white py-20">
      <Container className="max-w-4xl">
        <p className="text-sm font-semibold uppercase tracking-[0.18em] text-electric">
          Legal
        </p>
        <h1 className="mt-5 text-5xl font-semibold text-ink">Cookie Policy</h1>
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
