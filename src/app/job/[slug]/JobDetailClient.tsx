"use client";

import Link from "next/link";
import { Card, CardContent } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { JobCard } from "@/components/JobCard";
import {
  ExternalLink,
  Calendar,
  Users,
  IndianRupee,
  MapPin,
  Clock,
  FileText,
  ArrowLeft,
  Share2,
  Bookmark,
} from "lucide-react";
import { AdSidebar, AdInArticle } from "@/components/ads";
import {
  formatDate,
  categoryColor,
  categoryLabel,
  qualificationLabel,
  getWhatsAppShareText,
  daysUntil,
} from "@/lib/utils";
import { Job } from "@/types/job";
import { CountdownTimer } from "@/components/CountdownTimer";
import { useEffect, useState } from "react";
import { trackJobView, trackJobApply } from "@/lib/analytics-events";

interface Props {
  job: Job;
  relatedJobs: Job[];
}

export function JobDetailClient({ job, relatedJobs }: Props) {
  const [isBookmarked, setIsBookmarked] = useState(false);

  useEffect(() => {
    const bookmarks = JSON.parse(localStorage.getItem("bookmarks") || "[]");
    setIsBookmarked(bookmarks.includes(job.id));
  }, [job.id]);

  useEffect(() => {
    trackJobView(job.slug, job.category, job.title);
  }, [job.slug, job.category, job.title]);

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

  const copyLink = () => {
    navigator.clipboard.writeText(window.location.href);
  };

  const days = daysUntil(job.apply_end_date);

  return (
    <div className="container mx-auto px-4 py-8">
      {/* Breadcrumb */}
      <div className="flex items-center gap-2 text-sm text-muted-foreground mb-6">
        <Link href="/" className="hover:text-[#FF6B35] transition-colors">
          Home
        </Link>
        <span>/</span>
        <span className="text-foreground">{job.title}</span>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
        {/* Main Content */}
        <div className="lg:col-span-2 space-y-6">
          {/* Header */}
          <div>
            <div className="flex items-center gap-2 mb-2">
              <Badge className={categoryColor(job.category)}>
                {categoryLabel(job.category)}
              </Badge>
              {days !== null && days <= 7 && (
                <Badge className="bg-red-500 text-white animate-blink">Closing Soon</Badge>
              )}
              {job.is_featured && (
                <Badge className="bg-[#FF6B35] text-white">Featured</Badge>
              )}
            </div>
            <h1 className="text-2xl md:text-3xl font-bold mb-2">{job.title}</h1>
            <p className="text-lg text-muted-foreground">{job.department}</p>

            <div className="flex items-center gap-3 mt-4">
              <Button
                size="lg"
                className="bg-[#FF6B35] hover:bg-[#e55a2b] text-white"
                asChild
              >
                <a href={job.apply_link} target="_blank" rel="noopener noreferrer" onClick={() => trackJobApply(job.slug, job.category)}>
                  Apply Now <ExternalLink className="h-4 w-4 ml-2" />
                </a>
              </Button>
              <Button variant="outline" size="icon" onClick={toggleBookmark} className="min-h-[44px] min-w-[44px]">
                <Bookmark
                  className="h-4 w-4"
                  fill={isBookmarked ? "currentColor" : "none"}
                />
              </Button>
              <Button variant="outline" size="icon" onClick={whatsappShare} className="min-h-[44px] min-w-[44px]">
                <Share2 className="h-4 w-4" />
              </Button>
            </div>
          </div>

          {/* Stats Cards */}
          <div className="grid grid-cols-2 md:grid-cols-4 gap-3">
            <Card>
              <CardContent className="p-4 text-center">
                <Users className="h-5 w-5 text-[#FF6B35] mx-auto mb-1" />
                <p className="text-2xl font-bold">{job.total_vacancies.toLocaleString()}</p>
                <p className="text-xs text-muted-foreground">Vacancies</p>
              </CardContent>
            </Card>
            <Card>
              <CardContent className="p-4 text-center">
                <IndianRupee className="h-5 w-5 text-green-600 mx-auto mb-1" />
                <p className="text-xs font-semibold leading-tight mt-2">{job.pay_scale}</p>
                <p className="text-xs text-muted-foreground mt-1">Pay Scale</p>
              </CardContent>
            </Card>
            <Card>
              <CardContent className="p-4 text-center">
                <Calendar className="h-5 w-5 text-blue-600 mx-auto mb-1" />
                <p className="text-sm font-semibold mt-2">
                  {formatDate(job.apply_end_date)}
                </p>
                <p className="text-xs text-muted-foreground">Last Date</p>
              </CardContent>
            </Card>
            <Card>
              <CardContent className="p-4 text-center">
                <Clock className="h-5 w-5 text-purple-600 mx-auto mb-1" />
                {job.apply_end_date ? (
                  <CountdownTimer targetDate={job.apply_end_date} />
                ) : (
                  <p className="text-sm font-semibold mt-2">TBA</p>
                )}
                <p className="text-xs text-muted-foreground">Time Left</p>
              </CardContent>
            </Card>
          </div>

          {/* Important Dates */}
          <Card>
            <CardContent className="p-5">
              <h2 className="text-lg font-semibold mb-4">Important Dates</h2>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 text-sm">
                <DateRow label="Notification Date" value={formatDate(job.notification_date)} />
                <DateRow label="Apply Start" value={formatDate(job.apply_start_date)} />
                <DateRow label="Apply End" value={formatDate(job.apply_end_date)} />
                <DateRow label="Exam Date" value={formatDate(job.exam_date)} />
                <DateRow label="Result Date" value={formatDate(job.result_date)} />
                <DateRow label="Admit Card" value={formatDate(job.admit_card_date)} />
              </div>
            </CardContent>
          </Card>

          {/* Description */}
          <Card>
            <CardContent className="p-5">
              <h2 className="text-lg font-semibold mb-3">Description</h2>
              <p className="text-sm text-muted-foreground whitespace-pre-line">{job.description}</p>
            </CardContent>
          </Card>

          {/* Eligibility */}
          <Card>
            <CardContent className="p-5">
              <h2 className="text-lg font-semibold mb-3">Eligibility Criteria</h2>
              <div className="space-y-2 text-sm">
                <div className="flex items-center justify-between py-1 border-b">
                  <span className="text-muted-foreground">Qualification</span>
                  <span className="font-medium">{qualificationLabel(job.qualification)}</span>
                </div>
                <div className="flex items-center justify-between py-1 border-b">
                  <span className="text-muted-foreground">Age Limit</span>
                  <span className="font-medium">
                    {job.age_min} - {job.age_max} years
                  </span>
                </div>
                {job.state && (
                  <div className="flex items-center justify-between py-1 border-b">
                    <span className="text-muted-foreground">State</span>
                    <span className="font-medium">{job.state}</span>
                  </div>
                )}
                <div className="flex items-center justify-between py-1">
                  <span className="text-muted-foreground">Application Fee</span>
                  <span className="font-medium">{job.application_fee}</span>
                </div>
              </div>
              {job.eligibility_details && (
                <div className="mt-4 p-3 bg-muted rounded-lg">
                  <p className="text-sm whitespace-pre-line">{job.eligibility_details}</p>
                </div>
              )}
            </CardContent>
          </Card>

          {/* Application Fee */}
          <Card>
            <CardContent className="p-5">
              <h2 className="text-lg font-semibold mb-3">Application Fee</h2>
              <p className="text-sm">{job.application_fee}</p>
            </CardContent>
          </Card>

          {/* How to Apply */}
          {job.how_to_apply && (
            <Card>
              <CardContent className="p-5">
                <h2 className="text-lg font-semibold mb-3">How to Apply</h2>
                <p className="text-sm whitespace-pre-line">{job.how_to_apply}</p>
              </CardContent>
            </Card>
          )}

          {/* Action Buttons */}
          <div className="flex flex-col sm:flex-row gap-3">
            <Button size="lg" className="bg-[#FF6B35] hover:bg-[#e55a2b] text-white flex-1" asChild>
              <a href={job.apply_link} target="_blank" rel="noopener noreferrer">
                Apply Online <ExternalLink className="h-4 w-4 ml-2" />
              </a>
            </Button>
            {job.notification_pdf && (
              <Button size="lg" variant="outline" className="flex-1" asChild>
                <a href={job.notification_pdf} target="_blank" rel="noopener noreferrer">
                  <FileText className="h-4 w-4 mr-2" />
                  Download Notification PDF
                </a>
              </Button>
            )}
            <Button size="lg" variant="outline" className="flex-1" asChild>
              <a href={job.official_website} target="_blank" rel="noopener noreferrer">
                Official Website <ExternalLink className="h-4 w-4 ml-2" />
              </a>
            </Button>
          </div>
        </div>

        {/* Sidebar */}
        <aside className="space-y-6">
          {/* Apply Card */}
          <Card className="p-5 sticky top-20">
            <h3 className="font-semibold mb-3">Quick Apply</h3>
            <Button size="lg" className="w-full bg-[#FF6B35] hover:bg-[#e55a2b] text-white mb-2" asChild>
              <a href={job.apply_link} target="_blank" rel="noopener noreferrer">
                Apply Now <ExternalLink className="h-4 w-4 ml-2" />
              </a>
            </Button>
            <Button variant="outline" size="default" className="w-full min-h-[44px]" onClick={whatsappShare}>
              <Share2 className="h-4 w-4 mr-2" />
              Share on WhatsApp
            </Button>

            <div className="mt-4 space-y-2 text-sm">
              <div className="flex justify-between">
                <span className="text-muted-foreground">Vacancies</span>
                <span className="font-semibold text-[#FF6B35]">{job.total_vacancies.toLocaleString()}</span>
              </div>
              <div className="flex justify-between">
                <span className="text-muted-foreground">Qualification</span>
                <span>{qualificationLabel(job.qualification)}</span>
              </div>
              <div className="flex justify-between">
                <span className="text-muted-foreground">Age</span>
                <span>{job.age_min}-{job.age_max} yrs</span>
              </div>
            </div>
          </Card>

          <AdSidebar />
          <AdInArticle />
        </aside>
      </div>

      {/* Related Jobs */}
      {relatedJobs.length > 0 && (
        <section className="mt-12">
          <h2 className="text-xl font-semibold mb-4">Related Jobs</h2>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
            {relatedJobs.map((rj) => (
              <JobCard key={rj.id} job={rj} />
            ))}
          </div>
        </section>
      )}
    </div>
  );
}

function DateRow({ label, value }: { label: string; value: string }) {
  return (
    <div className="flex items-center justify-between py-1 border-b last:border-0">
      <span className="text-muted-foreground">{label}</span>
      <span className="font-medium">{value}</span>
    </div>
  );
}
