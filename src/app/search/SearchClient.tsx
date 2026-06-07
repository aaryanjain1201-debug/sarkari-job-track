"use client";

import { useState, useCallback, useEffect, useRef } from "react";
import { useRouter } from "next/navigation";
import Link from "next/link";
import { JobCard } from "@/components/JobCard";
import { Card } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { Job } from "@/types/job";
import { categoryLabel, qualificationLabel } from "@/lib/utils";
import { 
  Search, 
  SlidersHorizontal, 
  Loader2, 
  X,
} from "lucide-react";
import { trackSearch, trackFilterUse } from "@/lib/analytics-events";

interface Props {
  initialJobs: Job[];
  query: string;
  states: string[];
}

export function SearchClient({ initialJobs, query, states }: Props) {
  const router = useRouter();
  const [searchText, setSearchText] = useState(query);
  const [activeSearch, setActiveSearch] = useState(query); // delayed
  const [showFilters, setShowFilters] = useState(false);
  const [filters, setFilters] = useState({
    category: "",
    qualification: "",
    state: "",
  });
  const [jobs, setJobs] = useState(initialJobs);
  const [isSearching, setIsSearching] = useState(false);
  const [suggestions, setSuggestions] = useState<string[]>([]);
  const inputRef = useRef<HTMLInputElement>(null);

  // Debounce search text
  useEffect(() => {
    const timer = setTimeout(() => {
      setActiveSearch(searchText.trim());
    }, 300);
    return () => clearTimeout(timer);
  }, [searchText]);

  // Client-side search when activeSearch changes
  useEffect(() => {
    if (!activeSearch && !filters.category && !filters.qualification && !filters.state) {
      setJobs(initialJobs);
      setSuggestions([]);
      return;
    }

    setIsSearching(true);
    
    // Build query params
    const params = new URLSearchParams();
    if (activeSearch) params.set("q", activeSearch);
    if (filters.category) params.set("category", filters.category);
    if (filters.qualification) params.set("qualification", filters.qualification);
    if (filters.state) params.set("state", filters.state);

    // Fetch filtered results from API
    fetch(`/api/jobs?${params.toString()}`)
      .then(res => res.json())
      .then(data => {
        setJobs(data.jobs || []);
        // Show suggestions based on search
        if (activeSearch.length >= 2) {
          const q = activeSearch.toLowerCase();
          const unique = new Set<string>();
          initialJobs.forEach(job => {
            if (job.title.toLowerCase().includes(q)) unique.add(job.title);
            if (job.department.toLowerCase().includes(q)) unique.add(job.department);
          });
          setSuggestions(Array.from(unique).slice(0, 5));
        } else {
          setSuggestions([]);
        }
      })
      .catch(() => setJobs(initialJobs))
      .finally(() => setIsSearching(false));
  }, [activeSearch, filters, initialJobs]);

  const handleSearch = useCallback((e: React.FormEvent) => {
    e.preventDefault();
    setActiveSearch(searchText.trim());
    if (searchText.trim()) {
      trackSearch(searchText.trim(), jobs.length);
    }
  }, [searchText, jobs.length]);

  const applyFilters = () => {
    setActiveSearch(prev => prev + " "); // trigger re-search with filters
  };

  const clearAll = () => {
    setSearchText("");
    setActiveSearch("");
    setFilters({ category: "", qualification: "", state: "" });
    setJobs(initialJobs);
  };

  const hasFilters = searchText || filters.category || filters.qualification || filters.state;

  // Quick filter buttons
  const quickFilters = [
    { label: "SSC", value: "ssc" },
    { label: "Banking", value: "banking" },
    { label: "Railway", value: "railway" },
    { label: "Police", value: "police" },
    { label: "UPSC", value: "central" },
    { label: "Teaching", value: "teaching" },
  ];

  return (
    <div className="container mx-auto px-4 py-8">
      <div className="max-w-6xl mx-auto">
        <h1 className="text-2xl font-bold mb-2">Search Sarkari Jobs — Sarkari Result & Sarkari Naukri 2026</h1>
        <p className="text-muted-foreground mb-6">
          Search across {initialJobs.length} sarkari naukri, sarkari result, and government job notifications
        </p>

        {/* Search Form */}
        <form onSubmit={handleSearch} className="relative mb-4">
          <Search className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-muted-foreground" />
          <Input
            ref={inputRef}
            value={searchText}
            onChange={(e) => setSearchText(e.target.value)}
            placeholder="Search by job title, department, keyword... (press Enter to search)"
            className="pl-10 pr-32 h-12 text-base"
          />
          <div className="absolute right-1 top-1/2 -translate-y-1/2 flex gap-1">
            {searchText && (
              <Button
                type="button"
                variant="ghost"
                size="sm"
                className="h-9 w-9 p-0"
                onClick={() => { setSearchText(""); setActiveSearch(""); }}
              >
                <X className="h-4 w-4" />
              </Button>
            )}
            <Button
              type="submit"
              className="bg-[#FF6B35] hover:bg-[#e55a2b] min-h-[44px]"
              disabled={isSearching}
            >
              {isSearching ? <Loader2 className="h-4 w-4 animate-spin" /> : "Search"}
            </Button>
          </div>
        </form>

        {/* Quick filters */}
        <div className="flex flex-wrap gap-2 mb-4">
          {quickFilters.map(f => (
            <button
              key={f.value}
              onClick={() => {
                setFilters(prev => ({
                  ...prev,
                  category: prev.category === f.value ? "" : f.value
                }));
                setActiveSearch(prev => prev + " "); // trigger search
                trackFilterUse("category", f.value);
              }}
              className={`px-3 py-1.5 rounded-full text-xs font-medium transition-colors border ${
                filters.category === f.value
                  ? "bg-[#FF6B35] text-white border-[#FF6B35]"
                  : "bg-[#112240] text-[#8892B0] border-[#233554] hover:border-[#FF6B35]/50 hover:text-[#FF6B35]"
              }`}
            >
              {f.label}
            </button>
          ))}
          {hasFilters && (
            <button
              onClick={clearAll}
              className="px-3 py-1.5 rounded-full text-xs font-medium text-red-400 border border-red-400/30 hover:bg-red-400/10 transition-colors"
            >
              Clear All
            </button>
          )}
        </div>

        {/* Suggestions */}
        {suggestions.length > 0 && (
          <div className="glass-card p-2 mb-4 space-y-1">
            <p className="text-xs text-muted-foreground px-2 mb-1">Did you mean:</p>
            {suggestions.map((s, i) => (
              <button
                key={i}
                onClick={() => { setSearchText(s); setActiveSearch(s); setSuggestions([]); }}
                className="block w-full text-left px-3 py-2 rounded-lg text-sm hover:bg-[#FF6B35]/10 text-[#FF6B35] transition-colors"
              >
                {s}
              </button>
            ))}
          </div>
        )}

        {/* Popular Searches */}
        <div className="mb-6">
          <p className="text-xs font-medium text-muted-foreground mb-2">Popular Searches:</p>
          <div className="flex flex-wrap gap-2">
            {[
              { label: "Sarkari Result", query: "sarkari result" },
              { label: "Sarkari Naukri", query: "sarkari naukri" },
              { label: "Sarkari Job", query: "sarkari job" },
              { label: "Government Jobs 2026", query: "government jobs 2026" },
              { label: "Sarkari Form Bharna", query: "sarkari form bharna" },
              { label: "SSC CGL 2026", query: "SSC CGL 2026" },
              { label: "Railway Jobs", query: "Railway jobs" },
              { label: "Banking Jobs", query: "Banking jobs" },
            ].map((pill) => (
              <Link
                key={pill.query}
                href={`/search?q=${encodeURIComponent(pill.query)}`}
                className="px-3 py-1.5 rounded-full text-xs font-medium bg-[#112240] text-[#FF6B35] border border-[#FF6B35]/30 hover:bg-[#FF6B35]/10 hover:border-[#FF6B35] transition-colors"
              >
                {pill.label}
              </Link>
            ))}
          </div>
        </div>

        {/* Advanced Filters */}
        <Button
          variant="outline"
          size="sm"
          onClick={() => setShowFilters(!showFilters)}
          className="mb-4 min-h-[44px]"
        >
          <SlidersHorizontal className="h-4 w-4 mr-1" />
          {showFilters ? "Hide Filters" : "Show Filters"}
        </Button>

        {showFilters && (
          <Card className="p-4 mb-6 glass-card">
            <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
              <div>
                <label className="text-xs font-medium mb-1 block">Category</label>
                <Select
                  value={filters.category}
                  onValueChange={(v) => { setFilters(f => ({ ...f, category: v })); setActiveSearch(prev => prev + " "); }}
                >
                  <SelectTrigger>
                    <SelectValue placeholder="All Categories" />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem value="">All</SelectItem>
                    {["central", "state", "railway", "banking", "ssc", "police", "teaching", "psu"].map(
                      (c) => (
                        <SelectItem key={c} value={c}>
                          {categoryLabel(c)}
                        </SelectItem>
                      )
                    )}
                  </SelectContent>
                </Select>
              </div>
              <div>
                <label className="text-xs font-medium mb-1 block">Qualification</label>
                <Select
                  value={filters.qualification}
                  onValueChange={(v) => { setFilters(f => ({ ...f, qualification: v })); setActiveSearch(prev => prev + " "); }}
                >
                  <SelectTrigger>
                    <SelectValue placeholder="Any Qualification" />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem value="">Any</SelectItem>
                    {["10th", "12th", "graduate", "postgraduate"].map((q) => (
                      <SelectItem key={q} value={q}>
                        {qualificationLabel(q)}
                      </SelectItem>
                    ))}
                  </SelectContent>
                </Select>
              </div>
              <div>
                <label className="text-xs font-medium mb-1 block">State</label>
                <Select
                  value={filters.state}
                  onValueChange={(v) => { setFilters(f => ({ ...f, state: v })); setActiveSearch(prev => prev + " "); }}
                >
                  <SelectTrigger>
                    <SelectValue placeholder="All India" />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem value="">All India</SelectItem>
                    {states.map((s) => (
                      <SelectItem key={s} value={s}>
                        {s}
                      </SelectItem>
                    ))}
                  </SelectContent>
                </Select>
              </div>
            </div>
            <Button
              size="sm"
              className="mt-3 bg-[#FF6B35] hover:bg-[#e55a2b] text-white min-h-[44px]"
              onClick={applyFilters}
            >
              Apply Filters
            </Button>
          </Card>
        )}

        {/* Results Count */}
        <p className="text-sm text-muted-foreground mb-4">
          {isSearching ? "Searching..." : `${jobs.length} result${jobs.length !== 1 ? "s" : ""} found`}
        </p>

        {/* Results Grid */}
        {jobs.length > 0 ? (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
            {jobs.map((job) => (
              <JobCard key={job.id} job={job} />
            ))}
          </div>
        ) : (
          <Card className="p-12 text-center glass-card">
            <h3 className="text-lg font-semibold mb-2">No jobs found</h3>
            <p className="text-sm text-muted-foreground mb-4">
              Try a different search term or clear filters.
            </p>
            <Button onClick={clearAll} variant="outline" size="sm">
              Clear All Filters
            </Button>
          </Card>
        )}
      </div>
    </div>
  );
}
