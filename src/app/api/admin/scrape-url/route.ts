import { NextRequest, NextResponse } from "next/server";
import * as cheerio from "cheerio";

const ADMIN_SECRET = process.env.ADMIN_SECRET || process.env.NEXT_PUBLIC_ADMIN_SECRET || "";

function detectCategory(title: string): string {
  const t = title.toLowerCase();
  if (t.includes("ssc") || t.includes("cgl") || t.includes("cpo") || t.includes("chsl") || t.includes("stenographer") || t.includes("mts")) return "ssc";
  if (t.includes("ibps") || t.includes("sbi") || t.includes("bank") || t.includes("rbi") || t.includes("nabard") || t.includes("clerk") || t.includes("po ")) return "banking";
  if (t.includes("railway") || t.includes("rrb") || t.includes("ntpc") || t.includes("rpf") || t.includes("metro")) return "railway";
  if (t.includes("upsc") || t.includes("ias") || t.includes("ips") || t.includes("civil service")) return "central";
  if (t.includes("police") || t.includes("constable") || t.includes("army") || t.includes("navy") || t.includes("air force") || t.includes("agniveer") || t.includes("cisf") || t.includes("bsf") || t.includes("crpf") || t.includes("soldier")) return "police";
  if (t.includes("teacher") || t.includes("lecturer") || t.includes("professor") || t.includes("ugc") || t.includes("ctet")) return "teaching";
  if (t.includes("psu") || t.includes("ongc") || t.includes("bhel") || t.includes("sail") || t.includes("iocl")) return "psu";
  if (t.includes("psc") || t.includes("public service commission")) return "state";
  const states = ["up ", "bihar", "rajasthan", "madhya pradesh", "maharashtra", "gujarat", "karnataka", "tamil nadu"];
  if (states.some((s) => t.includes(s))) return "state";
  return "other";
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
  if (t.includes("ARMY") || t.includes("AGNIVEER")) return "Indian Army";
  if (t.includes("NAVY")) return "Indian Navy";
  if (t.includes("AIR FORCE") || t.includes("IAF")) return "Indian Air Force";
  if (t.includes("ONGC")) return "Oil and Natural Gas Corporation Limited";
  if (t.includes("BHEL")) return "Bharat Heavy Electricals Limited";
  if (t.includes("SAIL")) return "Steel Authority of India Limited";
  if (t.includes("NTPC")) return "NTPC Limited";
  if (t.includes("CTET")) return "Central Board of Secondary Education";
  if (t.includes("NDA")) return "Ministry of Defence";
  if (t.includes("ISRO")) return "Indian Space Research Organisation";
  return title.split(" ").slice(0, 3).join(" ") || "Government Department";
}

function detectQualification(title: string): string {
  const t = title.toLowerCase();
  if (t.includes("post graduate") || t.includes("postgraduate") || t.includes("master") || t.includes("phd") || t.includes("pg ")) return "postgraduate";
  if (t.includes("graduate") || t.includes("degree") || t.includes("bachelor") || t.includes("b.tech") || t.includes("engineering")) return "graduate";
  if (t.includes("12th") || t.includes("12 ") || t.includes("intermediate") || t.includes("10+2") || t.includes("higher secondary")) return "12th";
  if (t.includes("10th") || t.includes("10 ") || t.includes("matric") || t.includes("high school")) return "10th";
  return "any";
}

function parseDate(dateStr: string): string {
  const d = dateStr.match(/(\d{1,2})[-/](\d{1,2})[-/](\d{4})/);
  if (d) return `${d[3]}-${d[2].padStart(2, "0")}-${d[1].padStart(2, "0")}`;
  const months: Record<string, string> = { jan: "01", feb: "02", mar: "03", apr: "04", may: "05", jun: "06", jul: "07", aug: "08", sep: "09", oct: "10", nov: "11", dec: "12" };
  const m = dateStr.match(/(\d{1,2})(?:st|nd|rd|th)?\s+(\w{3})\w*\s+(\d{4})/i);
  if (m && months[m[2].toLowerCase().substring(0, 3)]) return `${m[3]}-${months[m[2].toLowerCase().substring(0, 3)]}-${m[1].padStart(2, "0")}`;
  return "";
}

