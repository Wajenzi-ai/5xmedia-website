import Link from "next/link";
import { Instagram, Linkedin, Mail, MapPin, Music2, Phone, Twitter } from "lucide-react";
import { navItems, services } from "@/lib/content";
import { siteConfig } from "@/lib/seo";

export function SiteFooter() {
  const socials = [
    { href: siteConfig.socials.instagram, label: "Instagram", icon: Instagram },
    { href: siteConfig.socials.linkedin, label: "LinkedIn", icon: Linkedin },
    { href: siteConfig.socials.tiktok, label: "TikTok", icon: Music2 },
    { href: siteConfig.socials.x, label: "X", icon: Twitter }
  ];

  return (
    <footer className="bg-ink text-white">
      <div className="mx-auto grid max-w-7xl gap-10 px-4 py-14 sm:px-6 lg:grid-cols-[1.25fr_1fr_1fr_1fr] lg:px-8">
        <div>
          <Link href="/" className="flex items-center gap-3" aria-label="5X Media home">
            <span className="grid h-10 w-10 place-items-center rounded-lg bg-white text-sm font-black text-ink">
              5X
            </span>
            <span className="text-lg font-bold tracking-wide">5X Media</span>
          </Link>
          <p className="mt-5 max-w-sm text-sm leading-6 text-white/70">
            Helping ambitious brands scale faster through social media, content,
            paid advertising, and strategic growth systems.
          </p>
          <div className="mt-6 flex gap-3">
            {socials.map(({ href, label, icon: Icon }) => (
              <a
                key={label}
                href={href}
                aria-label={label}
                className="grid h-10 w-10 place-items-center rounded-full border border-white/15 text-white/70 transition hover:border-white/40 hover:text-white"
              >
                <Icon aria-hidden="true" className="h-4 w-4" />
              </a>
            ))}
          </div>
        </div>

        <div>
          <h2 className="text-sm font-semibold uppercase tracking-[0.18em] text-white/50">
            Services
          </h2>
          <ul className="mt-5 space-y-3">
            {services.map((service) => (
              <li key={service.slug}>
                <Link
                  href={`/services/${service.slug}/`}
                  className="text-sm text-white/70 transition hover:text-white"
                >
                  {service.title}
                </Link>
              </li>
            ))}
          </ul>
        </div>

        <div>
          <h2 className="text-sm font-semibold uppercase tracking-[0.18em] text-white/50">
            Quick Links
          </h2>
          <ul className="mt-5 space-y-3">
            {[
              ...navItems,
              { href: "/free-audit/", label: "Free Audit" },
              { href: "/book-a-call/", label: "Book a Call" },
              { href: "/pay-deposit/", label: "Pay Deposit" },
              { href: "/careers/", label: "Careers" }
            ].map((item) => (
              <li key={item.href}>
                <Link href={item.href} className="text-sm text-white/70 transition hover:text-white">
                  {item.label}
                </Link>
              </li>
            ))}
          </ul>
        </div>

        <div>
          <h2 className="text-sm font-semibold uppercase tracking-[0.18em] text-white/50">
            Contact
          </h2>
          <ul className="mt-5 space-y-4 text-sm text-white/70">
            <li className="flex gap-3">
              <Mail aria-hidden="true" className="mt-0.5 h-4 w-4 text-electric" />
              <a href={`mailto:${siteConfig.email}`} className="hover:text-white">
                {siteConfig.email}
              </a>
            </li>
            <li className="flex gap-3">
              <Phone aria-hidden="true" className="mt-0.5 h-4 w-4 text-electric" />
              <a href={`tel:${siteConfig.phone.replace(/\s/g, "")}`} className="hover:text-white">
                {siteConfig.phone}
              </a>
            </li>
            <li className="flex gap-3">
              <MapPin aria-hidden="true" className="mt-0.5 h-4 w-4 text-electric" />
              <span>UK-based, serving clients worldwide</span>
            </li>
          </ul>
        </div>
      </div>

      <div className="border-t border-white/10">
        <div className="mx-auto flex max-w-7xl flex-col gap-4 px-4 py-6 text-sm text-white/50 sm:flex-row sm:items-center sm:justify-between sm:px-6 lg:px-8">
          <p>Copyright {new Date().getFullYear()} 5X Media. All rights reserved.</p>
          <div className="flex flex-wrap gap-4">
            <Link href="/privacy-policy/" className="hover:text-white">
              Privacy Policy
            </Link>
            <Link href="/terms-conditions/" className="hover:text-white">
              Terms
            </Link>
            <Link href="/cookie-policy/" className="hover:text-white">
              Cookie Policy
            </Link>
          </div>
        </div>
      </div>
    </footer>
  );
}
