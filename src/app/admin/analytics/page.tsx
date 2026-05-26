"use client";

import { useEffect, useState } from "react";
import { Card } from "@/components/ui/card";
import { Eye, TrendingUp, Globe, Activity, RefreshCw } from "lucide-react";

interface AnalyticsData {
  totalViews: number;
  uniquePaths: number;
  topPages: { path: string; views: number }[];
  topReferrers: { source: string; views: number }[];
  hourlyViews: { hour: string; views: number }[];
}

export default function AnalyticsDashboard() {
  const [data, setData] = useState<AnalyticsData | null>(null);
  const [loading, setLoading] = useState(true);
  const [password, setPassword] = useState("");
  const [authed, setAuthed] = useState(false);

  useEffect(() => {
    fetchData();
  }, []);

  const fetchData = async () => {
    setLoading(true);
    try {
      const res = await fetch("/api/analytics");
      const d = await res.json();
      setData(d);
    } catch {
      setData(null);
    }
    setLoading(false);
  };

  if (!data) {
    return (
      <div className="min-h-screen pt-24 px-4">
        <div className="max-w-4xl mx-auto text-center">
          <h1 className="text-2xl font-bold mb-4">Analytics Dashboard</h1>
          <p className="text-muted-foreground">No data yet. Visit some pages first!</p>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen pt-24 pb-12 px-4">
      <div className="max-w-6xl mx-auto">
        <div className="flex items-center justify-between mb-8">
          <div>
            <h1 className="text-2xl font-bold">📊 Marketing Analytics</h1>
            <p className="text-sm text-muted-foreground">Real-time traffic dashboard</p>
          </div>
          <button
            onClick={fetchData}
            className="p-2 rounded-lg bg-[#112240] border border-[#233554] text-[#8892B0] hover:text-white hover:border-[#FF6B35] transition-colors"
          >
            <RefreshCw className={`w-4 h-4 ${loading ? "animate-spin" : ""}`} />
          </button>
        </div>

        {/* Stats Grid */}
        <div className="grid grid-cols-2 md:grid-cols-4 gap-4 mb-8">
          {[
            { icon: Eye, label: "Total Views", value: data.totalViews.toLocaleString(), color: "#FF6B35" },
            { icon: TrendingUp, label: "Unique Pages", value: data.uniquePaths.toLocaleString(), color: "#4ade80" },
            { icon: Globe, label: "Top Referrer", value: data.topReferrers[0]?.source || "Direct", color: "#60a5fa" },
            { icon: Activity, label: "Hourly Avg", value: (data.hourlyViews.length > 0 ? Math.round(data.hourlyViews.reduce((a, b) => a + b.views, 0) / data.hourlyViews.length) : 0).toLocaleString(), color: "#c084fc" },
          ].map((stat) => (
            <Card key={stat.label} className="p-4 bg-[#112240]/80 border-[#233554]/50">
              <div className="flex items-center gap-3">
                <stat.icon className="w-5 h-5" style={{ color: stat.color }} />
                <div>
                  <p className="text-2xl font-bold" style={{ color: stat.color }}>{stat.value}</p>
                  <p className="text-xs text-muted-foreground">{stat.label}</p>
                </div>
              </div>
            </Card>
          ))}
        </div>

        <div className="grid md:grid-cols-2 gap-6">
          {/* Top Pages */}
          <Card className="p-5 bg-[#112240]/80 border-[#233554]/50">
            <h2 className="text-sm font-bold mb-4 flex items-center gap-2">
              <TrendingUp className="w-4 h-4 text-[#FF6B35]" />
              Top Pages
            </h2>
            <div className="space-y-2">
              {data.topPages.slice(0, 10).map((page, i) => (
                <div key={page.path} className="flex items-center justify-between text-sm">
                  <span className="text-[#8892B0] truncate flex-1">
                    {i + 1}. {page.path || "/"}
                  </span>
                  <span className="text-[#FF6B35] font-semibold ml-2">{page.views}</span>
                </div>
              ))}
              {data.topPages.length === 0 && (
                <p className="text-xs text-[#5a6a7e]">No page views yet</p>
              )}
            </div>
          </Card>

          {/* Top Referrers */}
          <Card className="p-5 bg-[#112240]/80 border-[#233554]/50">
            <h2 className="text-sm font-bold mb-4 flex items-center gap-2">
              <Globe className="w-4 h-4 text-green-500" />
              Traffic Sources
            </h2>
            <div className="space-y-2">
              {data.topReferrers.map((ref, i) => (
                <div key={ref.source} className="flex items-center justify-between text-sm">
                  <span className="text-[#8892B0] flex-1">{i + 1}. {ref.source}</span>
                  <span className="text-green-500 font-semibold ml-2">{ref.views}</span>
                </div>
              ))}
              {data.topReferrers.length === 0 && (
                <p className="text-xs text-[#5a6a7e]">Direct traffic mostly</p>
              )}
            </div>
          </Card>
        </div>

        {/* Hourly Views Chart (simple text bars) */}
        {data.hourlyViews.length > 0 && (
          <Card className="p-5 mt-6 bg-[#112240]/80 border-[#233554]/50">
            <h2 className="text-sm font-bold mb-4 flex items-center gap-2">
              <Activity className="w-4 h-4 text-[#c084fc]" />
              Hourly Views (Last 24h)
            </h2>
            <div className="space-y-1">
              {data.hourlyViews.slice(-12).map((h) => {
                const maxViews = Math.max(...data.hourlyViews.map((x) => x.views), 1);
                const width = (h.views / maxViews) * 100;
                return (
                  <div key={h.hour} className="flex items-center gap-2 text-xs">
                    <span className="w-16 text-[#5a6a7e] shrink-0">{h.hour.slice(-2)}:00</span>
                    <div className="flex-1 h-4 bg-[#0A1628] rounded-full overflow-hidden">
                      <div
                        className="h-full bg-gradient-to-r from-[#FF6B35]/60 to-[#FF6B35] rounded-full transition-all duration-300"
                        style={{ width: `${width}%` }}
                      />
                    </div>
                    <span className="w-8 text-right text-[#FF6B35] font-semibold">{h.views}</span>
                  </div>
                );
              })}
            </div>
          </Card>
        )}

        {/* Marketing Tips */}
        <Card className="p-5 mt-6 bg-gradient-to-r from-[#0A1628] to-[#112240] border-[#233554]/50">
          <h2 className="text-sm font-bold mb-3">🚀 Growth Tips</h2>
          <div className="grid sm:grid-cols-3 gap-4 text-xs text-[#8892B0]">
            <div className="p-3 bg-[#0A1628]/50 rounded-lg">
              <strong className="text-[#FF6B35] block mb-1">📧 Email Marketing</strong>
              Add BREVO_API_KEY to env vars to send 300 free emails/day
            </div>
            <div className="p-3 bg-[#0A1628]/50 rounded-lg">
              <strong className="text-[#FF6B35] block mb-1">🐦 Twitter/X</strong>
              Add TWITTER_BEARER_TOKEN to auto-post jobs to Twitter
            </div>
            <div className="p-3 bg-[#0A1628]/50 rounded-lg">
              <strong className="text-[#FF6B35] block mb-1">📘 Facebook</strong>
              Add FACEBOOK_PAGE_TOKEN + FACEBOOK_PAGE_ID for Facebook posts
            </div>
          </div>
        </Card>
      </div>
    </div>
  );
}
