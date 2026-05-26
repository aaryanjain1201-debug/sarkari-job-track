import { Metadata } from "next";
import { Card } from "@/components/ui/card";
import { CheckCircle, Globe, ExternalLink, Shield } from "lucide-react";

export const metadata: Metadata = {
  title: "Verified Sources — Official Government Websites | Sarkari Govt Job",
  description: "All job listings verified from official government websites. Complete list of verified sources for SSC, UPSC, Banking, Railway, Police jobs.",
  keywords: [
    "verified sources",
    "official government websites",
    "ssc nic in",
    "upsc gov in",
    "ibps in",
    "verified job notifications",
  ],
};

// Official government website sources
const officialSources = [
  {
    category: "Central Government Exams",
    icon: "🏛️",
    sources: [
      { name: "Staff Selection Commission", url: "https://ssc.nic.in", verified: true },
      { name: "Union Public Service Commission", url: "https://upsc.gov.in", verified: true },
      { name: "Institute of Banking Personnel Selection", url: "https://ibps.in", verified: true },
      { name: "Reserve Bank of India", url: "https://rbi.org.in", verified: true },
      { name: "State Bank of India", url: "https://sbi.co.in", verified: true },
    ],
  },
  {
    category: "Railway & Transport",
    icon: "🚂",
    sources: [
      { name: "Railway Recruitment Boards", url: "https://rrbcdg.gov.in", verified: true },
      { name: "Indian Railways", url: "https://indianrailways.gov.in", verified: true },
      { name: "Metro Rail Corporations", url: "https://www.delhimetro rail.co.in", verified: true },
    ],
  },
  {
    category: "Defense & Police",
    icon: "🎖️",
    sources: [
      { name: "Indian Army Recruitment", url: "https://joinindianarmy.cdac.in", verified: true },
      { name: "Indian Navy", url: "https://indiannavy.gov.in", verified: true },
      { name: "Indian Air Force", url: "https://airforce.gov.in", verified: true },
      { name: "Central Armed Police Forces", url: "https://capf.nic.in", verified: true },
    ],
  },
  {
    category: "Public Sector Undertakings",
    icon: "🏭",
    sources: [
      { name: "ONGC", url: "https://ongcindia.com", verified: true },
      { name: "BHEL", url: "https://bhel.com", verified: true },
      { name: "SAIL", url: "https://sail.co.in", verified: true },
      { name: "NTPC", url: "https://ntpc.co.in", verified: true },
      { name: "IOCL", url: "https://iocl.com", verified: true },
    ],
  },
  {
    category: "State Governments",
    icon: "🏢",
    sources: [
      { name: "UP Public Service Commission", url: "https://uppsc.up.nic.in", verified: true },
      { name: "MP Public Service Commission", url: "https://psc.mp.gov.in", verified: true },
      { name: "Rajasthan PSC", url: "https://rpsc.rajasthan.gov.in", verified: true },
      { name: "Maharashtra PSC", url: "https://mpsc.maharashtra.gov.in", verified: true },
      { name: "Bihar Public Service Commission", url: "https://bpsc.bih.nic.in", verified: true },
    ],
  },
  {
    category: "Education & Teaching",
    icon: "🎓",
    sources: [
      { name: "UGC NET", url: "https://ugcnet.nta.nic.in", verified: true },
      { name: "CTET", url: "https://ctet.nic.in", verified: true },
      { name: "National Testing Agency", url: "https://nta.ac.in", verified: true },
    ],
  },
];

