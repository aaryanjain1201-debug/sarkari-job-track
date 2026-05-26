import { NextRequest, NextResponse } from "next/server";
import { trackPageView, getAnalytics, resetAnalytics } from "@/lib/analytics";

export async function POST(request: NextRequest) {
  try {
    const body = await request.json();
    const { path, referrer, userAgent } = body;
    if (path) {
      trackPageView(path, referrer || "", userAgent || "");
    }
    return NextResponse.json({ ok: true });
  } catch {
    return NextResponse.json({ ok: true });
  }
}

export async function GET(request: NextRequest) {
  const url = new URL(request.url);
  const action = url.searchParams.get("action");

  if (action === "reset") {
    resetAnalytics();
    return NextResponse.json({ ok: true });
  }

  return NextResponse.json(getAnalytics());
}
