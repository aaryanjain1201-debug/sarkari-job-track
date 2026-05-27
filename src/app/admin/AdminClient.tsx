"use client";

import { useState, useEffect, useCallback } from "react";
import { Card, CardContent } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import { Badge } from "@/components/ui/badge";
import { Job } from "@/types/job";
import { formatDate } from "@/lib/utils";

import {
  Plus,
  LogIn,
  LogOut,
  Edit3,
  Trash2,
  Loader2,
  Upload,
  FileText,
  Shield,
  Search,
  RefreshCw,
  Sparkles,
  Link,
} from "lucide-react";
import { createSlug } from "@/lib/utils";

const ADMIN_SECRET = process.env.NEXT_PUBLIC_ADMIN_SECRET || "";
if (!ADMIN_SECRET) {
  console.warn("NEXT_PUBLIC_ADMIN_SECRET not set. Admin panel requires this env var.");
}

const defaultForm = {
  title: "",
  department: "",
  category: "" as Job["category"],
  state: "",
  total_vacancies: 0,
  qualification: "graduate" as Job["qualification"],
  age_min: 18,
  age_max: 30,
  pay_scale: "",
  application_fee: "",
  notification_date: "",
  apply_start_date: "",
  apply_end_date: "",
  exam_date: "",
  result_date: "",
  admit_card_date: "",
  official_website: "",
  apply_link: "",
  notification_pdf: "",
  description: "",
  eligibility_details: "",
  how_to_apply: "",
  is_active: true,
  is_featured: false,
};

