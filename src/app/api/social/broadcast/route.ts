import { NextRequest, NextResponse } from "next/server";
import { broadcastToSocial, isTwitterConfigured, isBlueskyConfigured, isFacebookConfigured } from "@/lib/social";

const ADMIN_SECRET = process.env.ADMIN_SECRET || process.env.NEXT_PUBLIC_ADMIN_SECRET || "";

export async function POST(request: NextRequest) {
  try {
    const body = await request.json();
    const { password, job } = body;

    if (password !== ADMIN_SECRET) {
      return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
    }

    if (!job || !job.title) {
      return NextResponse.json({ error: "Job data required" }, { status: 400 });
    }

    const config = {
      twitter: isTwitterConfigured(),
      bluesky: isBlueskyConfigured(),
      facebook: isFacebookConfigured(),
    };

    if (!config.twitter && !config.bluesky && !config.facebook) {
      return NextResponse.json({
        error: "No social media configured. Set TWITTER_BEARER_TOKEN, BLUESKY_USERNAME/PASSWORD, or FACEBOOK_PAGE_TOKEN/ID.",
        config,
      }, { status: 400 });
    }

    const results = await broadcastToSocial(job);

    return NextResponse.json({
      success: Object.values(results).some(Boolean),
      results,
      config,
    });
  } catch (error) {
    console.error("Social broadcast error:", error);
    return NextResponse.json({ error: "Failed to broadcast" }, { status: 500 });
  }
}
