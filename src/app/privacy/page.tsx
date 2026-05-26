import { Metadata } from "next";

export const metadata: Metadata = {
  title: "Privacy Policy — Sarkari Govt Job",
  description: "Sarkari Govt Job ki privacy policy. Jaaniye kaise hum aapki information collect, use aur protect karte hain.",
};

export default function PrivacyPage() {
  return (
    <div className="container mx-auto px-4 py-12">
      <div className="max-w-3xl mx-auto">
        <h1 className="text-3xl font-bold mb-6">Privacy Policy</h1>
        <p className="text-sm text-muted-foreground mb-8">Last updated: May 2026</p>

        <div className="space-y-6 text-sm leading-relaxed text-muted-foreground">
          <section>
            <h2 className="text-lg font-semibold text-foreground mb-2">1. Information We Collect</h2>
            <p>We collect information you provide directly (email subscriptions, contact form) and automatically (cookies, analytics data).</p>
          </section>

          <section>
            <h2 className="text-lg font-semibold text-foreground mb-2">2. How We Use Your Information</h2>
            <ul className="list-disc pl-5 space-y-1">
              <li>To send job alerts you subscribed to</li>
              <li>To improve our website and user experience</li>
              <li>To display relevant advertisements</li>
              <li>To analyze traffic patterns</li>
            </ul>
          </section>

          <section>
            <h2 className="text-lg font-semibold text-foreground mb-2">3. Cookies</h2>
            <p>We use cookies to personalize content and ads, provide social media features, and analyze our traffic. You can control cookies through your browser settings.</p>
          </section>

          <section>
            <h2 className="text-lg font-semibold text-foreground mb-2">4. Third-Party Services</h2>
            <p>We may use third-party services like Google AdSense, Google Analytics, and social media plugins. These services have their own privacy policies.</p>
          </section>

          <section>
            <h2 className="text-lg font-semibold text-foreground mb-2">5. Data Security</h2>
            <p>We implement reasonable security measures to protect your personal information. However, no method of transmission over the Internet is 100% secure.</p>
          </section>

          <section>
            <h2 className="text-lg font-semibold text-foreground mb-2">6. Contact Us</h2>
            <p>For privacy-related concerns, contact us at: <a href="mailto:aaryanjain1201@gmail.com" className="text-[#FF6B35] hover:underline">aaryanjain1201@gmail.com</a></p>
          </section>
        </div>
      </div>
    </div>
  );
}