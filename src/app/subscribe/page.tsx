"use client";

import { Button } from "@/components/ui/button";
import { Card } from "@/components/ui/card";
import { MessageCircle, Check, Bell, Zap, Star, Crown, ChevronRight } from "lucide-react";
import Link from "next/link";

export default function SubscribePage() {
  return (
    <div className="min-h-screen pt-24 pb-12">
      <div className="max-w-5xl mx-auto px-4">
        {/* Header */}
        <div className="text-center mb-12">
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-[#FF6B35]/10 text-[#FF6B35] text-sm font-medium mb-4">
            <Bell className="h-4 w-4" />
            Never Miss a Job
          </div>
          <h1 className="text-3xl sm:text-4xl font-bold mb-3">
            Choose Your <span className="text-gradient-orange">Sarkari Job Alert Plan</span>
          </h1>
          <p className="text-muted-foreground max-w-lg mx-auto">
            Get instant notifications for new government jobs — directly to your phone!
          </p>
        </div>

        {/* Pricing Cards */}
        <div className="grid md:grid-cols-2 gap-6 max-w-3xl mx-auto">
          {/* Free Plan */}
          <Card className="glass-card p-6 sm:p-8 relative overflow-hidden">
            <div className="flex items-center gap-2 mb-6">
              <div className="w-10 h-10 rounded-full bg-[#FF6B35]/10 flex items-center justify-center">
                <MessageCircle className="h-5 w-5 text-[#FF6B35]" />
              </div>
              <div>
                <h2 className="text-xl font-bold">Free Plan</h2>
                <p className="text-sm text-muted-foreground">Basic job alerts</p>
              </div>
            </div>

            <div className="text-3xl font-bold mb-2">₹0</div>
            <p className="text-sm text-muted-foreground mb-6">Forever free</p>

            <ul className="space-y-3 mb-8">
              {[
                "Access to all jobs on website",
                "Public Telegram channel alerts",
                "2-3 updates per day",
                "Basic job search",
              ].map((item) => (
                <li key={item} className="flex items-start gap-2.5 text-sm">
                  <Check className="h-4 w-4 text-green-500 mt-0.5 shrink-0" />
                  <span className="text-muted-foreground">{item}</span>
                </li>
              ))}
            </ul>

            <a
              href="https://t.me/sarkarigovtjob"
              target="_blank"
              rel="noopener noreferrer"
              className="block w-full"
            >
              <Button variant="outline" className="w-full h-11">
                <MessageCircle className="h-4 w-4 mr-2" />
                Join Free Channel
              </Button>
            </a>
          </Card>

          {/* Premium Plan */}
          <Card className="glass-card p-6 sm:p-8 relative overflow-hidden border-2 border-[#FF6B35]/50 shadow-lg shadow-[#FF6B35]/10">
            <div className="absolute top-0 right-0 bg-[#FF6B35] text-white text-xs font-bold px-3 py-1 rounded-bl-lg">
              BEST VALUE
            </div>
            <div className="flex items-center gap-2 mb-6">
              <div className="w-10 h-10 rounded-full bg-[#FF6B35]/10 flex items-center justify-center">
                <Crown className="h-5 w-5 text-[#FF6B35]" />
              </div>
              <div>
                <h2 className="text-xl font-bold">Premium Plan</h2>
                <p className="text-sm text-muted-foreground">Direct instant alerts</p>
              </div>
            </div>

            <div className="text-3xl font-bold mb-1">₹99<span className="text-sm font-normal text-muted-foreground">/year</span></div>
            <p className="text-sm text-muted-foreground mb-6">Less than ₹0.30 per day</p>

            <ul className="space-y-3 mb-8">
              {[
                "Everything in Free plan, plus:",
                "Direct private Telegram messages",
                "Instant notification (no delay)",
                "Priority alerts before free users",
                "No sponsored ads in messages",
                "24x7 priority support",
              ].map((item) => (
                <li key={item} className="flex items-start gap-2.5 text-sm">
                  <Check className="h-4 w-4 text-[#FF6B35] mt-0.5 shrink-0" />
                  <span>{item}</span>
                </li>
              ))}
            </ul>

            <a
              href="https://t.me/sarkaritrackbot?start=subscribe"
              target="_blank"
              rel="noopener noreferrer"
              className="block w-full"
            >
              <Button className="w-full h-11 bg-[#FF6B35] hover:bg-[#e55a2b] text-white">
                <Zap className="h-4 w-4 mr-2" />
                Subscribe Now
                <ChevronRight className="h-4 w-4 ml-1" />
              </Button>
            </a>

            <div className="mt-4 text-center">
              <p className="text-xs text-muted-foreground">
                🔒 Secure UPI payment • Cancel anytime
              </p>
            </div>
          </Card>
        </div>

        {/* How it works */}
        <div className="mt-16">
          <h2 className="text-2xl font-bold text-center mb-8">How Premium Works</h2>
          <div className="grid sm:grid-cols-3 gap-6">
            {[
              {
                step: "1",
                title: "Subscribe",
                desc: "Click subscribe and pay ₹99/year via UPI",
                icon: Zap,
              },
              {
                step: "2",
                title: "Start Bot",
                desc: "Start the Telegram bot and send /start",
                icon: MessageCircle,
              },
              {
                step: "3",
                title: "Get Alerts",
                desc: "Receive instant job notifications on your phone",
                icon: Bell,
              },
            ].map((item) => (
              <div key={item.step} className="glass-card p-6 text-center">
                <div className="w-12 h-12 rounded-full bg-[#FF6B35]/10 flex items-center justify-center mx-auto mb-4">
                  <item.icon className="h-6 w-6 text-[#FF6B35]" />
                </div>
                <h3 className="font-semibold mb-2">{item.title}</h3>
                <p className="text-sm text-muted-foreground">{item.desc}</p>
              </div>
            ))}
          </div>
        </div>

        {/* FAQ */}
        <div className="mt-16 glass-card p-6 sm:p-8">
          <h2 className="text-xl font-bold mb-6">Frequently Asked Questions</h2>
          <div className="space-y-4">
            {[
              {
                q: "How do I pay for Premium?",
                a: "Click 'Subscribe Now' to open our Telegram bot. Pay ₹99 via UPI, then send your payment screenshot. Admin will verify and activate your subscription.",
              },
              {
                q: "When will my subscription expire?",
                a: "One year from the date of activation. You'll get a reminder before it expires so you can renew.",
              },
              {
                q: "Can I get a refund?",
                a: "Yes, if you're not satisfied, contact us within 7 days for a full refund.",
              },
              {
                q: "What if a new job is posted?",
                a: "Premium users get an instant Telegram direct message. Free users get the same info, but with a small delay (posted to the public channel).",
              },
            ].map((item, i) => (
              <div key={i} className="border-b border-[#233554]/50 last:border-0 pb-4 last:pb-0">
                <h3 className="font-medium mb-1 flex items-start gap-2">
                  <Star className="h-4 w-4 text-[#FF6B35] mt-0.5 shrink-0" />
                  {item.q}
                </h3>
                <p className="text-sm text-muted-foreground ml-6">{item.a}</p>
              </div>
            ))}
          </div>
        </div>

        {/* CTA */}
        <div className="mt-12 text-center">
          <h3 className="text-xl font-bold mb-4">Ready to get instant job alerts?</h3>
          <a
            href="https://t.me/sarkaritrackbot?start=subscribe"
            target="_blank"
            rel="noopener noreferrer"
          >
            <Button className="bg-[#FF6B35] hover:bg-[#e55a2b] text-white px-8 py-3 h-auto text-lg">
              Subscribe for ₹99/year
              <Zap className="h-5 w-5 ml-2" />
            </Button>
          </a>
          <p className="text-sm text-muted-foreground mt-3">
            Free Telegram channel: <a href="https://t.me/sarkarigovtjob" className="text-[#FF6B35] hover:underline" target="_blank" rel="noopener">@sarkarigovtjob</a>
          </p>
        </div>
      </div>
    </div>
  );
}
