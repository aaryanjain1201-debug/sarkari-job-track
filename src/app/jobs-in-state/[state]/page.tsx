import { Metadata } from "next";
import { notFound } from "next/navigation";
import Link from "next/link";
import { supabase, isSupabaseConfigured } from "@/lib/supabase";
import { Job } from "@/types/job";
import { seedJobs } from "@/data/seed";
import { indianStates } from "@/data/seo-pages";
import { JobCard } from "@/components/JobCard";
import { formatDate } from "@/lib/utils";
import { MapPin, Building2, Users, ArrowRight, Calendar } from "lucide-react";

export async function generateStaticParams() {
  return indianStates.map((s) => ({ state: s.slug }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ state: string }>;
}): Promise<Metadata> {
  const { state } = await params;
  const stateInfo = indianStates.find((s) => s.slug === state);
  if (!stateInfo) return { title: "State Not Found" };

  const stateUrl = `https://sarkarigovtjob.online/jobs-in-state/${state}`;

  return {
    title: `${stateInfo.name} Sarkari Jobs 2026 — ${stateInfo.nameHindi} Mein Govt Naukri`,
    description: stateInfo.metaDescription,
    keywords: [
      `${stateInfo.name} sarkari jobs`,
      `${stateInfo.name} sarkari naukri`,
      `${stateInfo.name} government jobs 2026`,
      `${stateInfo.nameHindi} sarkari naukri`,
      `${stateInfo.name} police bharti`,
      `${stateInfo.name} sarkari result`,
      "state government jobs",
      "sarkari naukri India",
    ],
    alternates: { canonical: stateUrl },
    openGraph: {
      title: `${stateInfo.name} Sarkari Jobs 2026 — Latest Govt Vacancies`,
      description: stateInfo.metaDescription,
      url: stateUrl,
    },
  };
}

async function getStateJobs(stateName: string): Promise<Job[]> {
  if (!isSupabaseConfigured()) {
    return seedJobs.filter(
      (j) => j.state?.toLowerCase() === stateName.toLowerCase()
    ) as unknown as Job[];
  }

  try {
    const { data } = await supabase
      .from("jobs")
      .select("*")
      .eq("is_active", true)
      .ilike("state", stateName.replace("-", " "));
    return (data || []) as Job[];
  } catch {
    return [];
  }
}

