import { NextResponse } from "next/server";
import { supabase, isSupabaseConfigured } from "@/lib/supabase";
import { blogPosts } from "@/data/blog";
import { seedJobs } from "@/data/seed";

const BASE_URL = "https://sarkarigovtjob.online";

export const revalidate = 3600; // Revalidate every hour

export async function GET() {
  // Fetch latest jobs
  let jobs: { title: string; slug: string; description: string; created_at: string; department: string }[] = [];

  if (isSupabaseConfigured()) {
    try {
      const { data } = await supabase
        .from("jobs")
        .select("title, slug, description, created_at, department")
        .eq("is_active", true)
        .order("created_at", { ascending: false })
        .limit(30);
      jobs = data || [];
    } catch {
      // fallback to seed
    }
  }

  if (jobs.length === 0) {
    jobs = seedJobs.slice(0, 20).map((j) => ({
      title: j.title,
      slug: j.slug,
      description: j.description || "",
      created_at: j.notification_date || new Date().toISOString(),
      department: j.department,
    }));
  }

  const now = new Date().toUTCString();

  // Build RSS XML
  const jobItems = jobs
    .map(
      (job) => `
    <item>
      <title><![CDATA[${job.title} — ${job.department}]]></title>
      <link>${BASE_URL}/job/${job.slug}</link>
      <guid isPermaLink="true">${BASE_URL}/job/${job.slug}</guid>
      <description><![CDATA[${job.description?.slice(0, 300) || job.title}]]></description>
      <pubDate>${new Date(job.created_at).toUTCString()}</pubDate>
      <category>Government Jobs</category>
    </item>`
    )
    .join("");

  const blogItems = blogPosts
    .slice(0, 10)
    .map(
      (post) => `
    <item>
      <title><![CDATA[${post.title}]]></title>
      <link>${BASE_URL}/blog/${post.slug}</link>
      <guid isPermaLink="true">${BASE_URL}/blog/${post.slug}</guid>
      <description><![CDATA[${post.description}]]></description>
      <pubDate>${new Date(post.date).toUTCString()}</pubDate>
      <author>arihant@sarkarigovtjob.online (${post.author})</author>
      <category>${post.category}</category>
    </item>`
    )
    .join("");

  const rss = `<?xml version="1.0" encoding="UTF-8"?>
<rss version="2.0"
  xmlns:atom="http://www.w3.org/2005/Atom"
  xmlns:content="http://purl.org/rss/1.0/modules/content/"
  xmlns:dc="http://purl.org/dc/elements/1.1/">
  <channel>
    <title>Sarkari Govt Job — Latest Government Jobs &amp; Notifications</title>
    <link>${BASE_URL}</link>
    <description>India's fastest sarkari job tracker. SSC, UPSC, Banking, Railway, Police — sabki vacancies, exam dates aur apply links ek hi jagah.</description>
    <language>en-IN</language>
    <lastBuildDate>${now}</lastBuildDate>
    <atom:link href="${BASE_URL}/rss.xml" rel="self" type="application/rss+xml"/>
    <image>
      <url>${BASE_URL}/icons/icon.svg</url>
      <title>Sarkari Govt Job</title>
      <link>${BASE_URL}</link>
    </image>
    <copyright>Copyright ${new Date().getFullYear()} Sarkari Govt Job</copyright>
    <managingEditor>arihant@sarkarigovtjob.online (Arihant Jain)</managingEditor>
    <webMaster>arihant@sarkarigovtjob.online (Arihant Jain)</webMaster>
    <category>Government Jobs India</category>
    <ttl>60</ttl>
    ${jobItems}
    ${blogItems}
  </channel>
</rss>`;

  return new NextResponse(rss, {
    headers: {
      "Content-Type": "application/xml; charset=utf-8",
      "Cache-Control": "public, max-age=3600, s-maxage=3600",
    },
  });
}
