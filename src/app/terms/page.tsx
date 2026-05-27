import { Metadata } from "next";

export const metadata: Metadata = {
  title: "Terms of Service — Sarkari Govt Job",
  description: "Sarkari Govt Job ke upyog ke niyam aur sharten.",
};

export default function TermsPage() {
  return (
    <div className="container mx-auto px-4 py-12">
      <div className="max-w-3xl mx-auto">
        <h1 className="text-3xl font-bold mb-6">Terms of Service</h1>
        <p className="text-sm text-muted-foreground mb-8">Last updated: May 2026</p>

        <div className="space-y-6 text-sm leading-relaxed text-muted-foreground">
          <section>
            <h2 className="text-lg font-semibold text-foreground mb-2">1. Acceptance of Terms</h2>
            <p>By using Sarkari Govt Job, you agree to these terms. If you disagree, please do not use our website.</p>
          </section>

          <section>
            <h2 className="text-lg font-semibold text-foreground mb-2">2. Information Accuracy</h2>
            <p>We strive to provide accurate job information, but we recommend verifying all details from official government websites before applying.</p>
          </section>

          <section>
            <h2 className="text-lg font-semibold text-foreground mb-2">3. Third-Party Links</h2>
            <p>Our website contains links to external sites. We are not responsible for their content or practices.</p>
          </section>

          <section>
            <h2 className="text-lg font-semibold text-foreground mb-2">4. User Conduct</h2>
            <p>You agree not to misuse the website, scrape data without permission, or engage in any illegal activities.</p>
          </section>

          <section>
            <h2 className="text-lg font-semibold text-foreground mb-2">5. Disclaimer</h2>
            <p>This website is for informational purposes only. We are not a government website. All job information is gathered from publicly available sources.</p>
          </section>

          <section>
            <h2 className="text-lg font-semibold text-foreground mb-2">6. Changes to Terms</h2>
            <p>We reserve the right to update these terms at any time. Users will be notified of material changes.</p>
          </section>
        </div>
      </div>
    </div>
  );
}