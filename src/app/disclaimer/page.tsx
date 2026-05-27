import { Metadata } from "next";
import { Card } from "@/components/ui/card";
import { Shield, AlertTriangle, ExternalLink, CheckCircle, Building2 } from "lucide-react";

export const metadata: Metadata = {
  title: "Disclaimer — Sarkari Govt Job | Verified Sources & Legal Notice",
  description: "Important disclaimer about Sarkari Govt Job — we are NOT a government website. All jobs verified from official sources. Read our terms.",
  keywords: [
    "sarkari govt job disclaimer",
    "verified sources",
    "official government websites",
    "not a government website",
    "sarkari result",
    "sarkari naukri",
    "sarkari job",
    "government jobs 2026",
    "नई सरकारी नौकरी 2026",
    "sarkari form bharna",
  ],
};

export default function DisclaimerPage() {
  return (
    <div className="container mx-auto px-4 py-12">
      <div className="max-w-4xl mx-auto">
        {/* Header */}
        <div className="text-center mb-8">
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-red-500/10 text-red-500 text-sm font-medium mb-4">
            <AlertTriangle className="h-4 w-4" />
            Important Legal Notice
          </div>
          <h1 className="text-3xl md:text-4xl font-bold mb-3">
            Disclaimer & Verified Sources
          </h1>
          <p className="text-muted-foreground text-lg">
            Please read carefully before using this website
          </p>
        </div>

        {/* Critical Notice */}
        <Card className="p-6 mb-8 border-l-4 border-l-red-500 bg-red-500/5">
          <div className="flex items-start gap-3">
            <AlertTriangle className="h-6 w-6 text-red-500 shrink-0 mt-1" />
            <div>
              <h2 className="text-lg font-bold text-red-500 mb-2">
                ⚠️ NOT A GOVERNMENT WEBSITE
              </h2>
              <p className="text-sm text-muted-foreground leading-relaxed">
                <strong>Sarkari Govt Job (sarkarigovtjob.online) is a private information aggregator portal.</strong> We are 
                <strong> NOT affiliated, associated, or authorized</strong> by any Government of India department, 
                State Government, or any public sector organization. This website is <strong>NOT an official government website</strong>.
              </p>
            </div>
          </div>
        </Card>

        {/* Verified Sources Section */}
        <Card className="p-6 mb-8 border-l-4 border-l-green-500 bg-green-500/5">
          <div className="flex items-start gap-3">
            <CheckCircle className="h-6 w-6 text-green-500 shrink-0 mt-1" />
            <div className="flex-1">
              <h2 className="text-lg font-bold text-green-500 mb-3">
                ✅ All Jobs Verified from Official Sources
              </h2>
              <p className="text-sm text-muted-foreground mb-4">
                Every job listing on this website is sourced directly from official government websites. We do NOT create 
                or modify job notifications. All information is verified before publication.
              </p>
              
              <div className="grid sm:grid-cols-2 gap-3 mb-4">
                {[
                  { dept: "Staff Selection Commission", url: "ssc.nic.in" },
                  { dept: "UPSC", url: "upsc.gov.in" },
                  { dept: "IBPS", url: "ibps.in" },
                  { dept: "Railway RRB", url: "rrbcdg.gov.in" },
                  { dept: "SBI", url: "sbi.co.in" },
                  { dept: "Indian Army", url: "joinindianarmy.cdac.in" },
                ].map((source) => (
                  <div key={source.dept} className="flex items-center gap-2 text-sm">
                    <Building2 className="h-3.5 w-3.5 text-green-500" />
                    <span className="text-muted-foreground">{source.dept}:</span>
                    <a 
                      href={`https://${source.url}`} 
                      target="_blank" 
                      rel="noopener noreferrer"
                      className="text-[#FF6B35] hover:underline flex items-center gap-1"
                    >
                      {source.url} <ExternalLink className="h-3 w-3" />
                    </a>
                  </div>
                ))}
              </div>
              
              <p className="text-xs text-muted-foreground italic">
                + 100+ more official government websites. Every job link directs to the original official source.
              </p>
            </div>
          </div>
        </Card>

        {/* Ownership & Proof */}
        <Card className="p-6 mb-8">
          <h2 className="text-lg font-bold mb-4">
            🏢 Website Ownership & Contact Information
          </h2>
          <div className="space-y-3 text-sm text-muted-foreground">
            <div className="flex items-start gap-2">
              <span className="text-[#FF6B35] font-medium">Website Owner:</span>
              <span>Arihant Jain (Dream Animation Studio)</span>
            </div>
            <div className="flex items-start gap-2">
              <span className="text-[#FF6B35] font-medium">Business Registration:</span>
              <span>Dream Animation Studio — Proprietorship</span>
            </div>
            <div className="flex items-start gap-2">
              <span className="text-[#FF6B35] font-medium">Location:</span>
              <span>Ahmedabad, Gujarat, India</span>
            </div>
            <div className="flex items-start gap-2">
              <span className="text-[#FF6B35] font-medium">Website:</span>
              <a 
                href="https://dreamanimation.in" 
                target="_blank" 
                rel="noopener noreferrer"
                className="text-[#FF6B35] hover:underline flex items-center gap-1"
              >
                dreamanimation.in <ExternalLink className="h-3 w-3" />
              </a>
            </div>
            <div className="flex items-start gap-2">
              <span className="text-[#FF6B35] font-medium">Email:</span>
              <a href="mailto:contact@sarkarigovtjob.online" className="text-[#FF6B35] hover:underline">
                contact@sarkarigovtjob.online
              </a>
            </div>
          </div>
        </Card>

        {/* Limitations */}
        <Card className="p-6 mb-8">
          <h2 className="text-lg font-bold mb-4">
            ⚠️ Important Limitations & Disclaimers
          </h2>
          <div className="space-y-4 text-sm text-muted-foreground">
            <div>
              <h3 className="font-semibold text-foreground mb-1">No Guarantee of Accuracy</h3>
              <p>
                While we verify all job listings from official sources, we cannot guarantee 100% accuracy, completeness, 
                or timeliness. Government websites may update notifications without prior notice. 
                <strong> Always verify from the official website before applying.</strong>
              </p>
            </div>
            <div>
              <h3 className="font-semibold text-foreground mb-1">Not Responsible for Errors</h3>
              <p>
                We are not responsible for any errors, omissions, or delays in job information. 
                Any decision taken based on information from this website is at your own risk.
              </p>
            </div>
            <div>
              <h3 className="font-semibold text-foreground mb-1">External Links</h3>
              <p>
                All links to government websites are provided for convenience. We do not control, endorse, or take 
                responsibility for the content, accuracy, or policies of external government websites.
              </p>
            </div>
            <div>
              <h3 className="font-semibold text-foreground mb-1">No Official Authorization</h3>
              <p>
                This website is <strong>NOT authorized</strong> by any government body to conduct recruitment, 
                issue certificates, or process applications. All applications must be submitted through 
                official government portals only.
              </p>
            </div>
            <div>
              <h3 className="font-semibold text-foreground mb-1">Admission/Job Scams Warning</h3>
              <p>
                <strong>⚠️ Beware of fraud:</strong> We do NOT charge any fees for job applications, 
                admission processing, or guarantee selections. Any person/organization claiming 
                to represent Sarkari Govt Job for such purposes is <strong>NOT authorized</strong>.
              </p>
            </div>
          </div>
        </Card>

        {/* Legal Notice */}
        <Card className="p-6 mb-8 border-l-4 border-l-yellow-500 bg-yellow-500/5">
          <h2 className="text-lg font-bold mb-3 text-yellow-600">
            ⚖️ Legal Notice
          </h2>
          <div className="space-y-3 text-sm text-muted-foreground">
            <p>
              <strong>Copyright:</strong> © 2025-2026 Sarkari Govt Job — Arihant Jain. All rights reserved. 
              Content on this website may NOT be reproduced, distributed, or transmitted in any form 
              without prior written permission.
            </p>
            <p>
              <strong>Trademark:</strong> All government department names, logos, and official seals are 
              property of their respective government bodies. Their use here is for informational purposes only.
            </p>
            <p>
              <strong>Liability:</strong> Under no circumstances shall Sarkari Govt Job, its owner, or contributors 
              be liable for any direct, indirect, consequential, or incidental damages arising from the use 
              of this website or its content.
            </p>
            <p>
              <strong>Governing Law:</strong> This website and its terms are governed by the laws of India. 
              Any legal disputes shall be subject to the exclusive jurisdiction of courts in Ahmedabad, Gujarat.
            </p>
          </div>
        </Card>

        {/* Final Warning */}
        <Card className="p-6 border-l-4 border-l-red-500 bg-red-500/10">
          <div className="flex items-start gap-3">
            <Shield className="h-6 w-6 text-red-500 shrink-0 mt-1" />
            <div>
              <h2 className="text-lg font-bold text-red-500 mb-2">
                🛡️ Final Warning: Beware of Fraud
              </h2>
              <p className="text-sm text-muted-foreground">
                <strong>Sarkari Govt Job DOES NOT:</strong>
              </p>
              <ul className="list-disc list-inside text-sm text-muted-foreground mt-2 space-y-1">
                <li>Charge any fees for job applications or selections</li>
                <li>Guarantee job placements or admissions</li>
                <li>Conduct interviews or examinations</li>
                <li>Issue official certificates or documents</li>
                <li>Request bank details or passwords via phone/email</li>
              </ul>
              <p className="text-sm text-muted-foreground mt-3">
                <strong>Always verify:</strong> For any suspicious communication claiming to be from 
                Sarkari Govt Job or any government department, contact the official department directly 
                through their verified website or helpline.
              </p>
            </div>
          </div>
        </Card>

        {/* Last Updated */}
        <div className="text-center text-xs text-muted-foreground mt-8">
          <p>Last updated: May 26, 2026</p>
          <p className="mt-1">
            For questions or concerns, contact:{" "}
            <a href="mailto:legal@sarkarigovtjob.online" className="text-[#FF6B35] hover:underline">
              legal@sarkarigovtjob.online
            </a>
          </p>
        </div>
      </div>
    </div>
  );
}