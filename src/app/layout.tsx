import type { Metadata } from "next";
import { Inter, Noto_Sans_Devanagari } from "next/font/google";
import "./globals.css";
import { Header } from "@/components/Header";
import { Footer } from "@/components/Footer";
import { ThemeProvider } from "@/components/ThemeProvider";
import { TooltipProvider } from "@/components/ui/tooltip";
import { AiChatWidget } from "@/components/AiChatWidget";
import { StickyAdBanner } from "@/components/StickyAdBanner";
import { PlausibleTracker } from "@/components/PlausibleTracker";

const inter = Inter({
  variable: "--font-sans",
  subsets: ["latin"],
  display: "swap",
});

const notoSans = Noto_Sans_Devanagari({
  variable: "--font-hindi",
  subsets: ["devanagari"],
  display: "swap",
});

const OG_IMAGE = "https://sarkarigovtjob.online/api/og?title=Sarkari+Govt+Job+%E2%80%94+India%27s+Fastest+Sarkari+Job+Tracker";

export const metadata: Metadata = {
  title: {
    default: "Sarkari Govt Job 2026 — Sabse Pehle Sarkari Naukri Ki Khabar",
    template: "%s | Sarkari Govt Job",
  },
  description:
    "Track every sarkari job notification — SSC CGL, UPSC, Bank, Railway, Police bharti. Exam dates, admit cards, results aur apply links ek hi jagah. Free government job alerts 2026.",
  keywords: [
    "sarkari job",
    "sarkari result",
    "sarkari naukri",
    "government jobs 2026",
    "SSC CGL 2026",
    "UPSC 2026",
    "Railway jobs",
    "banking jobs",
    "India jobs",
    "sarkari exam",
    "govt jobs",
    "free job alert",
    "sarkari naukri 2026",
    "latest govt jobs",
    "sarkari notification",
    "govt vacancy 2026",
    "नई सरकारी नौकरी 2026",
    "sarkari form bharna",
    "sarkari naukri 2026",
    "sarkari result 2026",
  ],
  authors: [{ name: "Arihant Jain" }],
  creator: "Arihant Jain",
  publisher: "Sarkari Govt Job",
  metadataBase: new URL("https://sarkarigovtjob.online"),
  alternates: {
    canonical: "https://sarkarigovtjob.online",
    languages: {
      "en-IN": "https://sarkarigovtjob.online",
      "hi-IN": "https://sarkarigovtjob.online",
    },
  },
  openGraph: {
    title: "Sarkari Govt Job — India's Fastest Sarkari Job Tracker",
    description:
      "Sabse pehle sarkari naukri ki khabar. SSC, UPSC, Banking, Railway, Police — sabki vacancies, exam dates aur apply links ek hi jagah.",
    url: "https://sarkarigovtjob.online",
    siteName: "Sarkari Govt Job",
    locale: "en_IN",
    type: "website",
    images: [
      {
        url: OG_IMAGE,
        width: 1200,
        height: 630,
        alt: "Sarkari Govt Job — India's Fastest Sarkari Job Tracker",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: "Sarkari Govt Job — Sarkari Naukri Tracker",
    description: "India's fastest government job tracker by Arihant Jain.",
    images: [OG_IMAGE],
  },
  robots: {
    index: true,
    follow: true,
    googleBot: {
      index: true,
      follow: true,
      "max-video-preview": -1,
      "max-image-preview": "large",
      "max-snippet": -1,
    },
  },
  // Google Search Console — Uncomment and replace with your actual code
  // Get code: https://search.google.com/search-console → Add Property → HTML tag
  // verification: {
  //   google: "YOUR_GOOGLE_VERIFICATION_CODE_HERE",
  // },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="en"
      suppressHydrationWarning
      className={`${inter.variable} ${notoSans.variable} h-full antialiased`}
    >
      <head>
        <meta name="author" content="Arihant Jain" />
        <meta name="geo.region" content="IN" />
        <meta name="geo.placename" content="India" />
        {/* TODO: Replace with your actual Bing Webmaster verification code */}
        {/* Get code: https://www.bing.com/webmaster → Add Site → HTML meta tag */}
        {/* <meta name="msvalidate.01" content="YOUR_BING_VERIFICATION_CODE" /> */}
        {/* TODO: Replace with your actual Google Search Console verification code */}
        {/* <meta name="google-site-verification" content="YOUR_GOOGLE_VERIFICATION_CODE" /> */}
        <link rel="manifest" href="/manifest.webmanifest" />
        <meta name="theme-color" content="#FF6B35" />
        <meta name="apple-mobile-web-app-capable" content="yes" />
        <meta name="apple-mobile-web-app-status-bar-style" content="black-translucent" />
        <meta name="apple-mobile-web-app-title" content="Sarkari Govt Job" />
        <link rel="apple-touch-icon" href="/icons/icon.svg" />
        <link rel="icon" type="image/svg+xml" href="/icons/icon.svg" />
        <link rel="alternate" type="application/rss+xml" title="Sarkari Govt Job - Latest Jobs RSS Feed" href="https://sarkarigovtjob.online/api/rss" />
        <script async src="https://pagead2.googlesyndication.com/pagead/js/adsbygoogle.js?client=ca-pub-9750885882313891" crossOrigin="anonymous" />
        {/* Plausible Analytics — privacy-friendly, no cookies, GDPR compliant */}
        {process.env.NODE_ENV === "production" && (
          <>
            <script async src="https://plausible.io/js/pa-L3_-eMxe_cdCXPOaeW9mI.js" />
            <script
              dangerouslySetInnerHTML={{
                __html: `window.plausible=window.plausible||function(){(plausible.q=plausible.q||[]).push(arguments)},plausible.init=plausible.init||function(i){plausible.o=i||{}};plausible.init()`,
              }}
            />
          </>
        )}
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{
            __html: JSON.stringify({
              "@context": "https://schema.org",
              "@type": "WebSite",
              name: "Sarkari Govt Job",
              url: "https://sarkarigovtjob.online",
              description:
                "India's fastest sarkari job tracker. SSC, UPSC, Banking, Railway jobs.",
              author: {
                "@type": "Person",
                name: "Arihant Jain",
              },
              potentialAction: {
                "@type": "SearchAction",
                target: {
                  "@type": "EntryPoint",
                  urlTemplate: "https://sarkarigovtjob.online/search?q={search_term_string}",
                },
                "query-input": "required name=search_term_string",
              },
            }),
          }}
        />
        {/* BreadcrumbList Schema */}
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{
            __html: JSON.stringify({
              "@context": "https://schema.org",
              "@type": "BreadcrumbList",
              itemListElement: [
                { "@type": "ListItem", position: 1, name: "Home", item: "https://sarkarigovtjob.online" },
                { "@type": "ListItem", position: 2, name: "Sarkari Jobs", item: "https://sarkarigovtjob.online/search" },
                { "@type": "ListItem", position: 3, name: "Blog", item: "https://sarkarigovtjob.online/blog" },
              ],
            }),
          }}
        />
        {/* NewsMediaOrganization Schema (AI Search Optimization) */}
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{
            __html: JSON.stringify({
              "@context": "https://schema.org",
              "@type": "NewsMediaOrganization",
              name: "SarkariGovtJob",
              url: "https://sarkarigovtjob.online",
              logo: "https://sarkarigovtjob.online/icons/icon.svg",
              foundingDate: "2025",
              founder: {
                "@type": "Person",
                name: "Arihant Jain",
              },
              sameAs: [
                "https://dreamanimation.in",
                "https://t.me/sarkarigovtjob",
                "https://github.com/aaryanjain1201-debug/sarkari-job-track",
              ],
              description: "India's fastest sarkari job tracker. SSC, UPSC, Banking, Railway, Police jobs.",
              address: {
                "@type": "PostalAddress",
                addressCountry: "IN",
              },
            }),
          }}
        />
      </head>
      <body className="min-h-full flex flex-col">
        <script dangerouslySetInnerHTML={{
          __html: `
            if ("serviceWorker" in navigator) {
              window.addEventListener("load", () => {
                navigator.serviceWorker.register("/sw.js");
              });
            }
          `,
        }} />
        <ThemeProvider>
          <TooltipProvider>
            <Header />
            <main className="flex-1">{children}</main>
            <Footer />
            <AiChatWidget />
            <StickyAdBanner />
            <PlausibleTracker />
          </TooltipProvider>
        </ThemeProvider>
      </body>
    </html>
  );
}
