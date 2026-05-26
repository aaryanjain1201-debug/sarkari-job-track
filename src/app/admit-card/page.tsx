import { Metadata } from "next";
import { supabase, isSupabaseConfigured } from "@/lib/supabase";
import { Job } from "@/types/job";
import { AdmitCardClient } from "./AdmitCardClient";
import { seedJobs } from "@/data/seed";

export const revalidate = 21600;
export const dynamic = "force-static";

export const metadata: Metadata = {
  title: "Sarkari Admit Card 2026 — Download Government Exam Hall Ticket",
  description:
    "Download sarkari admit card 2026 for SSC, UPSC, Railway NTPC, Banking, Police aur state government exams. Hall ticket release dates aur direct download link yahan check karein.",
  keywords: [
    "sarkari admit card 2026",
    "government exam admit card",
    "SSC admit card",
    "UPSC admit card",
    "Railway admit card",
    "banking hall ticket",
    "download admit card",
    "exam hall ticket 2026",
    "sarkari exam admit card",
  ],
  openGraph: {
    title: "Sarkari Admit Card 2026 — Download Government Exam Hall Ticket",
    description:
      "All sarkari admit cards 2026 in one place. SSC, UPSC, Banking, Railway, Police — hall ticket release dates aur download links.",
  },
};

async function getAdmitCards() {
  if (!isSupabaseConfigured()) {
    return (seedJobs.filter((j) => j.admit_card_date) as unknown as Job[]);
  }

  try {
    const { data } = await supabase
      .from("jobs")
      .select("*")
      .eq("is_active", true)
      .not("admit_card_date", "is", null)
      .order("admit_card_date", { ascending: false });

    return (data || []) as Job[];
  } catch {
    return [];
  }
}

export default async function AdmitCardPage() {
  const jobs = await getAdmitCards();
  return <AdmitCardClient jobs={jobs} />;
}
