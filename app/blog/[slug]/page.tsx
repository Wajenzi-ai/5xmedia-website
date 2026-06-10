import Image from "next/image";
import { notFound } from "next/navigation";
import { Container } from "@/components/container";
import { LinkButton } from "@/components/link-button";
import { blogPosts } from "@/lib/content";
import { createMetadata, siteConfig } from "@/lib/seo";

type BlogPostPageProps = {
  params: Promise<{ slug: string }>;
};

export function generateStaticParams() {
  return blogPosts.map((post) => ({ slug: post.slug }));
}

export async function generateMetadata({ params }: BlogPostPageProps) {
  const { slug } = await params;
  const post = blogPosts.find((item) => item.slug === slug);

  if (!post) {
    return createMetadata({
      title: "Blog Article",
      description: "Read 5X Media growth marketing insights.",
      path: "/blog/"
    });
  }

  return createMetadata({
    title: post.title,
    description: post.excerpt,
    path: `/blog/${post.slug}/`
  });
}

export default async function BlogPostPage({ params }: BlogPostPageProps) {
  const { slug } = await params;
  const post = blogPosts.find((item) => item.slug === slug);

  if (!post) {
    notFound();
  }

  const schema = {
    "@context": "https://schema.org",
    "@type": "Article",
    headline: post.title,
    description: post.excerpt,
    author: {
      "@type": "Organization",
      name: post.author
    },
    publisher: {
      "@type": "Organization",
      name: siteConfig.name
    },
    datePublished: post.date,
    image: post.image,
    mainEntityOfPage: `${siteConfig.url}/blog/${post.slug}/`
  };

  return (
    <>
      <article>
        <section className="bg-ink py-20 text-white">
          <Container>
            <p className="text-sm font-semibold uppercase tracking-[0.18em] text-blue-200">
              {post.category}
            </p>
            <h1 className="mt-5 max-w-4xl text-5xl font-semibold leading-tight sm:text-6xl">
              {post.title}
            </h1>
            <p className="mt-6 max-w-2xl text-lg leading-8 text-white/70">
              {post.excerpt}
            </p>
            <p className="mt-5 text-sm text-white/60">
              {post.date} · {post.readTime} · {post.author}
            </p>
          </Container>
        </section>

        <div className="relative h-[420px]">
          <Image
            src={post.image}
            alt={post.title}
            fill
            priority
            className="object-cover"
            sizes="100vw"
          />
        </div>

        <section className="bg-white py-20">
          <Container className="max-w-3xl">
            {post.sections.map((section) => (
              <section key={section.heading} className="mb-12">
                <h2 className="text-3xl font-semibold text-ink">{section.heading}</h2>
                <p className="mt-5 text-lg leading-8 text-neutral-700">{section.body}</p>
              </section>
            ))}
            <div className="rounded-lg border border-line bg-mist p-6">
              <h2 className="text-2xl font-semibold text-ink">
                Want this thinking applied to your brand?
              </h2>
              <p className="mt-3 text-sm leading-6 text-neutral-600">
                Book a free strategy call and we will review the highest-leverage
                opportunities across your content, paid media, and funnel.
              </p>
              <div className="mt-5">
                <LinkButton href="/book-a-call/" variant="dark">
                  Book a Free Strategy Call
                </LinkButton>
              </div>
            </div>
          </Container>
        </section>
      </article>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(schema) }}
      />
    </>
  );
}
