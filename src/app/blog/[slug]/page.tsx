import type { Metadata } from "next";
import { ArrowLeft, ArrowRight, CalendarDays, Clock, Tag, User } from "lucide-react";
import Link from "next/link";
import { notFound } from "next/navigation";
import { STATIC_POSTS, Post } from "@/lib/static-blogs";

async function resolvePost(slug: string): Promise<Post | null> {
  const staticMatch = STATIC_POSTS.find((p) => p.slug === slug);
  if (staticMatch) return staticMatch;

  const configuredApi = process.env.NEXT_PUBLIC_API_URL;
  if (configuredApi) {
    try {
      const res = await fetch(`${configuredApi}/blogs/${slug}`, {
        next: { revalidate: 300 },
        signal: AbortSignal.timeout(1500),
      });
      if (res.ok) return await res.json();
    } catch {
      return null;
    }
  }
  return null;
}

export async function generateStaticParams() {
  return STATIC_POSTS.map((p) => ({ slug: p.slug }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}): Promise<Metadata> {
  const { slug } = await params;
  const post = await resolvePost(slug);
  if (!post) {
    return { title: "Article Not Found | PropFlowy" };
  }
  return {
    title: `${post.title} | PropFlowy`,
    description: post.excerpt,
    openGraph: {
      title: post.title,
      description: post.excerpt,
      type: "article",
    },
  };
}

export default async function BlogPostPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const post = await resolvePost(slug);

  if (!post) return notFound();

  return (
    <div className="w-full bg-black text-white">
      {/* ═══ FULL-BLEED ARTICLE HERO ═══ */}
      <section className="relative min-h-[75vh] w-full flex items-end overflow-hidden bg-black">
        {post.cover_image && (
          // eslint-disable-next-line @next/next/no-img-element
          <img
            src={post.cover_image}
            alt={post.title}
            className="absolute inset-0 w-full h-full object-cover object-center grayscale contrast-125 opacity-55"
          />
        )}
        <div
          aria-hidden="true"
          className="absolute inset-0 bg-gradient-to-t from-black via-black/55 to-black/30"
        />

        <div className="relative z-10 w-full max-w-4xl mx-auto px-6 pb-16 pt-36 space-y-5">
          <Link
            href="/blog"
            className="inline-flex items-center gap-2 text-xs font-mono uppercase tracking-[0.18em] text-white/75 hover:text-white transition-colors"
          >
            <ArrowLeft className="h-3.5 w-3.5" />
            <span>All Insights</span>
          </Link>

          <div className="flex flex-wrap items-center gap-5 text-xs font-mono uppercase tracking-wider text-white/75">
            <span className="flex items-center gap-1.5">
              <CalendarDays className="h-3.5 w-3.5" />
              {new Date(post.published_at).toLocaleDateString("en-US", {
                month: "short",
                day: "numeric",
                year: "numeric",
              })}
            </span>
            <span className="flex items-center gap-1.5">
              <Clock className="h-3.5 w-3.5" />
              {post.read_time || "5 min read"}
            </span>
          </div>

          <h1 className="font-heading text-3xl sm:text-5xl lg:text-6xl font-bold uppercase tracking-tight text-white leading-[0.98]">
            {post.title}
          </h1>
        </div>
      </section>

      {/* ═══ CLEAN EDITORIAL PROSE ═══ */}
      <div className="max-w-3xl mx-auto px-6 py-20 space-y-12">
        <p className="text-lg text-neutral-300 leading-relaxed border-b border-white/15 pb-8">
          {post.excerpt}
        </p>

        <article className="space-y-6 text-neutral-300 text-base leading-relaxed">
          {post.content
            .trim()
            .split("\n")
            .filter((line) => line.trim().length > 0)
            .map((paragraph, i) =>
              paragraph.trim().startsWith("#") ? (
                <h2
                  key={i}
                  className="font-heading text-2xl sm:text-3xl font-bold uppercase tracking-tight text-white pt-6 pb-2"
                >
                  {paragraph.replace(/^#+\s*/, "")}
                </h2>
              ) : (
                <p key={i} className="text-neutral-300 leading-relaxed">
                  {paragraph}
                </p>
              )
            )}
        </article>

        <div className="border-y border-white/15 py-6 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
          <div className="flex items-center gap-3.5">
            <div className="h-10 w-10 bg-white text-black flex items-center justify-center font-bold">
              <User className="h-5 w-5" />
            </div>
            <div>
              <div className="text-sm font-bold uppercase tracking-wider text-white">
                {post.author || "Shishir Rahman"}
              </div>
              <div className="text-xs font-mono text-neutral-400">
                Founder, PropFlowy &bull; Global Real Estate AI
              </div>
            </div>
          </div>

          <div className="flex flex-wrap gap-2">
            {post.tags?.split(",").map((tag, i) => (
              <span
                key={i}
                className="inline-flex items-center gap-1 text-[10px] font-mono uppercase tracking-wider px-3 py-1 border border-white/15 text-neutral-400"
              >
                <Tag className="h-3 w-3" />
                {tag.trim()}
              </span>
            ))}
          </div>
        </div>

        <div className="pt-4 text-center space-y-6">
          <p className="font-mono text-xs uppercase tracking-[0.18em] text-neutral-400">
            {post.related_tool_cta || "See how fast AI automation stops lead leaks."}
          </p>
          <div className="flex flex-wrap justify-center gap-4">
            <Link href="/tools" className="spacex-btn">
              <span>Try Free Calculators</span>
            </Link>
            <Link
              href="/book"
              className="inline-flex items-center justify-center gap-2 rounded-full bg-white text-black px-7 py-3.5 text-xs font-bold uppercase tracking-[0.16em] hover:bg-neutral-200 transition-colors"
            >
              <span>Book Business Audit</span>
              <ArrowRight className="h-3.5 w-3.5" />
            </Link>
          </div>
        </div>
      </div>
    </div>
  );
}
