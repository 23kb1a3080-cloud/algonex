"use client";

import { useState, useRef, useEffect } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Send, Bot, User, Zap, Code2, BookOpen, RefreshCw } from "lucide-react";

type Message = {
  id: number;
  role: "user" | "bot";
  content: string;
  timestamp: Date;
};

const suggestions = [
  "Explain binary search to me",
  "What's my weakest topic?",
  "Give me a practice problem on graphs",
  "How do I improve my DP skills?",
  "What should I study for FAANG?",
];

const botResponses: Record<string, string> = {
  default: "Great question! Based on your profile, I can see you've been working on arrays and hash maps. Let me help you with that.\n\nHere's a key insight: for most array problems, you should consider:\n1. **Sorting** — O(n log n) but enables two-pointer\n2. **Hash Maps** — O(n) lookups\n3. **Prefix Sums** — for range queries\n\nWhich approach would you like me to elaborate on?",
  binary: "**Binary Search** is a divide-and-conquer algorithm that finds a target in a sorted array in O(log n) time.\n\n```javascript\nfunction binarySearch(arr, target) {\n  let left = 0, right = arr.length - 1;\n  while (left <= right) {\n    const mid = Math.floor((left + right) / 2);\n    if (arr[mid] === target) return mid;\n    if (arr[mid] < target) left = mid + 1;\n    else right = mid - 1;\n  }\n  return -1;\n}\n```\n\nKey insight: always think about what invariant you're maintaining. Want me to give you a practice problem?",
  weak: "Based on your solve history, here are your weakest areas:\n\n| Topic | Strength |\n|-------|----------|\n| Dynamic Programming | ⭐⭐ |\n| Graph Algorithms | ⭐⭐ |\n| Binary Search | ⭐⭐⭐ |\n\nI recommend starting with **Coin Change** (DP) today. It covers 1D DP and teaches the bottom-up approach really well. Should I add it to your practice queue?",
};

function getResponse(message: string): string {
  const lower = message.toLowerCase();
  if (lower.includes("binary")) return botResponses.binary;
  if (lower.includes("weak") || lower.includes("weakest")) return botResponses.weak;
  return botResponses.default;
}

