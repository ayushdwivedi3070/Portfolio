'use client';

import React, { useEffect, useRef, useState } from 'react';
import { Terminal, X } from 'lucide-react';
import { personalInfo } from './personal-info';

interface DevTerminalModalProps {
  open: boolean;
  onClose: () => void;
}

interface Line {
  cmd?: string;
  out: string;
}

const COMMANDS: Record<string, string> = {
  help: 'Available commands: whoami, skills, projects, eduportal, education, contact, clear',
  whoami: `${personalInfo.name} — ${personalInfo.title} | B.Tech CSE '27 (Rawal Institute of Engineering & Technology) | ${personalInfo.location}`,
  skills:
    'Frontend: React 19, Next.js, TypeScript, Tailwind CSS\nBackend: Node.js, Express.js, Python, Django, DRF\nDatabase & Cloud: Supabase, PostgreSQL, Docker, AWS, Render',
  projects:
    '1. EduPortal — College Management System (Live: https://eduportal-college-management.onrender.com)\n2. Compliance Scanner — Legal Metrology AI (Python, OCR)\n3. Developer Portfolio (Next.js, TypeScript, Weather & Particle Canvas)',
  eduportal:
    'EduPortal: Full-stack multi-role College Management System.\nRoles: Student, Teacher, Admin (with Admin email allowlist & approval).\nLive: https://eduportal-college-management.onrender.com\nGitHub: https://github.com/ayushdwivedi3070/eduportal-college-management',
  education:
    '• B.Tech CSE (2023–2027) — Rawal Institute of Engineering & Technology\n• Class XII (2023) — HBSE (67%)\n• Class X (2021) — HBSE (82%)',
  contact: `Email: ${personalInfo.email}\nPhone: ${personalInfo.phone}\nLinkedIn: ${personalInfo.linkedin}\nGitHub: ${personalInfo.github}`,
};

export const DevTerminalModal = ({ open, onClose }: DevTerminalModalProps) => {
  const dialogRef = useRef<HTMLDialogElement>(null);
  const [input, setInput] = useState('');
  const [history, setHistory] = useState<Line[]>([
    {
      out: 'Welcome to AyushOS v1.0. Type "help" or click a command below.',
    },
  ]);

  useEffect(() => {
    const dlg = dialogRef.current;
    if (!dlg) return;
    if (open && !dlg.open) dlg.showModal();
    else if (!open && dlg.open) dlg.close();
  }, [open]);

  const runCommand = (raw: string) => {
    const cmd = raw.trim().toLowerCase();
    if (!cmd) return;
    if (cmd === 'clear') {
      setHistory([]);
      setInput('');
      return;
    }
    const reply =
      COMMANDS[cmd] ||
      `Command not found: "${cmd}". Type "help" to see available commands.`;
    setHistory((prev) => [...prev, { cmd, out: reply }]);
    setInput('');
  };

  return (
    <dialog
      ref={dialogRef}
      aria-label="Developer Terminal"
      onClose={onClose}
      onClick={(e) => {
        const dlg = dialogRef.current;
        if (!dlg) return;
        const r = dlg.getBoundingClientRect();
        if (e.clientX < r.left || e.clientX > r.right || e.clientY < r.top || e.clientY > r.bottom) {
          onClose();
        }
      }}
    >
      <div className="flex items-center justify-between border-b border-[var(--border)] bg-[var(--surface-muted)] px-5 py-3">
        <div className="flex items-center gap-2 text-xs font-bold">
          <Terminal className="h-4 w-4 text-[var(--accent)]" />
          <span className="mono-label">ayush@portfolio:~$</span>
        </div>
        <button
          type="button"
          onClick={onClose}
          aria-label="Close terminal"
          className="rounded-lg p-1 text-[var(--muted)] hover:text-[var(--foreground)]"
        >
          <X className="h-4 w-4" />
        </button>
      </div>

      <div className="bg-[#090b0a] p-4 font-mono text-xs text-emerald-300">
        <div className="h-64 space-y-3 overflow-y-auto pr-1">
          {history.map((item, i) => (
            <div key={i} className="space-y-1">
              {item.cmd && (
                <div className="text-slate-400">
                  <span className="text-emerald-400">$</span> {item.cmd}
                </div>
              )}
              <pre className="whitespace-pre-wrap leading-relaxed text-emerald-200/90">
                {item.out}
              </pre>
            </div>
          ))}
        </div>

        <div className="mt-3 flex flex-wrap gap-1.5 border-t border-white/10 pt-3">
          {['whoami', 'skills', 'eduportal', 'contact', 'clear'].map((chip) => (
            <button
              key={chip}
              type="button"
              onClick={() => runCommand(chip)}
              className="rounded-md border border-emerald-500/30 bg-emerald-500/10 px-2 py-0.5 text-[10px] text-emerald-300 hover:bg-emerald-500/20"
            >
              {chip}
            </button>
          ))}
        </div>

        <form
          onSubmit={(e) => {
            e.preventDefault();
            runCommand(input);
          }}
          className="mt-3 flex items-center gap-2 border-t border-white/10 pt-3"
        >
          <span className="text-emerald-400">$</span>
          <input
            autoFocus
            value={input}
            onChange={(e) => setInput(e.target.value)}
            placeholder="Type a command (e.g. help)..."
            className="flex-1 bg-transparent text-xs text-white outline-none placeholder:text-slate-500"
          />
        </form>
      </div>
    </dialog>
  );
};
