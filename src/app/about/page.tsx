import { Metadata } from "next";
import { Card } from "@/components/ui/card";
import { MapPin, Globe, ExternalLink } from "lucide-react";

export const metadata: Metadata = {
  title: "About Sarkari Govt Job — India's Fastest Sarkari Job Tracker",
  description:
    "Learn about Sarkari Govt Job — India's fastest sarkari job tracker built by Arihant Jain. Find all government job notifications, exam dates, admit cards, and results in one place.",
  authors: [{ name: "Arihant Jain" }],
  keywords: [
    "about sarkari govt job",
    "sarkari job tracker",
    "Arihant Jain",
    "government job website",
    "sarkari naukri platform",
  ],
  openGraph: {
    title: "About Sarkari Govt Job — India's Fastest Sarkari Job Tracker",
    description:
      "Built by Arihant Jain. One platform for all government job notifications — SSC, UPSC, Banking, Railway, Police.",
  },
};

export default function AboutPage() {
  return (
    <div className="container mx-auto px-4 py-12">
      <div className="max-w-3xl mx-auto">
        {/* Header */}
        <div className="text-center mb-12">
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-[#FF6B35]/10 text-sm text-[#FF6B35] mb-4">
            About Sarkari Govt Job
          </div>
          <h1 className="text-3xl md:text-4xl font-bold mb-3">
            Ek Sarkari Job Seeker Ki Takleef Se Bani Yeh Website
          </h1>
          <p className="text-muted-foreground text-lg max-w-2xl mx-auto">
            One platform for all government job notifications. Built by Arihant Jain.
          </p>
        </div>

        {/* Story Section */}
        <Card className="p-6 md:p-8 mb-8 relative overflow-hidden">
          <div className="absolute top-0 right-0 w-32 h-32 bg-[#FF6B35]/5 rounded-bl-full" />
          <div className="relative">
            <h2 className="text-xl font-semibold mb-4">
              The Story
            </h2>
            <div className="space-y-4 text-muted-foreground leading-relaxed">
              <p>
                Main <strong>Arihant Jain</strong> hoon — ek creator aur entrepreneur from Ahmedabad.
              </p>
              <p>
                Jab main govt job notifications dhundhta tha, toh 10 alag websites kholni padti thi.
                Koi ek jagah nahi thi jahan sab kuch — vacancy, date, link — sab clearly dikhta ho.
                Isliye banaya <strong>Sarkari Govt Job</strong>.
              </p>
              <p>
                Ab tumhe kahi aur jaane ki zaroorat nahi. Tüm sarkari naukri ki updates, exam dates,
                admit cards, results — sab kuch ek hi jagah.
              </p>
            </div>
          </div>
        </Card>

        {/* Founder Card */}
        <Card className="p-6 md:p-8 border-l-4 border-l-[#FF6B35]">
          <div className="flex flex-col sm:flex-row items-start gap-6">
            <div className="w-24 h-24 rounded-full bg-gradient-to-br from-[#FF6B35] to-[#e55a2b] flex items-center justify-center text-white text-3xl font-bold shrink-0">
              AJ
            </div>
            <div className="flex-1">
              <h2 className="text-2xl font-bold">Arihant Jain</h2>
              <p className="text-[#FF6B35] font-medium mb-3">
                Founder, Sarkari Govt Job | CEO, Dream Animation Studio
              </p>
              <div className="space-y-2 text-sm text-muted-foreground">
                <div className="flex items-center gap-2">
                  <MapPin className="h-4 w-4" />
                  Ahmedabad, India
                </div>
                <div className="flex items-center gap-2">
                  <Globe className="h-4 w-4" />
                  <a
                    href="https://dreamanimation.in"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="text-[#FF6B35] hover:underline"
                  >
                    dreamanimation.in
                  </a>
                </div>
              </div>
              <div className="flex items-center gap-3 mt-4">
                <a
                  href="https://dreamanimation.in"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1 text-sm text-[#FF6B35] hover:underline"
                >
                  <Globe className="h-4 w-4" /> dreamanimation.in
                </a>
                <a
                  href="https://instagram.com"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-sm text-muted-foreground hover:text-[#FF6B35] transition-colors"
                >
                  Instagram
                </a>
                <a
                  href="https://linkedin.com"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-sm text-muted-foreground hover:text-[#FF6B35] transition-colors"
                >
                  LinkedIn
                </a>
              </div>
            </div>
          </div>
        </Card>

        {/* Stats */}
        <div className="grid grid-cols-2 md:grid-cols-4 gap-4 mt-8">
          {[
            { label: "Jobs Tracked", value: "5000+" },
            { label: "Categories", value: "9" },
            { label: "Daily Updates", value: "24/7" },
            { label: "Users Served", value: "Growing" },
          ].map((stat) => (
            <Card key={stat.label} className="p-4 text-center">
              <p className="text-2xl font-bold text-[#FF6B35]">{stat.value}</p>
              <p className="text-xs text-muted-foreground">{stat.label}</p>
            </Card>
          ))}
        </div>
      </div>
    </div>
  );
}
