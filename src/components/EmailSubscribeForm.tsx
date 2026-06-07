"use client";

import { useState } from "react";
import { Mail, Check, Loader2, MessageCircle, ExternalLink } from "lucide-react";
import { trackSubscribe } from "@/lib/analytics-events";

interface Props {
  buttonText?: string;
  onSuccess?: () => void;
  showTelegramLink?: boolean;
  className?: string;
  compact?: boolean;
}

export function EmailSubscribeForm({
  buttonText = "Subscribe",
  onSuccess,
  showTelegramLink = false,
  className = "",
  compact = false,
}: Props) {
  const [email, setEmail] = useState("");
  const [status, setStatus] = useState<"idle" | "loading" | "success" | "error">("idle");
  const [errorMsg, setErrorMsg] = useState("");

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!email || !email.includes("@")) {
      setErrorMsg("Please enter a valid email");
      return;
    }
    setStatus("loading");
    setErrorMsg("");

    try {
      const res = await fetch("/api/subscribe", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ email, categories: [] }),
      });
      const data = await res.json();
      if (res.ok) {
        setStatus("success");
        localStorage.setItem("email_subscribed", "true");
        trackSubscribe("email_form");
        onSuccess?.();
      } else {
        setErrorMsg(data.error || "Something went wrong");
        setStatus("error");
      }
    } catch {
      setErrorMsg("Network error. Try again.");
      setStatus("error");
    }
  };

  if (status === "success") {
    return (
      <div className="flex items-center gap-2 text-green-500 text-sm py-2">
        <Check className="w-4 h-4" />
        Subscribed! Check your inbox.
      </div>
    );
  }

  return (
    <div className={className}>
      <form onSubmit={handleSubmit} className={compact ? "flex gap-2" : "space-y-3"}>
        <div className="relative flex-1">
          <Mail className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-[#8892B0]" />
          <input
            type="email"
            placeholder={compact ? "Your email" : "Enter your email for free job alerts"}
            value={email}
            onChange={(e) => { setEmail(e.target.value); setErrorMsg(""); }}
            className="w-full pl-10 pr-4 py-2.5 bg-[#0A1628] border border-[#233554] rounded-lg text-sm text-[#F8F9FA] placeholder-[#5a6a7e] focus:outline-none focus:border-[#FF6B35] transition-colors"
            required
          />
        </div>
        <button
          type="submit"
          disabled={status === "loading"}
          className="whitespace-nowrap px-5 py-2.5 bg-[#FF6B35] hover:bg-[#e55a2b] disabled:opacity-50 text-white text-sm font-semibold rounded-lg transition-colors flex items-center gap-2 justify-center"
        >
          {status === "loading" ? (
            <Loader2 className="w-4 h-4 animate-spin" />
          ) : (
            <Mail className="w-4 h-4" />
          )}
          {compact ? "Subscribe" : buttonText}
        </button>
      </form>
      {errorMsg && <p className="text-red-500 text-xs mt-1">{errorMsg}</p>}
      {showTelegramLink && (
        <div className="mt-3 pt-3 border-t border-[#233554]/50">
          <a
            href="https://t.me/sarkarigovtjob"
            target="_blank"
            rel="noopener noreferrer"
            className="flex items-center justify-center gap-2 text-xs text-[#8892B0] hover:text-blue-400 transition-colors"
          >
            <MessageCircle className="w-3.5 h-3.5" />
            Or join our Telegram channel for instant alerts
            <ExternalLink className="w-3 h-3" />
          </a>
        </div>
      )}
    </div>
  );
}
