import { Metadata } from "next";
import Link from "next/link";
import { Card, CardContent } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Wallet, TrendingUp, Users, Target, CheckCircle, Phone, Mail, ExternalLink } from "lucide-react";

export const metadata: Metadata = {
  title: "Advertise With Us — Sarkari Govt Job",
  description: "Apni coaching institute, book ya course ko 1000+ daily sarkari job seekers ke saamne laayein. Affordable advertising rates.",
};

const plans = [
  {
    icon: Target,
    title: "Sidebar Ad",
    price: "₹500/month",
    desc: "Job detail aur blog pages ke sidebar mein aapka banner. Daily 500+ impressions.",
    features: ["Banner size: 300x250", "Direct link to your site", "Monthly reporting", "No long-term contract"],
  },
  {
    icon: TrendingUp,
    title: "Banner Ad",
    price: "₹1,000/month",
    desc: "Home page aur category pages ke beech mein aapka banner. Maximum visibility.",
    features: ["Banner size: 728x90", "Premium placement", "Higher CTR", "Priority support"],
    popular: true,
  },
  {
    icon: Star,
    title: "Sponsored Job",
    price: "₹2,000/month",
    desc: "Aapki coaching/brand featured jobs section mein dikhega. Top visibility.",
    features: ["Featured badge", "Top of listing", "Social media promotion", "Dedicated page"],
  },
];

export default function AdvertisePage() {
  return (
    <div className="container mx-auto px-4 py-12">
      <div className="max-w-5xl mx-auto">
        {/* Header */}
        <div className="text-center mb-12">
          <h1 className="text-3xl md:text-4xl font-bold mb-4">
            📢 Advertise With <span className="text-[#FF6B35]">Sarkari Govt Job</span>
          </h1>
          <p className="text-muted-foreground max-w-2xl mx-auto">
            1000+ sarkari job seekers roz aate hain. Agar aap coaching institute, book seller, ya course provider hain, to yahan ad laga kar direct leads paayein.
          </p>
        </div>

        {/* Stats */}
        <div className="grid grid-cols-2 md:grid-cols-4 gap-4 mb-12">
          {[
            { icon: Users, label: "Daily Visitors", value: "1,000+" },
            { icon: TrendingUp, label: "Monthly Views", value: "30,000+" },
            { icon: Target, label: "Target Audience", value: "Job Seekers" },
            { icon: Wallet, label: "Starting From", value: "₹500/mo" },
          ].map((s) => (
            <Card key={s.label}>
              <CardContent className="p-4 text-center">
                <s.icon className="h-5 w-5 text-[#FF6B35] mx-auto mb-1" />
                <p className="text-lg font-bold">{s.value}</p>
                <p className="text-xs text-muted-foreground">{s.label}</p>
              </CardContent>
            </Card>
          ))}
        </div>

        {/* Plans */}
        <h2 className="text-2xl font-bold text-center mb-8">Our Advertising Plans</h2>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-12">
          {plans.map((plan) => (
            <Card key={plan.title} className={`relative ${plan.popular ? "border-[#FF6B35] ring-1 ring-[#FF6B35]" : ""}`}>
              <CardContent className="p-6">
                {plan.popular && (
                  <span className="absolute -top-3 left-1/2 -translate-x-1/2 px-3 py-1 bg-[#FF6B35] text-white text-xs font-bold rounded-full">
                    Popular
                  </span>
                )}
                <plan.icon className="h-8 w-8 text-[#FF6B35] mb-3" />
                <h3 className="text-lg font-semibold mb-1">{plan.title}</h3>
                <p className="text-2xl font-bold text-[#FF6B35] mb-2">{plan.price}</p>
                <p className="text-sm text-muted-foreground mb-4">{plan.desc}</p>
                <ul className="space-y-2 mb-6">
                  {plan.features.map((f) => (
                    <li key={f} className="flex items-center gap-2 text-sm">
                      <CheckCircle className="h-4 w-4 text-green-500 shrink-0" />
                      {f}
                    </li>
                  ))}
                </ul>
                <Button className="w-full bg-[#FF6B35] hover:bg-[#e55a2b] text-white">
                  Get Started
                </Button>
              </CardContent>
            </Card>
          ))}
        </div>

        {/* Contact */}
        <Card className="p-8 text-center">
          <h2 className="text-xl font-bold mb-4">Custom Requirements?</h2>
          <p className="text-muted-foreground mb-6">Zaroori nahi ki aapko yehi plans pasand aayein. Apni zaroorat ke hisaab se custom package bana sakte hain.</p>
          <div className="flex flex-col sm:flex-row items-center justify-center gap-4">
            <a href="mailto:aaryanjain1201@gmail.com" className="flex items-center gap-2 text-[#FF6B35] hover:underline">
              <Mail className="h-4 w-4" /> aaryanjain1201@gmail.com
            </a>
          </div>
        </Card>
      </div>
    </div>
  );
}

function Star(props: any) { return <svg {...props} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><polygon points="12 2 15.09 8.26 22 9.27 17 14.14 18.18 21.02 12 17.77 5.82 21.02 7 14.14 2 9.27 8.91 8.26 12 2" /></svg>; }