import { BlogCard } from "@/components/blog-card";
import { Container } from "@/components/container";
import { SectionHeader } from "@/components/section-header";
import { blogPosts } from "@/lib/content";
import { createMetadata } from "@/lib/seo";

export const metadata = createMetadata({
  title: "Blog",
  description:
    "Read 5X Media insights on social media marketing, advertising, branding, content strategy, and growth marketing.",
  path: "/blog/"
});

export default function BlogPage() {
  const categories = Array.from(new Set(blogPosts.map((post) => post.category)));

  return (
    <>
      <section className="bg-ink py-20 text-white">
        <Container>
          <p className="text-sm font-semibold uppercase tracking-[0.18em] text-blue-200">
            Blog
          </p>
          <h1 className="mt-5 max-w-4xl text-5xl font-semibold leading-tight sm:text-6xl">
            Practical growth thinking for social-first brands.
          </h1>
          <p className="mt-6 max-w-2xl text-lg leading-8 text-white/70">
            Strategy, creative, advertising, and measurement insights from the
            5X Media team.
          </p>
        </Container>
      </section>

      <section className="bg-white py-10">
        <Container>
          <div className="flex flex-wrap gap-2">
            {categories.map((category) => (
              <span
                key={category}
                className="rounded-full border border-line bg-white px-4 py-2 text-sm font-semibold text-ink"
              >
                {category}
              </span>
            ))}
          </div>
        </Container>
      </section>

      <section className="bg-mist py-20">
        <Container>
          <SectionHeader
            eyebrow="Latest Articles"
            title="SEO-focused articles for decision makers."
            description="Use these guides to sharpen your own thinking or start a more strategic conversation with the 5X Media team."
          />
          <div className="mt-10 grid gap-6 lg:grid-cols-3">
            {blogPosts.map((post) => (
              <BlogCard key={post.slug} post={post} />
            ))}
          </div>
        </Container>
      </section>
    </>
  );
}
