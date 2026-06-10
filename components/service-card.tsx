import Link from "next/link";
import { BarChart3, Compass, Megaphone, Palette, Users, Video } from "lucide-react";
import type { Service } from "@/lib/content";

const icons = {
  "social-media-management": BarChart3,
  "paid-advertising": Megaphone,
  "content-creation": Video,
  "influencer-marketing": Users,
  branding: Palette,
  "strategy-consulting": Compass
};

type ServiceCardProps = {
  service: Service;
};

export function ServiceCard({ service }: ServiceCardProps) {
  const Icon = icons[service.slug as keyof typeof icons] ?? BarChart3;

  return (
    <Link
      href={`/services/${service.slug}/`}
      className="group block rounded-lg border border-line bg-white p-6 shadow-sm transition hover:-translate-y-1 hover:border-electric/40 hover:shadow-premium"
    >
      <div className="flex h-11 w-11 items-center justify-center rounded-lg bg-blue-50 text-electric">
        <Icon aria-hidden="true" className="h-5 w-5" />
      </div>
      <h3 className="mt-5 text-xl font-semibold text-ink">{service.title}</h3>
      <p className="mt-3 text-sm leading-6 text-neutral-600">{service.short}</p>
      <p className="mt-5 text-sm font-semibold text-electric">Explore service</p>
    </Link>
  );
}
