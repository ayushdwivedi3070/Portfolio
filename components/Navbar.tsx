'use client';

import { useEffect, useRef, useState } from 'react';
import {
  ArrowUpRight,
  Check,
  CloudRain,
  Copy,
  Menu,
  Moon,
  Snowflake,
  Sparkles,
  Sun,
  SunMedium,
  Terminal,
  X,
} from 'lucide-react';
import Link from 'next/link';
import { personalInfo } from './personal-info';
import { AtmosphereMode } from './AtmosphereCanvas';

interface NavbarProps {
  links: { href: string; label: string }[];
  atmosphere: AtmosphereMode;
  weatherLabel: string;
  weatherInfo: string;
  onOpenTerminal: () => void;
}

const WEATHER_ICONS: Record<AtmosphereMode, typeof SunMedium> = {
  sunlight: SunMedium,
  rain: CloudRain,
  snow: Snowflake,
  starlight: Sparkles,
  clear: SunMedium,
};

export const Navbar = ({
  links,
  atmosphere,
  weatherLabel,
  weatherInfo,
  onOpenTerminal,
}: NavbarProps) => {
  const [cmdOpen, setCmdOpen] = useState(false);
  const [copied, setCopied] = useState(false);
  const [scheme, setScheme] = useState<'light' | 'dark'>('dark');
  const cmdDialogRef = useRef<HTMLDialogElement>(null);

  useEffect(() => {
    const stored = localStorage.getItem('color-scheme');
    if (stored === 'light' || stored === 'dark') {
      setScheme(stored);
    } else {
      setScheme(window.matchMedia('(prefers-color-scheme: dark)').matches ? 'dark' : 'light');
    }

    const onKey = (e: KeyboardEvent) => {
      if ((e.metaKey || e.ctrlKey) && e.key.toLowerCase() === 'k') {
        e.preventDefault();
        setCmdOpen((v) => !v);
      }
    };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, []);

  useEffect(() => {
    const dlg = cmdDialogRef.current;
    if (!dlg) return;
    if (cmdOpen && !dlg.open) dlg.showModal();
    else if (!cmdOpen && dlg.open) dlg.close();
  }, [cmdOpen]);

  const toggleTheme = () => {
    const sysDark = window.matchMedia('(prefers-color-scheme: dark)').matches;
    const sysScheme = sysDark ? 'dark' : 'light';
    const target = scheme === 'dark' ? 'light' : 'dark';
    const meta = document.querySelector('meta[name="color-scheme"]');
    if (target === sysScheme) {
      localStorage.removeItem('color-scheme');
      if (meta) meta.setAttribute('content', 'light dark');
    } else {
      localStorage.setItem('color-scheme', target);
      if (meta) meta.setAttribute('content', target);
    }
    setScheme(target);
  };

  const copyEmail = () => {
    navigator.clipboard.writeText(personalInfo.email);
    setCopied(true);
    setTimeout(() => setCopied(false), 1800);
  };

  const ActiveWeatherIcon = WEATHER_ICONS[atmosphere];

  return (
    <>
      {/* poulo.site Floating Top-Center Pill Header */}
      <header className="fixed inset-x-0 top-0 z-40">
        <div className="pointer-events-none absolute inset-x-0 top-0 h-24 bg-gradient-to-b from-[var(--background)] via-[var(--background)]/80 to-transparent" />
        <div className="relative mx-auto flex max-w-6xl items-center justify-between gap-3 px-4 py-4 sm:px-6">
          <Link
            href="/"
            className="inline-flex items-center gap-2 rounded-full border border-[var(--border)] bg-[var(--surface)]/80 px-3.5 py-1.5 backdrop-blur-md"
          >
            <span className="flex h-6 w-6 items-center justify-center rounded-full bg-[var(--accent)] text-[11px] font-bold text-white">
              {personalInfo.initials}
            </span>
            <span className="hidden text-xs font-semibold text-[var(--foreground)] sm:inline">
              Ayush Dwivedi
            </span>
          </Link>

          {/* Center Floating Pill (Menu + Auto Weather + Theme + CTA) */}
          <div className="flex items-center gap-1.5 rounded-full border border-[var(--border)] bg-[var(--surface)]/85 p-1.5 shadow-lg backdrop-blur-xl">
            <button
              type="button"
              onClick={() => setCmdOpen(true)}
              aria-label="Open navigation menu"
              className="inline-flex items-center gap-1.5 rounded-full border border-[var(--border)] bg-[var(--background)] px-3 py-1.5 text-xs font-semibold text-[var(--foreground)] transition hover:border-[var(--accent)]"
            >
              <Menu className="h-3.5 w-3.5" />
              <span>Menu</span>
            </button>

            {/* Automatic Live Weather Status Pill (read-only) */}
            <div
              title={weatherInfo}
              className="hidden items-center gap-1.5 rounded-full bg-[var(--accent-soft)] px-3 py-1 text-[11px] font-medium text-[var(--accent)] sm:inline-flex"
            >
              <ActiveWeatherIcon className="h-3.5 w-3.5" />
              <span>{weatherLabel}</span>
            </div>

            <div className="hidden h-4 w-[1px] bg-[var(--border)] sm:block" />

            <button
              type="button"
              onClick={onOpenTerminal}
              aria-label="Open developer terminal"
              title="Developer Terminal"
              className="rounded-full p-2 text-[var(--muted)] transition hover:bg-[var(--surface-muted)] hover:text-[var(--foreground)]"
            >
              <Terminal className="h-3.5 w-3.5" />
            </button>

            <button
              type="button"
              onClick={toggleTheme}
              aria-label={scheme === 'dark' ? 'Switch to light theme' : 'Switch to dark theme'}
              className="rounded-full p-2 text-[var(--muted)] transition hover:bg-[var(--surface-muted)] hover:text-[var(--foreground)]"
            >
              {scheme === 'dark' ? <Sun className="h-3.5 w-3.5" /> : <Moon className="h-3.5 w-3.5" />}
            </button>

            <a
              href="#contact"
              className="inline-flex items-center gap-1 rounded-full bg-[var(--foreground)] px-4 py-1.5 text-xs font-semibold text-[var(--background)] transition hover:opacity-90"
            >
              Hire Me
              <ArrowUpRight className="h-3.5 w-3.5" />
            </a>
          </div>
        </div>
      </header>

      {/* Command / Navigation Menu Dialog */}
      <dialog
        ref={cmdDialogRef}
        aria-label="Navigation Menu"
        onClose={() => setCmdOpen(false)}
        onClick={(e) => {
          const dlg = cmdDialogRef.current;
          if (!dlg) return;
          const r = dlg.getBoundingClientRect();
          if (e.clientX < r.left || e.clientX > r.right || e.clientY < r.top || e.clientY > r.bottom) {
            setCmdOpen(false);
          }
        }}
      >
        <div className="flex items-center justify-between border-b border-[var(--border)] px-5 py-3.5">
          <span className="mono-label text-xs font-semibold text-[var(--muted)]">Navigation &amp; Quick Actions</span>
          <button
            type="button"
            onClick={() => setCmdOpen(false)}
            aria-label="Close"
            className="rounded-lg p-1 text-[var(--muted)] hover:bg-[var(--surface-muted)]"
          >
            <X className="h-4 w-4" />
          </button>
        </div>
        <div className="space-y-3 p-4">
          <div className="grid grid-cols-2 gap-2">
            {links.map((l) => (
              <a
                key={l.href}
                href={l.href}
                onClick={() => setCmdOpen(false)}
                className="rounded-xl bg-[var(--surface-muted)] px-3.5 py-2.5 text-xs font-semibold hover:text-[var(--accent)]"
              >
                {l.label}
              </a>
            ))}
          </div>
          <button
            type="button"
            onClick={copyEmail}
            className="flex w-full items-center justify-between rounded-xl border border-[var(--border)] px-4 py-2.5 text-sm hover:bg-[var(--surface-muted)]"
          >
            <span className="flex items-center gap-2 font-medium">
              {copied ? (
                <Check className="h-4 w-4 text-emerald-500" />
              ) : (
                <Copy className="h-4 w-4 text-[var(--accent)]" />
              )}
              {copied ? 'Email copied to clipboard!' : `Copy Email (${personalInfo.email})`}
            </span>
          </button>
          <a
            href="https://eduportal-college-management.onrender.com"
            target="_blank"
            rel="noopener noreferrer"
            onClick={() => setCmdOpen(false)}
            className="flex w-full items-center justify-between rounded-xl border border-[var(--border)] px-4 py-2.5 text-sm hover:bg-[var(--surface-muted)]"
          >
            <span className="font-medium">Open Live Project: EduPortal</span>
            <ArrowUpRight className="h-4 w-4 text-[var(--accent)]" />
          </a>
        </div>
      </dialog>
    </>
  );
};
