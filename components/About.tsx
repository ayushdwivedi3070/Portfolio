'use client';

import { useState } from 'react';
import { Award, Check, Copy, GraduationCap, Linkedin, Mail, MapPin, Phone } from 'lucide-react';
import { SectionHeading } from './SectionHeading';
import { Reveal } from './MotionPrimitives';
import { personalInfo } from './personal-info';

const education = [
  {
    year: '2023 – 2027',
    title: 'B.Tech in Computer Science & Engineering',
    institution: 'Rawal Institute of Engineering and Technology',
    badge: 'Pursuing',
    icon: GraduationCap,
  },
  {
    year: '2023',
    title: 'Class XII (Senior Secondary)',
    institution: 'Haryana Board of School Education',
    badge: '67%',
    icon: Award,
  },
  {
    year: '2021',
    title: 'Class X (Secondary)',
    institution: 'Haryana Board of School Education',
    badge: '82%',
    icon: Award,
  },
];

export const About = () => {
  const [copiedField, setCopiedField] = useState<'email' | 'phone' | null>(null);

  const copyValue = (type: 'email' | 'phone', val: string) => {
    navigator.clipboard.writeText(val);
    setCopiedField(type);
    setTimeout(() => setCopiedField(null), 1600);
  };

  return (
    <section id="about" className="section-padding">
      <div className="mx-auto max-w-6xl">
        <Reveal>
          <SectionHeading
            eyebrow="About Me"
            title="Engineering with Purpose & Precision"
            subtitle="From database schema design and REST APIs to responsive, accessible interfaces."
          />
        </Reveal>

        <div className="grid gap-12 lg:grid-cols-2">
          <Reveal delay={0.05} className="space-y-6">
            <p className="text-base leading-relaxed text-[var(--muted)]">
              {personalInfo.description}
            </p>
            <p className="text-base leading-relaxed text-[var(--muted)]">
              I build end-to-end systems using{' '}
              <strong className="text-[var(--foreground)]">
                React, Next.js, TypeScript, Node.js/Express, Python/Django, and PostgreSQL/Supabase
              </strong>{' '}
              — focusing on clean architecture, role-based security, and fast, intuitive UX.
            </p>

            <div className="grid gap-3 sm:grid-cols-2">
              <div className="surface-card p-4">
                <div className="mb-1 flex items-center gap-2 text-xs font-medium text-[var(--muted)]">
                  <MapPin className="h-3.5 w-3.5 text-[var(--accent)]" /> Location
                </div>
                <div className="text-sm font-semibold">{personalInfo.location}</div>
              </div>

              <button
                type="button"
                onClick={() => copyValue('phone', personalInfo.phone)}
                className="surface-card p-4 text-left"
              >
                <div className="mb-1 flex items-center justify-between text-xs font-medium text-[var(--muted)]">
                  <span className="flex items-center gap-2">
                    <Phone className="h-3.5 w-3.5 text-[var(--accent)]" /> Phone
                  </span>
                  {copiedField === 'phone' ? (
                    <Check className="h-3.5 w-3.5 text-emerald-500" />
                  ) : (
                    <Copy className="h-3.5 w-3.5" />
                  )}
                </div>
                <div className="text-sm font-semibold">{personalInfo.phone}</div>
              </button>

              <button
                type="button"
                onClick={() => copyValue('email', personalInfo.email)}
                className="surface-card p-4 text-left"
              >
                <div className="mb-1 flex items-center justify-between text-xs font-medium text-[var(--muted)]">
                  <span className="flex items-center gap-2">
                    <Mail className="h-3.5 w-3.5 text-[var(--accent)]" /> Email
                  </span>
                  {copiedField === 'email' ? (
                    <Check className="h-3.5 w-3.5 text-emerald-500" />
                  ) : (
                    <Copy className="h-3.5 w-3.5" />
                  )}
                </div>
                <div className="truncate text-sm font-semibold">{personalInfo.email}</div>
              </button>

              <a
                href={personalInfo.linkedin}
                target="_blank"
                rel="noopener noreferrer"
                className="surface-card p-4"
              >
                <div className="mb-1 flex items-center gap-2 text-xs font-medium text-[var(--muted)]">
                  <Linkedin className="h-3.5 w-3.5 text-[var(--accent)]" /> LinkedIn
                </div>
                <div className="text-sm font-semibold text-[var(--accent)] hover:underline">
                  /in/ayushdwivedi30
                </div>
              </a>
            </div>
          </Reveal>

          <div className="space-y-4">
            <h3 className="text-sm font-semibold uppercase tracking-wider text-[var(--muted)]">
              Education Timeline
            </h3>
            {education.map((edu, i) => (
              <Reveal key={edu.title} delay={0.08 * (i + 1)}>
                <div className="surface-card flex items-start gap-4 p-5">
                  <div className="rounded-xl bg-[var(--accent-soft)] p-2.5 text-[var(--accent)]">
                    <edu.icon className="h-5 w-5" />
                  </div>
                  <div className="flex-1">
                    <div className="flex flex-wrap items-center justify-between gap-2">
                      <span className="text-xs font-semibold text-[var(--accent)]">{edu.year}</span>
                      <span className="rounded-full bg-[var(--surface-muted)] px-2.5 py-0.5 text-xs font-semibold">
                        {edu.badge}
                      </span>
                    </div>
                    <h4 className="mt-1 text-base font-bold">{edu.title}</h4>
                    <p className="mt-0.5 text-sm text-[var(--muted)]">{edu.institution}</p>
                  </div>
                </div>
              </Reveal>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
};
