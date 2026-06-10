import { Container } from "@/components/container";
import { LinkButton } from "@/components/link-button";

export default function NotFoundPage() {
  return (
    <section className="bg-ink py-24 text-white">
      <Container className="max-w-3xl text-center">
        <p className="text-sm font-semibold uppercase tracking-[0.18em] text-blue-200">
          404
        </p>
        <h1 className="mt-5 text-5xl font-semibold leading-tight">
          This page is not available.
        </h1>
        <p className="mt-6 text-lg leading-8 text-white/70">
          The page may have moved, or the URL may not be correct.
        </p>
        <div className="mt-8">
          <LinkButton href="/" variant="secondary">
            Return Home
          </LinkButton>
        </div>
      </Container>
    </section>
  );
}
