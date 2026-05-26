import { NextRequest } from "next/server";
import * as cheerio from "cheerio";
import { createSlug } from "@/lib/utils";
import type { JobCategory, Qualification } from "@/types/job";
import { sendTelegramMessage, formatJobForTelegram, isTelegramConfigured } from "@/lib/telegram";

function detectJobCategory(title: string): { category: JobCategory; state?: string } {
  const t = title.toLowerCase();
  if (t.includes("ssc") || t.includes("staff selection") || t.includes("cgl") || t.includes("cpo") || t.includes("stenographer") || t.includes("mts") || t.includes("chsl"))
    return { category: "ssc" };
  if (t.includes("ibps") || t.includes("sbi") || t.includes("bank") || t.includes("rbi") || t.includes("nabard") || (t.match(/\bpo\b/) && !t.includes("police")) || t.includes("clerk") || t.includes("so ") || t.includes("banking"))
    return { category: "banking" };
  if (t.includes("railway") || t.includes("rrb") || t.includes("ntpc") || t.includes("rrc") || t.includes("rpf") || t.includes("metro"))
    return { category: "railway" };
  if ((t.includes("upsc") || t.includes("ias") || t.includes("ips") || t.includes("ifs") || t.includes("civil service") || (t.includes("central") && (t.includes("govt") || t.includes("recruit")))) && !t.includes("state"))
    return { category: "central" };
  if (t.includes("police") || t.includes("constable") || t.includes("defence") || t.includes("army") || t.includes("navy") || t.includes("air force") || t.includes("agniveer") || t.includes("cisf") || t.includes("bsf") || t.includes("crpf") || t.includes("itbp") || t.includes("ssb") || t.includes("soldier") || t.includes("sepoy") || t.includes("commando"))
    return { category: "police" };
  if (t.includes("teacher") || t.includes("lecturer") || t.includes("professor") || t.includes("ugc") || t.includes("net ") || t.includes("ctet") || t.includes("uptet") || t.includes("reet") || t.includes("academic") || t.includes("education"))
    return { category: "teaching" };
  if (t.includes("psu") || t.includes("ongc") || t.includes("bhel") || t.includes("hpcl") || t.includes("bpcl") || t.includes("iocl") || t.includes("nfl") || t.includes("power grid") || t.includes("coal india") || t.includes("sail") || t.includes("ntpc") || t.includes("corporation") || t.includes("public sector"))
    return { category: "psu" };
  const states: Record<string, string> = { up: "Uttar Pradesh", bihar: "Bihar", mp: "Madhya Pradesh", rajasthan: "Rajasthan", maharashtra: "Maharashtra", gujarat: "Gujarat", karnataka: "Karnataka", tn: "Tamil Nadu", wb: "West Bengal", odisha: "Odisha", kerala: "Kerala", punjab: "Punjab", haryana: "Haryana", jharkhand: "Jharkhand", chhattisgarh: "Chhattisgarh", assam: "Assam", telangana: "Telangana", ap: "Andhra Pradesh", uk: "Uttarakhand", hp: "Himachal Pradesh", goa: "Goa", delhi: "Delhi", "uttar pradesh": "Uttar Pradesh", "madhya pradesh": "Madhya Pradesh", "tamil nadu": "Tamil Nadu", "west bengal": "West Bengal", "andhra pradesh": "Andhra Pradesh", "himachal pradesh": "Himachal Pradesh" };
  for (const [key, val] of Object.entries(states)) { if (t.includes(key)) return { category: "state", state: val }; }
  if (t.includes("psc") || t.includes("public service commission") || t.includes("state govt")) return { category: "state" };
  return { category: "other" };
}

