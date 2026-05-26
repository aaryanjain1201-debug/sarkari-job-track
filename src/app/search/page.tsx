import { Job } from "@/types/job";
import { SearchClient } from "./SearchClient";
import { Metadata } from "next";
import { seedJobs } from "@/data/seed";

export const metadata: Metadata = {
  title: "Sarkari Job Search 2026 — SSC, UPSC, Railway, Banking Vacancies",
  description:
    "Search all latest sarkari result, sarkari naukri, and sarkari job notifications 2026. Filter by category, qualification, state. SSC CGL, UPSC, Railway NTPC, Banking, Police bharti.",
  keywords: ["sarkari result", "sarkari naukri", "sarkari job", "government jobs 2026", "sarkari job search", "government job search", "SSC jobs", "UPSC jobs", "Railway jobs", "banking jobs"],
  alternates: { canonical: "https://sarkarigovtjob.online/search" },
  openGraph: {
    title: "Sarkari Job Search 2026",
    description: "Search and filter all sarkari job notifications.",
    url: "https://sarkarigovtjob.online/search",
    type: "website",
  },
};

// Fuzzy keyword map for better matching
const keywordMap: Record<string, string[]> = {
  ssc: ["SSC", "Staff Selection", "Combined Graduate", "CGL", "CHSL", "MTS", "CPO"],
  upsc: ["UPSC", "Civil Service", "IAS", "IPS", "NDA", "CDS"],
  bank: ["Bank", "IBPS", "SBI", "RBI", "PO", "Clerk", "Officer"],
  railway: ["Railway", "RRB", "NTPC", "RPF", "Metro"],
  police: ["Police", "Constable", "Defence", "Army", "Navy", "Air Force", "CISF", "BSF", "CRPF"],
  teaching: ["Teacher", "Lecturer", "Professor", "UGC", "NET", "CTET", "TET"],
  psu: ["PSU", "ONGC", "BHEL", "SAIL", "IOCL", "NTPC", "Corporation"],
  state: ["PSC", "Public Service", "Police", "State"],
};

function getSearchTerms(q: string): string[] {
  const terms = q.toLowerCase().split(/\s+/).filter(Boolean);
  const expanded = new Set<string>();
  
  for (const term of terms) {
    expanded.add(term);
    // Add keyword expansions
    for (const [key, synonyms] of Object.entries(keywordMap)) {
      if (term.includes(key) || key.includes(term)) {
        synonyms.forEach(s => expanded.add(s.toLowerCase()));
      }
    }
  }
  
  return Array.from(expanded);
}

function fuzzyMatch(job: (typeof seedJobs)[0], terms: string[]): boolean {
  const searchable = [
    job.title,
    job.department,
    job.description,
    job.category,
    job.state || "",
    job.qualification,
  ].join(" ").toLowerCase();

  // All terms must match somewhere (AND logic for better precision)
  return terms.every(term => {
    if (searchable.includes(term)) return true;
    // Allow partial matches for short terms (3+ chars)
    if (term.length >= 3 && searchable.includes(term.substring(0, 3))) return true;
    return false;
  });
}

function getStates(): string[] {
  const states = seedJobs.filter((j) => j.state).map((j) => j.state!);
  return [...new Set(states)].filter(Boolean).sort();
}

// Server search function
function searchJobs(q: string, category?: string, qualification?: string, state?: string): Job[] {
  let results = [...seedJobs] as unknown[] as Job[];
  
  if (q.trim()) {
    const terms = getSearchTerms(q);
    results = results.filter(job => fuzzyMatch(job as unknown as typeof seedJobs[0], terms));
  }
  
  if (category) results = results.filter((j) => j.category === category);
  if (qualification) results = results.filter((j) => j.qualification === qualification);
  if (state) results = results.filter((j) => j.state === state);
  
  return results;
}

export default async function SearchPage({
  searchParams,
}: {
  searchParams: Promise<{ [key: string]: string | string[] | undefined }>;
}) {
  const params = await searchParams;
  const q = typeof params.q === "string" ? params.q : "";
  const category = typeof params.category === "string" ? params.category : "";
  const qualification = typeof params.qualification === "string" ? params.qualification : "";
  const state = typeof params.state === "string" ? params.state : "";

  const jobs = searchJobs(q, category, qualification, state);
  const states = getStates();

  return <SearchClient initialJobs={jobs} query={q} states={states} />;
}
