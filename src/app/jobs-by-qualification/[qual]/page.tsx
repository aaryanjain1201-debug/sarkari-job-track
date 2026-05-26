import { Metadata } from "next";
import { notFound } from "next/navigation";
import Link from "next/link";
import { supabase, isSupabaseConfigured } from "@/lib/supabase";
import { Job } from "@/types/job";
import { seedJobs } from "@/data/seed";
import { qualifications } from "@/data/seo-pages";
import { JobCard } from "@/components/JobCard";
import { GraduationCap, Users, Briefcase, ArrowRight } from "lucide-react";

const QUAL_MAP: Record<string, string> = {
  "10th-pass": "10th",
  "12th-pass": "12th",
  graduate: "graduate",
  postgraduate: "postgraduate",
  engineering: "graduate",
};

export async function generateStaticParams() {
  return qualifications.map((q) => ({ qual: q.slug }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ qual: string }>;
}): Promise<Metadata> {
  const { qual } = await params;
  const qualInfo = qualifications.find((q) => q.slug === qual);
  if (!qualInfo) return { title: "Not Found" };

  const qualUrl = `https://sarkarigovtjob.online/jobs-by-qualification/${qual}`;

  return {
    title: `${qualInfo.label} Sarkari Jobs 2026 — ${qualInfo.labelHindi} Ke Liye Govt Naukri`,
    description: qualInfo.metaDescription,
    keywords: [
      `${qualInfo.label} sarkari jobs`,
      `${qualInfo.label} government jobs`,
      `${qualInfo.labelHindi} sarkari naukri`,
      `${qualInfo.label} govt jobs 2026`,
      "qualification based sarkari jobs",
      "education wise govt jobs",
      ...qualInfo.exampleJobs.map((j) => j.toLowerCase()),
    ],
    alternates: { canonical: qualUrl },
    openGraph: {
      title: `${qualInfo.label} Sarkari Jobs 2026 — Top Govt Vacancies`,
      description: qualInfo.metaDescription,
      url: qualUrl,
    },
  };
}

async function getQualJobs(qualSlug: string): Promise<Job[]> {
  const qualLevel = QUAL_MAP[qualSlug];
  if (!qualLevel) return [];

  if (!isSupabaseConfigured()) {
    if (qualSlug === "engineering") {
      return seedJobs.filter(
        (j) =>
          j.qualification === "graduate" &&
          (j.title.toLowerCase().includes("engineer") ||
            j.department.toLowerCase().includes("engineering") ||
            j.category === "psu")
      ) as unknown as Job[];
    }
    return seedJobs.filter((j) => j.qualification === qualLevel) as unknown as Job[];
  }

  try {
    let query = supabase.from("jobs").select("*").eq("is_active", true);
    if (qualSlug === "engineering") {
      query = query.eq("qualification", "graduate");
    } else {
      query = query.eq("qualification", qualLevel);
    }
    const { data } = await query;
    return (data || []) as Job[];
  } catch {
    return [];
  }
}

export default async function QualJobsPage({
  params,
}: {
  params: Promise<{ qual: string }>;
}) {
  const { qual } = await params;
  const qualInfo = qualifications.find((q) => q.slug === qual);
  if (!qualInfo) notFound();

  const qualJobs = await getQualJobs(qual);

  return (
    <div className="container mx-auto px-4 py-8">
      <div className="max-w-6xl mx-auto">
        {/* Breadcrumb */}
        <div className="flex items-center gap-2 text-sm text-muted-foreground mb-6">
          <Link href="/" className="hover:text-[#FF6B35]">Home</Link>
          <span>/</span>
          <span className="text-foreground">{qualInfo.label} Sarkari Jobs</span>
        </div>

        {/* Hero */}
        <div className="glass-card p-6 md:p-8 mb-8 border-l-4 border-l-[#FF6B35]">
          <div className="flex items-start gap-3 mb-3">
            <GraduationCap className="w-6 h-6 text-[#FF6B35] shrink-0 mt-1" />
            <div>
              <h1 className="text-2xl md:text-3xl font-bold mb-2">
                {qualInfo.label} Sarkari Jobs 2026 — {qualInfo.labelHindi} Candidates Ke Liye Sarkari Naukri
              </h1>
              <p className="text-muted-foreground leading-relaxed">{qualInfo.description}</p>
            </div>
          </div>
        </div>

        {/* Stats */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-4 mb-8">
          <div className="glass-card p-4 text-center">
            <Users className="w-6 h-6 text-[#FF6B35] mx-auto mb-2" />
            <p className="text-2xl font-bold text-[#FF6B35]">{qualInfo.jobCount.toLocaleString("en-IN")}+</p>
            <p className="text-xs text-muted-foreground">Total {qualInfo.label} Jobs Estimated</p>
          </div>
          <div className="glass-card p-4 text-center">
            <Briefcase className="w-6 h-6 text-[#FF6B35] mx-auto mb-2" />
            <p className="text-sm text-muted-foreground mb-1">Example Posts</p>
            <p className="text-sm font-medium">{qualInfo.exampleJobs.join(", ")}</p>
          </div>
          <div className="glass-card p-4 text-center">
            <GraduationCap className="w-6 h-6 text-[#FF6B35] mx-auto mb-2" />
            <p className="text-xs text-muted-foreground mb-1">Qualification</p>
            <p className="text-sm font-medium">{qualInfo.label} ({qualInfo.labelHindi})</p>
          </div>
        </div>

        {/* Active Jobs */}
        <h2 className="text-xl font-semibold mb-4">
          Active {qualInfo.label} Sarkari Jobs
          {qualJobs.length > 0 && (
            <span className="text-sm font-normal text-muted-foreground ml-2">
              ({qualJobs.length} jobs)
            </span>
          )}
        </h2>

        {qualJobs.length > 0 ? (
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4 mb-8">
            {qualJobs.map((job) => (
              <JobCard key={job.id} job={job} />
            ))}
          </div>
        ) : (
          <div className="glass-card p-6 text-center mb-8">
            <p className="text-muted-foreground mb-3">
              Abhi specific {qualInfo.label} jobs ki listing nahi hai. Neeche di gayi sabhi sarkari jobs check karein.
            </p>
            <Link
              href="/search"
              className="inline-flex items-center gap-1 text-[#FF6B35] hover:underline font-medium"
            >
              All Sarkari Jobs Dekhein <ArrowRight className="w-4 h-4" />
            </Link>
          </div>
        )}

        {/* Other Qualification Links */}
        <div className="glass-card p-6">
          <h3 className="font-semibold mb-4">Education Wise Sarkari Jobs Dekhein</h3>
          <div className="flex flex-wrap gap-2">
            {qualifications
              .filter((q) => q.slug !== qual)
              .map((q) => (
                <Link
                  key={q.slug}
                  href={`/jobs-by-qualification/${q.slug}`}
                  className="text-sm px-3 py-1.5 rounded-full bg-muted hover:bg-[#FF6B35]/10 text-muted-foreground hover:text-[#FF6B35] transition-colors"
                >
                  {q.label} Jobs
                </Link>
              ))}
            <Link
              href="/search"
              className="text-sm px-3 py-1.5 rounded-full bg-[#FF6B35]/10 text-[#FF6B35] hover:bg-[#FF6B35]/20 transition-colors font-medium"
            >
              All Jobs →
            </Link>
          </div>
        </div>
      </div>
    </div>
  );
}
