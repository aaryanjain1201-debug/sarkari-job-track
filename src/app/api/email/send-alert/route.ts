import { NextRequest, NextResponse } from "next/server";
import { sendEmail, buildJobAlertEmail, isBrevoConfigured } from "@/lib/email";

const ADMIN_SECRET = process.env.ADMIN_SECRET || process.env.NEXT_PUBLIC_ADMIN_SECRET || "";

export async function POST(request: NextRequest) {
  try {
    const body = await request.json();
    const { password, job, recipients } = body;

    if (password !== ADMIN_SECRET) {
      return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
    }

    if (!isBrevoConfigured()) {
      return NextResponse.json({
        error: "Brevo not configured. Set BREVO_API_KEY env var.",
      }, { status: 400 });
    }

    if (!job || !job.title) {
      return NextResponse.json({ error: "Job data required" }, { status: 400 });
    }

    const { subject, html } = buildJobAlertEmail(job);

    if (recipients && recipients.length > 0) {
      const sent = await sendEmail({
        to: recipients.map((r: { email: string; name?: string }) => ({ email: r.email, name: r.name })),
        subject,
        htmlContent: html,
      });
      return NextResponse.json({ success: sent, recipientCount: recipients.length });
    }

    // If no specific recipients, return the email content for admin preview
    return NextResponse.json({ success: true, preview: { subject, html: html.slice(0, 200) } });
  } catch (error) {
    console.error("Email send error:", error);
    return NextResponse.json({ error: "Failed to send email" }, { status: 500 });
  }
}
