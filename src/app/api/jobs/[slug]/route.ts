import { NextRequest } from "next/server";
import { supabase, isSupabaseConfigured } from "@/lib/supabase";
import { seedJobs } from "@/data/seed";

export async function GET(
  _request: NextRequest,
  context: { params: Promise<{ slug: string }> }
) {
  try {
    const { slug } = await context.params;

    // Try Supabase, fallback to seed on error
    if (isSupabaseConfigured()) {
      try {
        const { data } = await supabase
          .from("jobs")
          .select("*")
          .eq("slug", slug)
          .single();
        if (data) {
          return Response.json(data);
        }
      } catch {
        // fallback to seed
      }
    }

    // Fallback to seed
    const job = seedJobs.find((j) => j.slug === slug);
    if (!job) {
      return Response.json({ error: "Job not found" }, { status: 404 });
    }
    return Response.json(job);
  } catch (error) {
    console.error("API error:", error);
    return Response.json({ error: "Failed to fetch job" }, { status: 500 });
  }
}
