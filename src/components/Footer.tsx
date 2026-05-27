"use client";

import Link from "next/link";
import { Briefcase, ExternalLink, MessageCircle, Mail } from "lucide-react";
import { EmailSubscribeForm } from "./EmailSubscribeForm";

const footerLinks = {
  quickLinks: [
    { label: "Home", href: "/" },
    { label: "Search Jobs", href: "/search" },
    { label: "Exam Calendar", href: "/calendar" },
    { label: "Results", href: "/results" },
    { label: "Admit Card", href: "/admit-card" },
    { label: "Blog", href: "/blog" },
  ],
  categories: [
    { label: "SSC Jobs", href: "/search?category=ssc" },
    { label: "Banking Jobs", href: "/search?category=banking" },
    { label: "Railway Jobs", href: "/search?category=railway" },
    { label: "Police & Defence", href: "/search?category=police" },
    { label: "Teaching Jobs", href: "/search?category=teaching" },
    { label: "PSU Jobs", href: "/search?category=psu" },
    { label: "UPSC", href: "/search?category=central" },
    { label: "State Govt", href: "/search?category=state" },
  ],
  resources: [
    { label: "Mock Tests", href: "/mock-tests" },
    { label: "Resume Builder", href: "/resume-builder" },
    { label: "Exam Prep Tips", href: "/blog/exam-preparation-tips" },
    { label: "Previous Papers", href: "/blog/previous-year-papers" },
    { label: "Study Material", href: "/blog/study-material" },
    { label: "Interview Tips", href: "/blog/interview-tips" },
  ],
  legal: [
    { label: "About Us", href: "/about" },
    { label: "Privacy Policy", href: "/privacy" },
    { label: "Terms of Service", href: "/terms" },
    { label: "Disclaimer", href: "/disclaimer" },
    { label: "Contact Us", href: "mailto:contact@sarkarigovtjob.online" },
    { label: "Advertise", href: "/advertise" },
  ],
};

const socialLinks = [
  { icon: () => <svg className="w-4 h-4" viewBox="0 0 24 24" fill="currentColor"><path d="M18.244 2.25h3.308l-7.227 8.26 8.502 11.24H16.17l-5.214-6.817L4.99 21.75H1.68l7.73-8.835L1.254 2.25H8.08l4.713 6.231zm-1.161 17.52h1.833L7.084 4.126H5.117z"/></svg>, label: "Twitter", href: "https://twitter.com/sarkarigovtjob" },
  { icon: () => <svg className="w-4 h-4" viewBox="0 0 24 24" fill="currentColor"><path d="M24 12.073c0-6.627-5.373-12-12-12s-12 5.373-12 12c0 5.99 4.388 10.954 10.125 11.854v-8.385H7.078v-3.47h3.047V9.43c0-3.007 1.792-4.669 4.533-4.669 1.312 0 2.686.235 2.686.235v2.953H15.83c-1.491 0-1.956.925-1.956 1.874v2.25h3.328l-.532 3.47h-2.796v8.385C19.612 23.027 24 18.062 24 12.073z"/></svg>, label: "Facebook", href: "https://facebook.com/sarkarigovtjob" },
  { icon: () => <svg className="w-4 h-4" viewBox="0 0 24 24" fill="currentColor"><path d="M19.612 3.414h-2.213v2.213h-1.107V3.414H17.5V2.307h-1.107V3.414h-2.213v2.213h-1.107V3.414H11.9V1.201h1.107V0H11.9v1.201h-2.213v2.213h-1.107V3.414H7.373V1.201h1.107V0H7.373v1.201H5.16v2.213H4.053V3.414H2.947v2.213H1.84v1.107h1.107v1.107H1.84v1.107h1.107v1.107H1.84v1.107h1.107v1.107H1.84v1.107h1.107v1.107H1.84v1.107h1.107v1.107H1.84v1.107h1.107v1.107H1.84v1.107h1.107v1.107H1.84v1.107h1.107v1.107H1.84v1.107h1.107v1.107H1.84v1.107h1.107v1.107H1.84V24h2.213v-2.213h1.107V24h1.107v-2.213h1.107V24h1.107v-2.213h1.107V24h1.107v-2.213h1.107V24h1.107v-2.213h1.107V24h1.107v-2.213h1.107V24h1.107v-2.213h1.107V24h1.107v-2.213h1.107V24h1.107v-2.213h1.107V24h1.107v-2.213h1.107z"/></svg>, label: "YouTube", href: "https://youtube.com/@sarkarigovtjob" },
  { icon: MessageCircle, label: "Telegram", href: "https://t.me/+z8uVLsN-ipliOTY1" },
];

