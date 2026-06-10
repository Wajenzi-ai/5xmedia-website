import Image from "next/image";
import { ArrowUpRight, BarChart3, Heart, MessageCircle, TrendingUp } from "lucide-react";

export function HeroVisual() {
  return (
    <div className="relative mx-auto w-full max-w-xl">
      <div className="absolute -right-4 top-8 hidden rounded-lg border border-white/15 bg-white/10 p-4 shadow-glow backdrop-blur-xl sm:block">
        <div className="flex items-center gap-2 text-sm font-semibold text-white">
          <TrendingUp aria-hidden="true" className="h-4 w-4 text-pulse" />
          4.8x ROAS lift
        </div>
      </div>
      <div className="overflow-hidden rounded-lg border border-white/15 bg-white/10 shadow-premium">
        <div className="relative h-64 sm:h-80">
          <Image
            src="https://images.unsplash.com/photo-1551288049-bebda4e38f71?auto=format&fit=crop&w=1400&q=80"
            alt="Marketing performance dashboard"
            fill
            priority
            className="object-cover"
            sizes="(min-width: 1024px) 42vw, 100vw"
          />
          <div className="absolute inset-0 bg-gradient-to-tr from-black/80 via-black/40 to-blue-500/20" />
          <div className="absolute left-5 right-5 top-5 rounded-lg border border-white/15 bg-black/50 p-4 backdrop-blur-xl">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-xs font-semibold uppercase tracking-[0.18em] text-blue-200">
                  Growth Command
                </p>
                <p className="mt-1 text-lg font-semibold text-white">Campaign performance</p>
              </div>
              <ArrowUpRight aria-hidden="true" className="h-5 w-5 text-pulse" />
            </div>
            <div className="mt-5 grid grid-cols-3 gap-3">
              {[
                ["Views", "12.4M"],
                ["Leads", "2,840"],
                ["Revenue", "£186K"]
              ].map(([label, value]) => (
                <div key={label} className="rounded-lg border border-white/10 bg-white/10 p-3">
                  <p className="text-[11px] text-white/60">{label}</p>
                  <p className="mt-1 text-sm font-bold text-white">{value}</p>
                </div>
              ))}
            </div>
          </div>
        </div>
        <div className="grid grid-cols-3 gap-px bg-white/10">
          {[
            { label: "Reach", value: "+218%", icon: BarChart3 },
            { label: "Saves", value: "+74%", icon: Heart },
            { label: "Enquiries", value: "+39%", icon: MessageCircle }
          ].map(({ label, value, icon: Icon }) => (
            <div key={label} className="bg-white px-4 py-4">
              <Icon aria-hidden="true" className="h-4 w-4 text-electric" />
              <p className="mt-3 text-xs text-neutral-500">{label}</p>
              <p className="mt-1 text-base font-bold text-ink">{value}</p>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