export function AdminClient() {
  const [isAuthenticated, setIsAuthenticated] = useState(false);
  const [password, setPassword] = useState("");
  const [jobs, setJobs] = useState<Job[]>([]);
  const [loading, setLoading] = useState(false);
  const [editingJob, setEditingJob] = useState<Partial<Job> | null>(null);
  const [showForm, setShowForm] = useState(false);
  const [searchTerm, setSearchTerm] = useState("");

  const authenticate = () => {
    if (password === ADMIN_SECRET) {
      setIsAuthenticated(true);
      fetchJobs();
    } else {
      alert("Invalid password");
    }
  };

  const fetchJobs = useCallback(async () => {
    setLoading(true);
    try {
      const res = await fetch("/api/admin/jobs", {
        headers: { Authorization: `Bearer ${ADMIN_SECRET}` },
      });
      const data = await res.json();
      setJobs(data.jobs || []);
    } catch {
      console.error("Failed to fetch jobs");
    } finally {
      setLoading(false);
    }
  }, []);

  const handleSave = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!editingJob) return;

    setLoading(true);
    try {
      const payload = {
        ...editingJob,
        slug: editingJob.slug || createSlug(editingJob.title || ""),
      };

      const res = await fetch("/api/admin/jobs", {
        method: editingJob.id ? "PUT" : "POST",
        headers: {
          "Content-Type": "application/json",
          Authorization: `Bearer ${ADMIN_SECRET}`,
        },
        body: JSON.stringify(payload),
      });

      if (res.ok) {
        setShowForm(false);
        setEditingJob(null);
        fetchJobs();
      } else {
        const err = await res.json();
        alert(err.error || "Failed to save");
      }
    } catch {
      alert("Failed to save job");
    } finally {
      setLoading(false);
    }
  };

  const handleDelete = async (id: string) => {
    if (!confirm("Delete this job?")) return;

    try {
      const res = await fetch(`/api/admin/jobs?id=${id}`, {
        method: "DELETE",
        headers: { Authorization: `Bearer ${ADMIN_SECRET}` },
      });
      if (res.ok) {
        fetchJobs();
      }
    } catch {
      alert("Failed to delete");
    }
  };

  const handleCSVImport = async (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;

    const text = await file.text();
    const lines = text.split("\n").filter(Boolean);
    const headers = lines[0].split(",").map((h) => h.trim());

    for (let i = 1; i < lines.length; i++) {
      const values = lines[i].split(",").map((v) => v.trim());
      const job: Record<string, string> = {};
      headers.forEach((h, idx) => {
        job[h] = values[idx] || "";
      });

      await fetch("/api/admin/jobs", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
          Authorization: `Bearer ${ADMIN_SECRET}`,
        },
        body: JSON.stringify({
          title: job.title,
          department: job.department,
          category: job.category || "other",
          total_vacancies: parseInt(job.total_vacancies) || 0,
          qualification: job.qualification || "graduate",
          age_min: parseInt(job.age_min) || 18,
          age_max: parseInt(job.age_max) || 30,
          pay_scale: job.pay_scale,
          application_fee: job.application_fee,
          notification_date: job.notification_date,
          apply_start_date: job.apply_start_date,
          apply_end_date: job.apply_end_date,
          description: job.description,
          apply_link: job.apply_link,
          official_website: job.official_website,
          is_active: true,
          is_featured: false,
        }),
      });
    }

    fetchJobs();
    alert("CSV imported!");
  };

  const editJob = (job: Job) => {
    setEditingJob(job);
    setShowForm(true);
  };

  const createNew = () => {
    setEditingJob(defaultForm as unknown as Partial<Job>);
    setShowForm(true);
  };

  if (!isAuthenticated) {
    return (
      <div className="container mx-auto px-4 py-16">
        <div className="max-w-sm mx-auto">
          <Card className="p-6">
            <div className="text-center mb-6">
              <Shield className="h-10 w-10 text-[#FF6B35] mx-auto mb-2" />
              <h1 className="text-xl font-bold">Admin Login</h1>
            </div>
            <div className="space-y-3">
              <Input
                type="password"
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                placeholder="Enter admin password"
                onKeyDown={(e) => e.key === "Enter" && authenticate()}
              />
              <Button
                className="w-full bg-[#FF6B35] hover:bg-[#e55a2b]"
                onClick={authenticate}
              >
                <LogIn className="h-4 w-4 mr-2" /> Login
              </Button>
            </div>
          </Card>
        </div>
      </div>
    );
  }

  const filtered = jobs.filter(
    (j) =>
      j.title.toLowerCase().includes(searchTerm.toLowerCase()) ||
      j.department.toLowerCase().includes(searchTerm.toLowerCase())
  );

  return (
    <div className="container mx-auto px-4 py-8">
      <div className="max-w-6xl mx-auto">
        <div className="flex items-center justify-between mb-6">
          <div>
            <h1 className="text-2xl font-bold">Admin Panel</h1>
            <p className="text-sm text-muted-foreground">
              Manage job listings ({jobs.length} total)
            </p>
          </div>
          <div className="flex items-center gap-2 flex-wrap justify-end">
            <Button variant="outline" size="sm" className="min-h-[44px]" onClick={() => window.location.href="/admin/analytics"}>
              <FileText className="h-4 w-4 mr-1" /> Analytics
            </Button>
            <Button
              variant="outline"
              size="sm"
              onClick={() => document.getElementById("csv-input")?.click()}
              className="min-h-[44px]"
            >
              <Upload className="h-4 w-4 mr-1" /> Import CSV
            </Button>
            <input
              id="csv-input"
              type="file"
              accept=".csv"
              className="hidden"
              onChange={handleCSVImport}
            />
            <Button
              size="sm"
              className="bg-[#FF6B35] hover:bg-[#e55a2b] text-white min-h-[44px]"
              onClick={createNew}
            >
              <Plus className="h-4 w-4 mr-1" /> Add Job
            </Button>
            <ScrapeButton />
            <Button
              variant="ghost"
              size="sm"
              onClick={() => setIsAuthenticated(false)}
              className="min-h-[44px]"
            >
              <LogOut className="h-4 w-4" />
            </Button>
          </div>
        </div>

        {/* Search */}
        <Input
          value={searchTerm}
          onChange={(e) => setSearchTerm(e.target.value)}
          placeholder="Search jobs..."
          className="mb-6"
        />

        {/* Form Modal */}
        {showForm && editingJob && (
          <Card className="mb-6">
            <CardContent className="p-6">
              <h2 className="text-lg font-semibold mb-4">
                {editingJob.id ? "Edit Job" : "Add New Job"}
              </h2>

              {/* AI Fetch from URL */}
              {!editingJob.id && (
                <div className="mb-6 p-4 rounded-lg border border-[#FF6B35]/20 bg-[#FF6B35]/5">
                  <div className="flex items-center gap-2 mb-2">
                    <Sparkles className="h-4 w-4 text-[#FF6B35]" />
                    <span className="text-sm font-semibold">AI — Job URL se fetch karein</span>
                  </div>
                  <p className="text-xs text-muted-foreground mb-3">
                    Kisi bhi sarkari job notification ka link daalein. Hum automatically title, department, category, dates nikaal kar form bhar denge.
                  </p>
                  <div className="flex gap-2">
                    <div className="relative flex-1">
                      <Link className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-muted-foreground" />
                      <Input
                        id="url-fetch-input"
                        placeholder="https://sarkariresult.com/..."
                        className="pl-10"
                        onKeyDown={(e) => {
                          if (e.key === "Enter") {
                            e.preventDefault();
                            document.getElementById("url-fetch-btn")?.click();
                          }
                        }}
                      />
                    </div>
                    <Button
                      id="url-fetch-btn"
                      type="button"
                      className="bg-[#FF6B35] hover:bg-[#e55a2b] text-white shrink-0"
                      onClick={async () => {
                        const input = document.getElementById("url-fetch-input") as HTMLInputElement;
                        const url = input?.value?.trim();
                        if (!url) return;

                        const btn = document.getElementById("url-fetch-btn") as HTMLButtonElement;
                        btn.disabled = true;
                        btn.innerHTML = '<span class="animate-spin inline-block h-4 w-4 border-2 border-white border-t-transparent rounded-full"></span>';

                        try {
                          const res = await fetch("/api/admin/scrape-url", {
                            method: "POST",
                            headers: { "Content-Type": "application/json" },
                            body: JSON.stringify({ url, password: ADMIN_SECRET }),
                          });
                          const data = await res.json();
                          if (data.success && data.job) {
                            setEditingJob((prev) => ({
                              ...prev,
                              ...data.job,
                              total_vacancies: data.job.total_vacancies || 0,
                              board: data.job.department,
                              description: data.job.description || "",
                              is_active: true,
                              is_featured: false,
                            }));
                            input.value = "";
                          } else {
                            alert(data.error || "Failed to fetch job details");
                          }
                        } catch {
                          alert("Failed to fetch. Check the URL and try again.");
                        } finally {
                          btn.disabled = false;
                          btn.textContent = "Fetch Details";
                        }
                      }}
                    >
                      Fetch Details
                    </Button>
                  </div>
                </div>
              )}

              <form onSubmit={handleSave} className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
                <div className="space-y-1">
                  <label className="text-xs font-medium">Title *</label>
                  <Input
                    value={editingJob.title || ""}
                    onChange={(e) =>
                      setEditingJob({ ...editingJob, title: e.target.value })
                    }
                    required
                  />
                </div>
                <div className="space-y-1">
                  <label className="text-xs font-medium">Department *</label>
                  <Input
                    value={editingJob.department || ""}
                    onChange={(e) =>
                      setEditingJob({ ...editingJob, department: e.target.value })
                    }
                    required
                  />
                </div>
                <div className="space-y-1">
                  <label className="text-xs font-medium">Category</label>
                  <Select
                    value={editingJob.category || "other"}
                    onValueChange={(v: Job["category"]) =>
                      setEditingJob({ ...editingJob, category: v })
                    }
                  >
                    <SelectTrigger>
                      <SelectValue />
                    </SelectTrigger>
                    <SelectContent>
                      {["central", "state", "railway", "banking", "ssc", "police", "teaching", "psu", "other"].map(
                        (c) => (
                          <SelectItem key={c} value={c}>
                            {c.charAt(0).toUpperCase() + c.slice(1)}
                          </SelectItem>
                        )
                      )}
                    </SelectContent>
                  </Select>
                </div>
                <div className="space-y-1">
                  <label className="text-xs font-medium">State (optional)</label>
                  <Input
                    value={editingJob.state || ""}
                    onChange={(e) =>
                      setEditingJob({ ...editingJob, state: e.target.value || null })
                    }
                  />
                </div>
                <div className="space-y-1">
                  <label className="text-xs font-medium">Total Vacancies</label>
                  <Input
                    type="number"
                    value={editingJob.total_vacancies || 0}
                    onChange={(e) =>
                      setEditingJob({ ...editingJob, total_vacancies: parseInt(e.target.value) || 0 })
                    }
                  />
                </div>
                <div className="space-y-1">
                  <label className="text-xs font-medium">Qualification</label>
                  <Select
                    value={editingJob.qualification || "graduate"}
                    onValueChange={(v: Job["qualification"]) =>
                      setEditingJob({ ...editingJob, qualification: v })
                    }
                  >
                    <SelectTrigger>
                      <SelectValue />
                    </SelectTrigger>
                    <SelectContent>
                      {["10th", "12th", "graduate", "postgraduate", "any"].map((q) => (
                        <SelectItem key={q} value={q}>
                          {q}
                        </SelectItem>
                      ))}
                    </SelectContent>
                  </Select>
                </div>
                <div className="space-y-1">
                  <label className="text-xs font-medium">Min Age</label>
                  <Input
                    type="number"
                    value={editingJob.age_min || 18}
                    onChange={(e) =>
                      setEditingJob({ ...editingJob, age_min: parseInt(e.target.value) || 0 })
                    }
                  />
                </div>
                <div className="space-y-1">
                  <label className="text-xs font-medium">Max Age</label>
                  <Input
                    type="number"
                    value={editingJob.age_max || 30}
                    onChange={(e) =>
                      setEditingJob({ ...editingJob, age_max: parseInt(e.target.value) || 0 })
                    }
                  />
                </div>
                <div className="space-y-1">
                  <label className="text-xs font-medium">Pay Scale</label>
                  <Input
                    value={editingJob.pay_scale || ""}
                    onChange={(e) =>
                      setEditingJob({ ...editingJob, pay_scale: e.target.value })
                    }
                  />
                </div>
                <div className="space-y-1">
                  <label className="text-xs font-medium">Application Fee</label>
                  <Input
                    value={editingJob.application_fee || ""}
                    onChange={(e) =>
                      setEditingJob({ ...editingJob, application_fee: e.target.value })
                    }
                  />
                </div>
                <div className="space-y-1">
                  <label className="text-xs font-medium">Notification Date</label>
                  <Input
                    type="date"
                    value={editingJob.notification_date || ""}
                    onChange={(e) =>
                      setEditingJob({ ...editingJob, notification_date: e.target.value })
                    }
                  />
                </div>
                <div className="space-y-1">
                  <label className="text-xs font-medium">Apply Start</label>
                  <Input
                    type="date"
                    value={editingJob.apply_start_date || ""}
                    onChange={(e) =>
                      setEditingJob({ ...editingJob, apply_start_date: e.target.value })
                    }
                  />
                </div>
                <div className="space-y-1">
                  <label className="text-xs font-medium">Apply End *</label>
                  <Input
                    type="date"
                    value={editingJob.apply_end_date || ""}
                    onChange={(e) =>
                      setEditingJob({ ...editingJob, apply_end_date: e.target.value })
                    }
                    required
                  />
                </div>
                <div className="space-y-1">
                  <label className="text-xs font-medium">Exam Date</label>
                  <Input
                    type="date"
                    value={editingJob.exam_date || ""}
                    onChange={(e) =>
                      setEditingJob({ ...editingJob, exam_date: e.target.value || null })
                    }
                  />
                </div>
                <div className="space-y-1">
                  <label className="text-xs font-medium">Result Date</label>
                  <Input
                    type="date"
                    value={editingJob.result_date || ""}
                    onChange={(e) =>
                      setEditingJob({ ...editingJob, result_date: e.target.value || null })
                    }
                  />
                </div>
                <div className="space-y-1">
                  <label className="text-xs font-medium">Apply Link *</label>
                  <Input
                    value={editingJob.apply_link || ""}
                    onChange={(e) =>
                      setEditingJob({ ...editingJob, apply_link: e.target.value })
                    }
                    required
                  />
                </div>
                <div className="space-y-1">
                  <label className="text-xs font-medium">Official Website</label>
                  <Input
                    value={editingJob.official_website || ""}
                    onChange={(e) =>
                      setEditingJob({ ...editingJob, official_website: e.target.value })
                    }
                  />
                </div>
                <div className="space-y-1">
                  <label className="text-xs font-medium">Notification PDF URL</label>
                  <Input
                    value={editingJob.notification_pdf || ""}
                    onChange={(e) =>
                      setEditingJob({ ...editingJob, notification_pdf: e.target.value || null })
                    }
                  />
                </div>
                <div className="md:col-span-3 space-y-1">
                  <label className="text-xs font-medium">Description</label>
                  <Textarea
                    value={editingJob.description || ""}
                    onChange={(e) =>
                      setEditingJob({ ...editingJob, description: e.target.value })
                    }
                    rows={3}
                  />
                </div>
                <div className="md:col-span-3 space-y-1">
                  <label className="text-xs font-medium">Eligibility Details</label>
                  <Textarea
                    value={editingJob.eligibility_details || ""}
                    onChange={(e) =>
                      setEditingJob({ ...editingJob, eligibility_details: e.target.value })
                    }
                    rows={3}
                  />
                </div>
                <div className="md:col-span-3 space-y-1">
                  <label className="text-xs font-medium">How to Apply</label>
                  <Textarea
                    value={editingJob.how_to_apply || ""}
                    onChange={(e) =>
                      setEditingJob({ ...editingJob, how_to_apply: e.target.value })
                    }
                    rows={3}
                  />
                </div>
                <div className="flex items-center gap-4">
                  <label className="flex items-center gap-2 text-sm">
                    <input
                      type="checkbox"
                      checked={editingJob.is_active ?? true}
                      onChange={(e) =>
                        setEditingJob({ ...editingJob, is_active: e.target.checked })
                      }
                    />
                    Active
                  </label>
                  <label className="flex items-center gap-2 text-sm">
                    <input
                      type="checkbox"
                      checked={editingJob.is_featured ?? false}
                      onChange={(e) =>
                        setEditingJob({ ...editingJob, is_featured: e.target.checked })
                      }
                    />
                    Featured
                  </label>
                </div>
                <div className="md:col-span-3 flex gap-2 justify-end">
                  <Button
                    type="button"
                    variant="outline"
                    onClick={() => {
                      setShowForm(false);
                      setEditingJob(null);
                    }}
                  >
                    Cancel
                  </Button>
                  <Button
                    type="submit"
                    className="bg-[#FF6B35] hover:bg-[#e55a2b] text-white"
                    disabled={loading}
                  >
                    {loading ? (
                      <Loader2 className="h-4 w-4 animate-spin" />
                    ) : editingJob.id ? (
                      "Update Job"
                    ) : (
                      "Create Job"
                    )}
                  </Button>
                </div>
              </form>
            </CardContent>
          </Card>
        )}

        {/* Job List */}
        {loading && !showForm ? (
          <div className="text-center py-12">
            <Loader2 className="h-8 w-8 animate-spin mx-auto text-[#FF6B35]" />
          </div>
        ) : (
          <div className="space-y-2">
            {filtered.map((job) => (
              <Card key={job.id}>
                <CardContent className="p-4 flex items-center justify-between">
                  <div className="flex-1 min-w-0">
                    <div className="flex items-center gap-2 mb-1">
                      <Badge
                        variant={job.is_active ? "default" : "secondary"}
                        className={job.is_active ? "bg-green-500" : ""}
                      >
                        {job.is_active ? "Active" : "Inactive"}
                      </Badge>
                      {job.is_featured && (
                        <Badge className="bg-[#FF6B35]">Featured</Badge>
                      )}
                    </div>
                    <p className="font-medium truncate">{job.title}</p>
                    <p className="text-xs text-muted-foreground">
                      {job.department} • {job.total_vacancies} vacancies • Created{" "}
                      {formatDate(job.created_at)}
                    </p>
                  </div>
                  <div className="flex items-center gap-1 shrink-0 ml-4">
                    <Button
                      variant="ghost"
                      size="icon"
                      onClick={() => editJob(job)}
                      className="min-h-[44px] min-w-[44px]"
                    >
                      <Edit3 className="h-4 w-4" />
                    </Button>
                    <Button
                      variant="ghost"
                      size="icon"
                      className="text-red-500 hover:text-red-700 min-h-[44px] min-w-[44px]"
                      onClick={() => handleDelete(job.id)}
                    >
                      <Trash2 className="h-4 w-4" />
                    </Button>
                  </div>
                </CardContent>
              </Card>
            ))}
            {filtered.length === 0 && (
              <Card className="p-8 text-center">
                <FileText className="h-8 w-8 mx-auto text-muted-foreground mb-2" />
                <p className="text-muted-foreground">No jobs found</p>
              </Card>
            )}
          </div>
        )}
      </div>
    </div>
  );
}

