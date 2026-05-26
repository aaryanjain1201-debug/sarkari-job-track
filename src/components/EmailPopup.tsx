"use client";

import { useState, useEffect } from "react";
import { X, Mail, Bell, MessageCircle } from "lucide-react";
import { EmailSubscribeForm } from "./EmailSubscribeForm";

export function EmailPopup() {
  const [show, setShow] = useState(false);
  const [dismissed, setDismissed] = useState(false);

  useEffect(() => {
    if (!dismissed) {
      if (localStorage.getItem("email_subscribed") === "true") {
        setDismissed(true);
        return;
      }
      const handleMouseLeave = (e: MouseEvent) => {
        if (e.clientY <= 0 && !localStorage.getItem("popup_dismissed")) {
          setShow(true);
        }
      };
      document.addEventListener("mouseleave", handleMouseLeave);
      return () => document.removeEventListener("mouseleave", handleMouseLeave);
    }
  }, [dismissed]);

  const handleDismiss = () => {
    setShow(false);
    localStorage.setItem("popup_dismissed", "true");
  };

  const handleSubmitted = () => {
    setShow(false);
    localStorage.setItem("email_subscribed", "true");
  };

  if (!show) return null;

  return (
    <div className="fixed inset-0 z-[100] flex items-center justify-center px-4 bg-black/60 backdrop-blur-sm animate-in fade-in">
      <div className="relative w-full max-w-md bg-[#112240] border border-[#233554] rounded-2xl shadow-2xl p-6 sm:p-8 animate-in zoom-in-95">
        <button
          onClick={handleDismiss}
          className="absolute top-3 right-3 p-2 rounded-full hover:bg-[#233554] text-[#8892B0] hover:text-white transition-colors"
        >
          <X className="w-4 h-4" />
        </button>

        <div className="text-center mb-6">
          <div className="w-14 h-14 rounded-full bg-[#FF6B35]/10 flex items-center justify-center mx-auto mb-4">
            <Bell className="w-7 h-7 text-[#FF6B35]" />
          </div>
          <h2 className="text-xl font-bold mb-1">Free Job Alerts!</h2>
          <p className="text-sm text-[#8892B0]">
            Get instant notifications for new Sarkari jobs directly to your inbox
          </p>
        </div>

        <EmailSubscribeForm
          buttonText="Subscribe Free"
          onSuccess={handleSubmitted}
          showTelegramLink
        />

        <p className="text-[10px] text-[#5a6a7e] text-center mt-4">
          No spam. Unsubscribe anytime.
        </p>
      </div>
    </div>
  );
}
