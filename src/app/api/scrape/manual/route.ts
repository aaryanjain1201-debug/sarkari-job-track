import { NextRequest } from "next/server";
import { scrapeAndSave } from "@/lib/scraper";

export const maxDuration = 120;

export async function POST(request: NextRequest) {
  try {
    const body = await request.json().catch(() => ({}));
    const password = body.password || "";

    const secret = process.env.ADMIN_SECRET || process.env.NEXT_PUBLIC_ADMIN_SECRET || "";
    if (password !== secret) {
      return Response.json({ error: "Wrong password" }, { status: 401 });
    }

    const result = await scrapeAndSave();

    return Response.json({
      success: true,
      message: `Scraping done! ${result.added} naye jobs add hue, total ${result.total} scrape hue.`,
      ...result,
    });
  } catch (error) {
    console.error("Manual scraping error:", error);
    return Response.json({ error: "Scraping failed" }, { status: 500 });
  }
}
