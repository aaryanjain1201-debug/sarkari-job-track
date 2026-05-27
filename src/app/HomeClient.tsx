"use client";

import { useState, useEffect } from "react";
import { useSearchParams, useRouter } from "next/navigation";
import { JobCard } from "@/components/JobCard";
import { FilterBar } from "@/components/FilterBar";
import { SearchBar } from "@/components/SearchBar";
import { Pagination } from "@/components/Pagination";
import { JobCardSkeleton } from "@/components/LoadingSkeleton";
import { Job } from "@/types/job";
import { categoryLabel, formatDate } from "@/lib/utils";
import { Megaphone, Calendar, ArrowRight, Bell, Sparkles, TrendingUp, Clock, FileText, Download, ExternalLink, ChevronRight, AlertCircle, Search, Mail } from "lucide-react";
import { EmailPopup } from "@/components/EmailPopup";
import { EmailSubscribeForm as EmailSubscribeFormComponent } from "@/components/EmailSubscribeForm";
import { AdBanner, AdSidebar } from "@/components/ads";
import Link from "next/link";
import { Button } from "@/components/ui/button";

interface HomeClientProps {
  initialJobs: Job[];
  total: number;
  currentPage: number;
  totalPages: number;
  todayJobs: Pick<Job, "id" | "title" | "slug" | "category">[];
  closingSoonJobs?: Pick<Job, "id" | "title" | "slug" | "apply_end_date">[];
}

