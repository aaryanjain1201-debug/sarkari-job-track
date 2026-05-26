"use client";

import { useState } from "react";
import Link from "next/link";
import { Card, CardContent } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Job } from "@/types/job";
import { formatDate, categoryColor, categoryLabel } from "@/lib/utils";
import { Search, Calendar, ExternalLink, Download } from "lucide-react";

export function AdmitCardClient({ jobs }: { jobs: Job[] }) {
  const [search, setSearch] = useState("");

  const filtered = jobs.filter(
    (j) =>
      j.title.toLowerCase().includes(search.toLowerCase()) ||
      j.department.toLowerCase().includes(search.toLowerCase())
  );

  return (
    <div className="container mx-auto px-4 py-8">
      <div className="max-w-4xl mx-auto">
        <h1 className="text-2xl font-bold mb-2">Admit Cards</h1>
        <p className="text-muted-foreground mb-6">
          Download active admit cards for upcoming examinations
        </p>

        <div className="relative mb-6">
          <Search className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-muted-foreground" />
          <Input
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            placeholder="Search admit cards..."
            className="pl-10"
          />
        </div>

        {filtered.length > 0 ? (
          <div className="space-y-3">
            {filtered.map((job) => (
              <Card key={job.id}>
                <CardContent className="p-5">
                    <div className="flex flex-col sm:flex-row items-start justify-between gap-4">
                    <div className="flex-1">
                      <div className="flex items-center gap-2 mb-1">
                        <Badge className={categoryColor(job.category)}>
                          {categoryLabel(job.category)}
                        </Badge>
                      </div>
                      <Link
                        href={`/job/${job.slug}`}
                        className="text-lg font-semibold hover:text-[#FF6B35] transition-colors"
                      >
                        {job.title}
                      </Link>
                      <p className="text-sm text-muted-foreground">{job.department}</p>
                      <div className="flex flex-wrap items-center gap-4 mt-2 text-sm">
                        {job.admit_card_date && (
                          <span className="flex items-center gap-1">
                            <Calendar className="h-3.5 w-3.5 text-orange-600" />
                            Admit Card: {formatDate(job.admit_card_date)}
                          </span>
                        )}
                        {job.exam_date && (
                          <span className="flex items-center gap-1">
                            <Calendar className="h-3.5 w-3.5" />
                            Exam: {formatDate(job.exam_date)}
                          </span>
                        )}
                      </div>
                    </div>
                    <div className="flex gap-2 shrink-0">
                      <Button size="default" className="bg-[#FF6B35] hover:bg-[#e55a2b] text-white min-h-[44px]" asChild>
                        <a href={job.apply_link} target="_blank" rel="noopener noreferrer">
                          <Download className="h-3.5 w-3.5 mr-1" /> Download
                        </a>
                      </Button>
                      <Button variant="outline" size="icon" asChild className="min-h-[44px] min-w-[44px]">
                        <Link href={`/job/${job.slug}`}>
                          <ExternalLink className="h-3.5 w-3.5" />
                        </Link>
                      </Button>
                    </div>
                  </div>
                </CardContent>
              </Card>
            ))}
          </div>
        ) : (
          <Card className="p-12 text-center">
            <h3 className="text-lg font-semibold mb-2">No admit cards available</h3>
            <p className="text-sm text-muted-foreground">
              {search ? "No admit cards match your search." : "No admit cards released yet."}
            </p>
          </Card>
        )}
      </div>
    </div>
  );
}
