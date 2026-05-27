const TELEGRAM_BOT_TOKEN = process.env.TELEGRAM_BOT_TOKEN || "";
const TELEGRAM_CHANNEL_ID = process.env.TELEGRAM_CHANNEL_ID || "";

export function isTelegramConfigured(): boolean {
  return !!(TELEGRAM_BOT_TOKEN && TELEGRAM_CHANNEL_ID);
}

export async function sendTelegramMessage(text: string): Promise<boolean> {
  if (!isTelegramConfigured()) return false;

  try {
    const url = `https://api.telegram.org/bot${TELEGRAM_BOT_TOKEN}/sendMessage`;
    const res = await fetch(url, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({
        chat_id: TELEGRAM_CHANNEL_ID,
        text,
        parse_mode: "HTML",
        disable_web_page_preview: false,
      }),
    });
    const data = await res.json();
    return data.ok === true;
  } catch {
    return false;
  }
}

export function formatJobForTelegram(job: {
  title: string;
  department: string;
  total_vacancies: number;
  qualification: string;
  apply_end_date: string | null;
  pay_scale: string;
  apply_link: string;
  description: string;
}): string {
  return [
    `<b>🚨 NEW SARKARI JOB ALERT</b>`,
    ``,
    `<b>${job.title}</b>`,
    `<b>Department:</b> ${job.department}`,
    `<b>Vacancies:</b> ${job.total_vacancies.toLocaleString()}`,
    `<b>Qualification:</b> ${job.qualification}`,
    `<b>Last Date:</b> ${job.apply_end_date || "TBA"}`,
    `<b>Salary:</b> ${job.pay_scale}`,
    ``,
    `<b>Description:</b> ${job.description?.slice(0, 200)}...`,
    ``,
    `<a href="${job.apply_link}">🔗 Apply Now</a>`,
    ``,
    `<b>🌐 Track all jobs:</b> <a href="https://sarkarigovtjob.online">sarkarigovtjob.online</a>`,
    ``,
    `#SarkariJob #${job.title.replace(/\s+/g, "")}`,
  ].join("\n");
}
