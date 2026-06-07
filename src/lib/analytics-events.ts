declare global {
  interface Window {
    plausible?: (
      event: string,
      options?: { props?: Record<string, string>; callback?: () => void }
    ) => void;
  }
}

function track(event: string, props?: Record<string, string>) {
  if (typeof window !== "undefined" && window.plausible) {
    window.plausible(event, { props });
  }
}

export function trackJobView(slug: string, category: string, title?: string) {
  track("Job View", {
    slug,
    category: category || "unknown",
    title: title || slug,
  });
}

export function trackJobApply(slug: string, category: string) {
  track("Job Apply", {
    slug,
    category: category || "unknown",
  });
}

export function trackSubscribe(source: string) {
  track("Subscribe", {
    source: source || "unknown",
  });
}

export function trackSearch(query: string, results: number) {
  track("Search", {
    query: query || "empty",
    results: String(results),
  });
}

export function trackAdClick(slot: string) {
  track("Ad Click", {
    slot: slot || "unknown",
  });
}

export function trackTelegramJoin() {
  track("Telegram Join");
}

export function trackPremiumView() {
  track("Premium View");
}

export function trackPageShare(platform: string, slug: string) {
  track("Page Share", {
    platform,
    slug,
  });
}

export function trackFilterUse(filter: string, value: string) {
  track("Filter Use", {
    filter,
    value,
  });
}
