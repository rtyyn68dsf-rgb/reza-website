"use client";

import { useState, useRef, useEffect } from "react";
import type { Locale } from "@/i18n/config";
import { cn } from "@/lib/cn";

/**
 * JARVIS Chat Widget (L4 — UI Interaction Layer)
 *
 * Een minimale, self-contained chat-UI die een vraag stelt
 * via POST /api/jarvis en het antwoord in markdown toont.
 *
 * Design-principes (per Hermes desktop-widget conventie):
 * • Transparante achtergrond, erft app-fonts en thema-tokens
 * • Geen page-chrome, geen centering wrappers
 * • Content flush-left, viewport-width fillend
 *
 * Zie TASK-HEALTH-006 — architectuurdefinitie.
 */

type JarvisMessage = {
  id: string;
  role: "user" | "assistant" | "system";
  content: string;
  timestamp: number;
};

type JarvisChatWidgetProps = {
  locale: Locale;
  /** Optionele className voor positioning door de caller. */
  className?: string;
};

/** FAQ-button type (wordt geladen via /api/jarvis/faqs). */
type FaqButton = {
  id: string;
  label: string;
  query: string;
};

const WELCOME_MSG =
  "Hoi! Ik ben JARVIS, je wetenschappelijke assistent van REZA. Stel me een vraag over krachttraining, voeding, of herstel — gebaseerd op onze evidence library van 160 studies.";

// Pure helpers (geen Date.now / impure calls tijdens render)
function nextId(): string {
  return `msg_${crypto.randomUUID().slice(0, 8)}`;
}

function safeTimestamp(): number {
  return Date.now();
}

export function JarvisChatWidget({ locale, className }: JarvisChatWidgetProps) {
  const [isOpen, setIsOpen] = useState(false);
  // Welcome message via initializer — geen setState-in-effect
  const [messages, setMessages] = useState<JarvisMessage[]>(() => [
    {
      id: "welcome",
      role: "system",
      content: WELCOME_MSG,
      timestamp: safeTimestamp(),
    },
  ]);
  const [input, setInput] = useState("");
  const [isLoading, setIsLoading] = useState(false);
  const [faqs, setFaqs] = useState<FaqButton[]>([]);
  const [showFaqs, setShowFaqs] = useState(true);
  const inputRef = useRef<HTMLInputElement>(null);
  const messagesEndRef = useRef<HTMLDivElement>(null);

  // Laad FAQs bij openen — ALLEEN fetch, geen setMessages in effect
  useEffect(() => {
    if (!isOpen) return;
    const loadFaqs = async () => {
      try {
        const res = await fetch(`/api/jarvis/faqs?locale=${locale}`);
        if (res.ok) {
          const data = await res.json();
          setFaqs(data.faqs ?? []);
        }
      } catch {
        // Silent fail — FAQ's zijn een convenience, niet kritisch
      }
    };
    loadFaqs();
  }, [isOpen, locale]);

  // Scroll to bottom bij nieuwe messages
  useEffect(() => {
    messagesEndRef.current?.scrollTo({ top: messagesEndRef.current.scrollHeight, behavior: "smooth" });
  }, [messages]);

  // Auto-focus input
  useEffect(() => {
    if (isOpen && inputRef.current) {
      inputRef.current.focus();
    }
  }, [isOpen, isLoading]);

  async function sendMessage(text: string) {
    if (!text.trim() || isLoading) return;

    const userMsg: JarvisMessage = {
      id: nextId(),
      role: "user",
      content: text,
      timestamp: safeTimestamp(),
    };
    setMessages((prev) => [...prev, userMsg]);
    setIsLoading(true);
    setShowFaqs(false);

    try {
      const res = await fetch("/api/jarvis", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ query: text, locale }),
      });

      if (!res.ok) {
        const contentType = res.headers.get("content-type");
        if (contentType?.includes("application/json")) {
          const err = await res.json();
          throw new Error(err.error ?? `Server error (${res.status})`);
        }
        throw new Error(`Server reageerde niet (probeer het later opnieuw)`);
      }

      const data = await res.json();
      const assistantMsg: JarvisMessage = {
        id: nextId(),
        role: "assistant",
        content: data.answer,
        timestamp: safeTimestamp(),
      };
      setMessages((prev) => [...prev, assistantMsg]);
    } catch (err) {
      const errorMsg: JarvisMessage = {
        id: nextId(),
        role: "system",
        content: `Fout: ${err instanceof Error ? err.message : String(err)}`,
        timestamp: safeTimestamp(),
      };
      setMessages((prev) => [...prev, errorMsg]);
    } finally {
      setIsLoading(false);
      setInput("");
    }
  }

  function handleSubmit(e: React.FormEvent) {
    e.preventDefault();
    sendMessage(input);
  }

  function handleFaqClick(query: string) {
    sendMessage(query);
  }

  return (
    <div className={cn("fixed bottom-6 right-6 z-50", className)}>
      {/* Floating toggle button */}
      {!isOpen && (
        <button
          type="button"
          onClick={() => setIsOpen(true)}
          className="flex h-14 w-14 items-center justify-center rounded-full border border-[var(--border)] bg-[var(--card)] text-[var(--foreground)] shadow-lg transition-all duration-200 hover:scale-105 hover:border-[var(--accent)]"
          aria-label="Open JARVIS assistent"
        >
          <svg width="24" height="24" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
            <path d="M12 2L2 7v10c0 5 5 12 10 12s10-7 10-12L12 2z" stroke="currentColor" strokeWidth="2" />
            <path d="M9 12l2 2 2-2" stroke="currentColor" strokeWidth="2" strokeLinecap="square" />
          </svg>
        </button>
      )}

      {/* Chat window */}
      {isOpen && (
        <div className="flex h-96 w-80 flex-col rounded-lg border border-[var(--border)] bg-[var(--card)] text-[var(--foreground)] shadow-xl">
          {/* Header */}
          <div className="flex items-center justify-between border-b border-[var(--border)] px-4 py-3">
            <span className="font-medium">JARVIS — REZA Assistant</span>
            <button
              type="button"
              onClick={() => setIsOpen(false)}
              className="text-[var(--muted-foreground)] hover:text-[var(--foreground)]"
              aria-label="Sluiten"
            >
              ✕
            </button>
          </div>

          {/* Messages */}
          <div ref={messagesEndRef} className="flex-1 overflow-y-auto px-4 py-4">
            {messages.map((msg) => (
              <div key={msg.id} className="mb-4">
                {msg.role === "system" ? (
                  <div className="rounded-lg bg-[var(--accent)]/10 px-3 py-2 text-sm text-[var(--muted-foreground)]">
                    {msg.content}
                  </div>
                ) : msg.role === "user" ? (
                  <div className="ml-auto max-w-[80%] rounded-lg bg-[var(--accent)] px-3 py-2 text-sm">
                    {msg.content}
                  </div>
                ) : (
                  <div
                    className="prose prose-sm max-w-[90%] text-sm text-[var(--foreground)] [prose_a]:text-[var(--accent)] [prose_a]:underline"
                    dangerouslySetInnerHTML={{
                      __html: markdownToHtml(msg.content),
                    }}
                  />
                )}
              </div>
            ))}

            {isLoading && (
              <div className="py-2 text-sm text-[var(--muted-foreground)]">
                🤖 JARVIS denkt na...
              </div>
            )}

            {/* FAQ buttons */}
            {showFaqs && faqs.length > 0 && !isLoading && (
              <div className="mt-2 flex flex-wrap gap-2">
                {faqs.map((f) => (
                  <button
                    key={f.id}
                    type="button"
                    onClick={() => handleFaqClick(f.query)}
                    className="rounded-full border border-[var(--border)] px-3 py-1.5 text-xs text-[var(--muted-foreground)] transition-colors hover:border-[var(--accent)] hover:bg-[var(--accent)]/10"
                  >
                    {f.label}
                  </button>
                ))}
              </div>
            )}
          </div>

          {/* Input */}
          <form onSubmit={handleSubmit} className="flex gap-2 border-t border-[var(--border)] p-3">
            <input
              ref={inputRef}
              type="text"
              value={input}
              onChange={(e) => setInput(e.target.value)}
              placeholder="Stel een vraag..."
              className="flex-1 border-0 bg-transparent text-sm text-[var(--foreground)] placeholder-[var(--muted-foreground)] focus:outline-none"
              disabled={isLoading}
              maxLength={500}
            />
            <button
              type="submit"
              disabled={isLoading || !input.trim()}
              className="text-[var(--accent)] hover:text-[var(--accent)]/80 disabled:opacity-50"
              aria-label="Versturen"
            >
              →
            </button>
          </form>
        </div>
      )}
    </div>
  );
}