function ScrapeButton() {
  const [scraping, setScraping] = useState(false);
  const [result, setResult] = useState("");
  const [showResult, setShowResult] = useState(false);

  useEffect(() => {
    if (result) setShowResult(true);
  }, [result]);

  const doScrape = async () => {
    setScraping(true);
    setResult("");
    try {
      const res = await fetch("/api/scrape/manual", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ password: ADMIN_SECRET }),
      });
      const data = await res.json();
      setResult(data.message || data.error || "Done!");
    } catch {
      setResult("Scraping failed. Check console.");
    } finally {
      setScraping(false);
    }
  };

  return (
    <>
      <Button
        size="sm"
        variant="outline"
        onClick={doScrape}
        disabled={scraping}
        className="border-orange-500 text-orange-600 hover:bg-orange-50"
      >
        <RefreshCw className={`h-4 w-4 mr-1 ${scraping ? "animate-spin" : ""}`} />
        {scraping ? "Scraping..." : "Scrape Now"}
      </Button>
      {showResult && (
        <div className="fixed bottom-4 right-4 left-4 sm:left-auto z-50">
          <Card className="p-3 text-sm shadow-lg border-green-500 bg-white dark:bg-gray-800 max-w-sm">
            <p className="text-green-700 dark:text-green-400">{result}</p>
            <Button variant="ghost" size="sm" className="mt-1" onClick={() => setShowResult(false)}>
              Close
            </Button>
          </Card>
        </div>
      )}
    </>
  );
}
