import { supabase, isSupabaseConfigured } from "@/lib/supabase";
import { Job } from "@/types/job";
import { HomeClient } from "./HomeClient";
import { seedJobs } from "@/data/seed";
import { Metadata } from "next";

export const revalidate = 21600;
export const dynamic = "force-static";

export const metadata: Metadata = {
  title: "Sarkari Govt Job 2026 — Sabse Pehle Sarkari Naukri Ki Khabar",
  description:
    "Track every sarkari job notification — SSC CGL, UPSC, Bank, Railway, Police bharti. Exam dates, admit cards, results aur apply links ek hi jagah. Free government job alerts 2026.",
  keywords: [
    "sarkari result",
    "sarkari naukri",
    "sarkari job",
    "government jobs 2026",
    "नई सरकारी नौकरी 2026",
    "sarkari form bharna",
    "SSC CGL",
    "UPSC",
    "Railway jobs",
    "banking jobs",
    "govt vacancy 2026",
    "sarkari naukri 2026",
  ],
  alternates: {
    canonical: "https://sarkarigovtjob.online",
  },
  openGraph: {
    title: "Sarkari Govt Job 2026 — India's Fastest Sarkari Naukri Tracker",
    description:
      "Sabse pehle sarkari naukri ki khabar. SSC, UPSC, Banking, Railway, Police — sabki vacancies, exam dates aur apply links ek hi jagah.",
    url: "https://sarkarigovtjob.online",
    type: "website",
  },
};

function getDaysLeft(dateStr: string | null): number | null {
  if (!dateStr) return null;
  const end = new Date(dateStr);
  const now = new Date();
  return Math.ceil((end.getTime() - now.getTime()) / (1000 * 60 * 60 * 24));
}

function computeClosingSoon(jobs: Omit<Job, "id" | "created_at">[]): Pick<Job, "id" | "title" | "slug" | "apply_end_date">[] {
  return jobs
    .filter((j) => {
      const days = getDaysLeft(j.apply_end_date);
      return days !== null && days > 0 && days <= 7;
    })
    .slice(0, 5)
    .map((j) => ({
      id: j.slug,
      title: j.title,
      slug: j.slug,
      apply_end_date: j.apply_end_date,
    }));
}

async function getJobs(searchParams: { [key: string]: string | string[] | undefined }) {
  const category = typeof searchParams.category === "string" ? searchParams.category : "";
  const page = typeof searchParams.page === "string" ? parseInt(searchParams.page) : 1;
  const limit = 10;

  if (isSupabaseConfigured()) {
    try {
      let query = supabase.from("jobs").select("*", { count: "exact" }).eq("is_active", true);
      if (category) query = query.eq("category", category);

      const from = (page - 1) * limit;
      const to = from + limit - 1;

      const { data: jobs, count, error } = await query
        .order("is_featured", { ascending: false })
        .order("created_at", { ascending: false })
        .range(from, to);

      if (!error && jobs) {
        return {
          jobs: (jobs || []) as Job[],
          total: count || 0,
          page,
          totalPages: Math.ceil((count || 0) / limit),
        };
      }
    } catch {
      // fallback
    }
  }

  const filtered = category ? seedJobs.filter((j) => j.category === category) : seedJobs;
  return {
    jobs: filtered.slice((page - 1) * limit, page * limit) as unknown as Job[],
    total: filtered.length,
    page,
    totalPages: Math.ceil(filtered.length / limit),
  };
}

async function getTodayJobs() {
  if (isSupabaseConfigured()) {
    try {
      const yesterday = new Date(Date.now() - 86400000 * 2).toISOString().split("T")[0];
      const { data } = await supabase
        .from("jobs")
        .select("id, title, slug, category")
        .eq("is_active", true)
        .gte("created_at", yesterday)
        .order("created_at", { ascending: false })
        .limit(10);
      if (data && data.length > 0) {
        return data as Pick<Job, "id" | "title" | "slug" | "category">[];
      }
    } catch {
      // fallback
    }
  }
  return (seedJobs.slice(0, 5) as unknown as Pick<Job, "id" | "title" | "slug" | "category">[]);
}

export default async function HomePage({
  searchParams,
}: {
  searchParams: Promise<{ [key: string]: string | string[] | undefined }>;
}) {
  const params = await searchParams;
  const { jobs, total, page, totalPages } = await getJobs(params);
  const todayJobs = await getTodayJobs();
  const closingSoonJobs = computeClosingSoon(seedJobs);

  const faqSchema = {
    "@context": "https://schema.org",
    "@type": "FAQPage",
    mainEntity: [
      {
        "@type": "Question",
        name: "Sarkari job notification kahan milti hai?",
        acceptedAnswer: {
          "@type": "Answer",
          text: "Sarkari Govt Job (sarkarigovtjob.online) par aapko SSC, UPSC, Railway, Banking, Police aur sabhi state government jobs ki notifications milti hain. Yahan par exam dates, admit cards, results aur apply links bhi hain.",
        },
      },
      {
        "@type": "Question",
        name: "SSC CGL 2026 ke liye last date kya hai?",
        acceptedAnswer: {
          "@type": "Answer",
          text: "SSC CGL 2026 ke liye online application ki last date 19 June 2026 hai. Total 18,500 vacancies hain. Apply karne ke liye ssc.nic.in visit karein.",
        },
      },
      {
        "@type": "Question",
        name: "12th pass ke baad kaun si sarkari naukri milti hai?",
        acceptedAnswer: {
          "@type": "Answer",
          text: "12th pass candidates ke liye Railway NTPC (38,000 vacancies), SBI Clerk, UP Police Constable (55,000 vacancies), Indian Army Agniveer, CISF Constable, SSC CHSL jaisi sarkari naukriyan available hain.",
        },
      },
      {
        "@type": "Question",
        name: "UPSC Civil Services 2026 mein kitni vacancies hain?",
        acceptedAnswer: {
          "@type": "Answer",
          text: "UPSC Civil Services 2026 mein 1150 vacancies hain IAS, IPS, IFS aur anya central services ke liye. Last date 14 June 2026 hai.",
        },
      },
      {
        "@type": "Question",
        name: "Sarkari job ke liye free alert kaise milega?",
        acceptedAnswer: {
          "@type": "Answer",
          text: "Sarkari Govt Job par free job alerts ke liye Telegram channel join karein ya push notifications enable karein. Har nayi vacancy, admit card aur result ki notification turant milegi.",
        },
      },
    ],
  };

  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(faqSchema) }}
      />
      <HomeClient
        initialJobs={jobs}
        total={total}
        currentPage={page}
        totalPages={totalPages}
        todayJobs={todayJobs}
        closingSoonJobs={closingSoonJobs}
      />
    </>
  );
}
