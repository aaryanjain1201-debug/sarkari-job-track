"use client";

import Link from "next/link";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Bookmark, ExternalLink, Share2, MapPin, Users, Calendar, IndianRupee, Clock, GraduationCap, ChevronRight, Briefcase } from "lucide-react";
import { CountdownTimer } from "@/components/CountdownTimer";
import {
  formatDate,
  categoryColor,
  categoryLabel,
  qualificationLabel,
  isNew,
  getWhatsAppShareText,
} from "@/lib/utils";
import { Job } from "@/types/job";
import { useEffect, useState } from "react";

function getDaysLeft(dateStr: string | null): number | null {
  if (!dateStr) return null;
  const end = new Date(dateStr);
  const now = new Date();
  const diff = end.getTime() - now.getTime();
  return Math.ceil(diff / (1000 * 60 * 60 * 24));
}

export function JobCard({ job }: { job: Job }) {
  const [isBookmarked, setIsBookmarked] = useState(false);
  const daysLeft = getDaysLeft(job.apply_end_date);

  useEffect(() => {
    const bookmarks = JSON.parse(localStorage.getItem("bookmarks") || "[]");
    setIsBookmarked(bookmarks.includes(job.id));
  }, [job.id]);

  const toggleBookmark = () => {
    const bookmarks: string[] = JSON.parse(localStorage.getItem("bookmarks") || "[]");
    const updated = isBookmarked
      ? bookmarks.filter((id: string) => id !== job.id)
      : [...bookmarks, job.id];
    localStorage.setItem("bookmarks", JSON.stringify(updated));
    setIsBookmarked(!isBookmarked);
  };

  const whatsappShare = () => {
    const text = getWhatsAppShareText(job);
    window.open(`https://wa.me/?text=${text}`, "_blank");
  };

  const getUrgencyBadge = () => {
    if (daysLeft === null) return null;
    if (daysLeft <= 0) {
      return (
        <span className="inline-flex items-center gap-1 px-2 py-0.5 rounded-full bg-red-500/20 text-red-400 text-xs font-bold animate-pulse-red">
          <Clock className="w-3 h-3" />
          LAST DATE TODAY
        </span>
      );
    }
    if (daysLeft <= 3) {
      return (
        <span className="inline-flex items-center gap-1 px-2 py-0.5 rounded-full bg-orange-500/20 text-orange-400 text-xs font-bold">
          <Clock className="w-3 h-3" />
          Closing in {daysLeft} days
        </span>
      );
    }
    if (daysLeft <= 7) {
      return (
        <span className="inline-flex items-center gap-1 px-2 py-0.5 rounded-full bg-yellow-500/20 text-yellow-400 text-xs font-medium">
          <Clock className="w-3 h-3" />
          {daysLeft} days left
        </span>
      );
    }
    return null;
  };

  return (
    <div className="glass-card p-6 hover:shadow-[0_0_20px_rgba(255,107,53,0.15)] hover:border-[#FF6B35]/50 transition-all duration-300 group flex flex-col h-full bg-gradient-to-br from-white/5 to-transparent">
      {/* Top row: Board badge + Vacancies + Actions */}
      <div className="flex items-start justify-between mb-4">
        <div className="flex items-center gap-2 flex-wrap">
          <span className={`px-2.5 py-1 rounded-md text-[10px] uppercase tracking-wider font-bold ${categoryColor(job.category)} shadow-sm`}>
            {job.board || categoryLabel(job.category)}
          </span>
          {job.total_vacancies > 0 && (
            <span className="px-2.5 py-1 rounded-md bg-[#FF6B35]/15 text-[#FF6B35] border border-[#FF6B35]/20 text-[10px] uppercase tracking-wider font-bold">
              {job.total_vacancies.toLocaleString()} Posts
            </span>
          )}
          {isNew(job.created_at) && (
            <span className="px-2.5 py-1 rounded-md bg-emerald-500/15 text-emerald-400 border border-emerald-500/20 text-[10px] uppercase tracking-wider font-bold">
              NEW
            </span>
          )}
        </div>
        <div className="flex items-center gap-1 -mt-1 -mr-2">
          <button
            onClick={toggleBookmark}
            className="p-2 rounded-full hover:bg-white/10 transition-colors"
            aria-label="Bookmark"
          >
            <Bookmark
              className={`w-4 h-4 transition-transform active:scale-90 ${
                isBookmarked ? "text-[#FF6B35] fill-[#FF6B35]" : "text-muted-foreground hover:text-white"
              }`}
            />
          </button>
          <button
            onClick={whatsappShare}
            className="p-2 rounded-full hover:bg-emerald-500/20 hover:text-emerald-400 text-muted-foreground transition-all"
            aria-label="Share on WhatsApp"
          >
            <Share2 className="w-4 h-4 active:scale-90" />
          </button>
        </div>
      </div>

      {/* Title */}
      <Link href={`/job/${job.slug}`} className="block group/title mb-2">
        <h3 className="text-[17px] leading-snug font-bold text-foreground group-hover/title:text-[#FF6B35] transition-colors line-clamp-2">
          {job.title}
        </h3>
      </Link>

      {/* Department */}
      <p className="text-sm font-medium text-muted-foreground/80 mb-5 line-clamp-1">{job.department}</p>

      {/* Meta Grid */}
      <div className="grid grid-cols-2 gap-y-3 gap-x-4 mb-5 flex-1">
        {job.apply_end_date && (
          <div className="flex items-start gap-2">
            <div className="mt-0.5 p-1 rounded bg-white/5 text-muted-foreground">
              <Calendar className="w-3.5 h-3.5" />
            </div>
            <div className="flex flex-col">
              <span className="text-[10px] uppercase tracking-wider font-medium text-muted-foreground/60">Last Date</span>
              <span className="text-xs font-semibold text-foreground">{formatDate(job.apply_end_date)}</span>
            </div>
          </div>
        )}
        {job.exam_date && (
          <div className="flex items-start gap-2">
            <div className="mt-0.5 p-1 rounded bg-white/5 text-muted-foreground">
              <Briefcase className="w-3.5 h-3.5" />
            </div>
            <div className="flex flex-col">
              <span className="text-[10px] uppercase tracking-wider font-medium text-muted-foreground/60">Exam</span>
              <span className="text-xs font-semibold text-foreground">{formatDate(job.exam_date)}</span>
            </div>
          </div>
        )}
        {job.qualification && (
          <div className="flex items-start gap-2">
            <div className="mt-0.5 p-1 rounded bg-white/5 text-muted-foreground">
              <GraduationCap className="w-3.5 h-3.5" />
            </div>
            <div className="flex flex-col">
              <span className="text-[10px] uppercase tracking-wider font-medium text-muted-foreground/60">Qualification</span>
              <span className="text-xs font-semibold text-foreground">{qualificationLabel(job.qualification)}</span>
            </div>
          </div>
        )}
        {job.pay_scale && (
          <div className="flex items-start gap-2">
            <div className="mt-0.5 p-1 rounded bg-emerald-500/10 text-emerald-400">
              <IndianRupee className="w-3.5 h-3.5" />
            </div>
            <div className="flex flex-col">
              <span className="text-[10px] uppercase tracking-wider font-medium text-muted-foreground/60">Salary</span>
              <span className="text-xs font-semibold text-emerald-400">{job.pay_scale}</span>
            </div>
          </div>
        )}
      </div>

      {/* Urgency Badge */}
      {getUrgencyBadge() && (
        <div className="mb-4">{getUrgencyBadge()}</div>
      )}

      {/* Action Buttons */}
      <div className="flex items-center gap-3 mt-auto pt-4 border-t border-white/5">
        <Link
          href={`/job/${job.slug}`}
          className="btn-ghost flex-1 flex items-center justify-center gap-2 text-xs font-semibold py-2.5 rounded-lg"
        >
          Details
          <ChevronRight className="w-3.5 h-3.5 opacity-70" />
        </Link>
        {job.apply_link && (
          <a
            href={job.apply_link}
            target="_blank"
            rel="noopener noreferrer"
            className="btn-primary-orange flex-1 flex items-center justify-center gap-2 text-xs font-semibold py-2.5 rounded-lg"
          >
            Apply
            <ExternalLink className="w-3.5 h-3.5 opacity-70" />
          </a>
        )}
      </div>
    </div>
  );
}
