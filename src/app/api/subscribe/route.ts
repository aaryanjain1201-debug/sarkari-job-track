import { NextRequest } from "next/server";
import { createContact, isBrevoConfigured } from "@/lib/email";

export async function POST(request: NextRequest) {
  try {
    const body = await request.json();
    const { email, categories, name } = body;

    if (!email) {
      return Response.json({ error: "Email is required" }, { status: 400 });
    }

    let brevoSuccess = false;
    if (isBrevoConfigured()) {
      try {
        brevoSuccess = await createContact(email, name, categories);
      } catch {
        // Brevo not available, continue
      }
    }

    return Response.json({
      message: "Subscribed! You will receive job alerts at " + email,
      brevo: brevoSuccess,
      localOnly: !brevoSuccess,
    }, { status: 201 });

  } catch (error) {
    console.error("Subscribe error:", error);
    return Response.json({ error: "Failed to subscribe" }, { status: 500 });
  }
}

export async function GET() {
  return Response.json({
    status: "ok",
    brevo: isBrevoConfigured(),
  });
}