export function HomeClient({
  initialJobs,
  total,
  currentPage,
  totalPages,
  todayJobs,
  closingSoonJobs = [],
}: HomeClientProps) {
  const [jobs, setJobs] = useState(initialJobs);
  const [loading, setLoading] = useState(false);
  const searchParams = useSearchParams();
  const router = useRouter();

  useEffect(() => {
    async function fetchJobs() {
      setLoading(true);
      try {
        const res = await fetch(`/api/jobs?${searchParams.toString()}`);
        const data = await res.json();
        setJobs(data.jobs || []);
      } catch {
        setJobs(initialJobs);
      } finally {
        setLoading(false);
      }
    }
    fetchJobs();
  }, [searchParams.toString()]);

  const closingSoon = closingSoonJobs;

  const featuredJobs = jobs.filter((j) => j.is_featured).slice(0, 3);

  return (
    <div>
      {/* Marquee Ticker */}
      <div className="bg-[#FF6B35] overflow-hidden py-2 mt-16">
        <div className="animate-marquee flex whitespace-nowrap">
          {todayJobs.length > 0 ? (
            [...todayJobs, ...todayJobs].map((job, i) => (
              <span key={i} className="mx-6 text-sm font-bold text-[#0A1628] uppercase tracking-wide flex items-center gap-2">
                <span className="w-2 h-2 rounded-full bg-[#0A1628]" />
                {job.title} — {categoryLabel(job.category)}
              </span>
            ))
          ) : (
            <span className="mx-6 text-sm font-bold text-[#0A1628]">
              No new jobs today. Stay tuned for updates!
            </span>
          )}
        </div>
      </div>

      {/* Trust Badge */}
      <div className="bg-green-600/10 border-b border-green-600/20">
        <div className="container mx-auto px-4 py-1.5 text-center text-xs text-green-700 dark:text-green-400">
          ✓ Saari jobs real government websites se hai. Har apply link official source par jaata hai. —{" "}
          <a href="/about" className="underline underline-offset-2">Jaankari</a>
        </div>
      </div>

      {/* Hero Section */}
      <section className="relative overflow-hidden bg-[#0A1628] text-white pt-16 pb-12 md:pt-20 md:pb-16 border-b border-white/5">
        {/* Abstract background elements */}
        <div className="absolute top-0 left-1/2 -translate-x-1/2 w-[1000px] h-[500px] opacity-20 pointer-events-none">
          <div className="absolute inset-0 bg-gradient-to-r from-[#FF6B35]/30 to-[#FF9F1C]/30 blur-[100px] rounded-full mix-blend-screen" />
        </div>
        <div className="absolute bottom-0 left-0 w-full h-px bg-gradient-to-r from-transparent via-[#FF6B35]/50 to-transparent" />

        <div className="max-w-7xl mx-auto px-4 sm:px-6 relative z-10">
          <div className="text-center mb-10">
            <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-white/5 border border-white/10 text-sm mb-6 backdrop-blur-md shadow-xl">
              <Sparkles className="h-4 w-4 text-[#FF6B35]" />
              <span className="font-medium tracking-wide">Sabse Pehle Sarkari Naukri Ki Khabar</span>
            </div>
            <h1 className="text-4xl sm:text-5xl md:text-6xl font-extrabold tracking-tight mb-4 text-white">
              Track Every <span className="text-gradient-orange">Sarkari Job</span> Notification — <span className="text-gradient-orange">Sarkari Result</span> & <span className="text-gradient-orange">Sarkari Naukri</span> 2026
            </h1>
            <p className="text-[#8892B0] text-base sm:text-lg max-w-2xl mx-auto font-medium">
              All government jobs in one place — fast, free, and always updated. Find your dream sarkari naukri today. Get latest sarkari result and sarkari form bharna updates.
            </p>
          </div>

          {/* Stats Grid */}
          <div className="grid grid-cols-2 sm:grid-cols-4 gap-4 mb-10 max-w-4xl mx-auto">
            {[
              { icon: TrendingUp, label: "Active Jobs", value: total, color: "text-emerald-400", bg: "bg-emerald-500/10", href: "" },
              { icon: Clock, label: "Closing Soon", value: closingSoon.length, color: "text-orange-400", bg: "bg-orange-500/10", href: "" },
              { icon: FileText, label: "Exam Dates", value: "View All", color: "text-blue-400", bg: "bg-blue-500/10", href: "/calendar" },
              { icon: Download, label: "Admit Cards", value: "Check", color: "text-purple-400", bg: "bg-purple-500/10", href: "/admit-card" },
            ].map((stat) => (
              stat.href ? (
                <Link
                  key={stat.label}
                  href={stat.href}
                  className="glass-card p-5 text-center hover:-translate-y-1 hover:shadow-[0_10px_30px_rgba(255,107,53,0.1)] transition-all duration-300"
                >
                  <div className={`w-12 h-12 mx-auto rounded-xl flex items-center justify-center mb-3 ${stat.bg}`}>
                    <stat.icon className={`w-6 h-6 ${stat.color}`} />
                  </div>
                  <p className="text-xl font-bold text-white mb-1">{stat.value}</p>
                  <p className="text-sm font-medium text-[#8892B0]">{stat.label}</p>
                </Link>
              ) : (
                <div key={stat.label} className="glass-card p-5 text-center">
                  <div className={`w-12 h-12 mx-auto rounded-xl flex items-center justify-center mb-3 ${stat.bg}`}>
                    <stat.icon className={`w-6 h-6 ${stat.color}`} />
                  </div>
                  <p className="text-xl font-bold text-white mb-1">{stat.value}</p>
                  <p className="text-sm font-medium text-[#8892B0]">{stat.label}</p>
                </div>
              )
            ))}
          </div>

          {/* Search Bar */}
          <div className="max-w-2xl mx-auto transform translate-y-4">
            <div className="p-2 glass-card rounded-2xl shadow-2xl bg-[#0A1628]/80">
              <SearchBar placeholder="Search by job title, department, keyword..." />
            </div>
          </div>
          <AdBanner className="max-w-3xl mx-auto mt-12" />
        </div>
      </section>

      {/* Main Content */}
      <div className="container mx-auto px-4 py-8">
        <div className="flex flex-col lg:flex-row gap-8">
          {/* Jobs Section */}
          <div className="flex-1 min-w-0">
            <div className="mb-6 space-y-4">
              <div className="flex items-center justify-between">
                <h2 className="text-lg font-semibold flex items-center gap-2">
                  <TrendingUp className="w-5 h-5 text-[#FF6B35]" />
                  {searchParams.get("category")
                    ? `${categoryLabel(searchParams.get("category")!)} Jobs`
                    : "Latest Jobs"}
                </h2>
                <span className="text-xs text-muted-foreground">
                  {total} job{total !== 1 ? "s" : ""} found
                </span>
              </div>
              <FilterBar />
            </div>

            {loading ? (
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                {Array.from({ length: 6 }).map((_, i) => (
                  <JobCardSkeleton key={i} />
                ))}
              </div>
            ) : jobs.length > 0 ? (
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                {jobs.map((job) => (
                  <JobCard key={job.id} job={job} />
                ))}
              </div>
            ) : (
              <div className="glass-card p-12 text-center">
                <AlertCircle className="w-12 h-12 text-[#8892B0] mx-auto mb-3" />
                <h3 className="text-lg font-semibold mb-2">No jobs found</h3>
                <p className="text-sm text-muted-foreground mb-4">
                  Try a different category or check back later.
                </p>
                <button onClick={() => router.push("/")} className="btn-primary-orange px-6 py-2 text-sm">
                  Clear filters
                </button>
              </div>
            )}

            <Pagination currentPage={currentPage} totalPages={totalPages} />
            <AdBanner className="mt-6 md:hidden" />
          </div>

          {/* Sidebar */}
          <aside className="lg:w-80 shrink-0 space-y-6">
            {/* Email Subscribe */}
            <div className="glass-card p-5">
              <h3 className="text-sm font-semibold mb-3 flex items-center gap-2">
                <Bell className="w-4 h-4 text-[#FF6B35]" />
                Get Job Alerts
              </h3>
              <EmailSubscribeForm />
            </div>

            {/* Featured Jobs */}
            {/* Telegram Promo */}
            <div className="glass-card p-5">
              <h3 className="text-sm font-semibold mb-3 flex items-center gap-2">📱 Telegram Alerts</h3>
              <p className="text-xs text-muted-foreground mb-3">Rozana 2 baar — Morning 6 AM & Evening 6 PM</p>
              <a href="https://t.me/+z8uVLsN-ipliOTY1" target="_blank" rel="noopener noreferrer" className="block w-full text-center px-3 py-2 bg-blue-500/10 border border-blue-500/30 rounded-lg text-xs text-blue-400 hover:bg-blue-500/20 transition-colors">Join Now →</a>
            </div>

            {featuredJobs.length > 0 && (
              <div className="glass-card p-5">
                <h3 className="text-sm font-semibold mb-3 flex items-center gap-2">
                  <TrendingUp className="w-4 h-4 text-[#FF6B35]" />
                  Featured Jobs
                </h3>
                <div className="space-y-3">
                  {featuredJobs.map((job) => (
                    <Link
                      key={job.id}
                      href={`/job/${job.slug}`}
                      className="block p-3 rounded-lg bg-[#112240]/50 hover:bg-[#233554]/50 transition-colors border border-[#233554]/30 hover:border-[#FF6B35]/30"
                    >
                      <p className="text-sm font-medium line-clamp-1">{job.title}</p>
                      <p className="text-xs text-muted-foreground mt-0.5">{job.department}</p>
                      {job.total_vacancies > 0 && (
                        <span className="text-xs text-[#4ADE80] font-medium">
                          {job.total_vacancies.toLocaleString()} Posts
                        </span>
                      )}
                    </Link>
                  ))}
                </div>
              </div>
            )}

            {/* Closing Soon */}
            {closingSoon.length > 0 && (
              <div className="glass-card p-5">
                <h3 className="text-sm font-semibold mb-3 flex items-center gap-2">
                  <Clock className="w-4 h-4 text-red-400" />
                  Closing Soon
                </h3>
                <div className="space-y-3">
                  {closingSoon.map((job) => (
                    <Link
                      key={job.id}
                      href={`/job/${job.slug}`}
                      className="block p-3 rounded-lg bg-red-500/5 hover:bg-red-500/10 transition-colors border border-red-500/10"
                    >
                      <p className="text-sm font-medium line-clamp-1">{job.title}</p>
                      <p className="text-xs text-red-400 mt-0.5">
                        Last Date: {formatDate(job.apply_end_date!)}
                      </p>
                    </Link>
                  ))}
                </div>
              </div>
            )}

            {/* Quick Links */}
            <div className="glass-card p-5">
              <h3 className="text-sm font-semibold mb-3">Quick Links</h3>
              <div className="space-y-2">
                {[
                  { label: "Download Admit Card", path: "/admit-card", icon: Download },
                  { label: "Check Results", path: "/results", icon: FileText },
                  { label: "Exam Calendar", path: "/calendar", icon: Clock },
                  { label: "Search All Jobs", path: "/search", icon: Search },
                ].map((link) => (
                  <Link
                    key={link.path}
                    href={link.path}
                    className="flex items-center gap-2 text-sm text-muted-foreground hover:text-[#FF6B35] transition-colors py-3"
                  >
                    <link.icon className="w-4 h-4" />
                    {link.label}
                    <ChevronRight className="w-3 h-3 ml-auto" />
                  </Link>
                ))}
              </div>
            </div>

            <AdSidebar />
          </aside>
        </div>
      </div>

      {/* SEO Content Section */}
      <section className="bg-[#0A1628]/30 border-t border-white/5 py-12">
        <div className="max-w-4xl mx-auto px-4">
          <h2 className="text-xl font-bold mb-4">Track Every Sarkari Job Notification in One Place</h2>
          <div className="prose prose-sm dark:prose-invert max-w-none text-muted-foreground space-y-3">
            <p>
              Sarkari Govt Job is India's fastest and most reliable platform to <strong>track every sarkari job notification</strong> in real time. Whether you are looking for <strong>sarkari result</strong> of SSC CGL 2026, UPSC Civil Services, IBPS PO, Railway NTPC recruitment, or state-level police bharti — we bring all government job updates and <strong>sarkari naukri</strong> alerts to one dashboard.
            </p>
            <p>
              Every year, lakhs of candidates apply for <strong>sarkari naukri</strong> and <strong>government jobs 2026</strong> across central and state government departments. But missing a deadline or a new <strong>sarkari form bharna</strong> date can cost you an entire year. That is why we built this tracker — so you never miss a single <strong>sarkari job</strong> notification. From notification date to apply start date, exam date, admit card release, and final results — we track the entire lifecycle.
            </p>
            <p>
              Our platform covers all major categories: <strong>SSC jobs</strong> (CGL, CHSL, MTS, CPO, Stenographer), <strong>banking jobs</strong> (IBPS PO, SBI Clerk, RBI Grade B, RRB), <strong>railway jobs</strong> (RRB NTPC, ALP, Group D, Technician), <strong>UPSC exams</strong> (Civil Services, NDA, CDS, CAPF), <strong>police recruitment</strong> (UP Police, Bihar Police, CISF, CRPF, BSF), <strong>teaching jobs</strong> (CTET, UGC NET, state TET), <strong>PSU vacancies</strong> (ONGC, BHEL, SAIL, NTPC, IOCL), and <strong>state government jobs</strong> (RAS, UPPSC, MPPSC, BPSC).
            </p>
            <p>
              All notifications are sourced directly from official government websites. Every <strong>sarkari job apply link</strong> takes you to the genuine department portal. We do not host application forms — we simply help you find them faster. Bookmark <strong>sarkarigovtjob.online</strong> and get free job alerts for the latest <strong>govt vacancy 2026</strong>, <strong>sarkari result</strong>, and <strong>नई सरकारी नौकरी 2026</strong> updates.
            </p>
          </div>
        </div>
      </section>

      {/* Popular Searches */}
      <section className="py-8 border-t border-white/5">
        <div className="max-w-4xl mx-auto px-4">
          <h2 className="text-lg font-bold mb-4">Popular Searches</h2>
          <div className="flex flex-wrap gap-2">
            {[
              { label: "Sarkari Result", query: "sarkari result" },
              { label: "Sarkari Naukri", query: "sarkari naukri" },
              { label: "Sarkari Job", query: "sarkari job" },
              { label: "Government Jobs 2026", query: "government jobs 2026" },
              { label: "Sarkari Form Bharna", query: "sarkari form bharna" },
              { label: "SSC CGL 2026", query: "SSC CGL 2026" },
              { label: "UPSC 2026", query: "UPSC 2026" },
              { label: "Railway Jobs", query: "Railway jobs" },
              { label: "Banking Jobs", query: "Banking jobs" },
              { label: "Police Bharti", query: "Police bharti" },
              { label: "नई सरकारी नौकरी 2026", query: "नई सरकारी नौकरी 2026" },
            ].map((pill) => (
              <Link
                key={pill.query}
                href={`/search?q=${encodeURIComponent(pill.query)}`}
                className="px-3 py-1.5 rounded-full text-xs font-medium bg-[#112240] text-[#FF6B35] border border-[#FF6B35]/30 hover:bg-[#FF6B35]/10 hover:border-[#FF6B35] transition-colors"
              >
                {pill.label}
              </Link>
            ))}
          </div>
        </div>
      </section>
      <EmailPopup />
    </div>
  );
}

