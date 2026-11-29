'use client';

import { useEffect, useRef, useState } from 'react';
import Image from 'next/image';
import { motion } from 'framer-motion';
import {
  ArrowUpRight,
  Check,
  CheckCircle2,
  Copy,
  ExternalLink,
  Github,
  GraduationCap,
  KeyRound,
  LayoutGrid,
  Layers,
  Rows3,
  Shield,
  UserCheck,
  X,
} from 'lucide-react';
import { SectionHeading } from './SectionHeading';
import { Reveal } from './MotionPrimitives';

interface Project {
  title: string;
  subtitle: string;
  year: string;
  description: string;
  technologies: string[];
  image: string;
  github: string;
  liveUrl?: string;
  category: 'Full Stack' | 'AI / ML' | 'Frontend';
  featured?: boolean;
  highlights: string[];
  architecture: string;
}

const EDUPORTAL_ROLES = {
  Student: {
    icon: GraduationCap,
    summary:
      'View-only Attendance & Exam Results (Print & CSV export), GPA trend chart, Study Notes download, Assignment submissions, Calendar, Timetable, Leave Requests, Fee Tracker, and Live Messages.',
  },
  Teacher: {
    icon: UserCheck,
    summary:
      'Record Attendance, publish auto-graded Results, upload Study Notes to Supabase Storage, post Announcements, create & grade Assignments, manage Calendar/Timetable, and approve/reject Leaves.',
  },
  Admin: {
    icon: Shield,
    summary:
      'Approve/restrict Student & Teacher accounts, manage pre-approved college email allowlist, oversee Department-wise faculty & student analytics, and create/assign Fee Structures.',
  },
} as const;

const projects: Project[] = [
  {
    title: 'EduPortal — College Management System',
    subtitle: 'Full-Stack Multi-Role Academic Platform',
    year: '2026',
    description:
      'A complete, production-deployed College Management System with dedicated Student, Teacher, and Admin portals, Admin email allowlist & approval verification, attendance & grade analytics, study notes storage, assignments, timetable, leave requests, fee tracking, and live messaging.',
    technologies: ['React', 'TypeScript', 'Tailwind CSS', 'Node.js', 'Express.js', 'Supabase', 'PostgreSQL'],
    image: 'https://images.unsplash.com/photo-1501504905252-473c47e087f8?q=80&w=1200&auto=format&fit=crop',
    github: 'https://github.com/ayushdwivedi3070/eduportal-college-management',
    liveUrl: 'https://eduportal-college-management.onrender.com',
    category: 'Full Stack',
    featured: true,
    architecture:
      'React + TypeScript SPA served alongside an Express.js REST API, backed by Supabase GoTrue Auth, 16 PostgreSQL tables, and Supabase Storage for study notes.',
    highlights: [
      'Three role-locked portals (Student, Teacher, Admin) with strict server-side permission checks',
      'Admin verification workflow & pre-approved college email allowlist before account access',
      'Student Dashboard with GPA trend chart, read-only Attendance, Results (Print & CSV export), Notes, Assignments, Calendar, Timetable, Leave Requests, Fee Tracker & Live Messages',
      'Teacher Portal for marking Attendance, auto-graded Results, uploading Notes to Supabase Storage, grading Assignments, managing Calendar/Timetable, and approving Leaves',
      'Admin Control Center with department-wise faculty/student analytics, user approval controls, and automated Fee Structure assignment',
    ],
  },
  {
    title: 'Compliance Scanner',
    subtitle: 'Legal Metrology AI',
    year: '2026',
    description:
      'Automated OCR pipeline that extracts product label text and flags missing Legal Metrology compliance declarations in real time.',
    technologies: ['Python', 'OCR', 'Tailwind CSS'],
    image: 'https://images.unsplash.com/photo-1589829545856-d10d557cf95f?q=80&w=1000&auto=format&fit=crop',
    github: 'https://github.com/ayushdwivedi3070/legal-metrology-scanner',
    category: 'AI / ML',
    architecture:
      'Python OCR extraction engine paired with rule-based compliance validation for mandatory packaging declarations.',
    highlights: [
      'Extracts MRP, net quantity, manufacturer details, and expiry from product packaging images',
      'Highlights missing or non-compliant fields with clear remediation guidance',
    ],
  },
  {
    title: 'Developer Portfolio',
    subtitle: 'Next.js & Design System Showcase',
    year: '2026',
    description:
      'Editorial portfolio built with Next.js App Router, obsidian/paper light-dark CSS tokens, floating glass dock, keyboard command palette (⌘K), and native dialog modals.',
    technologies: ['Next.js', 'TypeScript', 'Tailwind CSS', 'Framer Motion'],
    image: 'https://images.unsplash.com/photo-1460925895917-afdab827c52f?q=80&w=1000&auto=format&fit=crop',
    github: 'https://github.com/ayushdwivedi3070',
    category: 'Frontend',
    architecture:
      'Next.js App Router architecture with CSS light-dark() theming, Framer Motion scroll animations, and native <dialog> modals.',
    highlights: [
      'System-aware Light & Dark mode with instant toggle and FOUC prevention',
      'Interactive ⌘K quick navigation palette and filterable project case studies',
    ],
  },
];

