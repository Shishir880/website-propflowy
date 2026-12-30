import Link from "next/link";
import { ArrowRight, Clock } from "lucide-react";
import { STATIC_POSTS, Post } from "@/lib/static-blogs";

export default async function BlogIndexPage() {
  let posts: Post[] = STATIC_POSTS;

  const configuredApi = process.env.NEXT_PUBLIC_API_URL;
  if (configuredApi) {
    try {
      const res = await fetch(`${configuredApi}/blogs`, {
        next: { revalidate: 300 },
        signal: AbortSignal.timeout(1500),
      });
      if (res.ok) {
        const fetchedPosts = await res.json();
        if (Array.isArray(fetchedPosts) && fetchedPosts.length > 0) {
          posts = [...STATIC_POSTS, ...fetchedPosts];
        }
      }
    } catch {
      // Fallback cleanly to static posts
    }
  }

  return (
    <div className="w-full bg-black text-white">
      {/* ═══ COMPACT FULL-BLEED UPDATES HERO ═══ */}
      <section className="relative min-h-[52vh] w-full flex items-end overflow-hidden bg-black">
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img
          src="/images/ai-ml-skyline.jpg"
          alt="PropFlowy global field insights header"
          className="absolute inset-0 w-full h-full object-cover object-center opacity-75"
        />
        <div
          aria-hidden="true"
          className="absolute inset-0 bg-gradient-to-t from-black via-black/45 to-black/30"
        />

        <div className="relative z-10 w-full max-w-7xl mx-auto px-6 md:px-10 pb-20 pt-36">
          <div className="max-w-3xl space-y-4">
            <p className="font-mono text-[11px] sm:text-xs uppercase tracking-[0.22em] text-white/75">
              Field Playbooks &middot; Real Estate AI Automation
            </p>
            <h1 className="font-heading text-4xl sm:text-6xl font-bold uppercase tracking-tight leading-[0.95] text-white">
              Real Estate Automation Insights
            </h1>
            <p className="text-sm sm:text-base text-white/80 leading-relaxed max-w-xl">
              Practical guides on eliminating slow inquiry replies, cutting administrative payroll, and scaling property viewings.
            </p>
          </div>
        </div>
      </section>

      {/* ═══ SPACEX-STYLE OPEN EDITORIAL UPDATES FEED ═══ */}
      <section className="max-w-7xl mx-auto px-6 md:px-10 py-20 md:py-24 divide-y divide-white/15">
        {posts.map((post) => (
          <article
            key={post.slug}
            className="py-12 grid grid-cols-1 lg:grid-cols-12 gap-8 items-center"
          >
            <div className="lg:col-span-5 aspect-video overflow-hidden bg-white/[0.03]">
              {post.cover_image && (
                // eslint-disable-next-line @next/next/no-img-element
                <img
                  src={post.cover_image}
                  alt={post.title}
                  className="w-full h-full object-cover grayscale contrast-125 hover:scale-105 transition-transform duration-500"
                />
              )}
            </div>

            <div className="lg:col-span-7 space-y-4">
              <div className="flex flex-wrap items-center gap-4 text-[11px] font-mono uppercase tracking-[0.18em] text-neutral-400">
                <span>
                  {new Date(post.published_at).toLocaleDateString("en-US", {
                    month: "short",
                    day: "numeric",
                    year: "numeric",
                  })}
                </span>
                <span>&middot;</span>
                <span className="inline-flex items-center gap-1">
                  <Clock className="h-3 w-3" />
                  {post.read_time || "4 min read"}
                </span>
              </div>

              <h2 className="font-heading text-2xl sm:text-4xl font-bold uppercase tracking-tight text-white leading-[1.02]">
                {post.title}
              </h2>

              <p className="text-sm sm:text-base text-neutral-400 leading-relaxed max-w-2xl">
                {post.excerpt || `${post.content.slice(0, 160)}...`}
              </p>

              <div className="pt-2">
                <Link href={`/blog/${post.slug}`} className="spacex-btn">
                  <span>Read Playbook</span>
                  <ArrowRight className="h-3.5 w-3.5" />
                </Link>
              </div>
            </div>
          </article>
        ))}
      </section>
    </div>
  );
}
