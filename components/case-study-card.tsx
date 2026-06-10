import Image from "next/image";
import Link from "next/link";
import { ArrowRight } from "lucide-react";
import type { CaseStudy } from "@/lib/content";

type CaseStudyCardProps = {
  study: CaseStudy;
};

export function CaseStudyCard({ study }: CaseStudyCardProps) {
  return (
    <Link
      href={`/case-studies/${study.slug}/`}
      className="group overflow-hidden rounded-lg border border-line bg-white shadow-sm transition hover:-translate-y-1 hover:shadow-premium"
    >
      <div className="relative h-56">
        <Image
          src={study.image}
          alt={`${study.client} case study`}
          fill
          className="object-cover transition duration-500 group-hover:scale-105"
          sizes="(min-width: 1024px) 31vw, 100vw"
        />
        <div className="absolute left-4 top-4 rounded-full bg-white/90 px-3 py-1 text-xs font-semibold text-ink">
          {study.industry}
        </div>
      </div>
      <div className="p-6">
        <p className="text-sm font-semibold uppercase tracking-[0.18em] text-electric">
          {study.client}
        </p>
        <h3 className="mt-3 text-xl font-semibold leading-snug text-ink">{study.headline}</h3>
        <p className="mt-3 text-sm leading-6 text-neutral-600">{study.summary}</p>
        <div className="mt-5 grid grid-cols-3 gap-3">
          {study.metrics.slice(0, 3).map((metric) => (
            <div key={metric.label}>
              <p className="text-base font-bold text-ink">{metric.value}</p>
              <p className="mt-1 text-[11px] leading-4 text-neutral-500">{metric.label}</p>
            </div>
          ))}
        </div>
        <p className="mt-6 inline-flex items-center gap-2 text-sm font-semibold text-electric">
          Read case study
          <ArrowRight aria-hidden="true" className="h-4 w-4" />
        </p>
      </div>
    </Link>
  );
}
