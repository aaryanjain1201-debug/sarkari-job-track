import * as cheerio from "cheerio";
import { createSlug } from "./utils";
import { Job, JobCategory, Qualification } from "@/types/job";

interface ScrapedJob {
  title: string;
  department: string;
  category: JobCategory;
  total_vacancies: number;
  qualification: Qualification;
  apply_end_date: string;
  apply_start_date?: string;
  exam_date?: string;
  result_date?: string;
  admit_card_date?: string;
  apply_link: string;
  description: string;
  official_website: string;
  notification_pdf?: string;
  pay_scale?: string;
  application_fee?: string;
  age_min?: number;
  age_max?: number;
  state?: string;
  eligibility_details?: string;
}

const SOURCES = [
  // Major aggregators
  { name: "Sarkari Result", url: "https://www.sarkariresult.com", parser: parseSarkariResult },
  { name: "Free Job Alert", url: "https://www.freejobalert.com", parser: parseFreeJobAlert },
  { name: "Sarkari Exam", url: "https://www.sarkariexam.com", parser: parseSarkariExam },
  { name: "Govt Jobs", url: "https://www.govtjobs.in", parser: parseGeneric },
  // Direct government websites
  { name: "SSC", url: "https://ssc.nic.in", parser: parseSSC },
  { name: "UPSC", url: "https://upsc.gov.in/whats-new", parser: parseUPSC },
  // Competitors
  { name: "IndGovtJobs", url: "https://www.indgovtjobs.in", parser: parseIndGovtJobs },
  { name: "FreeJobAlert All India", url: "https://www.freejobalert.com/government-jobs/", parser: parseFreeJobAlertAllIndia },
];

async function fetchPage(url: string): Promise<string | null> {
  for (let attempt = 0; attempt < 2; attempt++) {
    try {
      const controller = new AbortController();
      const timeout = setTimeout(() => controller.abort(), 15000);
      const res = await fetch(url, {
        signal: controller.signal,
        headers: {
          "User-Agent":
            "Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/120.0.0.0 Safari/537.36",
          Accept: "text/html,application/xhtml+xml",
        },
      });
      clearTimeout(timeout);
      if (!res.ok) return null;
      return await res.text();
    } catch {
      continue;
    }
  }
  return null;
}

function parseSarkariResult(html: string): ScrapedJob[] {
  const $ = cheerio.load(html);
  const jobs: ScrapedJob[] = [];
  const seen = new Set<string>();

  $("a[href]").each((_, el) => {
    const title = $(el).text().trim().replace(/\s+/g, " ");
    const link = $(el).attr("href") || "";
    const fullLink = link.startsWith("http") ? link : `https://www.sarkariresult.com${link}`;

    if (!title || title.length < 10 || title.length > 300) return;
    if (seen.has(title)) return;
    if (["home", "contact", "about", "privacy", "login", "register"].some((w) => title.toLowerCase().includes(w))) return;
    
    seen.add(title);
    const detected = detectJobCategory(title);

    jobs.push(extractJobDetails(title, fullLink, detected));
  });

  return jobs;
}

function parseFreeJobAlert(html: string): ScrapedJob[] {
  const $ = cheerio.load(html);
  const jobs: ScrapedJob[] = [];
  const seen = new Set<string>();

  $("article h2 a, .entry-title a, h3 a, .post-title a, a[href*='job']").each((_, el) => {
    const title = $(el).text().trim().replace(/\s+/g, " ");
    const link = $(el).attr("href") || "";
    if (!title || title.length < 10 || seen.has(title)) return;
    seen.add(title);

    const detected = detectJobCategory(title);
    jobs.push(extractJobDetails(title, link, detected));
  });

  return jobs;
}

function parseSarkariExam(html: string): ScrapedJob[] {
  const $ = cheerio.load(html);
  const jobs: ScrapedJob[] = [];
  const seen = new Set<string>();

  $("a[href]").each((_, el) => {
    const title = $(el).text().trim().replace(/\s+/g, " ");
    const link = $(el).attr("href") || "";
    const fullLink = link.startsWith("http") ? link : `https://www.sarkariexam.com${link}`;

    if (!title || title.length < 10 || seen.has(title)) return;
    seen.add(title);

    const detected = detectJobCategory(title);
    jobs.push(extractJobDetails(title, fullLink, detected));
  });

  return jobs;
}