export async function POST(req: NextRequest) {
  try {
    const { url, password } = await req.json();

    if (password !== ADMIN_SECRET) {
      return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
    }

    if (!url || !url.startsWith("http")) {
      return NextResponse.json({ error: "Valid URL required" }, { status: 400 });
    }

    const controller = new AbortController();
    const timeout = setTimeout(() => controller.abort(), 15000);
    const res = await fetch(url, {
      signal: controller.signal,
      headers: {
        "User-Agent": "Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36",
        Accept: "text/html",
      },
    });
    clearTimeout(timeout);

    if (!res.ok) {
      return NextResponse.json({ error: `Failed to fetch: ${res.status}` }, { status: 502 });
    }

    const html = await res.text();
    const $ = cheerio.load(html);
    const pageTitle = $("title").first().text().trim();
    const h1 = $("h1").first().text().trim();
    const mainHeading = h1 || pageTitle;

    // Find the most likely job title from the page
    let jobTitle = mainHeading;
    if (!jobTitle || jobTitle.length < 10) {
      $("h2, h3, .entry-title, .post-title, .job-title").each((_, el) => {
        const t = $(el).text().trim();
        if (t.length > 15 && t.length > jobTitle.length) jobTitle = t;
      });
    }
    if (!jobTitle || jobTitle.length < 10) {
      $("a[href]").each((_, el) => {
        const t = $(el).text().trim();
        if (t.length > 20 && t.length < 300 && !t.toLowerCase().includes("home") && !t.toLowerCase().includes("contact")) {
          jobTitle = t;
          return false;
        }
      });
    }

    if (!jobTitle || jobTitle.length < 10) {
      return NextResponse.json({ error: "Could not extract job details from this URL" }, { status: 422 });
    }

    const category = detectCategory(jobTitle);
    const vacancyMatch = jobTitle.match(/(\d[\d,]*)\s*(?:vacanc|post|recruit|seat)/i);
    const dateMatch = jobTitle.match(/(?:last\s*)?(?:date|day)\s*:?\s*(\d{1,2}[-/]\d{1,2}[-/]\d{2,4})/i)
      || jobTitle.match(/(\d{1,2})(?:st|nd|rd|th)?\s+(?:Jan|Feb|Mar|Apr|May|Jun|Jul|Aug|Sep|Oct|Nov|Dec)[a-z]*\s+\d{4}/i);
    const payMatch = jobTitle.match(/₹\s*[\d,]+/);

    const payScales: Record<string, string> = {
      ssc: "₹35,400 - ₹1,12,400", banking: "₹36,000 - ₹63,840",
      railway: "₹19,900 - ₹63,200", central: "₹56,100 - ₹2,50,000",
      police: "₹21,700 - ₹69,100", state: "₹35,400 - ₹1,12,400",
      teaching: "₹35,400 - ₹1,12,400", psu: "₹50,000 - ₹1,80,000",
      other: "As per government norms",
    };

    let state: string | null = null;
    const stateMap: Record<string, string> = {
      up: "Uttar Pradesh", bihar: "Bihar", rajasthan: "Rajasthan",
      "madhya pradesh": "Madhya Pradesh", maharashtra: "Maharashtra",
      gujarat: "Gujarat", karnataka: "Karnataka", "tamil nadu": "Tamil Nadu",
      punjab: "Punjab", haryana: "Haryana", westbengal: "West Bengal",
      odisha: "Odisha", kerala: "Kerala", jharkhand: "Jharkhand",
    };
    const tLower = jobTitle.toLowerCase();
    for (const [key, name] of Object.entries(stateMap)) {
      if (key === "up") {
        if (tLower.match(/\bup\b|\buffice\b|\buppsc\b/)) { state = name; break; }
      } else if (tLower.match(new RegExp(`\\b${key.replace(/\s/g, "\\s")}\\b`, "i"))) {
        state = name;
        break;
      }
    }

    const result = {
      title: jobTitle.substring(0, 200),
      department: detectDepartment(jobTitle),
      category,
      state,
      total_vacancies: vacancyMatch ? parseInt(vacancyMatch[1].replace(/,/g, "")) : 0,
      qualification: detectQualification(jobTitle),
      apply_end_date: dateMatch ? parseDate(dateMatch[1]) : "",
      pay_scale: payMatch ? payMatch[0] : payScales[category] || payScales.other,
      apply_link: url,
      official_website: new URL(url).origin,
      description: `${jobTitle.substring(0, 200)} - Recruitment notification from ${detectDepartment(jobTitle)}. Apply online at official website.`,
    };

    return NextResponse.json({ success: true, job: result });
  } catch (err: any) {
    return NextResponse.json({ error: err.message || "Scraping failed" }, { status: 500 });
  }
}
