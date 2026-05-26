import { Metadata } from "next";
import { notFound } from "next/navigation";
import Link from "next/link";
import { Card, CardContent } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { blogPosts, BlogPost } from "@/data/blog";
import { Calendar, Clock, ArrowLeft, ArrowRight, User } from "lucide-react";
import { JobCard } from "@/components/JobCard";
import { seedJobs } from "@/data/seed";
import { Job } from "@/types/job";

export function generateStaticParams() {
  return blogPosts.map((post) => ({ slug: post.slug }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}): Promise<Metadata> {
  const { slug } = await params;
  const post = blogPosts.find((p) => p.slug === slug);

  if (!post) return { title: "Blog Not Found | Sarkari Govt Job" };

  const postUrl = `https://sarkarigovtjob.online/blog/${slug}`;

  return {
    title: post.title + " | Sarkari Govt Job Blog",
    description: post.description,
    keywords: post.tags,
    authors: [{ name: post.author }],
    alternates: { canonical: postUrl },
    openGraph: {
      title: post.title,
      description: post.description,
      url: postUrl,
      type: "article",
      publishedTime: post.date,
      modifiedTime: post.date,
      authors: [post.author],
      tags: post.tags,
      images: [
        {
          url: `https://sarkarigovtjob.online/api/og?title=${encodeURIComponent(post.title)}`,
          width: 1200,
          height: 630,
          alt: post.title,
        },
      ],
    },
    twitter: {
      card: "summary_large_image",
      title: post.title,
      description: post.description,
      images: [`https://sarkarigovtjob.online/api/og?title=${encodeURIComponent(post.title)}`],
    },
  };
}

function BlogPostSchema({ post }: { post: BlogPost }) {
  const schema = {
    "@context": "https://schema.org",
    "@type": "Article",
    headline: post.title,
    description: post.description,
    image: `https://sarkarigovtjob.online/api/og?title=${encodeURIComponent(post.title)}`,
    author: {
      "@type": "Person",
      name: post.author,
    },
    datePublished: post.date,
    dateModified: post.date,
    publisher: {
      "@type": "Organization",
      name: "Sarkari Govt Job",
      url: "https://sarkarigovtjob.online",
    },
    keywords: post.tags.join(", "),
    mainEntityOfPage: {
      "@type": "WebPage",
      "@id": `https://sarkarigovtjob.online/blog/${post.slug}`,
    },
  };

  return (
    <script
      type="application/ld+json"
      dangerouslySetInnerHTML={{ __html: JSON.stringify(schema) }}
    />
  );
}

export default async function BlogPostPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const post = blogPosts.find((p) => p.slug === slug);
  if (!post) notFound();

  const currentIndex = blogPosts.findIndex((p) => p.slug === slug);
  const prevPost = currentIndex > 0 ? blogPosts[currentIndex - 1] : null;
  const nextPost = currentIndex < blogPosts.length - 1 ? blogPosts[currentIndex + 1] : null;

  const relatedJobs = (seedJobs
    .filter((j) =>
      post.tags.some((t) => j.title.toLowerCase().includes(t.toLowerCase().split(" ")[0]))
    )
    .slice(0, 3) as unknown as Job[]) || [];

  return (
    <>
      <BlogPostSchema post={post} />
      <article className="container mx-auto px-4 py-8">
        <div className="max-w-3xl mx-auto">
          {/* Breadcrumb */}
          <div className="flex items-center gap-2 text-sm text-muted-foreground mb-6">
            <Link href="/" className="hover:text-[#FF6B35]">
              Home
            </Link>
            <span>/</span>
            <Link href="/blog" className="hover:text-[#FF6B35]">
              Blog
            </Link>
            <span>/</span>
            <span className="text-foreground truncate max-w-[200px]">
              {post.title}
            </span>
          </div>

          {/* Header */}
          <div className="mb-8">
            <Badge className="bg-[#FF6B35]/10 text-[#FF6B35] mb-3">{post.category}</Badge>
            <h1 className="text-2xl md:text-3xl font-bold mb-3">{post.title}</h1>
            <p className="text-muted-foreground mb-4">{post.description}</p>
            <div className="flex flex-wrap items-center gap-4 text-sm text-muted-foreground">
              <span className="flex items-center gap-1">
                <User className="h-3.5 w-3.5" />
                {post.author}
              </span>
              <span className="flex items-center gap-1">
                <Calendar className="h-3.5 w-3.5" />
                {post.date}
              </span>
              <span className="flex items-center gap-1">
                <Clock className="h-3.5 w-3.5" />
                {post.readTime}
              </span>
            </div>
            <div className="flex flex-wrap gap-1.5 mt-4">
              {post.tags.map((tag) => (
                <Link
                  key={tag}
                  href={`/search?q=${encodeURIComponent(tag)}`}
                  className="text-xs px-2 py-0.5 rounded-full bg-muted hover:bg-[#FF6B35]/10 text-muted-foreground hover:text-[#FF6B35] transition-colors"
                >
                  #{tag}
                </Link>
              ))}
            </div>
          </div>

          {/* Content */}
          <div className="prose prose-gray dark:prose-invert max-w-none mb-8">
            {post.content.split("\n").map((line, i) => {
              if (line.startsWith("## ")) {
                return (
                  <h2 key={i} className="text-xl font-semibold mt-8 mb-3">
                    {line.replace("## ", "")}
                  </h2>
                );
              }
              if (line.startsWith("### ")) {
                return (
                  <h3 key={i} className="text-lg font-semibold mt-6 mb-2">
                    {line.replace("### ", "")}
                  </h3>
                );
              }
              if (line.startsWith("| ") && line.endsWith("|")) {
                // Simple table rendering
                return null;
              }
              if (line.startsWith("|---")) {
                return null;
              }
              if (line.startsWith("- **")) {
                const match = line.match(/- \*\*(.*?)\*\*:?\s*(.*)/);
                if (match) {
                  return (
                    <li key={i} className="ml-4 mb-1">
                      <strong>{match[1]}</strong>
                      {match[2] ? `: ${match[2]}` : ""}
                    </li>
                  );
                }
              }
              if (line.startsWith("- ✅") || line.startsWith("- ❌")) {
                return (
                  <li key={i} className="ml-4 mb-1">
                    {line.replace("- ", "")}
                  </li>
                );
              }
              if (line.startsWith("1. ") || line.startsWith("2. ") || line.startsWith("3. ") || 
                  line.startsWith("4. ") || line.startsWith("5. ") || line.startsWith("6. ") ||
                  line.startsWith("7. ") || line.startsWith("8. ") || line.startsWith("9. ") ||
                  line.startsWith("10.")) {
                const match = line.match(/^\d+\.\s+(.*)/);
                if (match) {
                  return (
                    <li key={i} className="ml-4 mb-1 list-decimal">
                      {match[1]}
                    </li>
                  );
                }
              }
              if (line.startsWith("**") && line.endsWith("**")) {
                return <p key={i} className="font-semibold mb-2">{line.replace(/\*\*/g, "")}</p>;
              }
              if (line.trim() === "") return <div key={i} className="h-2" />;
              return (
                <p key={i} className="mb-3 leading-relaxed">
                  {line.replace(/\*\*(.*?)\*\*/g, "<strong>$1</strong>")}
                </p>
              );
            })}
          </div>

          {/* Tags */}
          <div className="flex flex-wrap gap-1.5 mb-6">
            {post.tags.map((tag) => (
              <Link
                key={tag}
                href={`/search?q=${encodeURIComponent(tag)}`}
                className="text-xs px-2 py-0.5 rounded-full bg-muted hover:bg-[#FF6B35]/10 text-muted-foreground hover:text-[#FF6B35] transition-colors"
              >
                #{tag}
              </Link>
            ))}
          </div>

          {/* Sponsored */}
          <div className="glass-card p-4 text-center mb-6 border border-dashed border-[#233554]">
            <p className="text-xs text-muted-foreground mb-2">— Sponsored —</p>
            <p className="text-sm font-semibold text-foreground">
              📚 Sarkari Exam ki Best Books aur Online Courses
            </p>
            <p className="text-xs text-muted-foreground mt-1">Amazon pe sabse sasti books yahan dekhein</p>
            <a href="/advertise" className="inline-block mt-2 text-xs text-[#FF6B35] font-medium hover:underline">
              Apna ad lagaayein →
            </a>
          </div>

          {/* Related Jobs */}
          {relatedJobs.length > 0 && (
            <Card className="mb-6 bg-[#FF6B35]/5 border-[#FF6B35]/20">
              <CardContent className="p-5">
                <h3 className="font-semibold mb-3">
                  Is blog se related sarkari jobs
                </h3>
                <div className="space-y-2">
                  {relatedJobs.map((job) => (
                    <Link
                      key={job.id}
                      href={`/job/${job.slug}`}
                      className="block text-sm hover:text-[#FF6B35] transition-colors"
                    >
                      {job.title} — {job.total_vacancies} vacancies
                    </Link>
                  ))}
                </div>
              </CardContent>
            </Card>
          )}

          {/* Navigation */}
          <div className="flex justify-between items-center pt-6 border-t">
            <div>
              {prevPost && (
                <Link
                  href={`/blog/${prevPost.slug}`}
                  className="flex items-center gap-1 text-sm hover:text-[#FF6B35] transition-colors"
                >
                  <ArrowLeft className="h-4 w-4" />
                  {prevPost.title.substring(0, 50)}...
                </Link>
              )}
            </div>
            <div className="text-right">
              {nextPost && (
                <Link
                  href={`/blog/${nextPost.slug}`}
                  className="flex items-center gap-1 text-sm hover:text-[#FF6B35] transition-colors"
                >
                  {nextPost.title.substring(0, 50)}...
                  <ArrowRight className="h-4 w-4" />
                </Link>
              )}
            </div>
          </div>
        </div>
      </article>
    </>
  );
}
