"use client";

import { useState } from "react";
import { X, ExternalLink } from "lucide-react";

/*
  Sticky Bottom Ad Banner — Always visible on mobile after scrolling
  Promotes Telegram + Affiliate products
  FREE — Uses self-serve ads and affiliate links only
*/

const stickyAds = [
  {
    id: "telegram-sticky",
    title: "Join Telegram for Free Job Alerts 🚀",
    description: "Daily 6 AM & PM. Never miss a Sarkari Naukri again!",
    link: "https://t.me/+z8uVLsN-ipliOTY1",
    cta: "Join Now",
    color: "bg-blue-500",
  },
  {
    id: "testbook-sticky",
    title: "16000+ Mock Tests — Free Trial 🎯",
    description: "Bank, SSC, Railway exams ke liye banao ab!",
    link: "https://testbook.com/pass",
    cta: "Try Free",
    color: "bg-[#FF6B35]",
  },
  {
    id: "amazon-sticky",
    title: "Best Exam Prep Books on Amazon 📚",
    description: "50% discount. Free delivery. Buy now!",
    link: "https://www.amazon.in?tag=sarkarijobs-21",
    cta: "Buy Now",
    color: "bg-amber-500",
  },
];

export function StickyAdBanner() {
  const [dismissed, setDismissed] = useState(false);
  const [currentIndex, setCurrentIndex] = useState(0);

  if (dismissed) {
    // Show a small tab to reopen
    return (
      <button
        onClick={() => setDismissed(false)}
        className="fixed bottom-2 right-2 z-50 bg-[#FF6B35] text-white text-xs px-3 py-1.5 rounded-full shadow-lg hover:bg-[#e55a2b] transition-colors"
      >
        🚀 Offers
      </button>
    );
  }

  const ad = stickyAds[currentIndex];

  return (
    <div className="fixed bottom-0 left-0 right-0 z-50 bg-[#0A1628]/95 backdrop-blur-lg border-t border-[#233554] shadow-lg">
      <div className="max-w-7xl mx-auto px-4 py-2 flex items-center justify-between gap-3">
        <div className="flex items-center gap-3 flex-1 min-w-0">
          <div className={`w-2 h-2 rounded-full ${ad.color} animate-pulse flex-shrink-0`} />
          <div className="min-w-0 flex-1">
            <p className="text-xs font-semibold text-white truncate">{ad.title}</p>
            <p className="text-[10px] text-muted-foreground hidden sm:block">{ad.description}</p>
          </div>
        </div>
        <div className="flex items-center gap-2 shrink-0">
          {/* Dots indicator */}
          <div className="flex gap-1">
            {stickyAds.map((_, i) => (
              <button
                key={i}
                onClick={() => setCurrentIndex(i)}
                className={`w-1.5 h-1.5 rounded-full transition-colors ${
                  i === currentIndex ? "bg-[#FF6B35]" : "bg-[#233554]"
                }`}
              />
            ))}
          </div>
          <a
            href={ad.link}
            target="_blank"
            rel="noopener noreferrer"
            className={`px-3 py-1.5 ${ad.color} text-white text-xs font-medium rounded hover:opacity-90 transition-opacity whitespace-nowrap flex items-center gap-1`}
          >
            {ad.cta} <ExternalLink className="w-3 h-3" />
          </a>
          <button
            onClick={() => setDismissed(true)}
            className="p-1 text-[#8892B0] hover:text-white transition-colors"
          >
            <X className="w-4 h-4" />
          </button>
        </div>
      </div>
    </div>
  );
}