export function Footer() {
  return (
    <footer className="bg-[#0A1628] border-t border-[#233554]/30">
      {/* Main footer content */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 py-12">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-5 gap-8">
          {/* Brand column */}
          <div className="lg:col-span-2">
            <div className="flex items-center gap-2 mb-4">
              <Briefcase className="w-6 h-6 text-[#FF6B35]" />
              <span className="text-xl font-bold text-white">
                Sarkari<span className="text-[#FF6B35]">Track</span>
              </span>
            </div>
            <p className="text-sm text-[#8892B0] mb-6 max-w-sm">
              India&apos;s fastest Sarkari Job tracker. SSC, Banking, Railway, Police — sabki 
              vacancies first yahan aati hain. Free job alerts, exam updates, and more.
            </p>
            
            {/* Social links */}
            <div className="flex items-center gap-3 mb-6">
              {socialLinks.map((social) => (
                <a
                  key={social.label}
                  href={social.href}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="w-9 h-9 rounded-full bg-[#112240] border border-[#233554] flex items-center justify-center text-[#8892B0] hover:text-[#FF6B35] hover:border-[#FF6B35] transition-colors"
                  aria-label={social.label}
                >
                  <social.icon className="w-4 h-4" />
                </a>
              ))}
            </div>

            {/* Telegram highlight */}
            <a
              href="https://t.me/+z8uVLsN-ipliOTY1"
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 px-4 py-2 bg-blue-500/10 border border-blue-500/30 rounded-full text-xs text-blue-400 hover:bg-blue-500/20 transition-colors"
            >
              <MessageCircle className="w-4 h-4" />
              Join Telegram for Free Job Alerts
              <ExternalLink className="w-3 h-3" />
            </a>
          </div>

          {/* Quick Links */}
          <div>
            <h4 className="text-sm font-semibold text-white mb-4">Quick Links</h4>
            <ul className="space-y-2.5">
              {footerLinks.quickLinks.map((link) => (
                <li key={link.href}>
                  <Link href={link.href} className="text-xs text-[#8892B0] hover:text-[#FF6B35] transition-colors">
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Categories */}
          <div>
            <h4 className="text-sm font-semibold text-white mb-4">Job Categories</h4>
            <ul className="space-y-2.5">
              {footerLinks.categories.map((link) => (
                <li key={link.href}>
                  <Link href={link.href} className="text-xs text-[#8892B0] hover:text-[#FF6B35] transition-colors">
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Email Alerts */}
          <div>
            <h4 className="text-sm font-semibold text-white mb-4 flex items-center gap-1.5">
              <Mail className="w-3.5 h-3.5 text-[#FF6B35]" />
              Free Email Alerts
            </h4>
            <p className="text-xs text-[#8892B0] mb-3">Get latest govt jobs in your inbox</p>
            <EmailSubscribeForm compact buttonText="Subscribe" />
          </div>

          {/* Popular Searches */}
          <div>
            <h4 className="text-sm font-semibold text-white mb-4">Popular Searches</h4>
            <div className="flex flex-wrap gap-1.5">
              {[
                { label: "Sarkari Result", query: "sarkari result" },
                { label: "Sarkari Naukri", query: "sarkari naukri" },
                { label: "Sarkari Job", query: "sarkari job" },
                { label: "Govt Jobs 2026", query: "government jobs 2026" },
                { label: "Sarkari Form", query: "sarkari form bharna" },
                { label: "SSC CGL", query: "SSC CGL 2026" },
                { label: "UPSC", query: "UPSC 2026" },
                { label: "Railway", query: "Railway jobs" },
              ].map((pill) => (
                <Link
                  key={pill.query}
                  href={`/search?q=${encodeURIComponent(pill.query)}`}
                  className="px-2 py-1 rounded text-[11px] font-medium bg-[#112240] text-[#FF6B35] border border-[#FF6B35]/20 hover:bg-[#FF6B35]/10 hover:border-[#FF6B35]/50 transition-colors"
                >
                  {pill.label}
                </Link>
              ))}
            </div>
          </div>

          {/* Resources + Legal */}
          <div>
            <h4 className="text-sm font-semibold text-white mb-4">Resources</h4>
            <ul className="space-y-2.5 mb-6">
              {footerLinks.resources.map((link) => (
                <li key={link.href}>
                  <Link href={link.href} className="text-xs text-[#8892B0] hover:text-[#FF6B35] transition-colors">
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>
            <h4 className="text-sm font-semibold text-white mb-4">Legal</h4>
            <ul className="space-y-2.5">
              {footerLinks.legal.map((link) => (
                <li key={link.href}>
                  <Link href={link.href} className="text-xs text-[#8892B0] hover:text-[#FF6B35] transition-colors">
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>
        </div>
      </div>

      {/* Bottom bar */}
      <div className="border-t border-[#233554]/30">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 py-6">
          <div className="flex flex-col md:flex-row items-center justify-between gap-4">
            <p className="text-xs text-[#8892B0] text-center md:text-left">
              &copy; {new Date().getFullYear()} Sarkari Govt Job — Arihant Jain. All rights reserved.
            </p>
            <a
              href="https://dreamanimation.in"
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-1.5 text-xs text-[#8892B0] hover:text-[#FF6B35] transition-colors"
            >
              Built with ❤️ by Arihant Jain
              <ExternalLink className="w-3 h-3" />
            </a>
          </div>
        </div>
      </div>
    </footer>
  );
}
