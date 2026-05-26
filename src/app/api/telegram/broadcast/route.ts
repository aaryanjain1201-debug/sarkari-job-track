import { NextRequest } from "next/server";
import { sendTelegramMessage, formatJobForTelegram, isTelegramConfigured } from "@/lib/telegram";
import { broadcastToSocial } from "@/lib/social";
import { sendEmail, buildJobAlertEmail, isBrevoConfigured } from "@/lib/email";

const ADMIN_SECRET = process.env.ADMIN_SECRET || process.env.NEXT_PUBLIC_ADMIN_SECRET || "";

export async function POST(request: NextRequest) {
  try {
    const body = await request.json();
    const { password, job } = body;

    if (password !== ADMIN_SECRET) {
      return Response.json({ error: "Unauthorized" }, { status: 401 });
    }

    if (!job || !job.title) {
      return Response.json({ error: "Job data required (title, department, etc.)" }, { status: 400 });
    }

    // 1. Post to Telegram
    let telegramSent = false;
    if (isTelegramConfigured()) {
      const message = formatJobForTelegram(job);
      telegramSent = await sendTelegramMessage(message);
    }

    // 2. Broadcast to social media
    const socialResults = await broadcastToSocial(job).catch(() => ({
      twitter: false,
      bluesky: false,
      facebook: false,
    }));

    // 3. Send email alerts (if configured)
    let emailSent = false;
    if (isBrevoConfigured()) {
      const { subject, html } = buildJobAlertEmail(job);
      emailSent = await sendEmail({
        to: [{ email: "subscribers@sarkarigovtjob.online" }], // Brevo will use list
        subject,
        htmlContent: html,
      }).catch(() => false);
    }

    return Response.json({
      success: telegramSent || Object.values(socialResults).some(Boolean) || emailSent,
      telegram: telegramSent,
      social: socialResults,
      email: emailSent,
      message: "Job broadcast to all channels!",
    });
  } catch (error) {
    console.error("Broadcast error:", error);
    return Response.json({ error: "Failed to broadcast" }, { status: 500 });
  }
}
