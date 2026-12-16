"use client";

import { useState } from "react";
import { Bot, Send, ShieldCheck, Sparkles, User } from "lucide-react";

interface Message {
  role: "user" | "assistant";
  content: string;
}

const STARTER_QUESTIONS = [
  "How does BIS AI's Hybrid RAG architecture work?",
  "What did Jagadeesh build in Venture AI?",
  "What is his tech stack for backend and AI?",
  "What is his previous work experience?",
];

export function AskMyAI() {
  const [messages, setMessages] = useState<Message[]>([
    {
      role: "assistant",
      content:
        "Hi! I'm Jagadeesh's grounded portfolio AI. Ask me about his projects (Venture AI, BIS AI, VintageDreams, OpenEnv), tech stack, or education. If something isn't in his resume or GitHub READMEs, I'll tell you I don't know.",
    },
  ]);
  const [input, setInput] = useState("");
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);

  const sendQuestion = async (text: string) => {
    const trimmed = text.trim();
    if (!trimmed || loading) return;

    const nextMessages: Message[] = [
      ...messages,
      { role: "user", content: trimmed },
    ];
    setMessages(nextMessages);
    setInput("");
    setError(null);
    setLoading(true);

    try {
      const res = await fetch("/api/ask-ai", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ messages: nextMessages }),
      });
      const data = await res.json();

      if (!res.ok) {
        setError(data?.error || "Unable to get a response right now.");
      } else {
        setMessages((prev) => [
          ...prev,
          { role: "assistant", content: data.answer },
        ]);
      }
    } catch {
      setError("Network error while contacting the AI assistant.");
    } finally {
      setLoading(false);
    }
  };

  return (
    <section id="ask-ai" className="relative mx-auto max-w-6xl px-4 py-24 sm:px-6">
      <div className="mb-10 flex items-center gap-3">
        <span className="font-mono text-xs uppercase tracking-[0.22em] text-cyan-400">
          05 // Ask My AI
        </span>
        <span className="h-px flex-1 bg-gradient-to-r from-cyan-400/30 to-transparent" />
      </div>

      <div className="grid grid-cols-1 gap-8 lg:grid-cols-12">
        {/* Left Info */}
        <div className="lg:col-span-5">
          <div className="inline-flex items-center gap-2 rounded-full border border-cyan-400/25 bg-cyan-400/10 px-3 py-1 font-mono text-xs text-cyan-300">
            <ShieldCheck className="h-3.5 w-3.5" />
            Grounded Recruiter Assistant
          </div>

          <h2 className="mt-4 font-display text-3xl font-bold tracking-tight text-white sm:text-4xl">
            Ask my AI about my work.
          </h2>

          <p className="mt-4 text-sm leading-relaxed text-slate-300 sm:text-base">
            This assistant answers strictly from my resume and GitHub project READMEs via a rate-limited server route. When information is missing, it says{" "}
            <span className="font-mono text-amber-300">&ldquo;I don&apos;t know&rdquo;</span>{" "}
            instead of guessing.
          </p>

          <div className="mt-6">
            <p className="mb-3 font-mono text-xs uppercase tracking-wider text-slate-400">
              Try asking
            </p>
            <div className="flex flex-wrap gap-2">
              {STARTER_QUESTIONS.map((q) => (
                <button
                  key={q}
                  type="button"
                  onClick={() => sendQuestion(q)}
                  disabled={loading}
                  className="rounded-xl border border-white/10 bg-white/[0.04] px-3 py-2 text-left text-xs text-slate-200 transition hover:border-cyan-400/40 hover:bg-cyan-400/10 disabled:opacity-50"
                >
                  <Sparkles className="mr-1.5 inline h-3 w-3 text-cyan-400" />
                  {q}
                </button>
              ))}
            </div>
          </div>
        </div>

        {/* Right Chat Box */}
        <div className="lg:col-span-7">
          <div className="flex h-[460px] flex-col overflow-hidden rounded-3xl border border-white/10 bg-[#080e1c]/90 backdrop-blur-xl">
            <div className="flex items-center justify-between border-b border-white/10 px-5 py-3.5">
              <div className="flex items-center gap-2.5">
                <span className="flex h-8 w-8 items-center justify-center rounded-lg border border-cyan-400/30 bg-cyan-400/10 text-cyan-300">
                  <Bot className="h-4 w-4" />
                </span>
                <div>
                  <p className="text-sm font-semibold text-white">
                    Jagadeesh Portfolio AI
                  </p>
                  <p className="font-mono text-[11px] text-slate-400">
                    Grounded in READMEs + Resume
                  </p>
                </div>
              </div>
              <span className="rounded-full border border-emerald-400/30 bg-emerald-400/10 px-2.5 py-0.5 font-mono text-[10px] text-emerald-300">
                Rate-limited
              </span>
            </div>

            {/* Messages */}
            <div className="flex-1 space-y-4 overflow-y-auto p-5">
              {messages.map((m, i) => (
                <div
                  key={i}
                  className={`flex items-start gap-3 ${
                    m.role === "user" ? "flex-row-reverse" : ""
                  }`}
                >
                  <div
                    className={`flex h-8 w-8 shrink-0 items-center justify-center rounded-lg border ${
                      m.role === "user"
                        ? "border-amber-400/30 bg-amber-400/10 text-amber-300"
                        : "border-cyan-400/30 bg-cyan-400/10 text-cyan-300"
                    }`}
                  >
                    {m.role === "user" ? (
                      <User className="h-4 w-4" />
                    ) : (
                      <Bot className="h-4 w-4" />
                    )}
                  </div>
                  <div
                    className={`max-w-[82%] rounded-2xl px-4 py-3 text-sm leading-relaxed ${
                      m.role === "user"
                        ? "bg-amber-400/15 text-slate-100"
                        : "border border-white/10 bg-white/[0.04] text-slate-200"
                    }`}
                  >
                    {m.content}
                  </div>
                </div>
              ))}

              {loading && (
                <div className="flex items-center gap-2 font-mono text-xs text-cyan-300">
                  <span className="h-2 w-2 animate-ping rounded-full bg-cyan-400" />
                  Searching resume &amp; READMEs...
                </div>
              )}

              {error && (
                <div className="rounded-xl border border-rose-400/30 bg-rose-500/10 px-4 py-2.5 text-xs text-rose-200">
                  {error}
                </div>
              )}
            </div>

            {/* Input */}
            <form
              onSubmit={(e) => {
                e.preventDefault();
                sendQuestion(input);
              }}
              className="flex items-center gap-2 border-t border-white/10 p-3.5"
            >
              <input
                type="text"
                value={input}
                onChange={(e) => setInput(e.target.value)}
                placeholder="Ask about BIS AI, Venture AI, skills, or education..."
                maxLength={600}
                aria-label="Ask a question about Jagadeesh Babu"
                className="flex-1 rounded-xl border border-white/10 bg-white/[0.04] px-4 py-2.5 text-sm text-white placeholder:text-slate-500 focus:border-cyan-400/50 focus:outline-none"
              />
              <button
                type="submit"
                disabled={loading || !input.trim()}
                aria-label="Send question"
                className="inline-flex h-10 w-10 items-center justify-center rounded-xl bg-cyan-400 text-slate-950 transition hover:brightness-110 disabled:cursor-not-allowed disabled:opacity-40"
              >
                <Send className="h-4 w-4" />
              </button>
            </form>
          </div>
        </div>
      </div>
    </section>
  );
}