function detectDepartment(title: string): string {
  const t = title.toUpperCase();
  if (t.includes("SSC")) return "Staff Selection Commission";
  if (t.includes("UPSC")) return "Union Public Service Commission";
  if (t.includes("IBPS")) return "Institute of Banking Personnel Selection";
  if (t.includes("SBI")) return "State Bank of India";
  if (t.includes("RBI")) return "Reserve Bank of India";
  if (t.includes("RRB") || t.includes("RAILWAY")) return "Indian Railways";
  if (t.includes("CISF")) return "Central Industrial Security Force";
  if (t.includes("BSF")) return "Border Security Force";
  if (t.includes("CRPF")) return "Central Reserve Police Force";
  if (t.includes("INDIAN ARMY") || t.includes("AGNIVEER")) return "Indian Army";
  if (t.includes("INDIAN NAVY")) return "Indian Navy";
  if (t.includes("INDIAN AIR FORCE") || t.includes("IAF")) return "Indian Air Force";
  if (t.includes("ONGC")) return "Oil and Natural Gas Corporation Limited";
  if (t.includes("BHEL")) return "Bharat Heavy Electricals Limited";
  if (t.includes("SAIL")) return "Steel Authority of India Limited";
  if (t.includes("IOCL") || t.includes("INDIAN OIL")) return "Indian Oil Corporation Limited";
  if (t.includes("HPCL")) return "Hindustan Petroleum Corporation Limited";
  if (t.includes("BPCL")) return "Bharat Petroleum Corporation Limited";
  if (t.includes("COAL INDIA")) return "Coal India Limited";
  if (t.includes("NTPC")) return "NTPC Limited";
  if (t.includes("NDA") || t.includes("NATIONAL DEFENCE")) return "Ministry of Defence";
  if (t.includes("DRDO")) return "Defence Research and Development Organisation";
  const word = title.split(" ").slice(0, 4).join(" ");
  return word || "Government Department";
}

function detectQualification(title: string): Qualification {
  const t = title.toLowerCase();
  if (t.includes("post graduate") || t.includes("postgraduate") || t.includes("master") || t.includes("ma ") || t.includes("m.sc") || t.includes("m.com") || t.includes("mba") || t.includes("phd") || t.includes("pg ")) return "postgraduate";
  if (t.includes("graduate") || t.includes("degree") || t.includes("bachelor") || t.includes("b.a") || t.includes("b.sc") || t.includes("b.com") || t.includes("b.tech") || t.includes("be ") || t.includes("llb") || t.includes("engineering")) return "graduate";
  if (t.includes("12th") || t.includes("12 ") || t.includes("intermediate") || t.includes("10+2") || t.includes("higher secondary")) return "12th";
  if (t.includes("10th") || t.includes("10 ") || t.includes("matric") || t.includes("high school") || t.includes("class 10")) return "10th";
  return "any";
}

function getDefaultVacancies(category: string): number {
  const d: Record<string, number> = { ssc: 10000, banking: 5000, railway: 20000, central: 1000, police: 15000, state: 2000, teaching: 500, psu: 500, other: 500 };
  return d[category] || 500;
}

function getDefaultPayScale(category: string): string {
  const d: Record<string, string> = { ssc: "₹35,400 - ₹1,12,400", banking: "₹36,000 - ₹63,840", railway: "₹19,900 - ₹63,200", central: "₹56,100 - ₹2,50,000", police: "₹21,700 - ₹69,100", state: "₹35,400 - ₹1,12,400", teaching: "₹35,400 - ₹1,12,400", psu: "₹50,000 - ₹1,80,000", other: "As per government norms" };
  return d[category] || "As per government norms";
}

export const maxDuration = 120;

interface ScrapedJob {
  title: string;
  department: string;
  category: string;
  total_vacancies: number;
  qualification: string;
  apply_end_date: string;
  apply_link: string;
  description: string;
  official_website: string;
  state?: string;
  notification_pdf?: string;
  pay_scale?: string;
}

async function fetchPage(url: string): Promise<string | null> {
  try {
    const controller = new AbortController();
    const timeout = setTimeout(() => controller.abort(), 20000);
    const res = await fetch(url, {
      signal: controller.signal,
      headers: {
        "User-Agent": "Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/120.0.0.0 Safari/537.36",
        Accept: "text/html,application/xhtml+xml",
      },
    });
    clearTimeout(timeout);
    return res.ok ? await res.text() : null;
  } catch {
    return null;
  }
}