function parseGeneric(html: string): ScrapedJob[] {
  const $ = cheerio.load(html);
  const jobs: ScrapedJob[] = [];
  const seen = new Set<string>();

  $("a[href]").each((_, el) => {
    const title = $(el).text().trim().replace(/\s+/g, " ");
    const link = $(el).attr("href") || "";
    if (!title || title.length < 10 || seen.has(title)) return;
    seen.add(title);

    const detected = detectJobCategory(title);
    jobs.push(extractJobDetails(title, link.startsWith("http") ? link : `https://www.govtjobs.in${link}`, detected));
  });

  return jobs;
}

function parseSSC(html: string): ScrapedJob[] {
  const $ = cheerio.load(html);
  const jobs: ScrapedJob[] = [];

  $("a[href*='notice'], a[href*='pdf'], .whats-new li a, .notice-board a").each((_, el) => {
    const text = $(el).text().trim().replace(/\s+/g, " ");
    const link = $(el).attr("href") || "";
    if (!text || text.length < 10) return;

    jobs.push({
      title: text.substring(0, 200),
      department: "Staff Selection Commission",
      category: "ssc",
      total_vacancies: 0,
      qualification: "graduate",
      apply_end_date: "",
      apply_link: link.startsWith("http") ? link : `https://ssc.nic.in${link.startsWith("/") ? link : "/" + link}`,
      description: text,
      official_website: "https://ssc.nic.in",
    });
  });

  return jobs;
}

function parseUPSC(html: string): ScrapedJob[] {
  const $ = cheerio.load(html);
  const jobs: ScrapedJob[] = [];

  $("a[href*='.pdf'], .views-row a, .whats-new a").each((_, el) => {
    const text = $(el).text().trim().replace(/\s+/g, " ");
    const link = $(el).attr("href") || "";
    if (!text || text.length < 10) return;

    jobs.push({
      title: text.substring(0, 200),
      department: "Union Public Service Commission",
      category: "central",
      total_vacancies: 0,
      qualification: "graduate",
      apply_end_date: "",
      apply_link: link.startsWith("http") ? link : `https://upsc.gov.in${link.startsWith("/") ? link : "/" + link}`,
      description: text,
      official_website: "https://upsc.gov.in",
    });
  });

  return jobs;
}

