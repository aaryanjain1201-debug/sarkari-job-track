"use client";

import { useState, useMemo } from "react";
import Link from "next/link";
import { Card, CardContent } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Job } from "@/types/job";
import { formatDate, categoryColor, categoryLabel } from "@/lib/utils";
import { CalendarDays, List, ChevronLeft, ChevronRight } from "lucide-react";
import {
  addMonths,
  subMonths,
  startOfMonth,
  endOfMonth,
  startOfWeek,
  endOfWeek,
  eachDayOfInterval,
  format,
  isSameMonth,
  isSameDay,
  parseISO,
} from "date-fns";

interface Props {
  exams: Pick<Job, "id" | "title" | "slug" | "category" | "exam_date" | "admit_card_date" | "result_date">[];
}

const categoryColors: Record<string, string> = {
  ssc: "bg-blue-500",
  banking: "bg-green-500",
  railway: "bg-orange-500",
  central: "bg-red-500",
  state: "bg-purple-500",
  police: "bg-indigo-500",
  teaching: "bg-yellow-500",
  psu: "bg-teal-500",
  other: "bg-gray-500",
};

export function ExamCalendarClient({ exams }: Props) {
  const [currentMonth, setCurrentMonth] = useState(new Date());
  const [viewMode, setViewMode] = useState<"calendar" | "list">("list");
  const [categoryFilter, setCategoryFilter] = useState("");

  const filteredExams = useMemo(
    () =>
      categoryFilter
        ? exams.filter((e) => e.category === categoryFilter)
        : exams,
    [exams, categoryFilter]
  );

  const days = useMemo(() => {
    const monthStart = startOfMonth(currentMonth);
    const monthEnd = endOfMonth(currentMonth);
    const calStart = startOfWeek(monthStart);
    const calEnd = endOfWeek(monthEnd);
    return eachDayOfInterval({ start: calStart, end: calEnd });
  }, [currentMonth]);

  const getExamsForDay = (day: Date) => {
    return filteredExams.filter((e) => {
      if (!e.exam_date) return false;
      return isSameDay(parseISO(e.exam_date), day);
    });
  };

  return (
    <div className="container mx-auto px-4 py-8">
      <div className="max-w-5xl mx-auto">
        <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4 mb-6">
          <div>
            <h1 className="text-2xl font-bold">Exam Calendar</h1>
            <p className="text-muted-foreground text-sm">
              Track all upcoming government exam dates
            </p>
          </div>
          <div className="flex items-center gap-2">
            <Button
              variant={viewMode === "calendar" ? "default" : "outline"}
              size="sm"
              onClick={() => setViewMode("calendar")}
              className={viewMode === "calendar" ? "bg-[#FF6B35]" : ""}
            >
              <CalendarDays className="h-4 w-4 mr-1" /> Calendar
            </Button>
            <Button
              variant={viewMode === "list" ? "default" : "outline"}
              size="sm"
              onClick={() => setViewMode("list")}
              className={viewMode === "list" ? "bg-[#FF6B35]" : ""}
            >
              <List className="h-4 w-4 mr-1" /> List
            </Button>
          </div>
        </div>

        {/* Category Filter */}
        <div className="flex flex-wrap gap-2 mb-6">
          <button
            onClick={() => setCategoryFilter("")}
            className={`px-4 py-2.5 rounded-full text-xs font-medium transition-all min-h-[44px] ${
              !categoryFilter
                ? "bg-[#FF6B35] text-white"
                : "bg-gray-100 dark:bg-gray-800 text-gray-700 dark:text-gray-300"
            }`}
          >
            All
          </button>
          {["ssc", "banking", "railway", "central", "state", "police", "teaching", "psu"].map(
            (cat) => (
              <button
                key={cat}
                onClick={() => setCategoryFilter(cat)}
            className={`px-4 py-2.5 rounded-full text-xs font-medium transition-all min-h-[44px] ${
                  categoryFilter === cat
                    ? "bg-[#FF6B35] text-white"
                    : "bg-gray-100 dark:bg-gray-800 text-gray-700 dark:text-gray-300"
                }`}
              >
                {categoryLabel(cat)}
              </button>
            )
          )}
        </div>

        {viewMode === "calendar" ? (
          <Card>
            <CardContent className="p-4">
              {/* Month Navigation */}
              <div className="flex items-center justify-between mb-4">
                <Button
                  variant="ghost"
                  size="sm"
                  onClick={() => setCurrentMonth(subMonths(currentMonth, 1))}
                >
                  <ChevronLeft className="h-4 w-4" />
                </Button>
                <h2 className="text-lg font-semibold">
                  {format(currentMonth, "MMMM yyyy")}
                </h2>
                <Button
                  variant="ghost"
                  size="sm"
                  onClick={() => setCurrentMonth(addMonths(currentMonth, 1))}
                >
                  <ChevronRight className="h-4 w-4" />
                </Button>
              </div>

              {/* Day Headers */}
              <div className="grid grid-cols-7 gap-1 mb-2">
                {["Sun", "Mon", "Tue", "Wed", "Thu", "Fri", "Sat"].map((d) => (
                  <div key={d} className="text-center text-xs font-medium text-muted-foreground py-1">
                    {d}
                  </div>
                ))}
              </div>

              {/* Days Grid */}
              <div className="grid grid-cols-7 gap-1">
                {days.map((day) => {
                  const dayExams = getExamsForDay(day);
                  const isCurrentMonth = isSameMonth(day, currentMonth);
                  return (
                    <div
                      key={day.toISOString()}
                      className={`min-h-[80px] p-1 rounded-md border text-xs ${
                        isCurrentMonth ? "bg-background" : "bg-muted/30"
                      } ${isSameDay(day, new Date()) ? "border-[#FF6B35]" : "border-transparent"}`}
                    >
                      <p
                        className={`text-center font-medium ${
                          isCurrentMonth ? "" : "text-muted-foreground"
                        }`}
                      >
                        {format(day, "d")}
                      </p>
                      <div className="space-y-0.5 mt-1">
                        {dayExams.slice(0, 3).map((exam) => (
                          <Link
                            key={exam.id}
                            href={`/job/${exam.slug}`}
                            className={`block px-1 py-0.5 rounded text-[10px] truncate text-white ${categoryColors[exam.category] || "bg-gray-500"}`}
                          >
                            {exam.title}
                          </Link>
                        ))}
                        {dayExams.length > 3 && (
                          <p className="text-[10px] text-muted-foreground text-center">
                            +{dayExams.length - 3} more
                          </p>
                        )}
                      </div>
                    </div>
                  );
                })}
              </div>

              {/* Legend */}
              <div className="flex flex-wrap gap-3 mt-4 pt-3 border-t text-xs">
                {["SSC", "Banking", "Railway", "Central", "State", "Police", "Teaching", "PSU"].map(
                  (label, i) => {
                    const keys = ["ssc", "banking", "railway", "central", "state", "police", "teaching", "psu"];
                    return (
                      <span key={label} className="flex items-center gap-1">
                        <span className={`w-3 h-3 rounded ${categoryColors[keys[i]]}`} />
                        {label}
                      </span>
                    );
                  }
                )}
              </div>
            </CardContent>
          </Card>
        ) : (
          /* List View */
          <div className="space-y-3">
            {filteredExams.length > 0 ? (
              filteredExams.map((exam) => (
                <Link key={exam.id} href={`/job/${exam.slug}`}>
                  <Card className="hover:shadow-md transition-shadow">
                    <CardContent className="p-4 flex items-center justify-between">
                      <div>
                        <div className="flex items-center gap-2 mb-1">
                          <Badge className={categoryColor(exam.category)}>
                            {categoryLabel(exam.category)}
                          </Badge>
                        </div>
                        <p className="font-medium">{exam.title}</p>
                      </div>
                      <div className="text-right text-sm">
                        <p className="font-semibold text-[#FF6B35]">
                          {formatDate(exam.exam_date)}
                        </p>
                        {exam.admit_card_date && (
                          <p className="text-xs text-muted-foreground">
                            Admit Card: {formatDate(exam.admit_card_date)}
                          </p>
                        )}
                      </div>
                    </CardContent>
                  </Card>
                </Link>
              ))
            ) : (
              <Card className="p-8 text-center">
                <p className="text-muted-foreground">No exams found for this filter.</p>
              </Card>
            )}
          </div>
        )}
      </div>
    </div>
  );
}
