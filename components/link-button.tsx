import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { cn } from "@/lib/utils";

type LinkButtonProps = {
  href: string;
  children: React.ReactNode;
  variant?: "primary" | "secondary" | "dark" | "light" | "ghost";
  className?: string;
};

export function LinkButton({
  href,
  children,
  variant = "primary",
  className
}: LinkButtonProps) {
  const variants = {
    primary:
      "bg-electric text-white hover:bg-blue-500 focus-visible:outline-electric",
    secondary:
      "border border-white/20 bg-white text-ink hover:bg-neutral-100 focus-visible:outline-white",
    dark: "bg-ink text-white hover:bg-neutral-800 focus-visible:outline-ink",
    light:
      "border border-line bg-white text-ink hover:border-neutral-300 hover:bg-neutral-50 focus-visible:outline-electric",
    ghost:
      "bg-transparent text-ink hover:bg-neutral-100 focus-visible:outline-electric"
  };

  return (
    <Link
      href={href}
      className={cn(
        "inline-flex min-h-11 items-center justify-center gap-2 rounded-full px-5 py-3 text-sm font-semibold transition focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2",
        variants[variant],
        className
      )}
    >
      <span>{children}</span>
      <ArrowRight aria-hidden="true" className="h-4 w-4" />
    </Link>
  );
}
