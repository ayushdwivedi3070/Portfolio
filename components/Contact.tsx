'use client';

import React, { useState } from 'react';
import { AlertCircle, Check, CheckCircle2, Copy, Github, Linkedin, Mail, Send } from 'lucide-react';
import { SectionHeading } from './SectionHeading';
import { Reveal } from './MotionPrimitives';
import { personalInfo } from './personal-info';

export const Contact = () => {
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [subject, setSubject] = useState('');
  const [message, setMessage] = useState('');
  const [sending, setSending] = useState(false);
  const [sent, setSent] = useState(false);
  const [error, setError] = useState('');
  const [copied, setCopied] = useState(false);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setSending(true);
    setSent(false);
    setError('');

    try {
      const res = await fetch(`https://formsubmit.co/ajax/${personalInfo.email}`, {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
          Accept: 'application/json',
        },
        body: JSON.stringify({
          name,
          email,
          _subject: `[Portfolio] ${subject || 'New Inquiry'} — ${name}`,
          message,
          _captcha: 'false',
        }),
      });

      const data = await res.json().catch(() => ({}));
      if (!res.ok || data.success === 'false') {
        throw new Error(data.message || 'Could not send message right now.');
      }

      setSent(true);
      setName('');
      setEmail('');
      setSubject('');
      setMessage('');
    } catch (err: any) {
      setError(
        err?.message ||
          `Failed to send automatically. Please email ${personalInfo.email} directly.`
      );
    } finally {
      setSending(false);
    }
  };

  const copyEmail = () => {
    navigator.clipboard.writeText(personalInfo.email);
    setCopied(true);
    setTimeout(() => setCopied(false), 1800);
  };

  return (
    <section
      id="contact"
      className="section-padding border-t border-[var(--border)] bg-[var(--surface-muted)]/40"
    >
      <div className="mx-auto max-w-6xl">
        <Reveal>
          <SectionHeading
            eyebrow="Get In Touch"
            title="Let's Build Something Great"
            subtitle="Have an internship, freelance project, or full-stack role in mind? Reach out anytime."
          />
        </Reveal>

        <div className="grid gap-8 lg:grid-cols-[1.2fr_0.8fr]">
          <Reveal delay={0.05}>
            <form onSubmit={handleSubmit} className="surface-card space-y-4 p-6 sm:p-8">
              {sent && (
                <div className="flex items-start gap-2 rounded-xl border border-emerald-500/30 bg-emerald-500/10 px-4 py-3 text-sm font-medium text-emerald-600 dark:text-emerald-400">
                  <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0" />
                  <span>
                    Message sent to {personalInfo.email}! (If this is your first test, check your Gmail inbox/spam once to click the FormSubmit &ldquo;Activate Form&rdquo; link.)
                  </span>
                </div>
              )}

              {error && (
                <div className="flex items-start gap-2 rounded-xl border border-red-500/30 bg-red-500/10 px-4 py-3 text-sm font-medium text-red-600 dark:text-red-400">
                  <AlertCircle className="mt-0.5 h-4 w-4 shrink-0" />
                  <span>{error}</span>
                </div>
              )}

              <div className="grid gap-4 sm:grid-cols-2">
                <div>
                  <label className="mb-1.5 block text-xs font-semibold uppercase tracking-wider text-[var(--muted)]">
                    Name
                  </label>
                  <input
                    type="text"
                    required
                    value={name}
                    onChange={(e) => setName(e.target.value)}
                    placeholder="Your name"
                    className="w-full rounded-xl border border-[var(--border)] bg-[var(--background)] px-3.5 py-2.5 text-sm outline-none focus:border-[var(--accent)]"
                  />
                </div>
                <div>
                  <label className="mb-1.5 block text-xs font-semibold uppercase tracking-wider text-[var(--muted)]">
                    Email
                  </label>
                  <input
                    type="email"
                    required
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    placeholder="you@example.com"
                    className="w-full rounded-xl border border-[var(--border)] bg-[var(--background)] px-3.5 py-2.5 text-sm outline-none focus:border-[var(--accent)]"
                  />
                </div>
              </div>

              <div>
                <label className="mb-1.5 block text-xs font-semibold uppercase tracking-wider text-[var(--muted)]">
                  Subject
                </label>
                <input
                  type="text"
                  required
                  value={subject}
                  onChange={(e) => setSubject(e.target.value)}
                  placeholder="Project collaboration / Job opportunity"
                  className="w-full rounded-xl border border-[var(--border)] bg-[var(--background)] px-3.5 py-2.5 text-sm outline-none focus:border-[var(--accent)]"
                />
              </div>

              <div>
                <label className="mb-1.5 block text-xs font-semibold uppercase tracking-wider text-[var(--muted)]">
                  Message
                </label>
                <textarea
                  rows={4}
                  required
                  value={message}
                  onChange={(e) => setMessage(e.target.value)}
                  placeholder="Tell me about your project or role..."
                  className="w-full rounded-xl border border-[var(--border)] bg-[var(--background)] px-3.5 py-2.5 text-sm outline-none focus:border-[var(--accent)]"
                />
              </div>

              <button
                type="submit"
                disabled={sending}
                className="inline-flex items-center gap-2 rounded-xl bg-gradient-to-r from-[var(--accent)] to-[var(--accent-secondary)] px-6 py-3 text-sm font-semibold text-white transition hover:opacity-90 disabled:opacity-60"
              >
                <Send className="h-4 w-4" />
                {sending ? 'Sending...' : 'Send Message'}
              </button>
            </form>
          </Reveal>

          <Reveal delay={0.1}>
            <div className="surface-card p-6">
              <h3 className="text-base font-bold">Direct Contact</h3>
              <p className="mt-1 text-sm text-[var(--muted)]">
                Prefer a quick email or LinkedIn message? Reach me directly here:
              </p>

              <div className="mt-5 space-y-3">
                <button
                  type="button"
                  onClick={copyEmail}
                  className="flex w-full items-center justify-between rounded-xl border border-[var(--border)] bg-[var(--background)] px-4 py-3 text-sm font-medium hover:border-[var(--accent)]"
                >
                  <span className="flex items-center gap-2.5 truncate">
                    <Mail className="h-4 w-4 shrink-0 text-[var(--accent)]" />
                    <span className="truncate">{personalInfo.email}</span>
                  </span>
                  {copied ? (
                    <Check className="h-4 w-4 text-emerald-500" />
                  ) : (
                    <Copy className="h-4 w-4 text-[var(--muted)]" />
                  )}
                </button>

                <a
                  href={personalInfo.linkedin}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex items-center gap-2.5 rounded-xl border border-[var(--border)] bg-[var(--background)] px-4 py-3 text-sm font-medium hover:border-[var(--accent)]"
                >
                  <Linkedin className="h-4 w-4 text-[var(--accent)]" />
                  LinkedIn — /in/ayushdwivedi30
                </a>

                <a
                  href={personalInfo.github}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex items-center gap-2.5 rounded-xl border border-[var(--border)] bg-[var(--background)] px-4 py-3 text-sm font-medium hover:border-[var(--accent)]"
                >
                  <Github className="h-4 w-4 text-[var(--accent)]" />
                  GitHub — @ayushdwivedi3070
                </a>
              </div>
            </div>
          </Reveal>
        </div>
      </div>
    </section>
  );
};
