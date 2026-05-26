const TWITTER_BEARER_TOKEN = process.env.TWITTER_BEARER_TOKEN || "";
const BLUESKY_USERNAME = process.env.BLUESKY_USERNAME || "";
const BLUESKY_PASSWORD = process.env.BLUESKY_PASSWORD || "";
const FACEBOOK_PAGE_TOKEN = process.env.FACEBOOK_PAGE_TOKEN || "";
const FACEBOOK_PAGE_ID = process.env.FACEBOOK_PAGE_ID || "";

export function isTwitterConfigured(): boolean {
  return !!TWITTER_BEARER_TOKEN;
}

export function isBlueskyConfigured(): boolean {
  return !!(BLUESKY_USERNAME && BLUESKY_PASSWORD);
}

export function isFacebookConfigured(): boolean {
  return !!(FACEBOOK_PAGE_TOKEN && FACEBOOK_PAGE_ID);
}

export function buildJobTweet(job: {
  title: string;
  department: string;
  total_vacancies: number;
  qualification: string;
  apply_end_date: string | null;
  pay_scale: string;
  slug: string;
}): string {
  const siteUrl = "https://sarkarigovtjob.online";
  const hashtags = [
    "SarkariJob",
    "GovernmentJobs",
    job.title.replace(/\s+/g, ""),
    "IndiaJobs",
  ].join(" #");

  return [
    `🚨 ${job.title}`,
    ``,
    `🏛 ${job.department}`,
    `👥 ${job.total_vacancies.toLocaleString()} Vacancies`,
    `📅 Last Date: ${job.apply_end_date || "TBA"}`,
    `💰 Salary: ${job.pay_scale}`,
    ``,
    `🔗 ${siteUrl}/job/${job.slug}`,
    ``,
    `#${hashtags}`,
  ].join("\n");
}

export function buildJobBlueskyPost(job: {
  title: string;
  department: string;
  total_vacancies: number;
  apply_end_date: string | null;
  slug: string;
}): string {
  const siteUrl = "https://sarkarigovtjob.online";
  return [
    `🚨 ${job.title}`,
    `🏛 ${job.department} | 👥 ${job.total_vacancies.toLocaleString()} Vacancies`,
    `📅 Last Date: ${job.apply_end_date || "TBA"}`,
    ``,
    `🔗 ${siteUrl}/job/${job.slug}`,
    `#SarkariJob #GovernmentJobs`,
  ].join("\n");
}

export async function postToTwitter(job: Parameters<typeof buildJobTweet>[0]): Promise<boolean> {
  if (!isTwitterConfigured()) return false;
  try {
    const text = buildJobTweet(job);
    const res = await fetch("https://api.twitter.com/2/tweets", {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
        Authorization: `Bearer ${TWITTER_BEARER_TOKEN}`,
      },
      body: JSON.stringify({ text }),
    });
    return res.ok;
  } catch {
    return false;
  }
}

export async function postToBluesky(job: Parameters<typeof buildJobBlueskyPost>[0]): Promise<boolean> {
  if (!isBlueskyConfigured()) return false;
  try {
    // Authenticate with Bluesky
    const authRes = await fetch("https://bsky.social/xrpc/com.atproto.server.createSession", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ identifier: BLUESKY_USERNAME, password: BLUESKY_PASSWORD }),
    });
    if (!authRes.ok) return false;
    const authData = await authRes.json();
    const accessJwt = authData.accessJwt;
    const did = authData.did;

    // Create post
    const text = buildJobBlueskyPost(job);
    const postRes = await fetch("https://bsky.social/xrpc/com.atproto.repo.createRecord", {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
        Authorization: `Bearer ${accessJwt}`,
      },
      body: JSON.stringify({
        repo: did,
        collection: "app.bsky.feed.post",
        record: {
          $type: "app.bsky.feed.post",
          text,
          createdAt: new Date().toISOString(),
        },
      }),
    });
    return postRes.ok;
  } catch {
    return false;
  }
}

export async function postToFacebook(job: Parameters<typeof buildJobTweet>[0]): Promise<boolean> {
  if (!isFacebookConfigured()) return false;
  try {
    const siteUrl = "https://sarkarigovtjob.online";
    const message = [
      `🚨 ${job.title}`,
      `🏛 ${job.department}`,
      `👥 ${job.total_vacancies.toLocaleString()} Vacancies | 📅 Last Date: ${job.apply_end_date || "TBA"}`,
      ``,
      `🔗 ${siteUrl}/job/${job.slug}`,
      `#SarkariJob #GovernmentJobs`,
    ].join("\n");

    const res = await fetch(
      `https://graph.facebook.com/v18.0/${FACEBOOK_PAGE_ID}/feed`,
      {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          message,
          access_token: FACEBOOK_PAGE_TOKEN,
        }),
      }
    );
    return res.ok;
  } catch {
    return false;
  }
}

export async function broadcastToSocial(job: Parameters<typeof buildJobTweet>[0]): Promise<{
  twitter: boolean;
  bluesky: boolean;
  facebook: boolean;
}> {
  const [twitter, bluesky, facebook] = await Promise.all([
    postToTwitter(job).catch(() => false),
    postToBluesky(job).catch(() => false),
    postToFacebook(job).catch(() => false),
  ]);
  return { twitter, bluesky, facebook };
}
