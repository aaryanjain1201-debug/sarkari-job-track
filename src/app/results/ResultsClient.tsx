"use client";

import { useState } from "react";
import Link from "next/link";
import { Card, CardContent } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Job } from "@/types/job";
import { formatDate, categoryColor, categoryLabel } from "@/lib/utils";
import { Search, Calendar, Users, ExternalLink } from "lucide-react";

export function ResultsClient({ jobs }: { jobs: Job[] }) {
  const [search, setSearch] = useState("");

  const filtered = jobs.filter(
    (j) =>
      j.title.toLowerCase().includes(search.toLowerCase()) ||
      j.department.toLowerCase().includes(search.toLowerCase())
  );

  return (
    <div className="container mx-auto px-4 py-8">
      <div className="max-w-4xl mx-auto">
        <h1 className="text-2xl font-bold mb-2">Exam Results</h1>
        <p className="text-muted-foreground mb-6">Latest government job results and cut-off marks</p>

        <div className="relative mb-6">
          <Search className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-muted-foreground" />
          <Input
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            placeholder="Search results..."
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
                        {job.result_date && (
                          <span className="flex items-center gap-1">
                            <Calendar className="h-3.5 w-3.5 text-green-600" />
                            Result: {formatDate(job.result_date)}
                          </span>
                        )}
                        <span className="flex items-center gap-1">
                          <Users className="h-3.5 w-3.5" />
                          {job.total_vacancies.toLocaleString()} Vacancies
                        </span>
                      </div>
                    </div>
                    <Button variant="outline" size="default" asChild className="min-h-[44px] shrink-0">
                      <Link href={`/job/${job.slug}`}>
                        View Details <ExternalLink className="h-3 w-3 ml-1" />
                      </Link>
                    </Button>
                  </div>
                </CardContent>
              </Card>
            ))}
          </div>
        ) : (
          <Card className="p-12 text-center">
            <h3 className="text-lg font-semibold mb-2">No results found</h3>
            <p className="text-sm text-muted-foreground">
              {search ? "No results match your search." : "No results announced yet."}
            </p>
          </Card>
        )}
      </div>
    </div>
  );
}
