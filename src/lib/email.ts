const BREVO_API_KEY = process.env.BREVO_API_KEY || "";
const BREVO_API_URL = "https://api.brevo.com/v3";

interface BrevoContact {
  email: string;
  attributes?: Record<string, string>;
  listIds?: number[];
}

interface EmailPayload {
  to: { email: string; name?: string }[];
  subject: string;
  htmlContent: string;
  sender?: { email: string; name: string };
  replyTo?: { email: string; name: string };
}

const DEFAULT_SENDER = {
  email: "noreply@sarkarigovtjob.online",
  name: "Sarkari Govt Job",
};

export function isBrevoConfigured(): boolean {
  return !!BREVO_API_KEY;
}

export async function createContact(
  email: string,
  name?: string,
  categories?: string[]
): Promise<boolean> {
  if (!isBrevoConfigured()) return false;
  try {
    const body: BrevoContact = {
      email,
      attributes: name ? { FIRSTNAME: name } : undefined,
      listIds: [2], // Brevo list ID for subscribers
    };
    const res = await fetch(`${BREVO_API_URL}/contacts`, {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
        "api-key": BREVO_API_KEY,
      },
      body: JSON.stringify(body),
    });
    return res.ok || res.status === 201;
  } catch {
    return false;
  }
}

export async function sendEmail(payload: EmailPayload): Promise<boolean> {
  if (!isBrevoConfigured()) return false;
  try {
    const res = await fetch(`${BREVO_API_URL}/smtp/email`, {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
        "api-key": BREVO_API_KEY,
      },
      body: JSON.stringify({
        sender: payload.sender || DEFAULT_SENDER,
        replyTo: payload.replyTo || DEFAULT_SENDER,
        to: payload.to,
        subject: payload.subject,
        htmlContent: payload.htmlContent,
      }),
    });
    return res.ok;
  } catch {
    return false;
  }
}

export function buildJobAlertEmail(job: {
  title: string;
  department: string;
  total_vacancies: number;
  qualification: string;
  apply_end_date: string | null;
  pay_scale: string;
  apply_link: string;
  description: string;
  slug: string;
}): { subject: string; html: string } {
  const subject = `🚨 New Sarkari Job: ${job.title} — ${job.total_vacancies} Vacancies`;
  const siteUrl = "https://sarkarigovtjob.online";
  const html = `
<!DOCTYPE html>
<html>
<head><meta charset="utf-8"></head>
<body style="font-family:Arial,sans-serif;background:#0A1628;padding:20px;margin:0">
  <div style="max-width:600px;margin:0 auto;background:#112240;border-radius:12px;overflow:hidden;border:1px solid #233554">
    <div style="background:linear-gradient(135deg,#FF6B35,#e55a2b);padding:20px;text-align:center">
      <h1 style="color:#fff;margin:0;font-size:22px">🚨 New Sarkari Job Alert</h1>
      <p style="color:#fff;opacity:0.9;margin:5px 0 0;font-size:14px">sarkarigovtjob.online</p>
    </div>
    <div style="padding:24px">
      <h2 style="color:#FF6B35;font-size:20px;margin:0 0 4px">${job.title}</h2>
      <p style="color:#8892B0;margin:0 0 16px;font-size:14px">${job.department}</p>
      <table style="width:100%;border-collapse:collapse;margin-bottom:16px">
        <tr>
          <td style="padding:8px 12px;border-bottom:1px solid #233554;color:#8892B0;font-size:13px">Vacancies</td>
          <td style="padding:8px 12px;border-bottom:1px solid #233554;color:#fff;font-size:13px;font-weight:bold">${job.total_vacancies.toLocaleString()}</td>
        </tr>
        <tr>
          <td style="padding:8px 12px;border-bottom:1px solid #233554;color:#8892B0;font-size:13px">Qualification</td>
          <td style="padding:8px 12px;border-bottom:1px solid #233554;color:#fff;font-size:13px">${job.qualification}</td>
        </tr>
        <tr>
          <td style="padding:8px 12px;border-bottom:1px solid #233554;color:#8892B0;font-size:13px">Last Date</td>
          <td style="padding:8px 12px;border-bottom:1px solid #233554;color:#FF6B35;font-size:13px;font-weight:bold">${job.apply_end_date || "TBA"}</td>
        </tr>
        <tr>
          <td style="padding:8px 12px;color:#8892B0;font-size:13px">Salary</td>
          <td style="padding:8px 12px;color:#4ade80;font-size:13px;font-weight:bold">${job.pay_scale}</td>
        </tr>
      </table>
      <p style="color:#8892B0;font-size:13px;line-height:1.5;margin-bottom:20px">${job.description?.slice(0, 200)}...</p>
      <div style="text-align:center;margin-bottom:20px">
        <a href="${job.apply_link}" style="display:inline-block;background:#FF6B35;color:#fff;padding:12px 32px;border-radius:8px;text-decoration:none;font-size:15px;font-weight:bold">🔗 Apply Now</a>
      </div>
      <div style="text-align:center;margin-bottom:20px">
        <a href="${siteUrl}/job/${job.slug}" style="color:#FF6B35;font-size:13px;text-decoration:underline">View Full Details →</a>
      </div>
      <hr style="border:none;border-top:1px solid #233554;margin:20px 0">
      <p style="color:#8892B0;font-size:12px;text-align:center">
        Join our Telegram for instant alerts:<br>
        <a href="https://t.me/sarkarigovtjob" style="color:#FF6B35">t.me/sarkarigovtjob</a>
      </p>
      <p style="color:#5a6a7e;font-size:11px;text-align:center;margin-top:12px">
        You received this because you subscribed on sarkarigovtjob.online.<br>
        <a href="${siteUrl}/unsubscribe?email={{email}}" style="color:#5a6a7e">Unsubscribe</a>
      </p>
    </div>
  </div>
</body>
</html>`;
  return { subject, html };
}