/**
 * Minimal markdown → HTML renderer with list support.
 * No external dependency — supports headings, bold, italic, code, links,
 * unordered lists (- or *), ordered lists, and newlines.
 */
function markdownToHtml(md: string): string {
  // Process block-level elements first (lists, headings)
  let html = md;

  // Process unordered lists (- or *)
  html = html.replace(/(?:^|\n)(?:\s*[-*]\s+.+(?:\n|$)*)+/g, (match) => {
    const items = match
      .trim()
      .split("\n")
      .filter(line => line.trim().match(/^\s*[-*]\s+/))
      .map(line => {
        const content = line.trim().replace(/^[-*]\s+/, "");
        return `<li>${content}</li>`;
      })
      .join("");
    return `\n<ul>${items}</ul>\n`;
  });

  // Process ordered lists (1. 2. 3.)
  html = html.replace(/(?:^|\n)(?:\s*\d+\.\s+.*(?:\n|$)*)+/g, (match) => {
    const items = match
      .trim()
      .split("\n")
      .filter(line => line.trim().match(/^\s*\d+\.\s+/))
      .map(line => {
        const content = line.trim().replace(/^\d+\.\s+/, "");
        return `<li>${content}</li>`;
      })
      .join("");
    return `\n<ol>${items}</ol>\n`;
  });

  // Process headings
  html = html
    .replace(/^### (.*$)/gm, "<h3>$1</h3>")
    .replace(/^## (.*$)/gm, "<h2>$1</h2>")
    .replace(/^# (.*$)/gm, "<h1>$1</h1>");

  // Process inline elements
  html = html
    .replace(/\*\*(.*?)\*\*/g, "<strong>$1</strong>")
    .replace(/\*(.*?)\*/g, "<em>$1</em>")
    .replace(/`(.*?)`/g, "<code>$1</code>")
    .replace(
      /\[([^\]]+)\]\(([^)]+)\)/g,
      '<a href="$2">$1</a>',
    );

  // Convert remaining newlines to <br>
  html = html.replace(/\n/g, "<br>");

  return html;
}
