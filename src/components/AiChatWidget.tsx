"use client";

import { useState, useRef, useEffect } from "react";
import { MessageCircle, X, Send, Bot, User, Loader2 } from "lucide-react";
import { Button } from "@/components/ui/button";

interface Message {
  role: "user" | "assistant";
  content: string;
  id: string;
}

export function AiChatWidget() {
  const [isOpen, setIsOpen] = useState(false);
  const [messages, setMessages] = useState<Message[]>([
    {
      id: "welcome",
      role: "assistant",
      content: "👋 Namaste! Main aapka Sarkari Job assistant hoon. SSC, Banking, Railway, Police — kisi bhi sarkari naukri ke baare mein poochhiye!",
    },
  ]);
  const [input, setInput] = useState("");
  const [isLoading, setIsLoading] = useState(false);
  const [hasMounted, setHasMounted] = useState(false);
  const messagesEndRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    setHasMounted(true);
    // Load chat history from localStorage
    try {
      const saved = localStorage.getItem("chatHistory");
      if (saved) {
        const parsed = JSON.parse(saved);
        if (Array.isArray(parsed) && parsed.length > 0) {
          setMessages(prev => [...prev, ...parsed]);
        }
      }
    } catch {
      // ignore
    }
  }, []);

  useEffect(() => {
    messagesEndRef.current?.scrollIntoView({ behavior: "smooth" });
  }, [messages]);

  const predefinedResponses: Record<string, string> = {
    "ssc": "SSC CGL 2026: 18500 posts, ₹35,400 - ₹1,12,400 salary. Apply at ssc.nic.in. Exam August mein hai. 18-32 saal age limit. Graduate hona chahiye.",
    "banking": "IBPS PO 2026: 5200 posts. 20-30 saal age limit. Graduate hona chahiye. Exam September hai. Unacademy se preparation shuru karein.",
    "railway": "Railway RRB NTPC 2026: 28000 posts. 12th pass ya graduate. Age 18-33 years. Railway Recruitment Board ki official site pe apply karein.",
    "police": "UP Police 2026, Bihar Police 2026, CISF ki vacancies upcoming hain. Rozana hamari site pe check karein ya Telegram pe alerts lein.",
    "upsc": "UPSC Civil Services 2026 notification November 2025 mein aayega. IAS, IPS, IFS ke liye. 21-32 saal age limit. upsc.gov.in pe apply karein.",
    "army": "Indian Army jobs: JCO/OR Rally Recruitment, Indian Navy SSR/AA, Indian Air Force Group X/Y. Joinindianarmy.nic.in pe check karein.",
    "state": "Har state ki govt jobs available hain: UP, Bihar, Rajasthan, Maharashtra, Karnataka, etc. State filter se job search karein!",
    "qualification": "10th pass, 12th pass, Graduate, Postgraduate — sabhi ke liye jobs available hain! Qualification filter se search karein.",
    "salary": "Sarkari naukri ka salary ₹18,000 se ₹2,50,000+ tak jaata hai. SSC: ₹35K-1.1L, Banking: ₹36K-63K, Railway: ₹19K-35K.",
    "exam date": "Exam dates har job page pe mentioned hain. Calendar page se sab upcoming exams dekh sakte hain.",
    "admit card": "Admit card release har job ke detail page pe diya hai. Hamari admit-card page se bhi download kar sakte hain.",
    "result": "Results har job page pe update hote hain. Site pe rozana check karein ya Telegram join karein.",
    "application fee": "General category: ₹100-850. SC/ST/Women: ₹0-175. Age relaxation bhi milta hai. Job detail mein exact fee di hai.",
  };

  function getLocalResponse(input: string): string | null {
    const lower = input.toLowerCase();
    for (const [keyword, response] of Object.entries(predefinedResponses)) {
      if (lower.includes(keyword)) return response;
    }
    if (lower.includes("hello") || lower.includes("hi") || lower.includes("namaste")) {
      return "🙏 Namaste! Main aapki madad ke liye hoon. Kisi bhi sarkari naukri ke baare mein poochhiye!";
    }
    if (lower.includes("thank")) {
      return "😊 Shukriya! Kuch aur poochhna ho to hamesha yahan hoon. Sarkari job milne tak saath hoon!";
    }
    if (lower.includes("telegram") || lower.includes("join")) {
      return "📢 Rozana job alerts ke liye hamare Telegram channel join karein: https://t.me/+z8uVLsN-ipliOTY1 (Free!)";
    }
    if (lower.includes("book") || lower.includes("study") || lower.includes("preparation")) {
      return "📚 Best exam prep books Amazon par available hain. Testbook (16,000+ tests) aur Unacademy (free demo) se bhi prepare karein. Hamari site pe links hain!";
    }
    if (lower.includes("mock test") || lower.includes("quiz")) {
      return "📝 Hamari site pe free mock tests available hain! /mock-tests page se shuru karein.";
    }
    return null;
  }

  async function handleSubmit(e: React.FormEvent) {
    e.preventDefault();
    if (!input.trim() || isLoading) return;

    const userMsg: Message = { role: "user", content: input, id: Date.now().toString() };
    setMessages((prev) => [...prev, userMsg]);
    setInput("");
    setIsLoading(true);

    // Small delay for realism
    setTimeout(() => {
      const localResponse = getLocalResponse(userMsg.content);
      const assistantMsg: Message = {
        id: (Date.now() + 1).toString(),
        role: "assistant",
        content:
          localResponse ||
          `Aapne pucha: "${userMsg.content}" — Iske baare mein detailed information babye, toh main aur madad kar sakta hoon! Sarkari job, exam dates, admit card — kisi bhi topic pe poochhiye.

Aur jaldi updates ke liye Telegram join karein: https://t.me/+z8uVLsN-ipliOTY1`,
      };
      setMessages((prev) => [...prev, assistantMsg]);
      setIsLoading(false);

      // Save to localStorage (keep last 20 messages)
      try {
        const toSave = [...messages, userMsg, assistantMsg].slice(-20);
        localStorage.setItem("chatHistory", JSON.stringify(toSave));
      } catch {
        // ignore
      }
    }, 800);
  }

  if (!hasMounted) return null;

  return (
    <>
      {/* Floating chat button */}
      {!isOpen && (
        <button
          onClick={() => setIsOpen(true)}
          className="fixed bottom-6 right-6 z-50 bg-[#FF6B35] hover:bg-[#e55a2b] text-white p-4 rounded-full shadow-lg shadow-[#FF6B35]/30 hover:shadow-xl transition-all hover:scale-110"
          aria-label="AI Chatbot"
        >
          <MessageCircle className="w-6 h-6" />
        </button>
      )}

      {/* Chat panel */}
      {isOpen && (
        <div className="fixed bottom-6 right-6 z-50 w-80 sm:w-96 h-96 max-h-[80vh] bg-[#0A1628] border border-[#233554] rounded-2xl shadow-2xl flex flex-col overflow-hidden animate-in fade-in slide-in-from-bottom-4 duration-300">
          {/* Header */}
          <div className="flex items-center justify-between px-4 py-3 bg-[#112240] border-b border-[#233554]">
            <div className="flex items-center gap-2">
              <div className="w-8 h-8 rounded-full bg-[#FF6B35]/20 flex items-center justify-center">
                <Bot className="w-5 h-5 text-[#FF6B35]" />
              </div>
              <div>
                <h3 className="text-sm font-semibold text-white">Sarkari AI</h3>
                <p className="text-[10px] text-green-400 flex items-center gap-1">
                  <span className="w-1.5 h-1.5 rounded-full bg-green-400" />
                  Online
                </p>
              </div>
            </div>
            <button
              onClick={() => setIsOpen(false)}
              className="p-1 text-[#8892B0] hover:text-white transition-colors"
            >
              <X className="w-5 h-5" />
            </button>
          </div>

          {/* Messages */}
          <div className="flex-1 overflow-y-auto p-4 space-y-4 scrollbar-thin">
            {messages.map((msg) => (
              <div
                key={msg.id}
                className={`flex gap-2 ${msg.role === "user" ? "flex-row-reverse" : ""}`}
              >
                <div
                  className={`w-8 h-8 rounded-full flex-shrink-0 flex items-center justify-center ${
                    msg.role === "user"
                      ? "bg-[#FF6B35]/20"
                      : "bg-blue-500/20"
                  }`}
                >
                  {msg.role === "user" ? (
                    <User className="w-4 h-4 text-[#FF6B35]" />
                  ) : (
                    <Bot className="w-4 h-4 text-blue-400" />
                  )}
                </div>
                <div
                  className={`max-w-[80%] p-3 rounded-2xl text-xs leading-relaxed ${
                    msg.role === "user"
                      ? "bg-[#FF6B35]/20 text-white rounded-br-none"
                      : "bg-[#112240] text-[#F8F9FA] rounded-bl-none border border-[#233554]/50"
                  }`}
                >
                  {msg.content}
                </div>
              </div>
            ))}
            {isLoading && (
              <div className="flex gap-2">
                <div className="w-8 h-8 rounded-full bg-blue-500/20 flex items-center justify-center">
                  <Bot className="w-4 h-4 text-blue-400" />
                </div>
                <div className="bg-[#112240] border border-[#233554]/50 p-3 rounded-2xl rounded-bl-none">
                  <Loader2 className="w-4 h-4 animate-spin text-[#FF6B35]" />
                </div>
              </div>
            )}
            <div ref={messagesEndRef} />
          </div>

          {/* Input */}
          <form onSubmit={handleSubmit} className="p-3 bg-[#112240] border-t border-[#233554] flex gap-2">
            <input
              type="text"
              value={input}
              onChange={(e) => setInput(e.target.value)}
              placeholder="Type a message..."
              className="flex-1 bg-[#0A1628] border border-[#233554] rounded-full px-4 py-2 text-xs text-white placeholder-[#8892B0] focus:outline-none focus:border-[#FF6B35]"
            />
            <Button
              type="submit"
              size="sm"
              className="rounded-full bg-[#FF6B35] hover:bg-[#e55a2b] px-3"
              disabled={isLoading}
            >
              <Send className="w-4 h-4" />
            </Button>
          </form>
        </div>
      )}
    </>
  );
}