export default async function StateJobsPage({
  params,
}: {
  params: Promise<{ state: string }>;
}) {
  const { state } = await params;
  const stateInfo = indianStates.find((s) => s.slug === state);
  if (!stateInfo) notFound();

  const stateJobs = await getStateJobs(state);

  return (
    <div className="container mx-auto px-4 py-8">
      <div className="max-w-6xl mx-auto">
        {/* Breadcrumb */}
        <div className="flex items-center gap-2 text-sm text-muted-foreground mb-6">
          <Link href="/" className="hover:text-[#FF6B35]">Home</Link>
          <span>/</span>
          <span className="text-foreground">{stateInfo.name} Sarkari Jobs</span>
        </div>

        {/* Hero Section */}
        <div className="glass-card p-6 md:p-8 mb-8 border-l-4 border-l-[#FF6B35]">
          <div className="flex items-start gap-3 mb-3">
            <MapPin className="w-6 h-6 text-[#FF6B35] shrink-0 mt-1" />
            <div>
              <h1 className="text-2xl md:text-3xl font-bold mb-2">
                {stateInfo.name} Sarkari Jobs 2026 — {stateInfo.nameHindi} Mein Sarkari Naukri
              </h1>
              <p className="text-muted-foreground leading-relaxed">{stateInfo.description}</p>
            </div>
          </div>
        </div>

        {/* Stats Cards */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-4 mb-8">
          <div className="glass-card p-4 text-center">
            <Users className="w-6 h-6 text-[#FF6B35] mx-auto mb-2" />
            <p className="text-2xl font-bold text-[#FF6B35]">{stateInfo.jobCount.toLocaleString("en-IN")}+</p>
            <p className="text-xs text-muted-foreground">Estimated Vacancies in {stateInfo.name}</p>
          </div>
          <div className="glass-card p-4 text-center">
            <Building2 className="w-6 h-6 text-[#FF6B35] mx-auto mb-2" />
            <p className="text-sm text-muted-foreground mb-1">Top Employers</p>
            <p className="text-sm font-medium">{stateInfo.topEmployers.join(", ")}</p>
          </div>
          <div className="glass-card p-4 text-center">
            <MapPin className="w-6 h-6 text-[#FF6B35] mx-auto mb-2" />
            <p className="text-sm text-muted-foreground mb-1">Major Cities</p>
            <p className="text-sm font-medium">{stateInfo.majorCities.join(", ")}</p>
          </div>
        </div>

        {/* Active Jobs in State */}
        <h2 className="text-xl font-semibold mb-4">
          Active Jobs in {stateInfo.name}
          {stateJobs.length > 0 && (
            <span className="text-sm font-normal text-muted-foreground ml-2">
              ({stateJobs.length} vacancies)
            </span>
          )}
        </h2>

        {stateJobs.length > 0 ? (
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4 mb-8">
            {stateJobs.map((job) => (
              <JobCard key={job.id} job={job} />
            ))}
          </div>
        ) : (
          <div className="glass-card p-6 text-center mb-8">
            <p className="text-muted-foreground mb-3">
              Abhi {stateInfo.name} ke liye specific active jobs nahi hain. Neeche di gayi sarkari jobs check karein.
            </p>
            <Link
              href="/search"
              className="inline-flex items-center gap-1 text-[#FF6B35] hover:underline font-medium"
            >
              All Sarkari Jobs Dekhein <ArrowRight className="w-4 h-4" />
            </Link>
          </div>
        )}

        {/* Quick Links */}
        <div className="glass-card p-6 mb-6">
          <h3 className="font-semibold mb-4">Quick Links for {stateInfo.name} Sarkari Jobs</h3>
          <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-2">
            <Link href="/search?q=10th" className="text-sm text-muted-foreground hover:text-[#FF6B35] transition-colors">
              10th Pass Jobs →
            </Link>
            <Link href="/search?q=12th" className="text-sm text-muted-foreground hover:text-[#FF6B35] transition-colors">
              12th Pass Jobs →
            </Link>
            <Link href="/search?q=graduate" className="text-sm text-muted-foreground hover:text-[#FF6B35] transition-colors">
              Graduate Jobs →
            </Link>
            <Link href="/search?q=police" className="text-sm text-muted-foreground hover:text-[#FF6B35] transition-colors">
              Police Bharti →
            </Link>
            <Link href="/search?q=railway" className="text-sm text-muted-foreground hover:text-[#FF6B35] transition-colors">
              Railway Jobs →
            </Link>
            <Link href="/search?q=banking" className="text-sm text-muted-foreground hover:text-[#FF6B35] transition-colors">
              Banking Jobs →
            </Link>
          </div>
        </div>

        {/* Other States */}
        <div className="mb-8">
          <h3 className="font-semibold mb-3">Other States Ki Sarkari Jobs</h3>
          <div className="flex flex-wrap gap-2">
            {indianStates
              .filter((s) => s.slug !== state)
              .slice(0, 8)
              .map((s) => (
                <Link
                  key={s.slug}
                  href={`/jobs-in-state/${s.slug}`}
                  className="text-xs px-3 py-1.5 rounded-full bg-muted hover:bg-[#FF6B35]/10 text-muted-foreground hover:text-[#FF6B35] transition-colors"
                >
                  {s.name} Jobs
                </Link>
              ))}
            <Link
              href="/search"
              className="text-xs px-3 py-1.5 rounded-full bg-[#FF6B35]/10 text-[#FF6B35] hover:bg-[#FF6B35]/20 transition-colors font-medium"
            >
              All States →
            </Link>
          </div>
        </div>
      </div>
    </div>
  );
}
