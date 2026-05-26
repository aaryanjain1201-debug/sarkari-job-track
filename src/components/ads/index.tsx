"use client";

import { useState } from "react";
import { X, ExternalLink, ArrowRight } from "lucide-react";

/*
  FREE FOREVER — No external paid ads.
  Uses: Google AdSense + Self-serve affiliate links.
  All links are genuine free affiliate programs that pay per sale in India.
*/

interface AdData {
  id: string;
  image?: string;
  title: string;
  description: string;
  link: string;
  linkText: string;
  type: "banner" | "sidebar" | "inarticle" | "sponsored";
  badge?: string;
}

const directAds: AdData[] = [
  { id: "coaching-1", title: "Apni Coaching Institute Yahan Lagayein", description: "1000+ sarkari job seekers roz aate hain. Apna banner lagaayein.", link: "/advertise", linkText: "Advertise Here →", type: "sidebar", badge: "Sponsored" },
  { id: "affiliate-amazon", title: "SSC CGL Prep Books on Amazon", description: "Best exam prep books. 50% discount. Free delivery.", link: "https://www.amazon.in?tag=sarkarijobs-21", linkText: "Buy on Amazon →", type: "banner", badge: "Amazon" },
  { id: "affiliate-unacademy", title: "Unacademy SSC/Bank Classes", description: "Free demo available. 20% off on subscription.", link: "https://unacademy.com/goal/ssc-exams", linkText: "Join Unacademy →", type: "banner", badge: "Unacademy" },
  { id: "affiliate-testbook", title: "Testbook Pass — 16000+ Tests", description: "Unlimited mock tests. Free trial.", link: "https://testbook.com/pass", linkText: "Get Pass →", type: "sidebar", badge: "Testbook" },
  { id: "telegram-promo", title: "Telegram for Instant Alerts", description: "Daily 6 AM & PM job alerts. Free!", link: "https://t.me/+z8uVLsN-ipliOTY1", linkText: "Join Telegram →", type: "sidebar", badge: "Telegram" },
  { id: "affiliate-adda", title: "Adda247 — India's #1 Study App", description: "90% selection rate. Bank, SSC, Railway.", link: "https://www.adda247.com", linkText: "Start Learning →", type: "inarticle", badge: "Adda247" },
];

export function getRandomAd(type: AdData["type"]): AdData {
  const filtered = directAds.filter((a) => a.type === type);
  return filtered[Math.floor(Math.random() * filtered.length)] || directAds[0];
}

export function AdBanner({ className = "" }: { className?: string }) {
  const [dismissed, setDismissed] = useState(false);
  const ad = getRandomAd("banner");

  if (dismissed) return null;

  return (
    <div className={`relative glass-card p-4 ${className}`}>
      <button
        onClick={() => setDismissed(true)}
        className="absolute top-2 right-2 p-1 text-[#8892B0] hover:text-white transition-colors"
        aria-label="Dismiss"
      >
        <X className="w-3.5 h-3.5" />
      </button>
      <a
        href={ad.link}
        target="_blank"
        rel="noopener noreferrer"
        className="flex items-start gap-3 group"
      >
        <div className="flex-1 min-w-0">
          <p className="text-sm font-semibold text-foreground group-hover:text-[#FF6B35] transition-colors">
            📢 {ad.title}
          </p>
          <p className="text-xs text-muted-foreground mt-1">{ad.description}</p>
          <span className="inline-flex items-center gap-1 text-xs text-[#FF6B35] font-medium mt-2">
            {ad.linkText} <ExternalLink className="w-3 h-3" />
          </span>
        </div>
      </a>
    </div>
  );
}

export function AdSidebar({ className = "" }: { className?: string }) {
  const [dismissed, setDismissed] = useState(false);
  const ad = getRandomAd("sidebar");

  if (dismissed) return null;

  return (
    <div className={`glass-card p-4 text-center ${className}`}>
      <button
        onClick={() => setDismissed(true)}
        className="float-right p-1 text-[#8892B0] hover:text-white transition-colors"
        aria-label="Dismiss"
      >
        <X className="w-3.5 h-3.5" />
      </button>
      <div className="border-2 border-dashed border-[#233554] rounded-lg p-6">
        <p className="text-lg mb-2">📢</p>
        <p className="text-sm font-semibold text-foreground">{ad.title}</p>
        <p className="text-xs text-muted-foreground mt-1">{ad.description}</p>
        <a
          href={ad.link}
          target="_blank"
          rel="noopener noreferrer"
          className="inline-block mt-3 px-4 py-2 bg-[#FF6B35] text-white text-xs font-medium rounded-full hover:bg-[#e55a2b] transition-colors"
        >
          {ad.linkText}
        </a>
      </div>
    </div>
  );
}

export function AdInArticle({ className = "" }: { className?: string }) {
  return (
    <div className={`glass-card p-4 text-center ${className}`}>
      <p className="text-xs text-muted-foreground mb-2">— Sponsored —</p>
      <div className="border border-dashed border-[#233554] rounded-lg p-4">
        <p className="text-sm font-semibold text-foreground">
          📚 Sarkari Exam ki Taiyari?
        </p>
        <p className="text-xs text-muted-foreground mt-1">
          Best books aur online courses yahan dekhein
        </p>
        <a
          href="/advertise"
          className="inline-block mt-2 text-xs text-[#FF6B35] font-medium hover:underline"
        >
          Know More →
        </a>
      </div>
    </div>
  );
}

export function SponsoredBadge() {
  return (
    <span className="inline-flex items-center gap-1 px-2 py-0.5 rounded-full bg-yellow-500/10 text-yellow-500 text-[10px] font-medium">
      Sponsored
    </span>
  );
}