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

  const blogIndexSchema = [
    {
      "@context": "https://schema.org",
      "@type": "BreadcrumbList",
      itemListElement: [
        { "@type": "ListItem", position: 1, name: "Home", item: "https://propflowy.com" },
        { "@type": "ListItem", position: 2, name: "Insights", item: "https://propflowy.com/blog" },
      ],
    },
    {
      "@context": "https://schema.org",
      "@type": "Blog",
      name: "PropFlowy Real Estate AI & PropTech Insights",
      url: "https://propflowy.com/blog",
      blogPost: posts.map((post) => ({
        "@type": "BlogPosting",
        headline: post.title,
        url: `https://propflowy.com/blog/${post.slug}`,
        datePublished: post.published_at,
        description: post.excerpt,
      })),
    },
  ];

  return (
    <div className="min-h-screen bg-black text-white">
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(blogIndexSchema) }}
      />
      {/* Compact Balanced Editorial Header */}
      <section className="relative min-h-[62svh] flex items-center overflow-hidden">
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img
          src="/images/ai-ml-skyline.jpg"
          alt="PropFlowy global real estate insights header"
          className="absolute inset-0 w-full h-full object-cover grayscale contrast-125 opacity-35"
        />
        <div
          aria-hidden="true"
          className="absolute inset-0 bg-gradient-to-b from-black/75 via-black/45 to-black"
        />

        <div className="relative z-10 w-full max-w-[1400px] mx-auto px-6 md:px-14 lg:px-16 pt-28 pb-16">
          <p className="font-mono text-[11px] uppercase tracking-[0.28em] text-zinc-400 mb-4">
            FIELD INSIGHTS · REAL ESTATE AI &amp; PROPTECH
          </p>
          <h1 className="font-heading text-4xl sm:text-6xl lg:text-[4.5rem] font-bold uppercase tracking-[-0.02em] leading-[0.94] text-white max-w-4xl">
            SYSTEMS ARCHITECTURE &amp; ROI PLAYBOOKS
          </h1>
          <p className="text-zinc-300 text-sm sm:text-base max-w-xl mt-5 leading-relaxed">
            Practical field playbooks on 60-second buyer capture, brokerage payroll reduction, CRM reactivation, and next-generation PropTech systems.
          </p>
        </div>
      </section>

      {/* Clean Border-less Editorial Index (Proper Balanced Size) */}
      <section className="py-14 md:py-20 px-6 md:px-14 lg:px-16">
        <div className="max-w-[1400px] mx-auto space-y-16 md:space-y-20">
          {posts.map((post, index) => (
            <article
              key={post.slug}
              className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-center group"
            >
              <div className="lg:col-span-5 overflow-hidden bg-zinc-950">
                <Link
                  href={`/blog/${post.slug}`}
                  className="block aspect-[16/10] overflow-hidden"
                >
                  {/* eslint-disable-next-line @next/next/no-img-element */}
                  <img
                    src={post.cover_image || "/images/global-workspace.jpg"}
                    alt={post.title}
                    className="w-full h-full object-cover grayscale contrast-115 group-hover:scale-105 transition-transform duration-700"
                  />
                </Link>
              </div>

              <div className="lg:col-span-7 space-y-4">
                <div className="flex flex-wrap items-center gap-3 font-mono text-[11px] uppercase tracking-[0.2em] text-zinc-500">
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

                <h2 className="font-heading text-2xl sm:text-3xl lg:text-4xl font-bold uppercase tracking-[-0.015em] leading-[1.04] text-white group-hover:text-zinc-300 transition-colors">
                  <Link href={`/blog/${post.slug}`}>{post.title}</Link>
                </h2>

                <p className="text-sm sm:text-base text-zinc-400 leading-relaxed max-w-2xl">
                  {post.excerpt}
                </p>

                <div className="pt-2">
                  <Link
                    href={`/blog/${post.slug}`}
                    className="spacex-btn px-6 py-3 text-[11px]"
                  >
                    <span>READ ARTICLE</span>
                    <ArrowRight className="w-3.5 h-3.5" />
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
