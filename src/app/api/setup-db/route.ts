import { NextRequest } from "next/server";

const SQL = `CREATE TABLE IF NOT EXISTS public.jobs (
  id uuid DEFAULT gen_random_uuid() PRIMARY KEY,
  title text NOT NULL,
  slug text NOT NULL UNIQUE,
  department text NOT NULL,
  category text NOT NULL,
  state text,
  total_vacancies integer DEFAULT 0,
  qualification text DEFAULT 'any',
  age_min integer DEFAULT 18,
  age_max integer DEFAULT 30,
  pay_scale text,
  application_fee text,
  notification_date text,
  apply_start_date text,
  apply_end_date text,
  exam_date text,
  result_date text,
  admit_card_date text,
  official_website text,
  apply_link text,
  notification_pdf text,
  description text,
  eligibility_details text,
  how_to_apply text,
  is_active boolean DEFAULT true,
  is_featured boolean DEFAULT false,
  created_at timestamptz DEFAULT now(),
  updated_at timestamptz DEFAULT now()
);`;

export async function POST(request: NextRequest) {
  try {
    const body = await request.json().catch(() => ({}));
    const password = body.password || "";
    const secret = process.env.ADMIN_SECRET || process.env.NEXT_PUBLIC_ADMIN_SECRET || "";
    if (password !== secret) {
      return Response.json({ error: "Wrong password" }, { status: 401 });
    }

    const supabaseUrl = process.env.NEXT_PUBLIC_SUPABASE_URL;
    const supabaseKey = process.env.SUPABASE_SERVICE_ROLE_KEY;
    if (!supabaseUrl || !supabaseKey) {
      return Response.json({ error: "Supabase not configured" }, { status: 500 });
    }

    // Approach 1: Try creating table by inserting a row (auto-create enabled?)
    // Approach 2: Try pg_exec RPC
    const attempts: { method: string; status: number; response: string }[] = [];

    // Try via pg_exec RPC
    try {
      const r1 = await fetch(`${supabaseUrl}/rest/v1/rpc/pg_exec`, {
        method: "POST",
        headers: { "Content-Type": "application/json", apikey: supabaseKey, Authorization: `Bearer ${supabaseKey}` },
        body: JSON.stringify({ command: SQL }),
      });
      attempts.push({ method: "pg_exec", status: r1.status, response: (await r1.text()).substring(0, 200) });
    } catch (e) {
      attempts.push({ method: "pg_exec", status: 0, response: String(e).substring(0, 100) });
    }

    // Try via exec_sql RPC
    try {
      const r2 = await fetch(`${supabaseUrl}/rest/v1/rpc/exec_sql`, {
        method: "POST",
        headers: { "Content-Type": "application/json", apikey: supabaseKey, Authorization: `Bearer ${supabaseKey}` },
        body: JSON.stringify({ query: SQL }),
      });
      attempts.push({ method: "exec_sql", status: r2.status, response: (await r2.text()).substring(0, 200) });
    } catch (e) {
      attempts.push({ method: "exec_sql", status: 0, response: String(e).substring(0, 100) });
    }

    // Try direct SQL endpoint
    try {
      const r3 = await fetch(`${supabaseUrl}/sql`, {
        method: "POST",
        headers: { "Content-Type": "application/json", apikey: supabaseKey, Authorization: `Bearer ${supabaseKey}` },
        body: JSON.stringify({ query: SQL }),
      });
      attempts.push({ method: "/sql", status: r3.status, response: (await r3.text()).substring(0, 200) });
    } catch (e) {
      attempts.push({ method: "/sql", status: 0, response: String(e).substring(0, 100) });
    }

    // Try via pg-client RPC
    try {
      const r4 = await fetch(`${supabaseUrl}/rest/v1/rpc/pg_query`, {
        method: "POST",
        headers: { "Content-Type": "application/json", apikey: supabaseKey, Authorization: `Bearer ${supabaseKey}` },
        body: JSON.stringify({ query: SQL }),
      });
      attempts.push({ method: "pg_query", status: r4.status, response: (await r4.text()).substring(0, 200) });
    } catch (e) {
      attempts.push({ method: "pg_query", status: 0, response: String(e).substring(0, 100) });
    }

    return Response.json({ success: true, attempts });
  } catch (error) {
    return Response.json({ error: String(error) }, { status: 500 });
  }
}
