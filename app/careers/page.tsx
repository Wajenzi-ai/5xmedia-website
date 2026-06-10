import { Briefcase, HeartHandshake, Laptop, TrendingUp } from "lucide-react";
import { ApplicationForm } from "@/components/application-form";
import { Container } from "@/components/container";
import { SectionHeader } from "@/components/section-header";
import { openPositions } from "@/lib/content";
import { createMetadata } from "@/lib/seo";

export const metadata = createMetadata({
  title: "Careers",
  description:
    "Explore open roles at 5X Media across paid social, content production, account growth, and strategy.",
  path: "/careers/"
});

export default function CareersPage() {
  return (
    <>
      <section className="bg-ink py-20 text-white">
        <Container>
          <p className="text-sm font-semibold uppercase tracking-[0.18em] text-blue-200">
            Careers
          </p>
          <h1 className="mt-5 max-w-4xl text-5xl font-semibold leading-tight sm:text-6xl">
            Build premium growth systems with a sharp, remote-first team.
          </h1>
          <p className="mt-6 max-w-2xl text-lg leading-8 text-white/70">
            We look for commercially minded operators, creative thinkers, and
            performance-focused people who care about the quality of the work.
          </p>
        </Container>
      </section>

      <section className="bg-mist py-20">
        <Container>
          <SectionHeader
            eyebrow="Open Positions"
            title="Current opportunities."
            description="We hire for ownership, judgment, communication, and craft. If a role fits your strengths, we would like to hear from you."
          />
          <div className="mt-10 grid gap-5 lg:grid-cols-3">
            {openPositions.map((position) => (
              <article key={position.title} className="rounded-lg border border-line bg-white p-6 shadow-sm">
                <Briefcase aria-hidden="true" className="h-6 w-6 text-electric" />
                <h2 className="mt-5 text-xl font-semibold text-ink">{position.title}</h2>
                <p className="mt-2 text-sm font-semibold text-neutral-500">
                  {position.location} · {position.type}
                </p>
                <p className="mt-4 text-sm leading-6 text-neutral-600">{position.summary}</p>
              </article>
            ))}
          </div>
        </Container>
      </section>

      <section className="bg-white py-20">
        <Container className="grid gap-10 lg:grid-cols-2">
          <div>
            <SectionHeader
              eyebrow="Benefits"
              title="What working here feels like."
              description="A focused culture for people who want meaningful responsibility without unnecessary noise."
            />
            <div className="mt-8 grid gap-4 sm:grid-cols-2">
              {[
                { icon: Laptop, title: "Remote-first", text: "Flexible work with clear communication standards." },
                { icon: TrendingUp, title: "Growth craft", text: "Work on strategy, creative, paid media, and measurable results." },
                { icon: HeartHandshake, title: "Respectful clients", text: "Partner with ambitious brands that value expertise." },
                { icon: Briefcase, title: "Ownership", text: "Clear scopes, direct feedback, and room to lead." }
              ].map(({ icon: Icon, title, text }) => (
                <article key={title} className="rounded-lg border border-line bg-white p-5">
                  <Icon aria-hidden="true" className="h-5 w-5 text-pulse" />
                  <h3 className="mt-4 text-lg font-semibold text-ink">{title}</h3>
                  <p className="mt-2 text-sm leading-6 text-neutral-600">{text}</p>
                </article>
              ))}
            </div>
          </div>
          <div>
            <SectionHeader
              eyebrow="Culture"
              title="High standards, calm delivery."
              description="We care about smart strategy, polished creative, clean reporting, and treating clients and teammates with respect."
            />
            <div className="mt-8 rounded-lg bg-ink p-6 text-white">
              <p className="text-lg leading-8 text-white/75">
                Our team works in focused cycles: clear briefs, strong creative
                critique, weekly priorities, and measured improvement. We value
                people who can think independently, communicate clearly, and keep
                the client outcome in view.
              </p>
            </div>
          </div>
        </Container>
      </section>

      <section className="bg-mist py-20">
        <Container className="grid gap-10 lg:grid-cols-[0.8fr_1.2fr]">
          <SectionHeader
            eyebrow="Apply"
            title="Send your details."
            description="Share your portfolio, LinkedIn, or examples of work that show how you think and execute."
          />
          <ApplicationForm />
        </Container>
      </section>
    </>
  );
}
