import { clsx, type ClassValue } from "clsx";
import { twMerge } from "tailwind-merge";
import { format, formatDistanceToNow, isAfter, isBefore, differenceInDays, parseISO } from "date-fns";

export function cn(...inputs: ClassValue[]) {
  return twMerge(clsx(inputs));
}

export function formatDate(date: string | null): string {
  if (!date) return "TBA";
  return format(parseISO(date), "dd MMM yyyy");
}

export function formatDateFull(date: string | null): string {
  if (!date) return "TBA";
  return format(parseISO(date), "EEEE, dd MMMM yyyy");
}

export function daysUntil(date: string | null): number | null {
  if (!date) return null;
  return differenceInDays(parseISO(date), new Date());
}

export function isExpired(date: string | null): boolean {
  if (!date) return false;
  return isBefore(parseISO(date), new Date());
}

export function isNew(date: string | null): boolean {
  if (!date) return false;
  return differenceInDays(new Date(), parseISO(date)) <= 2;
}

export function getUrgencyLevel(date: string | null): "critical" | "warning" | "normal" | null {
  if (!date) return null;
  const days = daysUntil(date);
  if (days === null) return null;
  if (days < 0) return "critical";
  if (days <= 3) return "warning";
  return "normal";
}

export function getTimeRemaining(date: string): string {
  return formatDistanceToNow(parseISO(date), { addSuffix: true });
}

export function createSlug(title: string): string {
  return title
    .toLowerCase()
    .replace(/[^a-z0-9]+/g, "-")
    .replace(/(^-|-$)/g, "");
}

export function categoryColor(category: string): string {
  const colors: Record<string, string> = {
    ssc: "bg-blue-100 text-blue-800",
    banking: "bg-green-100 text-green-800",
    railway: "bg-orange-100 text-orange-800",
    central: "bg-purple-100 text-purple-800",
    state: "bg-red-100 text-red-800",
    police: "bg-indigo-100 text-indigo-800",
    teaching: "bg-yellow-100 text-yellow-800",
    psu: "bg-teal-100 text-teal-800",
    other: "bg-gray-100 text-gray-800",
  };
  return colors[category] || colors.other;
}

export function categoryLabel(category: string): string {
  const labels: Record<string, string> = {
    central: "Central Govt",
    state: "State Govt",
    railway: "Railway",
    banking: "Banking",
    ssc: "SSC",
    police: "Police/Defence",
    teaching: "Teaching",
    psu: "PSU",
    other: "Other",
  };
  return labels[category] || category;
}

export function qualificationLabel(q: string): string {
  const labels: Record<string, string> = {
    "10th": "10th Pass",
    "12th": "12th Pass",
    graduate: "Graduate",
    postgraduate: "Post Graduate",
    any: "Any Graduate",
  };
  return labels[q] || q;
}

export function getWhatsAppShareText(job: {
  title: string;
  total_vacancies: number;
  apply_end_date: string | null;
  pay_scale: string;
  apply_link: string;
}): string {
  return encodeURIComponent(
    `🔴 ${job.title} — ${job.total_vacancies} Posts\n📅 Last Date: ${formatDate(job.apply_end_date)}\n💰 Salary: ${job.pay_scale}\n✅ Apply Here: ${job.apply_link}\n\nMore jobs: sarkarigovtjob.online`
  );
}

export function getCategoryEnumValue(category: string): string {
  const map: Record<string, string> = {
    "Central Govt": "central",
    "State Govt": "state",
    Railway: "railway",
    Banking: "banking",
    SSC: "ssc",
    "Police/Defence": "police",
    Teaching: "teaching",
    PSU: "psu",
    Other: "other",
  };
  return map[category] || category;
}