const CATEGORIES = ['All', 'Full Stack', 'AI / ML', 'Frontend'] as const;

export const Projects = () => {
  const [filter, setFilter] = useState<(typeof CATEGORIES)[number]>('All');
  const [viewMode, setViewMode] = useState<'showcase' | 'grid'>('showcase');
  const [activeRole, setActiveRole] = useState<keyof typeof EDUPORTAL_ROLES>('Student');
  const [copiedCred, setCopiedCred] = useState<string | null>(null);
  const [selected, setSelected] = useState<Project | null>(null);

  const copyText = (key: string, val: string) => {
    navigator.clipboard.writeText(val);
    setCopiedCred(key);
    setTimeout(() => setCopiedCred(null), 1500);
  };
  const dialogRef = useRef<HTMLDialogElement>(null);

  useEffect(() => {
    const dlg = dialogRef.current;
    if (!dlg) return;
    if (selected && !dlg.open) dlg.showModal();
    else if (!selected && dlg.open) dlg.close();
  }, [selected]);

  const visibleProjects =
    filter === 'All' ? projects : projects.filter((p) => p.category === filter);

  const countFor = (cat: (typeof CATEGORIES)[number]) =>
    cat === 'All' ? projects.length : projects.filter((p) => p.category === cat).length;

  const RoleIcon = EDUPORTAL_ROLES[activeRole].icon;

  return (
    <section id="projects" className="section-padding border-t border-[var(--border)]">
      <div className="mx-auto max-w-6xl">
        <div className="mb-10 flex flex-col justify-between gap-6 lg:flex-row lg:items-end">
          <Reveal>
            <SectionHeading
              eyebrow="01 / Selected Works"
              title="Featured Projects"
              subtitle="Production applications and engineering case studies built from scratch."
            />
          </Reveal>

          <div className="flex flex-wrap items-center gap-3">
            {/* Filter Pills with Counts (poulo.site style) */}
            <div className="flex flex-wrap gap-1.5 rounded-full border border-[var(--border)] bg-[var(--surface)] p-1">
              {CATEGORIES.map((cat) => (
                <button
                  key={cat}
                  type="button"
                  onClick={() => setFilter(cat)}
                  className={`rounded-full px-3.5 py-1.5 text-xs font-semibold transition ${
                    filter === cat
                      ? 'bg-[var(--foreground)] text-[var(--background)]'
                      : 'text-[var(--muted)] hover:text-[var(--foreground)]'
                  }`}
                >
                  {cat} <span className="ml-1 opacity-60">{countFor(cat)}</span>
                </button>
              ))}
            </div>

            {/* View Switcher (Showcase / Grid) */}
            <div className="flex items-center gap-1 rounded-full border border-[var(--border)] bg-[var(--surface)] p-1">
              <button
                type="button"
                onClick={() => setViewMode('showcase')}
                aria-label="Showcase view"
                className={`inline-flex items-center gap-1 rounded-full px-3 py-1.5 text-xs font-semibold transition ${
                  viewMode === 'showcase'
                    ? 'bg-[var(--accent)] text-white'
                    : 'text-[var(--muted)] hover:text-[var(--foreground)]'
                }`}
              >
                <Rows3 className="h-3.5 w-3.5" />
                Showcase
              </button>
              <button
                type="button"
                onClick={() => setViewMode('grid')}
                aria-label="Grid view"
                className={`inline-flex items-center gap-1 rounded-full px-3 py-1.5 text-xs font-semibold transition ${
                  viewMode === 'grid'
                    ? 'bg-[var(--accent)] text-white'
                    : 'text-[var(--muted)] hover:text-[var(--foreground)]'
                }`}
              >
                <LayoutGrid className="h-3.5 w-3.5" />
                Grid
              </button>
            </div>
          </div>
        </div>

        <div
          className={`grid gap-6 ${
            viewMode === 'grid' ? 'md:grid-cols-2 lg:grid-cols-3' : 'md:grid-cols-2 lg:grid-cols-12'
          }`}
        >
          {visibleProjects.map((project, idx) => {
            const isShowcaseFeatured = viewMode === 'showcase' && project.featured;
            return (
              <motion.article
                key={project.title}
                layout
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.4, delay: idx * 0.06 }}
                className={`surface-card group relative flex flex-col overflow-hidden p-3 ${
                  isShowcaseFeatured
                    ? 'lg:col-span-12 lg:grid lg:grid-cols-[1.05fr_1fr] lg:gap-4'
                    : viewMode === 'showcase'
                      ? 'lg:col-span-6'
                      : ''
                }`}
              >
                {/* Bezel-Framed Media Preview (poulo.site / rmoon.me style) */}
                <div
                  className={`relative overflow-hidden rounded-2xl border border-[var(--border)] bg-[var(--surface-muted)] ${
                    isShowcaseFeatured ? 'min-h-[280px] lg:min-h-full' : 'h-52'
                  }`}
                >
                  <Image
                    src={project.image}
                    alt={project.title}
                    fill
                    className="object-cover transition duration-700 group-hover:scale-105"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/25 to-transparent" />
                  <div className="absolute top-3.5 left-3.5 flex items-center gap-2">
                    <span className="mono-label rounded-full bg-black/65 px-3 py-1 text-[10px] font-semibold text-white backdrop-blur-md">
                      {project.category} · {project.year}
                    </span>
                    {project.liveUrl && (
                      <span className="inline-flex items-center gap-1 rounded-full bg-emerald-500/90 px-2.5 py-1 text-[10px] font-semibold text-white">
                        <span className="h-1.5 w-1.5 animate-pulse rounded-full bg-white" />
                        Live
                      </span>
                    )}
                  </div>
                </div>

                <div className="flex flex-1 flex-col justify-between p-4 sm:p-5">
                  <div>
                    <div className="mono-label text-[11px] font-semibold text-[var(--accent)]">
                      {project.subtitle}
                    </div>
                    <h3 className="mt-1.5 text-xl font-bold text-[var(--foreground)] sm:text-2xl">
                      {project.title}
                    </h3>
                    <p className="mt-2.5 text-sm leading-relaxed text-[var(--muted)]">
                      {project.description}
                    </p>

                    {/* Interactive Role Preview + 4-Column Highlight Strip for Featured EduPortal */}
                    {isShowcaseFeatured && (
                      <>
                        <div className="mt-4 rounded-xl border border-[var(--border)] bg-[var(--background)] p-3.5">
                          <div className="mb-2 flex flex-wrap items-center justify-between gap-2">
                            <span className="mono-label text-[10px] font-semibold text-[var(--muted)]">
                              Role Preview
                            </span>
                            <div className="flex gap-1">
                              {(Object.keys(EDUPORTAL_ROLES) as Array<keyof typeof EDUPORTAL_ROLES>).map(
                                (role) => (
                                  <button
                                    key={role}
                                    type="button"
                                    onClick={() => setActiveRole(role)}
                                    className={`rounded-full px-2.5 py-1 text-[11px] font-semibold transition ${
                                      activeRole === role
                                        ? 'bg-[var(--accent)] text-white'
                                        : 'text-[var(--muted)] hover:bg-[var(--surface-muted)]'
                                    }`}
                                  >
                                    {role}
                                  </button>
                                )
                              )}
                            </div>
                          </div>
                          <div className="flex items-start gap-2.5 text-xs leading-relaxed text-[var(--muted)]">
                            <RoleIcon className="mt-0.5 h-4 w-4 shrink-0 text-[var(--accent)]" />
                            <span>{EDUPORTAL_ROLES[activeRole].summary}</span>
                          </div>
                        </div>

                        <div className="mt-3 grid grid-cols-2 gap-2 sm:grid-cols-4">
                          {[
                            { k: 'Auth', v: 'Supabase GoTrue' },
                            { k: 'Schema', v: '16 Tables' },
                            { k: 'Storage', v: 'Notes & PDFs' },
                            { k: 'Host', v: 'Render Live' },
                          ].map((stat) => (
                            <div
                              key={stat.k}
                              className="rounded-xl border border-[var(--border)] bg-[var(--background)] px-3 py-2"
                            >
                              <div className="mono-label text-[9px] text-[var(--muted)]">{stat.k}</div>
                              <div className="mt-0.5 text-xs font-bold">{stat.v}</div>
                            </div>
                          ))}
                        </div>

                        {/* Quick Demo Credentials for Recruiters */}
                        <div className="mt-3 rounded-xl border border-[var(--accent)]/30 bg-[var(--accent-soft)] p-3">
                          <div className="mb-2 flex items-center gap-1.5 text-[11px] font-bold text-[var(--accent)]">
                            <KeyRound className="h-3.5 w-3.5" />
                            Quick Demo Credentials (Click to Copy)
                          </div>
                          <div className="grid gap-2 sm:grid-cols-2">
                            {[
                              { role: 'Student', email: 'ayushdwivedi2e@gmail.com', pass: '452396' },
                              { role: 'Teacher', email: 'ramcharandwivedi4@gmail.com', pass: '789456' },
                            ].map((cred) => (
                              <button
                                key={cred.role}
                                type="button"
                                onClick={() => copyText(cred.role, `${cred.email} / ${cred.pass}`)}
                                className="flex items-center justify-between rounded-lg border border-[var(--border)] bg-[var(--surface)] px-2.5 py-1.5 text-left text-[11px] transition hover:border-[var(--accent)]"
                              >
                                <div className="min-w-0">
                                  <span className="font-bold">{cred.role}:</span>{' '}
                                  <span className="truncate text-[var(--muted)]">{cred.email}</span>
                                  <div className="text-[10px] text-[var(--muted)]">Pass: {cred.pass}</div>
                                </div>
                                {copiedCred === cred.role ? (
                                  <Check className="h-3.5 w-3.5 shrink-0 text-emerald-500" />
                                ) : (
                                  <Copy className="h-3.5 w-3.5 shrink-0 text-[var(--muted)]" />
                                )}
                              </button>
                            ))}
                          </div>
                        </div>
                      </>
                    )}

                    <div className="mt-4 flex flex-wrap gap-1.5">
                      {project.technologies.map((tech) => (
                        <span
                          key={tech}
                          className="rounded-lg border border-[var(--border)] bg-[var(--background)] px-2.5 py-1 text-[11px] font-medium text-[var(--muted)]"
                        >
                          {tech}
                        </span>
                      ))}
                    </div>
                  </div>

                  <div className="mt-5 flex flex-wrap items-center gap-2.5 border-t border-[var(--border)] pt-4">
                    {project.liveUrl && (
                      <a
                        href={project.liveUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="inline-flex items-center gap-1.5 rounded-full bg-[var(--foreground)] px-4 py-2 text-xs font-semibold text-[var(--background)] transition hover:opacity-90"
                      >
                        Live Demo <ExternalLink className="h-3.5 w-3.5" />
                      </a>
                    )}
                    <a
                      href={project.github}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-1.5 rounded-full border border-[var(--border)] bg-[var(--background)] px-4 py-2 text-xs font-semibold text-[var(--foreground)] transition hover:border-[var(--accent)]"
                    >
                      <Github className="h-3.5 w-3.5" /> Source
                    </a>
                    <button
                      type="button"
                      onClick={() => setSelected(project)}
                      className="inline-flex items-center gap-1.5 rounded-full px-3 py-2 text-xs font-semibold text-[var(--accent)] hover:bg-[var(--accent-soft)]"
                    >
                      <Layers className="h-3.5 w-3.5" /> Case Study
                    </button>
                  </div>
                </div>
              </motion.article>
            );
          })}
        </div>
      </div>

      {/* Case Study Modal */}
      <dialog
        ref={dialogRef}
        aria-labelledby="case-study-title"
        onClose={() => setSelected(null)}
        onClick={(e) => {
          const dlg = dialogRef.current;
          if (!dlg) return;
          const r = dlg.getBoundingClientRect();
          if (e.clientX < r.left || e.clientX > r.right || e.clientY < r.top || e.clientY > r.bottom) {
            setSelected(null);
          }
        }}
      >
        {selected && (
          <div>
            <div className="flex items-center justify-between border-b border-[var(--border)] px-6 py-4">
              <div>
                <div className="mono-label text-[11px] font-semibold text-[var(--accent)]">
                  {selected.subtitle}
                </div>
                <h1 id="case-study-title" className="text-lg font-bold">
                  {selected.title}
                </h1>
              </div>
              <button
                type="button"
                onClick={() => setSelected(null)}
                aria-label="Close modal"
                className="rounded-lg p-1.5 text-[var(--muted)] hover:bg-[var(--surface-muted)]"
              >
                <X className="h-4 w-4" />
              </button>
            </div>
            <div className="max-h-[72vh] space-y-5 overflow-y-auto p-6 text-sm">
              <div>
                <h2 className="mono-label mb-1.5 text-xs font-semibold text-[var(--muted)]">
                  Architecture
                </h2>
                <p className="leading-relaxed text-[var(--foreground)]">{selected.architecture}</p>
              </div>
              <div>
                <h2 className="mono-label mb-2 text-xs font-semibold text-[var(--muted)]">
                  Key Capabilities
                </h2>
                <ul className="space-y-2">
                  {selected.highlights.map((item) => (
                    <li key={item} className="flex items-start gap-2 text-[var(--muted)]">
                      <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-emerald-500" />
                      <span>{item}</span>
                    </li>
                  ))}
                </ul>
              </div>
              <div className="flex flex-wrap gap-3 border-t border-[var(--border)] pt-4">
                {selected.liveUrl && (
                  <a
                    href={selected.liveUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-1.5 rounded-full bg-[var(--accent)] px-4 py-2 text-xs font-semibold text-white"
                  >
                    Visit Live App <ArrowUpRight className="h-3.5 w-3.5" />
                  </a>
                )}
                <a
                  href={selected.github}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1.5 rounded-full border border-[var(--border)] px-4 py-2 text-xs font-semibold"
                >
                  <Github className="h-3.5 w-3.5" /> View on GitHub
                </a>
              </div>
            </div>
          </div>
        )}
      </dialog>
    </section>
  );
};