function parseIndGovtJobs(html: string): ScrapedJob[] {
  const $ = cheerio.load(html);
  const jobs: ScrapedJob[] = [];
  const seen = new Set<string>();

  $('table[border="1"]').each((_, table) => {
    $(table).find("tbody tr, > tr").each((_, row) => {
      const cells = $(row).find("td");
      if (cells.length < 3) return;

      const postText = $(cells[0]).text().trim().replace(/\s+/g, " ");
      const dateText = $(cells[1]).text().trim().replace(/\s+/g, " ");
      const detailLink = $(cells[2]).find("a").attr("href") || "";
      const jobNameText = $(cells[2]).find("a b").text().trim() || $(cells[2]).find("a").text().trim() || postText;

      if (!postText || postText.length < 5 || seen.has(jobNameText)) return;
      seen.add(jobNameText);

      const title = `${postText} — ${jobNameText}`;
      const detected = detectJobCategory(title);
      const vacancyMatch = postText.match(/(\d[\d,]*)\s/);
      const dateMatch = dateText.match(/(\d{1,2})\/(\d{1,2})\/(\d{4})/);

      jobs.push({
        title: title.substring(0, 200),
        department: detectDepartment(title),
        category: detected.category,
        state: detected.state,
        total_vacancies: vacancyMatch ? parseInt(vacancyMatch[1].replace(/,/g, "")) : getDefaultVacancies(detected.category),
        qualification: detectQualification(title),
        apply_end_date: dateMatch ? `${dateMatch[3]}-${dateMatch[2].padStart(2, "0")}-${dateMatch[1].padStart(2, "0")}` : "",
        apply_link: detailLink.startsWith("http") ? detailLink : `https://www.indgovtjobs.in${detailLink}`,
        description: `${title} - Recruitment notification. Apply online.`,
        official_website: "https://www.indgovtjobs.in",
        pay_scale: getDefaultPayScale(detected.category),
      });
    });
  });

  return jobs;
}

function parseFreeJobAlertAllIndia(html: string): ScrapedJob[] {
  const $ = cheerio.load(html);
  const jobs: ScrapedJob[] = [];
  const seen = new Set<string>();

  $("table.lattbl tbody tr.lattrbord").each((_, row) => {
    const boardCell = $(row).find("td.latcr");
    const postCell = $(row).find("td.latceb");
    const qualCell = $(row).find("td.latcqb");
    const dateCell = $(row).find("td.latclb");
    const linkCell = $(row).find("td.latcmb a");

    if (!postCell.length) return;

    const board = boardCell.text().trim();
    const postName = postCell.text().trim().replace(/\s+/g, " ");
    const qualText = qualCell.text().trim().replace(/\s+/g, " ");
    const lastDate = dateCell.text().trim().replace(/\s+/g, " ");
    const applyLink = linkCell.attr("href") || "";

    if (!postName || postName.length < 5 || seen.has(postName)) return;
    seen.add(postName);

    const title = `${postName} by ${board}${qualText ? ` - ${qualText}` : ""}`;
    const detected = detectJobCategory(title);
    const vacancyMatch = postName.match(/(\d[\d,]*)\s*(?:Post|Vacanc|Seat)/i);
    const dateMatch = lastDate.match(/(\d{1,2})-(\d{1,2})-(\d{4})/);

    jobs.push({
      title: title.substring(0, 200),
      department: board || detectDepartment(title),
      category: detected.category,
      state: detected.state,
      total_vacancies: vacancyMatch ? parseInt(vacancyMatch[1].replace(/,/g, "")) : getDefaultVacancies(detected.category),
      qualification: detectQualification(title) || detectQualification(qualText),
      apply_end_date: dateMatch ? `${dateMatch[3]}-${dateMatch[2].padStart(2, "0")}-${dateMatch[1].padStart(2, "0")}` : "",
      apply_link: applyLink.startsWith("http") ? applyLink : `https://www.freejobalert.com${applyLink}`,
      description: `${title} - Recruitment notification by ${board}. Apply online.`,
      official_website: "https://www.freejobalert.com",
      pay_scale: getDefaultPayScale(detected.category),
    });
  });

  return jobs;
}