function EmailSubscribeForm() {
  const [email, setEmail] = useState("");
  const [status, setStatus] = useState<"idle" | "loading" | "success" | "error">("idle");

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!email) return;

    setStatus("loading");
    try {
      const res = await fetch("/api/subscribe", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ email, categories: [] }),
      });
      if (res.ok) {
        setStatus("success");
        setEmail("");
      } else {
        setStatus("error");
      }
    } catch {
      setStatus("error");
    }
  };

  return (
    <form onSubmit={handleSubmit} className="space-y-2">
      <input
        type="email"
        value={email}
        onChange={(e) => setEmail(e.target.value)}
        placeholder="your@email.com"
        className="w-full px-3 py-2 text-sm rounded-md border bg-white dark:bg-gray-800 focus:outline-none focus:ring-2 focus:ring-[#FF6B35]"
        required
      />
      <Button
        type="submit"
        size="sm"
        className="w-full bg-[#FF6B35] hover:bg-[#e55a2b]"
        disabled={status === "loading"}
      >
        {status === "loading" ? "Subscribing..." : "Subscribe"}
      </Button>
      {status === "success" && (
        <p className="text-xs text-green-600">Subscribed successfully!</p>
      )}
      {status === "error" && (
        <p className="text-xs text-red-600">Failed to subscribe. Try again.</p>
      )}
    </form>
  );
}
