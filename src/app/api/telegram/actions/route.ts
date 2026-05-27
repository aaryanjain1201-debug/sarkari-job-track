import { NextRequest } from "next/server";
import { sendTelegramMessage } from "@/lib/telegram";
import { addSubscriber, updateSubscriber, getSubscriber, getAllSubscribers } from "@/lib/subscribers";

const TELEGRAM_BOT_TOKEN = process.env.TELEGRAM_BOT_TOKEN || "";

export async function POST(request: NextRequest) {
  try {
    const body = await request.json();
    const update = body;

    if (!update.message && !update.callback_query) {
      return new Response("OK");
    }

    const message = update.message || update.callback_query?.message;
    if (!message) return new Response("OK");

    const chatId = String(message.chat?.id || message.from?.id);
    const text = (update.message?.text || "").trim().toLowerCase();
    const username = update.message?.from?.username || "";
    const name = [update.message?.from?.first_name, update.message?.from?.last_name].filter(Boolean).join(" ");

    // Command handler
    if (text.startsWith("/start")) {
      const isSub = getSubscriber(chatId);
      if (isSub) {
        await sendDirectReply(chatId, `👋 Welcome back, ${name || username || "User"}!\n\n✅ You are already registered.\n📌 Status: ${isSub.status.toUpperCase()}\n\nNew jobs will be sent to you automatically!`);
      } else {
        await sendDirectReply(chatId, `👋 Welcome to Sarkari Govt Job alerts!\n\n🆓 Join our free channel: https://t.me/sarkarigovtjob\n\n⭐ Get PREMIUM direct alerts for just ₹99/year!\n\n💬 Send /subscribe to learn more.`);
      }
      return new Response("OK");
    }

    if (text === "/subscribe" || text === "/plan") {
      await sendDirectReply(chatId, `💎 *PREMIUM PLAN*\n\n₹99/Year - Sarkari Job Direct Alert\n\n✅ Instant notification on new jobs\n✅ No delay\n✅ Direct message to you\n✅ No need to check website\n✅ Cancel anytime\n\nTo subscribe:\n📱 Pay on UPI: \`sarkarigovtjob@upi\`\n💰 Amount: ₹99\n📸 Send screenshot after payment\n
Type: \`/paid\` after payment

_Free channel: https://t.me/sarkarigovtjob_`);
      return new Response("OK");
    }

    if (text === "/paid") {
      // Check if already registered
      const existing = getSubscriber(chatId);
      if (existing && existing.status === "active") {
        await sendDirectReply(chatId, "✅ You already have an active premium subscription!");
        return new Response("OK");
      }

      // Register as pending (admin will verify payment)
      addSubscriber({
        chatId,
        username,
        name: name || undefined,
        plan: "premium",
        status: "pending",
        joinedAt: new Date().toISOString(),
      });

      // Notify admin
      if (process.env.TELEGRAM_ADMIN_CHAT_ID) {
        await sendDirectReply(process.env.TELEGRAM_ADMIN_CHAT_ID, `🔔 NEW PENDING SUBSCRIBER\n\n👤 Name: ${name || "N/A"}\n📱 Username: @${username || "N/A"}\n🆔 Chat ID: \`${chatId}\`\n📅 Date: ${new Date().toLocaleDateString("en-IN")}\n\nVerify payment and approve with: /verify_${chatId}`);
      }

      await sendDirectReply(chatId, "⏳ *Payment verification pending!*\n\nYour subscription request has been sent to admin.\nYou will be notified once approved.\n\nThank you for choosing Sarkari Govt Job! 🙏");
      return new Response("OK");
    }

    if (text === "/status") {
      const sub = getSubscriber(chatId);
      if (!sub) {
        await sendDirectReply(chatId, "❌ You are not subscribed yet.\n\nSend /subscribe to get started.");
        return new Response("OK");
      }

      if (sub.status === "active") {
        const expiryDate = sub.expiresAt ? new Date(sub.expiresAt).toLocaleDateString("en-IN") : "Never";
        await sendDirectReply(chatId, `✅ *Active Subscription*\n\n👤 Name: ${sub.name || sub.username || "User"}\n📅 Joined: ${new Date(sub.joinedAt).toLocaleDateString("en-IN")}\n📅 Expires: ${expiryDate}\n\n> You will receive all new job alerts!`);
      } else {
        await sendDirectReply(chatId, `⏳ *Pending Verification*\n\nYour payment is being verified by admin. You will be notified soon.`);
      }
      return new Response("OK");
    }

    if (text === "/help") {
      await sendDirectReply(chatId, `📚 *Available Commands*\n\n/start - Welcome message\n/subscribe - View premium plan\n/paid - Submit payment for verification\n/status - Check subscription status\n/help - Show this help\n\nFor support, contact @arihantjain01`);
      return new Response("OK");
    }

    // Admin commands
    if (text.startsWith("/verify_")) {
      const adminChatId = process.env.TELEGRAM_ADMIN_CHAT_ID;
      if (chatId !== adminChatId) {
        await sendDirectReply(chatId, "⛔ Admin access required.");
        return new Response("OK");
      }

      const targetChatId = text.replace("/verify_", "").trim();
      const sub = getSubscriber(targetChatId);
      if (!sub) {
        await sendDirectReply(chatId, "❌ Subscriber not found.");
        return new Response("OK");
      }

      const expiry = new Date();
      expiry.setFullYear(expiry.getFullYear() + 1);

      updateSubscriber(targetChatId, {
        status: "active",
        expiresAt: expiry.toISOString(),
      });

      // Notify user
      await sendDirectReply(targetChatId, `🎉 *Payment Verified!*\n\n✅ Your premium subscription is now ACTIVE\n📅 Valid until: ${expiry.toLocaleDateString("en-IN")}\n\nYou will now receive instant job alerts!\n\n_Sarkari Govt Job Team_`);
      await sendDirectReply(chatId, `✅ Approved subscriber ${targetChatId}`);
      return new Response("OK");
    }

    if (text === "/list_subs") {
      const adminChatId = process.env.TELEGRAM_ADMIN_CHAT_ID;
      if (chatId !== adminChatId) {
        await sendDirectReply(chatId, "⛔ Admin access required.");
        return new Response("OK");
      }

      const subs = getAllSubscribers();
      if (subs.length === 0) {
        await sendDirectReply(chatId, "📊 No subscribers yet.");
        return new Response("OK");
      }

      const lines = subs.map(s => `👤 ${s.name || s.username || "Unknown"} - ${s.status} - ${new Date(s.joinedAt).toLocaleDateString("en-IN")}`).join("\n");
      await sendDirectReply(chatId, `📊 Subscribers (${subs.length}):\n\n${lines}`);
      return new Response("OK");
    }

    // Default fallback
    await sendDirectReply(chatId, `🤖 Send /help for available commands.`);
    return new Response("OK");

  } catch (error) {
    console.error("Telegram Actions error:", error);
    return new Response("OK");
  }
}

async function sendDirectReply(chatId: string, text: string) {
  try {
    const url = `https://api.telegram.org/bot${TELEGRAM_BOT_TOKEN}/sendMessage`;
    await fetch(url, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({
        chat_id: chatId,
        text,
        parse_mode: "Markdown",
      }),
    });
  } catch (err) {
    console.error("Failed to send Telegram reply:", err);
  }
}