function parseIndGovtJobs(html: string): ScrapedJob[] {
  const $ = cheerio.load(html);
  const jobs: ScrapedJob[] = [];
  const seen = new Set<string>();

  $("table[border='1']").each((_, table) => {
    $(table)
      .find("tbody tr, > tr")
      .each((_, row) => {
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
        const link = detailLink.startsWith("http") ? detailLink : `https://www.indgovtjobs.in${detailLink}`;

        jobs.push(extractJobDetails(title, link, detected));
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
    const link = applyLink.startsWith("http") ? applyLink : `https://www.freejobalert.com${applyLink}`;
    const detected = detectJobCategory(title);

    jobs.push({
      ...extractJobDetails(title, link, detected),
      department: board || detectDepartment(title),
    });
  });

  return jobs;
}

function extractJobDetails(title: string, link: string, detected: { category: JobCategory; state?: string }): ScrapedJob {
  const dateMatch = title.match(/(?:last\s*)?(?:date|day)\s*:?\s*(\d{1,2}[-/]\d{1,2}[-/]\d{2,4})/i)
    || title.match(/(\d{1,2}\s+(?:Jan|Feb|Mar|Apr|May|Jun|Jul|Aug|Sep|Oct|Nov|Dec)[a-z]*\s+\d{4})/i);
  const vacancyMatch = title.match(/(\d[\d,]*)\s*(?:vacanc|post|recruit|seat)/i);
  const payMatch = title.match(/₹\s*[\d,]+/);
  const examMatch = title.match(/(?:exam|test)\s*:?\s*(\d{1,2}[-/]\d{1,2}[-/]\d{2,4})/i);

  return {
    title: title.substring(0, 200),
    department: detectDepartment(title),
    category: detected.category,
    state: detected.state || undefined,
    total_vacancies: vacancyMatch ? parseInt(vacancyMatch[1].replace(/,/g, "")) : 0,
    qualification: detectQualification(title),
    apply_end_date: dateMatch ? parseDateString(dateMatch[1]) : "",
    apply_start_date: "",
    exam_date: examMatch ? parseDateString(examMatch[1]) : undefined,
    apply_link: link,
    description: `${title} - Recruitment notification from ${detectDepartment(title)}. Apply online at official website.`,
    official_website: detectOfficialWebsite(detected.category),
    pay_scale: payMatch ? payMatch[0] : getDefaultPayScale(detected.category),
  };
}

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

  const statePatterns = [
    ["up", "uttar pradesh"], ["bihar"], ["madhya pradesh", "mp"], ["rajasthan"],
    ["maharashtra"], ["gujarat"], ["karnataka"], ["tamil nadu", "tn"],
    ["west bengal", "wb"], ["odisha"], ["kerala"], ["punjab"], ["haryana"],
    ["jharkhand"], ["chhattisgarh"], ["assam"], ["telangana"], ["andhra pradesh", "ap"],
    ["uttarakhand", "uk"], ["himachal", "hp"], ["jammu"], ["kashmir"], ["goa"],
    ["manipur"], ["meghalaya"], ["mizoram"], ["nagaland"], ["sikkim"], ["tripura"],
    ["delhi"],
  ];

  for (const names of statePatterns) {
    if (names.some((n) => t.includes(n))) {
      const stateMap: Record<string, string> = {
        up: "Uttar Pradesh", bihar: "Bihar", mp: "Madhya Pradesh", rajasthan: "Rajasthan",
        maharashtra: "Maharashtra", gujarat: "Gujarat", karnataka: "Karnataka",
        tn: "Tamil Nadu", wb: "West Bengal", odisha: "Odisha", kerala: "Kerala",
        punjab: "Punjab", haryana: "Haryana", jharkhand: "Jharkhand",
        chhattisgarh: "Chhattisgarh", assam: "Assam", telangana: "Telangana",
        ap: "Andhra Pradesh", uk: "Uttarakhand", hp: "Himachal Pradesh",
        goa: "Goa", manipur: "Manipur", meghalaya: "Meghalaya", mizoram: "Mizoram",
        nagaland: "Nagaland", sikkim: "Sikkim", tripura: "Tripura", delhi: "Delhi",
        "uttar pradesh": "Uttar Pradesh", "madhya pradesh": "Madhya Pradesh",
        "tamil nadu": "Tamil Nadu", "west bengal": "West Bengal",
        "andhra pradesh": "Andhra Pradesh", "himachal pradesh": "Himachal Pradesh",
      };
      return { category: "state", state: stateMap[names[0]] || names[0] };
    }
  }

  if (t.includes("psc") || t.includes("public service commission") || t.includes("state govt"))
    return { category: "state" };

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
  if (t.includes("UPPSC") || t.includes("UTTAR PRADESH PSC")) return "Uttar Pradesh Public Service Commission";
  if (t.includes("RPSC")) return "Rajasthan Public Service Commission";
  if (t.includes("BPSC")) return "Bihar Public Service Commission";
  if (t.includes("MPPSC")) return "Madhya Pradesh Public Service Commission";
  if (t.includes("UKPSC")) return "Uttarakhand Public Service Commission";
  if (t.includes("GPSC")) return "Gujarat Public Service Commission";
  if (t.includes("APPSC")) return "Andhra Pradesh Public Service Commission";
  if (t.includes("TNPSC")) return "Tamil Nadu Public Service Commission";
  if (t.includes("KPSC")) return "Karnataka Public Service Commission";
  if (t.includes("WBPSC")) return "West Bengal Public Service Commission";
  if (t.includes("ONGC")) return "Oil and Natural Gas Corporation Limited";
  if (t.includes("BHEL")) return "Bharat Heavy Electricals Limited";
  if (t.includes("SAIL")) return "Steel Authority of India Limited";
  if (t.includes("IOCL") || t.includes("INDIAN OIL")) return "Indian Oil Corporation Limited";
  if (t.includes("HPCL")) return "Hindustan Petroleum Corporation Limited";
  if (t.includes("BPCL")) return "Bharat Petroleum Corporation Limited";
  if (t.includes("COAL INDIA")) return "Coal India Limited";
  if (t.includes("NTPC")) return "NTPC Limited";
  if (t.includes("CTET")) return "Central Board of Secondary Education";
  if (t.includes("UGC")) return "University Grants Commission";
  if (t.includes("NDA") || t.includes("NATIONAL DEFENCE")) return "Ministry of Defence";
  if (t.includes("AIIMS")) return "All India Institute of Medical Sciences";
  if (t.includes("IIT")) return "Indian Institute of Technology";
  if (t.includes("ISRO")) return "Indian Space Research Organisation";
  if (t.includes("DRDO")) return "Defence Research and Development Organisation";

  const words = title.split(" ").slice(0, 4).join(" ");
  return words || "Government Department";
}

function detectQualification(title: string): Qualification {
  const t = title.toLowerCase();
  if (t.includes("post graduate") || t.includes("postgraduate") || t.includes("master") || t.includes("ma ") || t.includes("m.sc") || t.includes("m.com") || t.includes("mba") || t.includes("phd") || t.includes("pg "))
    return "postgraduate";
  if (t.includes("graduate") || t.includes("degree") || t.includes("bachelor") || t.includes("b.a") || t.includes("b.sc") || t.includes("b.com") || t.includes("b.tech") || t.includes("be ") || t.includes("llb") || t.includes("engineering"))
    return "graduate";
  if (t.includes("12th") || t.includes("12 ") || t.includes("intermediate") || t.includes("10+2") || t.includes("higher secondary"))
    return "12th";
  if (t.includes("10th") || t.includes("10 ") || t.includes("matric") || t.includes("high school") || t.includes("class 10"))
    return "10th";
  return "any";
}

function getDefaultVacancies(category: JobCategory): number {
  const defaults: Record<JobCategory, number> = {
    ssc: 10000, banking: 5000, railway: 20000, central: 1000,
    police: 15000, state: 2000, teaching: 500, psu: 500, other: 500,
  };
  return defaults[category] || 500;
}

function getDefaultPayScale(category: JobCategory): string {
  const defaults: Record<JobCategory, string> = {
    ssc: "₹35,400 - ₹1,12,400", banking: "₹36,000 - ₹63,840",
    railway: "₹19,900 - ₹63,200", central: "₹56,100 - ₹2,50,000",
    police: "₹21,700 - ₹69,100", state: "₹35,400 - ₹1,12,400",
    teaching: "₹35,400 - ₹1,12,400", psu: "₹50,000 - ₹1,80,000",
    other: "As per government norms",
  };
  return defaults[category] || "As per government norms";
}

function detectOfficialWebsite(category: JobCategory): string {
  const sites: Record<JobCategory, string> = {
    ssc: "https://ssc.nic.in", banking: "https://ibps.in",
    railway: "https://indianrailways.gov.in", central: "https://upsc.gov.in",
    police: "https://joinindianarmy.nic.in", state: "https://psc.gov.in",
    teaching: "https://ugc.gov.in", psu: "https://ongcindia.com",
    other: "https://govtjobs.in",
  };
  return sites[category] || "https://govtjobs.in";
}

function parseDateString(dateStr: string): string {
  // Handle DD/MM/YYYY or DD-MM-YYYY
  const slashMatch = dateStr.match(/(\d{1,2})[-/](\d{1,2})[-/](\d{4})/);
  if (slashMatch) {
    const [, d, m, y] = slashMatch;
    return `${y}-${m.padStart(2, "0")}-${d.padStart(2, "0")}`;
  }

  // Handle "DD Mon YYYY"
  const months: Record<string, string> = {
    jan: "01", feb: "02", mar: "03", apr: "04", may: "05", jun: "06",
    jul: "07", aug: "08", sep: "09", oct: "10", nov: "11", dec: "12",
  };
  const textMatch = dateStr.match(/(\d{1,2})\s+(\w{3})\w*\s+(\d{4})/i);
  if (textMatch) {
    const [, day, mon, year] = textMatch;
    const month = months[mon.toLowerCase().substring(0, 3)];
    if (month) return `${year}-${month}-${day.padStart(2, "0")}`;
  }

  return "";
}

function isDuplicate(existing: any[], newJob: ScrapedJob): boolean {
  const newKey = newJob.title.toLowerCase().replace(/[^a-z0-9]/g, "");
  return existing.some((e) => {
    const eKey = (e.title || "").toLowerCase().replace(/[^a-z0-9]/g, "");
    return eKey.includes(newKey.substring(0, 30)) || newKey.includes(eKey.substring(0, 30));
  });
}

export async function scrapeAllSources(): Promise<ScrapedJob[]> {
  const allJobs: ScrapedJob[] = [];
  const jobsByCategory: Record<string, number> = {};

  for (const source of SOURCES) {
    try {
      console.log(`[Scraper] ${source.name}...`);
      const html = await fetchPage(source.url);
      if (!html) {
        console.log(`[Scraper] ${source.name}: Failed to fetch`);
        continue;
      }
      const jobs = source.parser(html);
      const filtered = jobs.filter((j) => {
        if (!j.title || j.title.length < 10) return false;
        return !isDuplicate(allJobs, j);
      });
      allJobs.push(...filtered);
      jobsByCategory[source.name] = jobs.length;
      console.log(`[Scraper] ${source.name}: ${jobs.length} found, ${filtered.length} new`);
    } catch (err) {
      console.error(`[Scraper] ${source.name} error:`, err);
    }
  }

  console.log(`[Scraper] Total unique: ${allJobs.length}`);
  return allJobs;
}

export async function scrapeAndSave(): Promise<{ added: number; total: number }> {
  const scraped = await scrapeAllSources();

  const supabaseUrl = process.env.NEXT_PUBLIC_SUPABASE_URL;
  const supabaseKey = process.env.SUPABASE_SERVICE_ROLE_KEY || process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY;

  if (!supabaseUrl || !supabaseUrl.startsWith("http")) {
    console.log(`[Scraper] Supabase not configured. Scraped ${scraped.length} jobs (not saved).`);
    return { added: 0, total: scraped.length };
  }

  const { createClient } = await import("@supabase/supabase-js");
  const supabase = createClient(supabaseUrl, supabaseKey);

  let added = 0;
  const now = new Date().toISOString().split("T")[0];

  for (const job of scraped) {
    try {
      const slug = createSlug(job.title);
      const titleShort = job.title.substring(0, 80);

      // Check duplicate
      const { data: existing } = await supabase
        .from("jobs")
        .select("id")
        .or(`slug.eq.${slug},title.ilike.%${titleShort.substring(0, 50)}%`)
        .limit(1);

      if (existing && existing.length > 0) continue;

      const endDate = job.apply_end_date || new Date(Date.now() + 30 * 86400000).toISOString().split("T")[0];

      const { error } = await supabase.from("jobs").insert({
        title: job.title,
        slug,
        department: job.department,
        category: job.category,
        state: job.state || null,
        total_vacancies: job.total_vacancies || getDefaultVacancies(job.category),
        qualification: job.qualification || "any",
        age_min: job.age_min || 18,
        age_max: job.age_max || 30,
        pay_scale: job.pay_scale || getDefaultPayScale(job.category),
        application_fee: job.application_fee || "Check official notification",
        notification_date: now,
        apply_start_date: job.apply_start_date || now,
        apply_end_date: endDate,
        exam_date: job.exam_date || null,
        result_date: job.result_date || null,
        admit_card_date: job.admit_card_date || null,
        official_website: job.official_website,
        apply_link: job.apply_link,
        description: job.description,
        eligibility_details: job.eligibility_details || "",
        how_to_apply: `1. Visit ${job.official_website}\n2. Find ${job.title} notification\n3. Read the official notification\n4. Apply online before ${endDate}`,
        is_active: true,
        is_featured: false,
      });

      if (!error) {
        added++;
        console.log(`[Scraper] Added: ${job.title}`);
      } else {
        console.error(`[Scraper] Error saving "${job.title}":`, error.message);
      }
    } catch (err) {
      console.error(`[Scraper] Error processing "${job.title}":`, err);
    }
  }

  // Expire old jobs (apply_end_date + 2 days buffer gone)
  const expiryDate = new Date(Date.now() - 2 * 86400000).toISOString().split("T")[0];
  const { data: toExpire, error: expiryError } = await supabase
    .from("jobs")
    .select("id, title")
    .eq("is_active", true)
    .lt("apply_end_date", expiryDate);

  if (expiryError) {
    console.error("[Scraper] Error fetching expired jobs:", expiryError.message);
  } else if (toExpire && toExpire.length > 0) {
    const expiredIds = toExpire.map((j: any) => j.id);
    const { error: updateError } = await supabase
      .from("jobs")
      .update({ is_active: false, updated_at: new Date().toISOString() })
      .in("id", expiredIds);

    if (!updateError) {
      console.log(`[Scraper] Expired ${toExpire.length} old jobs:`);
      toExpire.forEach((j: any) => console.log(`  - ${j.title}`));
    } else {
      console.error("[Scraper] Error expiring jobs:", updateError.message);
    }
  } else {
    console.log("[Scraper] No jobs to expire.");
  }

  return { added, total: scraped.length };
}
