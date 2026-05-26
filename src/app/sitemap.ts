import type { MetadataRoute } from "next";
import { supabase, isSupabaseConfigured } from "@/lib/supabase";
import { seedJobs } from "@/data/seed";
import { blogPosts } from "@/data/blog";
import { indianStates, qualifications } from "@/data/seo-pages";

export default async function sitemap(): Promise<MetadataRoute.Sitemap> {
  const baseUrl = "https://sarkarigovtjob.online";

  // Job URLs
  let jobUrls: MetadataRoute.Sitemap[number][] = [];

  if (isSupabaseConfigured()) {
    try {
      const { data: jobs } = await supabase
        .from("jobs")
        .select("slug, updated_at")
        .eq("is_active", true);

      jobUrls = (jobs || []).map((job: { slug: string; updated_at: string }) => ({
        url: `${baseUrl}/job/${job.slug}`,
        lastModified: job.updated_at || new Date(),
        changeFrequency: "weekly" as const,
        priority: 0.8,
      }));
    } catch {
      // fallback
    }
  }

  if (jobUrls.length === 0) {
    jobUrls = seedJobs.map((job) => ({
      url: `${baseUrl}/job/${job.slug}`,
      lastModified: new Date(),
      changeFrequency: "weekly" as const,
      priority: 0.8,
    }));
  }

  // Blog URLs
  const blogUrls: MetadataRoute.Sitemap[number][] = blogPosts.map((post) => ({
    url: `${baseUrl}/blog/${post.slug}`,
    lastModified: post.date,
    changeFrequency: "monthly" as const,
    priority: 0.7,
  }));

  const staticPages: MetadataRoute.Sitemap[number][] = [
    { url: baseUrl, lastModified: new Date(), changeFrequency: "hourly", priority: 1 },
    { url: `${baseUrl}/blog`, lastModified: new Date(), changeFrequency: "weekly", priority: 0.9 },
    { url: `${baseUrl}/calendar`, lastModified: new Date(), changeFrequency: "daily", priority: 0.8 },
    { url: `${baseUrl}/results`, lastModified: new Date(), changeFrequency: "daily", priority: 0.8 },
    { url: `${baseUrl}/admit-card`, lastModified: new Date(), changeFrequency: "daily", priority: 0.8 },
    { url: `${baseUrl}/mock-tests`, lastModified: new Date(), changeFrequency: "weekly" as const, priority: 0.7 },
    { url: `${baseUrl}/search`, lastModified: new Date(), changeFrequency: "weekly", priority: 0.6 },
    { url: `${baseUrl}/about`, lastModified: new Date(), changeFrequency: "monthly", priority: 0.5 },
    { url: `${baseUrl}/advertise`, lastModified: new Date(), changeFrequency: "monthly", priority: 0.5 },
    { url: `${baseUrl}/privacy`, lastModified: new Date(), changeFrequency: "monthly", priority: 0.3 },
    { url: `${baseUrl}/terms`, lastModified: new Date(), changeFrequency: "monthly", priority: 0.3 },
    { url: `${baseUrl}/disclaimer`, lastModified: new Date(), changeFrequency: "monthly", priority: 0.3 },
  ];

  const stateSeoUrls: MetadataRoute.Sitemap[number][] = indianStates.map((s) => ({
    url: `${baseUrl}/jobs-in-state/${s.slug}`,
    lastModified: new Date(),
    changeFrequency: "weekly" as const,
    priority: 0.7,
  }));

  const qualSeoUrls: MetadataRoute.Sitemap[number][] = qualifications.map((q) => ({
    url: `${baseUrl}/jobs-by-qualification/${q.slug}`,
    lastModified: new Date(),
    changeFrequency: "weekly" as const,
    priority: 0.7,
  }));

  return [...staticPages, ...jobUrls, ...blogUrls, ...stateSeoUrls, ...qualSeoUrls];
}
