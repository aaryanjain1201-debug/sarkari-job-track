// Simple in-memory analytics store for MVP
// Reset on server cold start — data is for real-time dashboard only

interface PageView {
  path: string;
  timestamp: string;
  referrer: string;
  userAgent: string;
}

interface AnalyticsStats {
  totalViews: number;
  uniquePaths: Set<string>;
  pageViews: Record<string, number>;
  referrers: Record<string, number>;
  hourlyViews: Record<string, number>;
  dailyViews: Record<string, number>;
}

const stats: AnalyticsStats = {
  totalViews: 0,
  uniquePaths: new Set(),
  pageViews: {},
  referrers: {},
  hourlyViews: {},
  dailyViews: {},
};

export function trackPageView(path: string, referrer: string, userAgent: string): void {
  const now = new Date();
  const hourKey = `${now.getFullYear()}-${now.getMonth() + 1}-${now.getDate()}-${now.getHours()}`;
  const dayKey = `${now.getFullYear()}-${now.getMonth() + 1}-${now.getDate()}`;

  stats.totalViews++;
  stats.uniquePaths.add(path);
  stats.pageViews[path] = (stats.pageViews[path] || 0) + 1;
  stats.hourlyViews[hourKey] = (stats.hourlyViews[hourKey] || 0) + 1;
  stats.dailyViews[dayKey] = (stats.dailyViews[dayKey] || 0) + 1;

  if (referrer) {
    const domain = extractDomain(referrer);
    if (domain) {
      stats.referrers[domain] = (stats.referrers[domain] || 0) + 1;
    }
  }
}

export function getAnalytics() {
  return {
    totalViews: stats.totalViews,
    uniquePaths: stats.uniquePaths.size,
    topPages: Object.entries(stats.pageViews)
      .sort(([, a], [, b]) => b - a)
      .slice(0, 20)
      .map(([path, views]) => ({ path, views })),
    topReferrers: Object.entries(stats.referrers)
      .sort(([, a], [, b]) => b - a)
      .slice(0, 10)
      .map(([source, views]) => ({ source, views })),
    hourlyViews: Object.entries(stats.hourlyViews)
      .sort(([a], [b]) => a.localeCompare(b))
      .slice(-24)
      .map(([hour, views]) => ({ hour, views })),
    dailyViews: Object.entries(stats.dailyViews)
      .sort(([a], [b]) => a.localeCompare(b))
      .slice(-30)
      .map(([day, views]) => ({ day, views })),
  };
}

export function resetAnalytics(): void {
  stats.totalViews = 0;
  stats.uniquePaths.clear();
  stats.pageViews = {};
  stats.referrers = {};
  stats.hourlyViews = {};
  stats.dailyViews = {};
}

function extractDomain(url: string): string | null {
  try {
    const u = new URL(url);
    return u.hostname;
  } catch {
    return null;
  }
}
