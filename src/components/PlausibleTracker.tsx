"use client";

import { useEffect, Suspense } from "react";
import { usePathname, useSearchParams } from "next/navigation";

declare global {
  interface Window {
    plausible?: (
      event: string,
      options?: { props?: Record<string, string>; callback?: () => void }
    ) => void;
  }
}

function PlausibleTrackerInner() {
  const pathname = usePathname();
  const searchParams = useSearchParams();

  useEffect(() => {
    if (!window.plausible) return;

    const url = pathname + (searchParams.toString() ? `?${searchParams.toString()}` : "");

    window.plausible("pageview", {
      props: { path: url },
    });
  }, [pathname, searchParams]);

  return null;
}

export function PlausibleTracker() {
  return (
    <Suspense fallback={null}>
      <PlausibleTrackerInner />
    </Suspense>
  );
}
