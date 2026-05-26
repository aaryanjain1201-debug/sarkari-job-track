"use client";

import { useRouter, useSearchParams, usePathname } from "next/navigation";
import { cn } from "@/lib/utils";
import { X } from "lucide-react";

const categories = [
  { value: "", label: "All" },
  { value: "central", label: "Central Govt" },
  { value: "state", label: "State Govt" },
  { value: "railway", label: "Railway" },
  { value: "banking", label: "Banking" },
  { value: "ssc", label: "SSC" },
  { value: "police", label: "Police/Defence" },
  { value: "teaching", label: "Teaching" },
  { value: "psu", label: "PSU" },
];

export function FilterBar() {
  const router = useRouter();
  const pathname = usePathname();
  const searchParams = useSearchParams();
  const activeCategory = searchParams.get("category") || "";
  const activeQualification = searchParams.get("qualification") || "";

  const setFilter = (key: string, value: string) => {
    const params = new URLSearchParams(searchParams.toString());
    if (value) {
      params.set(key, value);
    } else {
      params.delete(key);
    }
    router.push(`${pathname}?${params.toString()}`);
  };

  return (
    <div className="space-y-3">
      <div className="flex gap-2 overflow-x-auto scrollbar-hide py-1">
        {categories.map((cat) => (
          <button
            key={cat.value}
            onClick={() => setFilter("category", cat.value)}
            className={activeCategory === cat.value ? "filter-chip-active" : "filter-chip"}
          >
            {cat.label}
          </button>
        ))}
      </div>

      {(activeCategory || activeQualification) && (
        <button
          onClick={() => {
            router.push(pathname);
          }}
          className="flex items-center gap-1 text-xs text-[#FF6B35] hover:underline"
        >
          <X className="h-3 w-3" /> Clear all filters
        </button>
      )}
    </div>
  );
}