export async function POST(request: NextRequest) {
  try {
    const body = await request.json().catch(() => ({}));
    const password = body.password || "";
    const secret = process.env.ADMIN_SECRET || process.env.NEXT_PUBLIC_ADMIN_SECRET || "";
    if (!secret) {
      return Response.json({ error: "Admin secret not configured" }, { status: 500 });
    }
    if (password !== secret) {
      return Response.json({ error: "Wrong password" }, { status: 401 });
    }

    const sources = [
      { name: "IndGovtJobs", url: "https://www.indgovtjobs.in", parser: parseIndGovtJobs },
      { name: "FreeJobAlert All India", url: "https://www.freejobalert.com/government-jobs/", parser: parseFreeJobAlertAllIndia },
    ];

    const allJobs: ScrapedJob[] = [];
    for (const source of sources) {
      const html = await fetchPage(source.url);
      if (html) {
        const jobs = source.parser(html);
        allJobs.push(...jobs);
        console.log(`[Competitor Scraper] ${source.name}: ${jobs.length} jobs`);
      }
    }

    // Try saving to Supabase if configured
    const supabaseUrl = process.env.NEXT_PUBLIC_SUPABASE_URL;
    const supabaseKey = process.env.SUPABASE_SERVICE_ROLE_KEY;

    let added = 0;
    let errors: string[] = [];

    if (supabaseUrl && supabaseKey) {
      for (const job of allJobs) {
        try {
          const slug = createSlug(job.title);
          const now = new Date().toISOString().split("T")[0];
          const endDate = job.apply_end_date || new Date(Date.now() + 30 * 86400000).toISOString().split("T")[0];

          const checkRes = await fetch(`${supabaseUrl}/rest/v1/jobs?slug=eq.${slug}&select=id&limit=1`, {
            headers: { apikey: supabaseKey, Authorization: `Bearer ${supabaseKey}` },
          });
          const existing = await checkRes.json();
          if (existing && existing.length > 0) continue;

          const insertRes = await fetch(`${supabaseUrl}/rest/v1/jobs`, {
            method: "POST",
            headers: {
              "Content-Type": "application/json",
              apikey: supabaseKey,
              Authorization: `Bearer ${supabaseKey}`,
              Prefer: "return=minimal",
            },
            body: JSON.stringify({
              title: job.title,
              slug,
              department: job.department,
              category: job.category,
              state: job.state || null,
              total_vacancies: job.total_vacancies,
              qualification: job.qualification || "any",
              age_min: 18,
              age_max: 30,
              pay_scale: job.pay_scale || "As per government norms",
              application_fee: "Check official notification",
              notification_date: now,
              apply_start_date: now,
              apply_end_date: endDate,
              official_website: job.official_website,
              apply_link: job.apply_link,
              description: job.description,
              eligibility_details: "",
              how_to_apply: "Visit official website for details.",
              is_active: true,
              is_featured: false,
            }),
          });

          if (insertRes.ok) {
            added++;
          } else {
            const errText = await insertRes.text();
            errors.push(`${job.title.substring(0, 40)}: ${errText.substring(0, 100)}`);
          }
        } catch (err) {
          errors.push(`${job.title.substring(0, 40)}: ${String(err).substring(0, 100)}`);
        }
      }
    }

    // Auto-post to Telegram if configured
    let telegramPosted = 0;
    if (isTelegramConfigured() && allJobs.length > 0) {
      for (const job of allJobs.slice(0, 5)) {
        try {
          const msg = formatJobForTelegram({
            title: job.title,
            department: job.department,
            total_vacancies: job.total_vacancies,
            qualification: job.qualification || "any",
            apply_end_date: endDate || null,
            pay_scale: job.pay_scale || "As per norms",
            apply_link: job.apply_link,
            description: job.description || "",
          });
          const sent = await sendTelegramMessage(msg);
          if (sent) telegramPosted++;
        } catch { /* skip failed posts */ }
      }
    }

    return Response.json({
      success: true,
      message: `${allJobs.length} jobs scraped (${added} saved, ${telegramPosted} posted to Telegram).`,
      total: allJobs.length,
      added,
      telegramPosted,
      errors: errors.slice(0, 5),
      data: allJobs,
    });
  } catch (error) {
    console.error("Competitor scraping error:", error);
    return Response.json({ error: "Scraping failed" }, { status: 500 });
  }
}
