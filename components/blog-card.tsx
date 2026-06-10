import Image from "next/image";
import Link from "next/link";
import type { BlogPost } from "@/lib/content";

type BlogCardProps = {
  post: BlogPost;
};

export function BlogCard({ post }: BlogCardProps) {
  return (
    <Link href={`/blog/${post.slug}/`} className="group overflow-hidden rounded-lg border border-line bg-white shadow-sm transition hover:-translate-y-1 hover:shadow-premium">
      <div className="relative h-56">
        <Image
          src={post.image}
          alt={post.title}
          fill
          className="object-cover transition duration-500 group-hover:scale-105"
          sizes="(min-width: 1024px) 31vw, 100vw"
        />
      </div>
      <div className="p-6">
        <p className="text-xs font-bold uppercase tracking-[0.18em] text-electric">
          {post.category}
        </p>
        <h3 className="mt-3 text-xl font-semibold leading-snug text-ink">{post.title}</h3>
        <p className="mt-3 text-sm leading-6 text-neutral-600">{post.excerpt}</p>
        <p className="mt-5 text-sm font-semibold text-ink">
          {post.date} · {post.readTime}
        </p>
      </div>
    </Link>
  );
}