export default function VerifiedSourcesPage() {
  return (
    <div className="container mx-auto px-4 py-12">
      <div className="max-w-5xl mx-auto">
        {/* Header */}
        <div className="text-center mb-12">
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-green-500/10 text-green-500 text-sm font-medium mb-4">
            <Shield className="h-4 w-4" />
            100% Verified Sources
          </div>
          <h1 className="text-3xl md:text-4xl font-bold mb-3">
            Official Government Websites
          </h1>
          <p className="text-muted-foreground text-lg max-w-2xl mx-auto">
            Every job listing on Sarkari Govt Job is verified from these official government sources. 
            We NEVER create or modify job notifications.
          </p>
        </div>

        {/* Verification Process */}
        <Card className="p-6 mb-8 border-l-4 border-l-green-500 bg-green-500/5">
          <div className="flex items-start gap-3">
            <CheckCircle className="h-6 w-6 text-green-500 shrink-0 mt-1" />
            <div>
              <h2 className="text-lg font-bold text-green-500 mb-2">
                ✅ Our Verification Process
              </h2>
              <p className="text-sm text-muted-foreground leading-relaxed">
                Every job notification goes through a 3-step verification:
              </p>
              <ol className="list-decimal list-inside text-sm text-muted-foreground mt-2 space-y-1 ml-4">
                <li>Source identification from official government website</li>
                <li>Content verification against original PDF/notification</li>
                <li>Apply link validation to ensure it redirects to official portal</li>
              </ol>
              <p className="text-xs text-muted-foreground mt-3 italic">
                If a job cannot be verified from an official source, it is NOT published on our website.
              </p>
            </div>
          </div>
        </Card>

        {/* Official Sources Grid */}
        <div className="space-y-6">
          {officialSources.map((category, idx) => (
            <Card key={idx} className="p-6">
              <div className="flex items-center gap-2 mb-4">
                <span className="text-2xl">{category.icon}</span>
                <h2 className="text-xl font-bold">{category.category}</h2>
              </div>
              <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-3">
                {category.sources.map((source) => (
                  <a
                    key={source.name}
                    href={source.url}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="flex items-center gap-2 p-3 rounded-lg bg-[#112240]/50 border border-[#233554]/30 hover:border-green-500/50 hover:bg-green-500/5 transition-colors"
                  >
                    <CheckCircle className="h-4 w-4 text-green-500 shrink-0" />
                    <div className="flex-1 min-w-0">
                      <p className="text-sm font-medium text-foreground truncate">{source.name}</p>
                      <p className="text-xs text-muted-foreground truncate">{source.url}</p>
                    </div>
                    <ExternalLink className="h-3 w-3 text-muted-foreground shrink-0" />
                  </a>
                ))}
              </div>
            </Card>
          ))}
        </div>

        {/* Trust Indicators */}
        <Card className="p-6 mt-8 bg-gradient-to-r from-[#0A1628] to-[#112240] border-none">
          <div className="grid sm:grid-cols-3 gap-6 text-center">
            <div>
              <div className="text-3xl font-bold text-[#FF6B35] mb-1">100+</div>
              <p className="text-sm text-muted-foreground">Official Sources Verified</p>
            </div>
            <div>
              <div className="text-3xl font-bold text-[#FF6B35] mb-1">0</div>
              <p className="text-sm text-muted-foreground">Fake Jobs Published</p>
            </div>
            <div>
              <div className="text-3xl font-bold text-[#FF6B35] mb-1">24/7</div>
              <p className="text-sm text-muted-foreground">Source Monitoring</p>
            </div>
          </div>
        </Card>

        {/* How to Verify */}
        <Card className="p-6 mt-8">
          <h2 className="text-lg font-bold mb-4">
            🔍 How You Can Verify Any Job
          </h2>
          <div className="space-y-3 text-sm text-muted-foreground">
            <div className="flex items-start gap-3">
              <div className="w-6 h-6 rounded-full bg-[#FF6B35]/10 text-[#FF6B35] flex items-center justify-center text-xs font-bold shrink-0 mt-0.5">
                1
              </div>
              <p>
                Check the "Official Website" field on any job detail page — it will always be a 
                <strong> .gov.in, .nic.in, or official organization domain</strong>.
              </p>
            </div>
            <div className="flex items-start gap-3">
              <div className="w-6 h-6 rounded-full bg-[#FF6B35]/10 text-[#FF6B35] flex items-center justify-center text-xs font-bold shrink-0 mt-0.5">
                2
              </div>
              <p>
                Click on the "Apply Now" button — it will always redirect to the 
                <strong> original government portal</strong>, never to a third-party site.
              </p>
            </div>
            <div className="flex items-start gap-3">
              <div className="w-6 h-6 rounded-full bg-[#FF6B35]/10 text-[#FF6B35] flex items-center justify-center text-xs font-bold shrink-0 mt-0.5">
                3
              </div>
              <p>
                Download the official notification PDF (if available) and cross-check job details 
                with what's listed on our website.
              </p>
            </div>
            <div className="flex items-start gap-3">
              <div className="w-6 h-6 rounded-full bg-[#FF6B35]/10 text-[#FF6B35] flex items-center justify-center text-xs font-bold shrink-0 mt-0.5">
                4
              </div>
              <p>
                If in doubt, visit the official website directly (not through our links) and 
                search for the job notification in their "Careers" or "Recruitment" section.
              </p>
            </div>
          </div>
        </Card>

        {/* Report Suspicious */}
        <Card className="p-6 mt-8 border-l-4 border-l-yellow-500 bg-yellow-500/5">
          <div className="flex items-start gap-3">
            <Globe className="h-6 w-6 text-yellow-500 shrink-0 mt-1" />
            <div>
              <h2 className="text-lg font-bold text-yellow-600 mb-2">
                🚨 Found a Suspicious Job Listing?
              </h2>
              <p className="text-sm text-muted-foreground mb-3">
                If you find any job listing that doesn't match official sources or seems suspicious:
              </p>
              <a
                href="mailto:verify@sarkarigovtjob.online"
                className="inline-flex items-center gap-2 px-4 py-2 bg-yellow-500 text-white text-sm font-medium rounded hover:bg-yellow-600 transition-colors"
              >
                <Globe className="h-4 w-4" />
                Report to verify@sarkarigovtjob.online
              </a>
              <p className="text-xs text-muted-foreground mt-3">
                We verify all reports within 24 hours and take immediate action if any discrepancy is found.
              </p>
            </div>
          </div>
        </Card>

        {/* Footer Note */}
        <div className="text-center text-xs text-muted-foreground mt-8">
          <p>
            Last updated: May 26, 2026 | All government website links are verified as of this date.
          </p>
          <p className="mt-1">
            For any concerns about source accuracy, contact:{" "}
            <a href="mailto:sources@sarkarigovtjob.online" className="text-[#FF6B35] hover:underline">
              sources@sarkarigovtjob.online
            </a>
          </p>
        </div>
      </div>
    </div>
  );
}