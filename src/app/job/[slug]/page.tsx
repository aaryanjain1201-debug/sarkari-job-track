import { supabase, isSupabaseConfigured } from "@/lib/supabase";
import { Job } from "@/types/job";
import { notFound } from "next/navigation";
import { Metadata } from "next";
import { JobDetailClient } from "./JobDetailClient";
import { JobSchemaMarkup } from "@/components/JobSchemaMarkup";
import { seedJobs } from "@/data/seed";

export const revalidate = 21600;
export const dynamic = "force-static";

export async function generateStaticParams() {
  if (!isSupabaseConfigured()) {
    return seedJobs.map((j) => ({ slug: j.slug }));
  }
  const { data: jobs } = await supabase.from("jobs").select("slug").eq("is_active", true);
  return (jobs || []).map((j: { slug: string }) => ({ slug: j.slug }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}): Promise<Metadata> {
  const { slug } = await params;
  const job = await getJob(slug);

  if (!job) {
    return { title: "Job Not Found | Sarkari Govt Job" };
  }

  const jobUrl = `https://sarkarigovtjob.online/job/${slug}`;

  return {
    title: `${job.title} — ${job.total_vacancies} Vacancies | Sarkari Govt Job`,
    description: `Apply for ${job.title} by ${job.department}. ${job.total_vacancies} vacancies. Last date: ${job.apply_end_date}. Salary: ${job.pay_scale}. ₹${job.application_fee} fee. ${job.qualification} candidates eligible.`,
    keywords: [
      job.title.toLowerCase(),
      `${job.department.toLowerCase()} jobs`,
      `${job.category} recruitment`,
      "sarkari job",
      "government job",
      `${job.qualification} jobs`,
      job.state ? `${job.state.toLowerCase()} sarkari jobs` : "",
      "latest govt vacancy",
    ].filter(Boolean),
    alternates: { canonical: jobUrl },
    openGraph: {
      title: `${job.title} — ${job.total_vacancies} Vacancies`,
      description: `Apply for ${job.title} by ${job.department}. ${job.total_vacancies} vacancies. Last date: ${job.apply_end_date}.`,
      url: jobUrl,
      type: "article",
      publishedTime: job.notification_date,
      modifiedTime: job.updated_at,
    },
    twitter: {
      card: "summary_large_image",
      title: `${job.title} — ${job.total_vacancies} Vacancies`,
      description: `Apply for ${job.title}. Last date: ${job.apply_end_date}. ${job.total_vacancies} vacancies.`,
    },
  };
}

async function getJob(slug: string): Promise<Job | null> {
  // Try Supabase first, fallback to seed on any error
  if (isSupabaseConfigured()) {
    try {
      const { data } = await supabase.from("jobs").select("*").eq("slug", slug).single();
      if (data) return data as Job;
    } catch {
      // fallback to seed
    }
  }

  // Fallback to seed data
  const job = seedJobs.find((j) => j.slug === slug);
  return job ? (job as unknown as Job) : null;
}

async function getRelatedJobs(job: Job): Promise<Job[]> {
  // Try Supabase first, fallback to seed on any error
  if (isSupabaseConfigured()) {
    try {
      const { data } = await supabase
        .from("jobs")
        .select("*")
        .eq("is_active", true)
        .eq("category", job.category)
        .neq("id", job.id)
        .limit(4);
      if (data && data.length > 0) return data as Job[];
    } catch {
      // fallback
    }
  }

  return seedJobs
    .filter((j) => j.category === job.category && j.slug !== job.slug)
    .slice(0, 4) as unknown as Job[];
}

export default async function JobDetailPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const job = await getJob(slug);

  if (!job) notFound();

  const relatedJobs = await getRelatedJobs(job);

  return (
    <>
      <JobSchemaMarkup job={job} />
      <JobDetailClient job={job} relatedJobs={relatedJobs} />
    </>
  );
}