export default function AlgoBotPage() {
  const [messages, setMessages] = useState<Message[]>([
    {
      id: 0,
      role: "bot",
      content: "Hi! I'm **AlgoBot**, your AI coding mentor on Algonexz. I can help you understand concepts, suggest practice problems based on your weaknesses, and explain solutions step by step.\n\nWhat would you like to work on today?",
      timestamp: new Date(),
    },
  ]);
  const [input, setInput] = useState("");
  const [typing, setTyping] = useState(false);
  const bottomRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    bottomRef.current?.scrollIntoView({ behavior: "smooth" });
  }, [messages]);

  const sendMessage = async (text?: string) => {
    const content = text || input.trim();
    if (!content) return;

    setInput("");
    const userMsg: Message = { id: Date.now(), role: "user", content, timestamp: new Date() };
    setMessages((prev) => [...prev, userMsg]);
    setTyping(true);

    await new Promise((r) => setTimeout(r, 1200 + Math.random() * 800));

    const botMsg: Message = {
      id: Date.now() + 1,
      role: "bot",
      content: getResponse(content),
      timestamp: new Date(),
    };
    setMessages((prev) => [...prev, botMsg]);
    setTyping(false);
  };

  const formatContent = (text: string) => {
    return text
      .replace(/\*\*(.*?)\*\*/g, '<strong class="text-white">$1</strong>')
      .replace(/```(\w+)?\n([\s\S]*?)```/g, '<pre class="mt-3 bg-brand-darker rounded-xl p-4 text-sm font-mono text-green-300 overflow-x-auto"><code>$2</code></pre>')
      .replace(/\n/g, "<br/>");
  };

  return (
    <div className="min-h-screen bg-brand-darker pt-20 pb-6 flex flex-col">
      <div className="max-w-4xl mx-auto px-4 flex-1 flex flex-col w-full">
        {/* Header */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          className="flex items-center gap-4 mb-6"
        >
          <div className="w-12 h-12 rounded-2xl bg-gradient-to-br from-green-500 to-emerald-700 flex items-center justify-center shadow-glow-cyan">
            <Bot className="w-6 h-6 text-white" />
          </div>
          <div>
            <h1 className="font-display font-bold text-2xl text-white">AlgoBot</h1>
            <p className="text-gray-400 text-sm">Your AI-powered coding mentor</p>
          </div>
          <div className="ml-auto flex items-center gap-2 text-sm text-green-400">
            <span className="w-2 h-2 rounded-full bg-green-400 animate-pulse" />
            Online
          </div>
        </motion.div>

        {/* Capabilities */}
        <div className="grid grid-cols-3 gap-3 mb-6">
          {[
            { icon: Code2, label: "Code Explanations", color: "text-cyan-400" },
            { icon: Zap, label: "Personalized Problems", color: "text-yellow-400" },
            { icon: BookOpen, label: "Concept Deep Dives", color: "text-purple-400" },
          ].map((c) => (
            <div key={c.label} className="glass rounded-xl border border-brand-border p-3 flex items-center gap-2">
              <c.icon className={`w-4 h-4 ${c.color}`} />
              <span className="text-xs text-gray-400">{c.label}</span>
            </div>
          ))}
        </div>

        {/* Chat */}
        <div className="flex-1 glass rounded-2xl border border-brand-border flex flex-col overflow-hidden">
          <div className="flex-1 overflow-y-auto p-6 space-y-6 min-h-[400px] max-h-[500px]">
            <AnimatePresence>
              {messages.map((msg) => (
                <motion.div
                  key={msg.id}
                  initial={{ opacity: 0, y: 10 }}
                  animate={{ opacity: 1, y: 0 }}
                  className={`flex gap-3 ${msg.role === "user" ? "flex-row-reverse" : ""}`}
                >
                  <div className={`w-8 h-8 rounded-full flex items-center justify-center shrink-0 ${
                    msg.role === "bot"
                      ? "bg-gradient-to-br from-green-500 to-emerald-700"
                      : "bg-gradient-to-br from-brand-primary to-brand-secondary"
                  }`}>
                    {msg.role === "bot" ? (
                      <Bot className="w-4 h-4 text-white" />
                    ) : (
                      <User className="w-4 h-4 text-white" />
                    )}
                  </div>
                  <div
                    className={`max-w-[80%] rounded-2xl px-4 py-3 text-sm leading-relaxed ${
                      msg.role === "bot"
                        ? "bg-brand-surface border border-brand-border text-gray-300"
                        : "bg-gradient-to-br from-brand-primary to-brand-secondary text-white"
                    }`}
                    dangerouslySetInnerHTML={{ __html: formatContent(msg.content) }}
                  />
                </motion.div>
              ))}
            </AnimatePresence>

            {typing && (
              <motion.div
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                className="flex gap-3"
              >
                <div className="w-8 h-8 rounded-full bg-gradient-to-br from-green-500 to-emerald-700 flex items-center justify-center">
                  <Bot className="w-4 h-4 text-white" />
                </div>
                <div className="bg-brand-surface border border-brand-border rounded-2xl px-4 py-3">
                  <div className="flex gap-1">
                    {[0, 1, 2].map((i) => (
                      <motion.span
                        key={i}
                        className="w-2 h-2 rounded-full bg-gray-400"
                        animate={{ opacity: [0.3, 1, 0.3] }}
                        transition={{ repeat: Infinity, duration: 1, delay: i * 0.2 }}
                      />
                    ))}
                  </div>
                </div>
              </motion.div>
            )}
            <div ref={bottomRef} />
          </div>

          {/* Suggestions */}
          <div className="px-4 py-3 border-t border-brand-border flex gap-2 overflow-x-auto scrollbar-none">
            {suggestions.map((s) => (
              <button
                key={s}
                onClick={() => sendMessage(s)}
                className="shrink-0 text-xs px-3 py-1.5 glass border border-brand-border text-gray-400 hover:text-white hover:border-brand-primary/50 rounded-full transition-all"
              >
                {s}
              </button>
            ))}
          </div>

          {/* Input */}
          <div className="p-4 border-t border-brand-border">
            <form
              onSubmit={(e) => { e.preventDefault(); sendMessage(); }}
              className="flex gap-3"
            >
              <input
                type="text"
                value={input}
                onChange={(e) => setInput(e.target.value)}
                placeholder="Ask AlgoBot anything about coding..."
                className="flex-1 px-4 py-3 bg-brand-surface border border-brand-border rounded-xl text-sm text-white placeholder-gray-600 focus:outline-none focus:border-brand-primary transition-colors"
              />
              <button
                type="submit"
                disabled={!input.trim() || typing}
                className="p-3 bg-gradient-to-r from-green-500 to-emerald-600 text-white rounded-xl hover:opacity-90 transition-all disabled:opacity-50"
                aria-label="Send message"
              >
                {typing ? <RefreshCw className="w-5 h-5 animate-spin" /> : <Send className="w-5 h-5" />}
              </button>
            </form>
          </div>
        </div>
      </div>
    </div>
  );
}
