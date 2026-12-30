"use client";

import { useState, useRef, useEffect } from "react";
import Link from "next/link";
import { X, Send, Bot, Terminal, ArrowRight } from "lucide-react";

interface ChatMessage {
  role: "user" | "bot";
  content: string;
  cta?: { label: string; href: string };
}

const QUICK_PROMPTS = [
  "How does 60s WhatsApp AI work?",
  "What is included in the $149 Audit?",
  "Which CRMs do you integrate?",
  "Explore Future AI, ML, CV & Drones",
];

function getLocalHelpResponse(query: string): {
  content: string;
  cta?: { label: string; href: string };
} {
  const q = query.toLowerCase();

  if (
    q.includes("price") ||
    q.includes("cost") ||
    q.includes("149") ||
    q.includes("750") ||
    q.includes("package")
  ) {
    return {
      content:
        "PropFlowy starts with a $149 48-Hour Lead Audit + First Live AI Flow (one-time). Full Lead-to-Viewing Automation is $750 setup + $249/mo, and multi-project developer architectures are custom fixed-milestone scopes.",
      cta: { label: "Book 15-Min Audit", href: "/book" },
    };
  }

  if (
    q.includes("crm") ||
    q.includes("hubspot") ||
    q.includes("ghl") ||
    q.includes("follow up boss") ||
    q.includes("salesforce")
  ) {
    return {
      content:
        "We sync every WhatsApp, web form, and property portal inquiry in real time into HubSpot, GoHighLevel, Salesforce, Follow Up Boss, or Pipedrive—with clean budget tags and viewing status.",
      cta: { label: "Book System Audit", href: "/book" },
    };
  }

  if (
    q.includes("future") ||
    q.includes("ml") ||
    q.includes("deep") ||
    q.includes("drone") ||
    q.includes("vision") ||
    q.includes("proptech")
  ) {
    return {
      content:
        "PropFlowy starts today with AI Automation & Business Audits, and our long-term PropTech lab converges Artificial Intelligence, Machine Learning, Deep Learning, Computer Vision, and Autonomous Drones.",
      cta: { label: "Explore Future Tech", href: "/future" },
    };
  }

  if (
    q.includes("whatsapp") ||
    q.includes("portal") ||
    q.includes("60") ||
    q.includes("how")
  ) {
    return {
      content:
        "When a buyer messages on WhatsApp, property portals, or your website, PropFlowy replies in under 60 seconds, screens budget, neighborhood, and timeline, and books confirmed viewings straight onto your advisor calendar.",
      cta: { label: "Book 15-Min Audit", href: "/book" },
    };
  }

  return {
    content:
      "PropFlowy engineers 24/7 AI inquiry automation for real estate agents, brokerages, and developers worldwide. Every engagement starts with a 15-minute operational audit to pinpoint lead leaks.",
    cta: { label: "Book Business Audit", href: "/book" },
  };
}

