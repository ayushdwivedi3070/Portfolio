'use client';

import React, { useState } from 'react';
import { MessageCircle, Send, Sparkles, X } from 'lucide-react';
import { personalInfo } from './personal-info';

interface ChatMsg {
  from: 'bot' | 'user';
  text: string;
}

const QUICK_PROMPTS = [
  'Tell me about EduPortal',
  'What is Ayush’s tech stack?',
  'Is Ayush available for hire?',
  'How can I contact Ayush?',
];

function getReply(query: string): string {
  const q = query.toLowerCase();
  if (q.includes('eduportal') || q.includes('project') || q.includes('college')) {
    return 'EduPortal is Ayush’s flagship full-stack College Management System built with React, TypeScript, Express.js, and Supabase (16 PostgreSQL tables + Storage). It features Student, Teacher, and Admin portals and is live at https://eduportal-college-management.onrender.com.';
  }
  if (q.includes('stack') || q.includes('skill') || q.includes('tech')) {
    return 'Ayush specializes in React, Next.js, TypeScript, Tailwind CSS, Node.js, Express.js, Python, Django, PostgreSQL, Supabase, Docker, and AWS.';
  }
  if (q.includes('hire') || q.includes('available') || q.includes('job') || q.includes('intern')) {
    return 'Yes! Ayush is pursuing B.Tech CSE (2023–2027) and is actively open to Software Engineer / Full-Stack Developer internships and roles.';
  }
  if (q.includes('contact') || q.includes('email') || q.includes('phone')) {
    return `You can reach Ayush at ${personalInfo.email} or ${personalInfo.phone}, or connect on LinkedIn (/in/ayushdwivedi30).`;
  }
  return `Thanks for asking! You can explore Ayush’s projects above or email him directly at ${personalInfo.email}.`;
}

export const AskAyushWidget = () => {
  const [open, setOpen] = useState(false);
  const [input, setInput] = useState('');
  const [messages, setMessages] = useState<ChatMsg[]>([
    {
      from: 'bot',
      text: "Hi! I'm Ayush's portfolio assistant. Ask me about his projects, skills, or availability.",
    },
  ]);

  const send = (text: string) => {
    const clean = text.trim();
    if (!clean) return;
    setMessages((prev) => [
      ...prev,
      { from: 'user', text: clean },
      { from: 'bot', text: getReply(clean) },
    ]);
    setInput('');
  };

  return (
    <div className="fixed right-5 bottom-5 z-40">
      {open && (
        <div className="mb-3 flex w-[min(21rem,calc(100vw-2.5rem))] flex-col overflow-hidden rounded-2xl border border-[var(--border)] bg-[var(--surface)] shadow-2xl">
          <div className="flex items-center justify-between border-b border-[var(--border)] bg-[var(--surface-muted)] px-4 py-3">
            <div className="flex items-center gap-2 text-xs font-bold">
              <Sparkles className="h-3.5 w-3.5 text-[var(--accent)]" />
              Ask about Ayush
            </div>
            <button
              type="button"
              onClick={() => setOpen(false)}
              aria-label="Close assistant"
              className="rounded-lg p-1 text-[var(--muted)] hover:text-[var(--foreground)]"
            >
              <X className="h-4 w-4" />
            </button>
          </div>

          <div className="max-h-64 space-y-2.5 overflow-y-auto p-3 text-xs">
            {messages.map((m, i) => (
              <div key={i} className={`flex ${m.from === 'user' ? 'justify-end' : 'justify-start'}`}>
                <div
                  className={`max-w-[85%] rounded-xl px-3 py-2 leading-relaxed ${
                    m.from === 'user'
                      ? 'bg-[var(--accent)] text-white'
                      : 'bg-[var(--surface-muted)] text-[var(--foreground)]'
                  }`}
                >
                  {m.text}
                </div>
              </div>
            ))}
          </div>

          <div className="flex flex-wrap gap-1 border-t border-[var(--border)] px-3 py-2">
            {QUICK_PROMPTS.map((q) => (
              <button
                key={q}
                type="button"
                onClick={() => send(q)}
                className="rounded-full border border-[var(--border)] px-2.5 py-1 text-[10px] font-medium text-[var(--muted)] hover:border-[var(--accent)] hover:text-[var(--foreground)]"
              >
                {q}
              </button>
            ))}
          </div>

          <form
            onSubmit={(e) => {
              e.preventDefault();
              send(input);
            }}
            className="flex gap-2 border-t border-[var(--border)] p-2.5"
          >
            <input
              value={input}
              onChange={(e) => setInput(e.target.value)}
              placeholder="Ask a question..."
              className="flex-1 rounded-xl border border-[var(--border)] bg-[var(--background)] px-3 py-1.5 text-xs outline-none focus:border-[var(--accent)]"
            />
            <button
              type="submit"
              aria-label="Send question"
              className="rounded-xl bg-[var(--accent)] p-2 text-white hover:opacity-90"
            >
              <Send className="h-3.5 w-3.5" />
            </button>
          </form>
        </div>
      )}

      <button
        type="button"
        onClick={() => setOpen((v) => !v)}
        aria-label="Ask about Ayush"
        className="flex h-12 w-12 items-center justify-center rounded-full border border-[var(--border)] bg-[var(--surface)] text-[var(--foreground)] shadow-xl transition hover:scale-105 hover:border-[var(--accent)]"
      >
        {open ? <X className="h-5 w-5" /> : <MessageCircle className="h-5 w-5 text-[var(--accent)]" />}
      </button>
    </div>
  );
};
