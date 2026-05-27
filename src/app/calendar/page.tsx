import { Metadata } from "next";
import { supabase, isSupabaseConfigured } from "@/lib/supabase";
import { Job } from "@/types/job";
import { ExamCalendarClient } from "./ExamCalendarClient";
import { seedJobs } from "@/data/seed";

export const revalidate = 21600;
export const dynamic = "force-static";

export const metadata: Metadata = {
  title: "Sarkari Exam Calendar 2026 — Upcoming Government Exam Dates",
  description:
    "Check all upcoming government exam dates 2026 — SSC CGL, UPSC, Railway NTPC, Banking, Police aur state exams ka complete calendar. Exam dates, admit card release, result dates ek hi jagah.",
  keywords: [
    "sarkari exam calendar 2026",
    "government exam dates",
    "SSC exam date",
    "UPSC exam date",
    "Railway exam date",
    "banking exam calendar",
    "upcoming govt exams",
    "sarkari exam schedule",
  ],
  openGraph: {
    title: "Sarkari Exam Calendar 2026 — Upcoming Government Exam Dates",
    description:
      "Complete calendar of upcoming government exams 2026. SSC, UPSC, Banking, Railway, Police — sabki dates ek hi jagah.",
  },
};

async function getCalendarData() {
  if (!isSupabaseConfigured()) {
    return (seedJobs
      .filter((j) => j.exam_date)
      .map((j) => ({
        id: j.slug,
        title: j.title,
        slug: j.slug,
        category: j.category,
        exam_date: j.exam_date,
        admit_card_date: j.admit_card_date,
        result_date: j.result_date,
      })) as unknown as Pick<Job, "id" | "title" | "slug" | "category" | "exam_date" | "admit_card_date" | "result_date">[]);
  }

  try {
    const { data: jobs } = await supabase
      .from("jobs")
      .select("id, title, slug, category, exam_date, admit_card_date, result_date")
      .eq("is_active", true)
      .not("exam_date", "is", null)
      .order("exam_date", { ascending: true });

    return (jobs || []) as Pick<Job, "id" | "title" | "slug" | "category" | "exam_date" | "admit_card_date" | "result_date">[];
  } catch {
    return [];
  }
}

export default async function CalendarPage() {
  const exams = await getCalendarData();
  return <ExamCalendarClient exams={exams} />;
}