export default function AIChatbot() {
  const configuredApi = process.env.NEXT_PUBLIC_API_URL;
  const [isOpen, setIsOpen] = useState(false);
  const [messages, setMessages] = useState<ChatMessage[]>([
    {
      role: "bot",
      content:
        "PropFlowy AI Help online. Ask about 60-second WhatsApp & portal automation, CRM sync, pricing, or booking a 15-minute audit.",
    },
  ]);
  const [input, setInput] = useState("");
  const [isLoading, setIsLoading] = useState(false);
  const messagesEndRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    messagesEndRef.current?.scrollIntoView({ behavior: "smooth" });
  }, [messages, isOpen]);

  const sendMessage = async (text: string) => {
    const userMessage = text.trim();
    if (!userMessage || isLoading) return;

    setInput("");
    setMessages((prev) => [...prev, { role: "user", content: userMessage }]);
    setIsLoading(true);

    if (configuredApi) {
      try {
        const threadId =
          localStorage.getItem("propflowy_session_id") || "anonymous_thread";
        const response = await fetch(`${configuredApi}/chat`, {
          method: "POST",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify({ message: userMessage, thread_id: threadId }),
          signal: AbortSignal.timeout(3000),
        });

        if (response.ok && response.body) {
          const reader = response.body.getReader();
          const decoder = new TextDecoder("utf-8");

          setMessages((prev) => [...prev, { role: "bot", content: "" }]);

          while (true) {
            const { done, value } = await reader.read();
            if (done) break;
            const chunk = decoder.decode(value, { stream: true });
            setMessages((prev) => {
              const updated = [...prev];
              const last = updated[updated.length - 1];
              updated[updated.length - 1] = {
                role: "bot",
                content: (last?.content ?? "") + chunk,
              };
              return updated;
            });
          }
          setIsLoading(false);
          return;
        }
      } catch {
        // Fall through cleanly to local concierge response
      }
    }

    setTimeout(() => {
      const reply = getLocalHelpResponse(userMessage);
      setMessages((prev) => [
        ...prev,
        { role: "bot", content: reply.content, cta: reply.cta },
      ]);
      setIsLoading(false);
    }, 320);
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    sendMessage(input);
  };

  return (
    <>
      <button
        type="button"
        onClick={() => setIsOpen(!isOpen)}
        aria-label="Toggle PropFlowy AI Help"
        className="cursor-pointer fixed bottom-6 right-6 z-50 flex items-center gap-2.5 bg-black/90 hover:bg-white hover:text-black text-white border border-white/60 px-4 py-3 rounded-full shadow-2xl transition-all duration-200 backdrop-blur-md"
      >
        {isOpen ? (
          <>
            <X className="h-4 w-4" />
            <span className="font-mono text-[11px] font-bold uppercase tracking-[0.16em]">
              Close
            </span>
          </>
        ) : (
          <>
            <Terminal className="h-4 w-4" />
            <span className="font-mono text-[11px] font-bold uppercase tracking-[0.16em]">
              AI Help
            </span>
          </>
        )}
      </button>

      {isOpen && (
        <div className="fixed bottom-22 right-6 z-50 w-[370px] max-w-[calc(100vw-3rem)] h-[540px] max-h-[78vh] flex flex-col bg-black border border-white/25 shadow-[0_0_60px_rgba(0,0,0,0.95)] overflow-hidden">
          <div className="px-5 py-4 border-b border-white/15 flex items-center justify-between bg-white/[0.02]">
            <div className="flex items-center gap-3">
              <div className="h-8 w-8 bg-white text-black flex items-center justify-center">
                <Terminal className="h-4 w-4" />
              </div>
              <div>
                <h3 className="font-heading text-sm font-bold uppercase tracking-wider text-white">
                  PropFlowy AI Help
                </h3>
                <div className="flex items-center gap-1.5 mt-0.5">
                  <span className="h-1.5 w-1.5 rounded-full bg-white animate-pulse" />
                  <span className="font-mono text-[9px] text-neutral-400 uppercase tracking-[0.18em]">
                    Online &middot; Global Desk
                  </span>
                </div>
              </div>
            </div>
            <button
              type="button"
              onClick={() => setIsOpen(false)}
              className="cursor-pointer text-neutral-400 hover:text-white p-1"
              aria-label="Minimize"
            >
              <X className="h-4 w-4" />
            </button>
          </div>

          <div className="flex-1 overflow-y-auto p-4 flex flex-col gap-4">
            {messages.map((msg, idx) => (
              <div
                key={idx}
                className={`flex gap-2.5 ${msg.role === "user" ? "flex-row-reverse" : ""}`}
              >
                {msg.role === "bot" && (
                  <div className="h-7 w-7 shrink-0 flex items-center justify-center border border-white/20 bg-white/[0.04]">
                    <Bot className="h-3.5 w-3.5 text-white" />
                  </div>
                )}
                <div className="max-w-[82%] space-y-2">
                  <div
                    className={`px-3.5 py-2.5 text-xs leading-relaxed ${
                      msg.role === "user"
                        ? "bg-white text-black font-medium"
                        : "bg-white/[0.03] text-neutral-200 border border-white/15"
                    }`}
                  >
                    {msg.content}
                  </div>
                  {msg.cta && (
                    <Link
                      href={msg.cta.href}
                      onClick={() => setIsOpen(false)}
                      className="inline-flex items-center gap-1.5 font-mono text-[10px] uppercase tracking-[0.14em] text-white border border-white/35 px-3 py-1.5 hover:bg-white hover:text-black transition-colors"
                    >
                      <span>{msg.cta.label}</span>
                      <ArrowRight className="h-3 w-3" />
                    </Link>
                  )}
                </div>
              </div>
            ))}

            {messages.length === 1 && (
              <div className="pt-2 space-y-1.5">
                <div className="font-mono text-[9px] uppercase tracking-[0.18em] text-neutral-500">
                  Quick Questions
                </div>
                <div className="flex flex-wrap gap-1.5">
                  {QUICK_PROMPTS.map((prompt) => (
                    <button
                      key={prompt}
                      type="button"
                      onClick={() => sendMessage(prompt)}
                      className="cursor-pointer text-left text-[11px] text-neutral-300 border border-white/15 px-2.5 py-1.5 hover:border-white/50 hover:text-white transition-colors"
                    >
                      {prompt}
                    </button>
                  ))}
                </div>
              </div>
            )}

            {isLoading && (
              <div className="flex gap-2.5">
                <div className="h-7 w-7 shrink-0 flex items-center justify-center border border-white/20 bg-white/[0.04]">
                  <Bot className="h-3.5 w-3.5 text-white" />
                </div>
                <div className="px-4 py-3 border border-white/15 text-neutral-400 font-mono text-[10px] uppercase tracking-widest">
                  Thinking...
                </div>
              </div>
            )}
            <div ref={messagesEndRef} />
          </div>

          <div className="p-3.5 border-t border-white/15 bg-black">
            <form onSubmit={handleSubmit} className="relative flex items-center">
              <input
                type="text"
                value={input}
                onChange={(e) => setInput(e.target.value)}
                placeholder="Ask about AI automation..."
                className="w-full h-11 bg-white/[0.04] border border-white/20 pl-3.5 pr-11 text-xs text-white focus:outline-none focus:border-white placeholder:text-neutral-500"
              />
              <button
                type="submit"
                disabled={isLoading || !input.trim()}
                className="cursor-pointer absolute right-1.5 h-8 w-8 bg-white text-black flex items-center justify-center hover:bg-neutral-200 disabled:opacity-35 transition-colors"
                aria-label="Send message"
              >
                <Send className="h-3.5 w-3.5" />
              </button>
            </form>
          </div>
        </div>
      )}
    </>
  );
}
