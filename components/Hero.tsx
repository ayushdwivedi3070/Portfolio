'use client';

import Image from 'next/image';
import { useEffect, useRef, useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { ArrowUpRight, Clock, Download, FileText, Github, Linkedin, Mail, MapPin, X } from 'lucide-react';
import { dynamicTitles, personalInfo } from './personal-info';
import { ParticlePortrait } from './ParticlePortrait';

const TECH_MARQUEE = [
  'React 19',
  'Next.js',
  'TypeScript',
  'Tailwind CSS',
  'Node.js',
  'Express.js',
  'Supabase',
  'PostgreSQL',
  'Python',
  'Django',
  'Docker',
  'AWS',
];

export const Hero = () => {
  const [time, setTime] = useState('');
  const [titleIdx, setTitleIdx] = useState(0);
  const [resumeOpen, setResumeOpen] = useState(false);
  const resumeDialogRef = useRef<HTMLDialogElement>(null);

  useEffect(() => {
    const dlg = resumeDialogRef.current;
    if (!dlg) return;
    if (resumeOpen && !dlg.open) dlg.showModal();
    else if (!resumeOpen && dlg.open) dlg.close();
  }, [resumeOpen]);

  useEffect(() => {
    const updateClock = () => {
      setTime(
        new Date().toLocaleTimeString('en-IN', {
          timeZone: 'Asia/Kolkata',
          hour: '2-digit',
          minute: '2-digit',
          hour12: true,
        })
      );
    };
    updateClock();
    const clockId = setInterval(updateClock, 15000);
    const titleId = setInterval(() => setTitleIdx((p) => (p + 1) % dynamicTitles.length), 3200);
    return () => {
      clearInterval(clockId);
      clearInterval(titleId);
    };
  }, []);

  return (
    <section id="top" className="relative overflow-hidden pt-28 md:pt-36">
      <div className="bg-dot-grid pointer-events-none absolute inset-0 -z-10 [mask-image:radial-gradient(ellipse_at_center,black_40%,transparent_78%)]" />

      <div className="mx-auto max-w-6xl px-4 pb-16 sm:px-6">
        {/* poulo.site Architectural Hairline Frame with Corner Dots */}
        <div className="relative rounded-3xl border border-[var(--border)] bg-[var(--surface)]/50 p-6 backdrop-blur-sm sm:p-10 md:p-14">
          <span className="absolute -top-1 -left-1 h-2 w-2 rounded-full bg-[var(--accent)]" />
          <span className="absolute -top-1 -right-1 h-2 w-2 rounded-full bg-[var(--accent)]" />
          <span className="absolute -bottom-1 -left-1 h-2 w-2 rounded-full bg-[var(--accent)]" />
          <span className="absolute -bottom-1 -right-1 h-2 w-2 rounded-full bg-[var(--accent)]" />

          <div className="grid items-center gap-12 lg:grid-cols-[1.25fr_0.75fr]">
            <motion.div
              initial={{ opacity: 0, y: 16 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.55 }}
            >
              <div className="mb-6 flex flex-wrap items-center gap-2.5">
                <span className="mono-label inline-flex items-center gap-2 rounded-full border border-[var(--border)] bg-[var(--background)] px-3 py-1 text-[11px] font-medium text-[var(--muted)]">
                  <span className="h-2 w-2 animate-pulse rounded-full bg-emerald-500" />
                  Available for Hire
                </span>
                <span className="mono-label inline-flex items-center gap-1.5 rounded-full border border-[var(--border)] bg-[var(--background)] px-3 py-1 text-[11px] font-medium text-[var(--muted)]">
                  <Clock className="h-3 w-3 text-[var(--accent)]" />
                  {time || 'IST'} IST
                </span>
                <span className="mono-label inline-flex items-center gap-1.5 rounded-full border border-[var(--border)] bg-[var(--background)] px-3 py-1 text-[11px] font-medium text-[var(--muted)]">
                  <MapPin className="h-3 w-3 text-[var(--accent)]" />
                  Faridabad, IN
                </span>
              </div>

              <h1 className="text-4xl font-extrabold tracking-tight text-[var(--foreground)] sm:text-6xl lg:leading-[1.05]">
                Designing &amp; Shipping{' '}
                <span className="text-[var(--accent)]">Full-Stack</span> Web Systems
              </h1>

              <div className="mt-5 flex flex-wrap items-center gap-2 text-base font-medium text-[var(--muted)] sm:text-lg">
                <span>Ayush Dwivedi —</span>
                <span className="relative inline-block h-6 min-w-[240px] overflow-hidden font-semibold text-[var(--foreground)]">
                  <AnimatePresence mode="wait">
                    <motion.span
                      key={titleIdx}
                      initial={{ y: 14, opacity: 0 }}
                      animate={{ y: 0, opacity: 1 }}
                      exit={{ y: -14, opacity: 0 }}
                      transition={{ duration: 0.25 }}
                      className="mono-label absolute left-0 text-sm text-[var(--accent)]"
                    >
                      {dynamicTitles[titleIdx]}
                    </motion.span>
                  </AnimatePresence>
                </span>
              </div>

              <p className="mt-5 max-w-xl text-sm leading-relaxed text-[var(--muted)] sm:text-base">
                {personalInfo.description}
              </p>

              <div className="mt-8 flex flex-wrap items-center gap-3">
                <a
                  href="#projects"
                  className="inline-flex items-center gap-2 rounded-full bg-[var(--foreground)] px-6 py-3 text-xs font-semibold text-[var(--background)] transition hover:opacity-90"
                >
                  See My Work
                  <ArrowUpRight className="h-4 w-4" />
                </a>
                <button
                  type="button"
                  onClick={() => setResumeOpen(true)}
                  className="inline-flex items-center gap-2 rounded-full border border-[var(--border)] bg-[var(--background)] px-6 py-3 text-xs font-semibold text-[var(--foreground)] transition hover:border-[var(--accent)]"
                >
                  <FileText className="h-4 w-4" />
                  Preview Resume
                </button>
                <div className="flex items-center gap-2 pl-2">
                  {personalInfo.socials.map((s) => (
                    <a
                      key={s.name}
                      href={s.url}
                      target={s.icon === 'email' ? undefined : '_blank'}
                      rel={s.icon === 'email' ? undefined : 'noopener noreferrer'}
                      aria-label={s.name}
                      className="rounded-full border border-[var(--border)] bg-[var(--background)] p-2.5 text-[var(--muted)] transition hover:border-[var(--accent)] hover:text-[var(--accent)]"
                    >
                      {s.icon === 'github' && <Github className="h-4 w-4" />}
                      {s.icon === 'linkedin' && <Linkedin className="h-4 w-4" />}
                      {s.icon === 'email' && <Mail className="h-4 w-4" />}
                    </a>
                  ))}
                </div>
              </div>
            </motion.div>

            {/* Clean Framed Portrait Card */}
            <motion.div
              initial={{ opacity: 0, scale: 0.95 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ duration: 0.55, delay: 0.1 }}
              className="mx-auto w-full max-w-xs"
            >
              <div className="surface-card overflow-hidden p-3 shadow-2xl">
                <div className="relative aspect-[4/5] overflow-hidden rounded-2xl bg-[var(--surface-muted)]">
                  <ParticlePortrait src={personalInfo.profileImage} alt={personalInfo.name} />
                  <div className="absolute inset-0 bg-gradient-to-t from-black/65 via-transparent to-transparent" />
                  <div className="absolute right-3 bottom-3 left-3 flex items-center justify-between rounded-xl border border-white/15 bg-black/45 px-3 py-2 text-xs text-white backdrop-blur-md">
                    <div>
                      <div className="font-bold">Ayush Dwivedi</div>
                      <div className="text-[10px] text-white/75">B.Tech CSE &apos;27</div>
                    </div>
                    <span className="rounded-full bg-emerald-500/25 px-2.5 py-0.5 text-[10px] font-semibold text-emerald-300">
                      Open to Work
                    </span>
                  </div>
                </div>
              </div>
            </motion.div>
          </div>
        </div>
      </div>

      {/* Tech Stack Marquee */}
      <div className="overflow-hidden border-y border-[var(--border)] bg-[var(--surface)]/70 py-3.5 backdrop-blur-sm">
        <div className="animate-tech-marquee gap-10 px-4 text-[11px] font-semibold uppercase tracking-widest text-[var(--muted)]">
          {[...TECH_MARQUEE, ...TECH_MARQUEE].map((item, idx) => (
            <span key={idx} className="mono-label flex items-center gap-2 whitespace-nowrap">
              <span className="h-1.5 w-1.5 rounded-full bg-[var(--accent)]" />
              {item}
            </span>
          ))}
        </div>
      </div>

      {/* Interactive Resume Preview Modal */}
      <dialog
        ref={resumeDialogRef}
        aria-labelledby="resume-preview-title"
        onClose={() => setResumeOpen(false)}
        onClick={(e) => {
          const dlg = resumeDialogRef.current;
          if (!dlg) return;
          const r = dlg.getBoundingClientRect();
          if (e.clientX < r.left || e.clientX > r.right || e.clientY < r.top || e.clientY > r.bottom) {
            setResumeOpen(false);
          }
        }}
      >
        <div className="flex items-center justify-between border-b border-[var(--border)] px-5 py-3.5">
          <div>
            <h1 id="resume-preview-title" className="text-sm font-bold">
              {personalInfo.name} — Resume
            </h1>
            <p className="text-[11px] text-[var(--muted)]">Preview or download PDF</p>
          </div>
          <div className="flex items-center gap-2">
            <a
              href={personalInfo.resumeUrl}
              download={personalInfo.resumeFileName}
              className="inline-flex items-center gap-1.5 rounded-full bg-[var(--accent)] px-3.5 py-1.5 text-xs font-semibold text-white"
            >
              <Download className="h-3.5 w-3.5" /> Download PDF
            </a>
            <button
              type="button"
              onClick={() => setResumeOpen(false)}
              aria-label="Close resume preview"
              className="rounded-lg p-1.5 text-[var(--muted)] hover:bg-[var(--surface-muted)]"
            >
              <X className="h-4 w-4" />
            </button>
          </div>
        </div>
        <div className="h-[72vh] bg-[var(--background)]">
          <iframe
            src={personalInfo.resumeUrl}
            title="Ayush Dwivedi Resume"
            className="h-full w-full border-0"
          />
        </div>
      </dialog>
    </section>
  );
};
