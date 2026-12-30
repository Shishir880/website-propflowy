import Link from "next/link";
import { ArrowRight, Clock } from "lucide-react";
import { STATIC_POSTS, type Post } from "@/lib/static-blogs";

export const revalidate = 60;

async function getBlogs(): Promise<Post[]> {
  const configuredApi = process.env.NEXT_PUBLIC_API_URL;
  if (!configuredApi) {
    return STATIC_POSTS;
  }

  try {
    const res = await fetch(`${configuredApi}/blogs`, {
      next: { revalidate: 60 },
      signal: AbortSignal.timeout(2500),
    });
    if (!res.ok) return STATIC_POSTS;
    const data = await res.json();
    if (Array.isArray(data) && data.length > 0) {
      return data as Post[];
    }
    return STATIC_POSTS;
  } catch {
    return STATIC_POSTS;
  }
}

export default async function BlogPage() {
  const posts = await getBlogs();

  return (
    <div className="min-h-screen bg-black text-white">
      {/* Full-Bleed Atmospheric Editorial Header */}
      <section className="relative min-h-[52vh] flex items-end pt-32 pb-14 overflow-hidden border-b border-white/15">
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img
          src="/images/ai-ml-skyline.jpg"
          alt="PropFlowy global field insights header"
          className="absolute inset-0 w-full h-full object-cover opacity-40"
        />
        <div
          aria-hidden="true"
          className="absolute inset-0 bg-gradient-to-b from-black/75 via-black/45 to-black"
        />

        <div className="relative z-10 max-w-7xl mx-auto px-6 md:px-10 w-full">
          <div className="font-mono text-[11px] uppercase tracking-[0.26em] text-zinc-400 mb-3">
            FIELD INSIGHTS · REAL ESTATE AI &amp; OPERATIONS
          </div>
          <h1 className="font-display text-5xl sm:text-6xl md:text-7xl font-bold uppercase tracking-[0.02em] leading-[0.95] text-white max-w-4xl">
            SYSTEMS ARCHITECTURE &amp; ROI PLAYBOOKS.
          </h1>
          <p className="text-zinc-300 text-base md:text-lg max-w-2xl mt-4 leading-relaxed">
            Executive briefs on capturing after-hours portal demand, trimming brokerage admin overhead, and transforming dormant CRMs into closed transactions.
          </p>
        </div>
      </section>

      {/* Hairline Editorial List */}
      <section className="py-16 md:py-24 px-6 md:px-10">
        <div className="max-w-7xl mx-auto border-y border-white/15 divide-y divide-white/15">
          {posts.map((post, index) => (
            <article
              key={post.slug}
              className="py-10 grid grid-cols-1 lg:grid-cols-12 gap-8 items-center group"
            >
              <div className="lg:col-span-4 overflow-hidden border border-white/15 bg-zinc-950">
                <Link href={`/blog/${post.slug}`} className="block aspect-video overflow-hidden">
                  {/* eslint-disable-next-line @next/next/no-img-element */}
                  <img
                    src={post.cover_image || "/images/global-workspace.jpg"}
                    alt={post.title}
                    className="w-full h-full object-cover grayscale contrast-110 group-hover:scale-105 transition-transform duration-700"
                  />
                </Link>
              </div>

              <div className="lg:col-span-8 space-y-4">
                <div className="flex flex-wrap items-center gap-4 font-mono text-[11px] uppercase tracking-[0.2em] text-zinc-500">
                  <span>0{index + 1}</span>
                  <span>·</span>
                  <span className="text-zinc-300">{post.tags || "Operations"}</span>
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

                <h2 className="font-display text-3xl md:text-4xl font-bold uppercase tracking-[0.02em] text-white group-hover:text-zinc-300 transition-colors">
                  <Link href={`/blog/${post.slug}`}>{post.title}</Link>
                </h2>

                <p className="text-sm md:text-base text-zinc-400 leading-relaxed max-w-3xl">
                  {post.excerpt}
                </p>

                <div className="pt-2">
                  <Link
                    href={`/blog/${post.slug}`}
                    className="spacex-btn inline-flex items-center gap-2.5 px-5 py-2.5 text-[11px] uppercase tracking-[0.2em]"
                  >
                    READ BRIEF <ArrowRight className="w-3.5 h-3.5" />
                  </Link>
                </div>
              </div>
            </article>
          ))}
        </div>
      </section>
    </div>
  );
}
