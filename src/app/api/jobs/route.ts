import { NextRequest } from "next/server";
import { supabase, isSupabaseConfigured } from "@/lib/supabase";
import { seedJobs } from "@/data/seed";
import { Job } from "@/types/job";

export async function GET(request: NextRequest) {
  try {
    const { searchParams } = new URL(request.url);
    const category = searchParams.get("category");
    const qualification = searchParams.get("qualification");
    const state = searchParams.get("state");
    const q = searchParams.get("q");
    const page = parseInt(searchParams.get("page") || "1");
    const limit = parseInt(searchParams.get("limit") || "10");

    // Try Supabase first
    if (isSupabaseConfigured()) {
      try {
        let query = supabase
          .from("jobs")
          .select("*", { count: "exact" })
          .eq("is_active", true);

        if (category) query = query.eq("category", category);
        if (qualification) query = query.eq("qualification", qualification);
        if (state) query = query.eq("state", state);
        if (q) query = query.or(`title.ilike.%${q}%,department.ilike.%${q}%,description.ilike.%${q}%`);

        const from = (page - 1) * limit;
        const to = from + limit - 1;

        const { data, count, error } = await query
          .order("created_at", { ascending: false })
          .range(from, to);

        if (!error && data) {
          return Response.json({
            jobs: data || [],
            total: count || 0,
            page,
            totalPages: Math.ceil((count || 0) / limit),
          });
        }
      } catch {
        // fallback to seed
      }
    }

    // Fallback to seed data
    let results = [...seedJobs] as unknown as Job[];
    if (category) results = results.filter((j) => j.category === category);
    if (qualification) results = results.filter((j) => j.qualification === qualification);
    if (state) results = results.filter((j) => j.state === state);
    if (q) {
      const query = q.toLowerCase();
      results = results.filter(
        (j) =>
          j.title.toLowerCase().includes(query) ||
          j.department.toLowerCase().includes(query) ||
          j.description.toLowerCase().includes(query)
      );
    }
    const total = results.length;
    const from = (page - 1) * limit;
    const paged = results.slice(from, from + limit);

    return Response.json({
      jobs: paged,
      total,
      page,
      totalPages: Math.ceil(total / limit),
    });

  } catch (error) {
    console.error("API error:", error);
    return Response.json({ error: "Failed to fetch jobs" }, { status: 500 });
  }
}
