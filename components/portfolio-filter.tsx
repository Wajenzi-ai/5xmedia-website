"use client";

import Image from "next/image";
import { useMemo, useState } from "react";
import { cn } from "@/lib/utils";

type PortfolioItem = {
  title: string;
  category: string;
  image: string;
};

type PortfolioFilterProps = {
  items: PortfolioItem[];
};

export function PortfolioFilter({ items }: PortfolioFilterProps) {
  const categories = useMemo(
    () => ["All", ...Array.from(new Set(items.map((item) => item.category)))],
    [items]
  );
  const [active, setActive] = useState("All");
  const visible = active === "All" ? items : items.filter((item) => item.category === active);

  return (
    <div>
      <div className="flex flex-wrap gap-2">
        {categories.map((category) => (
          <button
            key={category}
            type="button"
            onClick={() => setActive(category)}
            className={cn(
              "rounded-full border px-4 py-2 text-sm font-semibold transition",
              active === category
                ? "border-ink bg-ink text-white"
                : "border-line bg-white text-ink hover:border-electric"
            )}
          >
            {category}
          </button>
        ))}
      </div>

      <div className="mt-8 grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
        {visible.map((item) => (
          <article key={item.title} className="overflow-hidden rounded-lg border border-line bg-white">
            <div className="relative aspect-[4/5]">
              <Image
                src={item.image}
                alt={item.title}
                fill
                className="object-cover"
                sizes="(min-width: 1024px) 25vw, (min-width: 640px) 50vw, 100vw"
              />
            </div>
            <div className="p-4">
              <p className="text-xs font-bold uppercase tracking-[0.18em] text-electric">
                {item.category}
              </p>
              <h3 className="mt-2 text-base font-semibold text-ink">{item.title}</h3>
            </div>
          </article>
        ))}
      </div>
    </div>
  );
}
