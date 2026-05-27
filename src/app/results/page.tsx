import { Metadata } from "next";
import { supabase, isSupabaseConfigured } from "@/lib/supabase";
import { Job } from "@/types/job";
import { ResultsClient } from "./ResultsClient";
import { seedJobs } from "@/data/seed";

export const revalidate = 21600;
export const dynamic = "force-static";

export const metadata: Metadata = {
  title: "Sarkari Result 2026 — Latest Government Job Results",
  description:
    "Check the latest sarkari result 2026 — SSC, UPSC, Railway, Banking, Police aur state government exam results. Cut-off marks, merit list, aur result dates ke saath update.",
  keywords: [
    "sarkari result 2026",
    "government job results",
    "SSC result",
    "UPSC result",
    "Railway result",
    "banking result",
    "latest sarkari result",
    "exam result India",
    "cut off marks 2026",
  ],
  openGraph: {
    title: "Sarkari Result 2026 — Latest Government Job Results",
    description:
      "All government exam results 2026 — SSC, UPSC, Banking, Railway, Police. Cut-off marks, merit lists, aur result dates ke saath.",
  },
};

async function getResults() {
  if (!isSupabaseConfigured()) {
    return (seedJobs.filter((j) => j.result_date) as unknown as Job[]);
  }

  try {
    const { data } = await supabase
      .from("jobs")
      .select("*")
      .eq("is_active", true)
      .not("result_date", "is", null)
      .order("result_date", { ascending: false });

    return (data || []) as Job[];
  } catch {
    return [];
  }
}

export default async function ResultsPage() {
  const jobs = await getResults();
  return <ResultsClient jobs={jobs} />;
}