export function buildWeeklyDigestEmail(
  jobs: Array<{ title: string; department: string; total_vacancies: number; apply_end_date: string | null; pay_scale: string; slug: string }>
): { subject: string; html: string } {
  const siteUrl = "https://sarkarigovtjob.online";
  const jobRows = jobs
    .map(
      (j) => `
    <tr>
      <td style="padding:10px 12px;border-bottom:1px solid #233554;color:#fff;font-size:13px"><a href="${siteUrl}/job/${j.slug}" style="color:#FF6B35;text-decoration:none">${j.title}</a></td>
      <td style="padding:10px 12px;border-bottom:1px solid #233554;color:#8892B0;font-size:13px">${j.department}</td>
      <td style="padding:10px 12px;border-bottom:1px solid #233554;color:#FF6B35;font-size:13px">${j.apply_end_date || "TBA"}</td>
    </tr>`
    )
    .join("");

  const subject = `📅 Weekly Sarkari Job Digest — ${jobs.length} New Jobs This Week`;
  const html = `
<!DOCTYPE html>
<html>
<head><meta charset="utf-8"></head>
<body style="font-family:Arial,sans-serif;background:#0A1628;padding:20px;margin:0">
  <div style="max-width:600px;margin:0 auto;background:#112240;border-radius:12px;overflow:hidden;border:1px solid #233554">
    <div style="background:linear-gradient(135deg,#FF6B35,#e55a2b);padding:20px;text-align:center">
      <h1 style="color:#fff;margin:0;font-size:22px">📅 Weekly Job Digest</h1>
      <p style="color:#fff;opacity:0.9;margin:5px 0 0;font-size:14px">Top Sarkari Jobs This Week</p>
    </div>
    <div style="padding:24px">
      <p style="color:#8892B0;font-size:14px;margin-bottom:16px">Here are the latest government job notifications:</p>
      <table style="width:100%;border-collapse:collapse">
        <thead>
          <tr style="background:#0A1628">
            <th style="padding:10px 12px;text-align:left;color:#FF6B35;font-size:12px">Job</th>
            <th style="padding:10px 12px;text-align:left;color:#FF6B35;font-size:12px">Department</th>
            <th style="padding:10px 12px;text-align:left;color:#FF6B35;font-size:12px">Last Date</th>
          </tr>
        </thead>
        <tbody>${jobRows}</tbody>
      </table>
      <div style="text-align:center;margin-top:24px">
        <a href="${siteUrl}" style="display:inline-block;background:#FF6B35;color:#fff;padding:12px 32px;border-radius:8px;text-decoration:none;font-size:15px;font-weight:bold">View All Jobs</a>
      </div>
      <hr style="border:none;border-top:1px solid #233554;margin:20px 0">
      <p style="color:#8892B0;font-size:12px;text-align:center">
        Join Telegram: <a href="https://t.me/sarkarigovtjob" style="color:#FF6B35">t.me/sarkarigovtjob</a>
      </p>
      <p style="color:#5a6a7e;font-size:11px;text-align:center;margin-top:12px">
        <a href="${siteUrl}/unsubscribe?email={{email}}" style="color:#5a6a7e">Unsubscribe</a>
      </p>
    </div>
  </div>
</body>
</html>`;
  return { subject, html };
}
