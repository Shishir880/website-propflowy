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

  const canonicalUrl = `https://propflowy.com/blog/${post.slug}`;
  const ogImage = post.cover_image || "/images/ai-ml-skyline.jpg";

  return {
    title: `${post.title} | PropFlowy`,
    description: post.excerpt,
    keywords: post.tags.split(",").map((tag) => tag.trim()),
    alternates: {
      canonical: `/blog/${post.slug}`,
    },
    openGraph: {
      type: "article",
      url: canonicalUrl,
      title: post.title,
      description: post.excerpt,
      publishedTime: post.published_at,
      authors: [post.author || "PropFlowy Editorial"],
      images: [
        {
          url: ogImage,
          width: 1200,
          height: 675,
          alt: post.title,
        },
      ],
    },
    twitter: {
      card: "summary_large_image",
      title: post.title,
      description: post.excerpt,
      images: [ogImage],
    },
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

  const blocks = (post.content || post.excerpt)
    .split(/\n\n+/)
    .map((p) => p.trim())
    .filter(Boolean);

  const articleSchema = [
    {
      "@context": "https://schema.org",
      "@type": "BreadcrumbList",
      itemListElement: [
        { "@type": "ListItem", position: 1, name: "Home", item: "https://propflowy.com" },
        { "@type": "ListItem", position: 2, name: "Insights", item: "https://propflowy.com/blog" },
        {
          "@type": "ListItem",
          position: 3,
          name: post.title,
          item: `https://propflowy.com/blog/${post.slug}`,
        },
      ],
    },
    {
      "@context": "https://schema.org",
      "@type": "Article",
      headline: post.title,
      description: post.excerpt,
      image: `https://propflowy.com${post.cover_image || "/images/ai-ml-skyline.jpg"}`,
      datePublished: post.published_at,
      dateModified: post.published_at,
      author: {
        "@type": "Organization",
        name: "PropFlowy",
        url: "https://propflowy.com",
      },
      publisher: {
        "@type": "Organization",
        name: "PropFlowy",
        url: "https://propflowy.com",
      },
      mainEntityOfPage: {
        "@type": "WebPage",
        "@id": `https://propflowy.com/blog/${post.slug}`,
      },
    },
  ];

  return (
    <article className="min-h-screen bg-black text-white">
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(articleSchema) }}
      />

      {/* Balanced Cover Hero */}
      <header className="relative min-h-[62svh] flex items-center overflow-hidden">
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img
          src={post.cover_image || "/images/ai-ml-skyline.jpg"}
          alt={post.title}
          className="absolute inset-0 w-full h-full object-cover grayscale contrast-125 opacity-35"
        />
        <div
          aria-hidden="true"
          className="absolute inset-0 bg-gradient-to-b from-black/80 via-black/50 to-black"
        />

        <div className="relative z-10 max-w-4xl mx-auto px-6 md:px-10 pt-32 pb-16 w-full">
          <Link
            href="/blog"
            className="inline-flex items-center gap-2 font-mono text-[11px] uppercase tracking-[0.22em] text-zinc-400 hover:text-white transition-colors mb-8"
          >
            <ArrowLeft className="w-3.5 h-3.5" /> ALL INSIGHTS
          </Link>

          <div className="flex flex-wrap items-center gap-4 font-mono text-[11px] uppercase tracking-[0.2em] text-zinc-400 mb-4">
            <span>{post.tags || "Operations"}</span>
            <span>·</span>
            <time dateTime={post.published_at}>
              {new Date(post.published_at).toLocaleDateString("en-US", {
                month: "short",
                day: "numeric",
                year: "numeric",
              })}
            </time>
            {post.read_time && (
              <>
                <span>·</span>
                <span className="inline-flex items-center gap-1">
                  <Clock className="w-3 h-3" /> {post.read_time}
                </span>
              </>
            )}
          </div>

          <h1 className="font-heading text-3xl sm:text-5xl md:text-[3.25rem] font-bold uppercase tracking-[-0.02em] leading-[0.98] text-white">
            {post.title}
          </h1>

          <p className="text-sm sm:text-base text-zinc-300 mt-5 max-w-2xl leading-relaxed">
            {post.excerpt}
          </p>
        </div>
      </header>

      {/* Optimal Long-Form Reading Width */}
      <div className="py-14 md:py-20 px-6 md:px-10">
        <div className="max-w-3xl mx-auto space-y-6 text-zinc-300 text-base sm:text-[17px] leading-[1.75]">
          {blocks.map((block, index) => {
            if (block.startsWith("## ") || block.startsWith("# ")) {
              const lines = block.split("\n");
              const headingLine = lines[0];
              const restLines = lines.slice(1);
              const bulletLines = restLines.filter((l) => l.trim().startsWith("- "));
              const bodyLines = restLines.filter((l) => !l.trim().startsWith("- "));

              return (
                <section key={index} className="pt-6 space-y-4">
                  <h2 className="font-heading text-2xl sm:text-3xl font-bold uppercase tracking-[-0.015em] text-white">
                    {headingLine.replace(/^#{1,2}\s+/, "")}
                  </h2>
                  {bodyLines.length > 0 && <p>{bodyLines.join(" ")}</p>}
                  {bulletLines.length > 0 && (
                    <ul className="space-y-2.5 pl-4 text-zinc-200">
                      {bulletLines.map((b, bIdx) => (
                        <li key={bIdx} className="flex items-start gap-3">
                          <span className="font-mono text-xs text-zinc-500 mt-1.5">
                            —
                          </span>
                          <span>{b.trim().replace(/^-\s+/, "")}</span>
                        </li>
                      ))}
                    </ul>
                  )}
                </section>
              );
            }

            if (block.startsWith("- ")) {
              const items = block.split("\n").filter((l) => l.trim().startsWith("- "));
              return (
                <ul key={index} className="space-y-2.5 pl-4 text-zinc-200">
                  {items.map((b, bIdx) => (
                    <li key={bIdx} className="flex items-start gap-3">
                      <span className="font-mono text-xs text-zinc-500 mt-1.5">
                        —
                      </span>
                      <span>{b.trim().replace(/^-\s+/, "")}</span>
                    </li>
                  ))}
                </ul>
              );
            }

            return <p key={index}>{block}</p>;
          })}
        </div>

        <div className="max-w-3xl mx-auto mt-16 pt-12 flex flex-col sm:flex-row sm:items-center sm:justify-between gap-6">
          <div>
            <div className="font-mono text-[10px] uppercase tracking-[0.24em] text-zinc-500 mb-2">
              NEXT STEP
            </div>
            <h2 className="font-heading text-2xl md:text-3xl font-bold uppercase text-white">
              BOOK YOUR REAL ESTATE SYSTEMS AUDIT
            </h2>
          </div>

          <Link href="/book" className="spacex-btn shrink-0">
            <span>BOOK AUDIT</span>
            <ArrowRight className="w-4 h-4" />
          </Link>
        </div>
      </div>
    </article>
  );
}
