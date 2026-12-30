import Link from "next/link";
import { notFound } from "next/navigation";
import type { Metadata } from "next";
import { ArrowLeft, ArrowRight, Clock } from "lucide-react";
import { STATIC_POSTS, type Post } from "@/lib/static-blogs";

export const revalidate = 60;

async function getPost(slug: string): Promise<Post | undefined> {
  const configuredApi = process.env.NEXT_PUBLIC_API_URL;
  if (configuredApi) {
    try {
      const res = await fetch(`${configuredApi}/blogs/${slug}`, {
        next: { revalidate: 60 },
        signal: AbortSignal.timeout(2500),
      });
      if (res.ok) {
        return (await res.json()) as Post;
      }
    } catch {
      // Fall back to static registry
    }
  }
  return STATIC_POSTS.find((p) => p.slug === slug);
}

export async function generateStaticParams() {
  return STATIC_POSTS.map((post) => ({
    slug: post.slug,
  }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}): Promise<Metadata> {
  const { slug } = await params;
  const post = await getPost(slug);

  if (!post) {
    return {
      title: "Article Not Found | PropFlowy",
    };
  }

  return {
    title: `${post.title} | PropFlowy`,
    description: post.excerpt,
  };
}

export default async function BlogPostPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const post = await getPost(slug);

  if (!post) {
    notFound();
  }

  const paragraphs = (post.content || post.excerpt)
    .split(/\n\n+/)
    .map((p) => p.trim())
    .filter(Boolean);

  return (
    <article className="min-h-screen bg-black text-white">
      {/* Full-Bleed Dark Cover Hero */}
      <header className="relative min-h-[58vh] flex items-end pt-36 pb-14 overflow-hidden border-b border-white/15">
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img
          src={post.cover_image || "/images/ai-ml-skyline.jpg"}
          alt={post.title}
          className="absolute inset-0 w-full h-full object-cover opacity-35"
        />
        <div
          aria-hidden="true"
          className="absolute inset-0 bg-gradient-to-b from-black/80 via-black/55 to-black"
        />

        <div className="relative z-10 max-w-4xl mx-auto px-6 md:px-10 w-full">
          <Link
            href="/blog"
            className="inline-flex items-center gap-2 font-mono text-[11px] uppercase tracking-[0.22em] text-zinc-400 hover:text-white transition-colors mb-8"
          >
            <ArrowLeft className="w-3.5 h-3.5" /> ALL FIELD INSIGHTS
          </Link>

          <div className="flex flex-wrap items-center gap-4 font-mono text-[11px] uppercase tracking-[0.2em] text-zinc-400 mb-4">
            <span>{post.tags || "Operations"}</span>
            <span>·</span>
            <span>
              {new Date(post.published_at).toLocaleDateString("en-US", {
                month: "short",
                day: "numeric",
                year: "numeric",
              })}
            </span>
            {post.read_time && (
              <>
                <span>·</span>
                <span className="inline-flex items-center gap-1">
                  <Clock className="w-3 h-3" /> {post.read_time}
                </span>
              </>
            )}
          </div>

          <h1 className="font-display text-4xl sm:text-5xl md:text-6xl font-bold uppercase tracking-[0.02em] leading-[0.98] text-white">
            {post.title}
          </h1>

          <p className="font-mono text-xs uppercase tracking-[0.2em] text-zinc-400 mt-6">
            {post.author || "Shishir Rahman"} · Founder, PropFlowy • Global Real Estate AI
          </p>
        </div>
      </header>

      {/* Editorial Body */}
      <div className="py-16 md:py-24 px-6 md:px-10">
        <div className="max-w-4xl mx-auto space-y-6 text-zinc-300 text-base md:text-lg leading-relaxed">
          {paragraphs.map((block, index) => {
            if (block.startsWith("# ")) {
              const [headingLine, ...rest] = block.split("\n");
              return (
                <div key={index} className="pt-4 space-y-3">
                  <h2 className="font-display text-2xl md:text-3xl font-bold uppercase tracking-[0.02em] text-white">
                    {headingLine.replace(/^#\s+/, "")}
                  </h2>
                  {rest.length > 0 && <p>{rest.join(" ")}</p>}
                </div>
              );
            }
            return <p key={index}>{block}</p>;
          })}
        </div>

        <div className="max-w-4xl mx-auto mt-16 border-t border-white/15 pt-10 flex flex-col sm:flex-row sm:items-center sm:justify-between gap-6">
          <div>
            <div className="font-mono text-[10px] uppercase tracking-[0.24em] text-zinc-500 mb-2">
              READY TO APPLY THIS IN YOUR OPERATION?
            </div>
            <h2 className="font-display text-2xl md:text-3xl font-bold uppercase text-white">
              REQUEST A REAL ESTATE SYSTEMS AUDIT
            </h2>
          </div>

          <Link
            href="/book"
            className="spacex-btn inline-flex items-center justify-center gap-3 px-7 py-3.5 text-xs uppercase tracking-[0.2em] shrink-0"
          >
            BOOK AUDIT <ArrowRight className="w-4 h-4" />
          </Link>
        </div>
      </div>
    </article>
  );
}
