import { NextRequest } from "next/server";
import { scrapeAndSave } from "@/lib/scraper";

export const maxDuration = 120;

export async function GET(request: NextRequest) {
  // Allow Vercel internal cron + bearer token auth
  const isVercelCron = request.headers.get("x-vercel-cron") === "1";
  const authHeader = request.headers.get("authorization");
  const secret = process.env.CRON_SECRET || process.env.ADMIN_SECRET || "";

  if (!isVercelCron && authHeader !== `Bearer ${secret}`) {
    return Response.json({ error: "Unauthorized" }, { status: 401 });
  }

  try {
    const result = await scrapeAndSave();
    return Response.json({
      success: true,
      message: `Scraping complete. ${result.added} new jobs added out of ${result.total} found.`,
      ...result,
    });
  } catch (error) {
    console.error("Scraping error:", error);
    return Response.json({ error: "Scraping failed" }, { status: 500 });
  }
}
