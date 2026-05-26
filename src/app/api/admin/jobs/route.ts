import { NextRequest } from "next/server";
import { getSupabaseAdmin } from "@/lib/supabase";
import { createSlug } from "@/lib/utils";

export async function GET(request: NextRequest) {
  const authHeader = request.headers.get("authorization");
  if (authHeader !== `Bearer ${process.env.ADMIN_SECRET}`) {
    return Response.json({ error: "Unauthorized" }, { status: 401 });
  }

  try {
    const supabase = getSupabaseAdmin();
    const { data, error } = await supabase
      .from("jobs")
      .select("*")
      .order("created_at", { ascending: false });

    if (error) throw error;
    return Response.json({ jobs: data || [] });
  } catch (error) {
    console.error("Admin API error:", error);
    return Response.json({ error: "Failed to fetch jobs" }, { status: 500 });
  }
}

export async function POST(request: NextRequest) {
  const authHeader = request.headers.get("authorization");
  if (authHeader !== `Bearer ${process.env.ADMIN_SECRET}`) {
    return Response.json({ error: "Unauthorized" }, { status: 401 });
  }

  try {
    const supabase = getSupabaseAdmin();
    const body = await request.json();
    const slug = body.slug || createSlug(body.title);

    const { data, error } = await supabase
      .from("jobs")
      .insert({ ...body, slug })
      .select()
      .single();

    if (error) throw error;
    return Response.json({ job: data }, { status: 201 });
  } catch (error) {
    console.error("Admin API error:", error);
    return Response.json({ error: "Failed to create job" }, { status: 500 });
  }
}

export async function PUT(request: NextRequest) {
  const authHeader = request.headers.get("authorization");
  if (authHeader !== `Bearer ${process.env.ADMIN_SECRET}`) {
    return Response.json({ error: "Unauthorized" }, { status: 401 });
  }

  try {
    const supabase = getSupabaseAdmin();
    const body = await request.json();
    const { id, ...updates } = body;

    if (!id) {
      return Response.json({ error: "Job ID is required" }, { status: 400 });
    }

    const { data, error } = await supabase
      .from("jobs")
      .update(updates)
      .eq("id", id)
      .select()
      .single();

    if (error) throw error;
    return Response.json({ job: data });
  } catch (error) {
    console.error("Admin API error:", error);
    return Response.json({ error: "Failed to update job" }, { status: 500 });
  }
}

export async function DELETE(request: NextRequest) {
  const authHeader = request.headers.get("authorization");
  if (authHeader !== `Bearer ${process.env.ADMIN_SECRET}`) {
    return Response.json({ error: "Unauthorized" }, { status: 401 });
  }

  try {
    const supabase = getSupabaseAdmin();
    const { searchParams } = new URL(request.url);
    const id = searchParams.get("id");

    if (!id) {
      return Response.json({ error: "Job ID is required" }, { status: 400 });
    }

    const { error } = await supabase.from("jobs").delete().eq("id", id);
    if (error) throw error;

    return Response.json({ message: "Job deleted successfully" });
  } catch (error) {
    console.error("Admin API error:", error);
    return Response.json({ error: "Failed to delete job" }, { status: 500 });
  }
}
