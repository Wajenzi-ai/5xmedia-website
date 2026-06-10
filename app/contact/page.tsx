import { Clock, Mail, MapPin, Phone } from "lucide-react";
import { ContactForm } from "@/components/contact-form";
import { Container } from "@/components/container";
import { SectionHeader } from "@/components/section-header";
import { siteConfig, createMetadata } from "@/lib/seo";

export const metadata = createMetadata({
  title: "Contact",
  description:
    "Contact 5X Media to discuss social media management, paid advertising, content creation, influencer marketing, branding, and growth strategy.",
  path: "/contact/"
});

export default function ContactPage() {
  return (
    <>
      <section className="bg-ink py-20 text-white">
        <Container>
          <p className="text-sm font-semibold uppercase tracking-[0.18em] text-blue-200">
            Contact
          </p>
          <h1 className="mt-5 max-w-4xl text-5xl font-semibold leading-tight sm:text-6xl">
            Tell us where your brand needs to grow next.
          </h1>
          <p className="mt-6 max-w-2xl text-lg leading-8 text-white/70">
            Share your goals, current channels, and budget. We will respond with
            the best next step for your brand.
          </p>
        </Container>
      </section>

      <section className="bg-mist py-20">
        <Container className="grid gap-10 lg:grid-cols-[1.1fr_0.9fr]">
          <ContactForm />
          <div className="grid gap-5">
            <article className="rounded-lg border border-line bg-white p-6 shadow-sm">
              <SectionHeader
                title="Contact Information"
                description="For strategy calls, campaign enquiries, partnerships, and press."
              />
              <ul className="mt-6 grid gap-4 text-sm text-neutral-700">
                <li className="flex gap-3">
                  <Mail aria-hidden="true" className="h-5 w-5 text-electric" />
                  <a href={`mailto:${siteConfig.email}`} className="font-semibold text-ink">
                    {siteConfig.email}
                  </a>
                </li>
                <li className="flex gap-3">
                  <Phone aria-hidden="true" className="h-5 w-5 text-electric" />
                  <a href={`tel:${siteConfig.phone.replace(/\s/g, "")}`} className="font-semibold text-ink">
                    {siteConfig.phone}
                  </a>
                </li>
                <li className="flex gap-3">
                  <MapPin aria-hidden="true" className="h-5 w-5 text-electric" />
                  <span>UK-based, serving clients across the UK and internationally</span>
                </li>
                <li className="flex gap-3">
                  <Clock aria-hidden="true" className="h-5 w-5 text-electric" />
                  <span>Monday to Friday, 9:00 to 18:00 UK time</span>
                </li>
              </ul>
            </article>
            <article className="overflow-hidden rounded-lg border border-line bg-white shadow-sm">
              <div className="relative h-72 bg-neutral-100">
                <div className="absolute inset-0 bg-[linear-gradient(90deg,rgba(10,10,10,0.08)_1px,transparent_1px),linear-gradient(rgba(10,10,10,0.08)_1px,transparent_1px)] bg-[size:32px_32px]" />
                <div className="absolute left-1/2 top-1/2 grid h-16 w-16 -translate-x-1/2 -translate-y-1/2 place-items-center rounded-full bg-electric text-white shadow-glow">
                  <MapPin aria-hidden="true" className="h-7 w-7" />
                </div>
              </div>
              <div className="p-5">
                <h2 className="text-lg font-semibold text-ink">UK & International Coverage</h2>
                <p className="mt-2 text-sm leading-6 text-neutral-600">
                  5X Media works with businesses across the UK and internationally.
                  Add a live Google Maps embed once a public office address is confirmed.
                </p>
              </div>
            </article>
          </div>
        </Container>
      </section>
    </>
  );
}
