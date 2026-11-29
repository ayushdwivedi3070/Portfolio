'use client';

import { Award, BookOpen, ExternalLink } from 'lucide-react';
import { SectionHeading } from './SectionHeading';
import { Reveal } from './MotionPrimitives';

const certifications = [
  {
    name: 'AI/ML Advanced Certification',
    organization: 'IIT Patna',
    status: 'In Progress',
    date: 'Ongoing',
    verificationUrl: null,
  },
  {
    name: 'Getting Started with Generative AI',
    organization: 'IBM SkillsBuild',
    status: 'Completed',
    date: 'Aug 2026',
    verificationUrl: 'https://www.ibm.com/skillsbuild',
  },
  {
    name: 'Legacy Responsive Web Design V8',
    organization: 'freeCodeCamp',
    status: 'Completed',
    date: 'Aug 2026',
    verificationUrl: 'https://www.freecodecamp.org',
  },
  {
    name: 'Data Analysis with Python',
    organization: 'freeCodeCamp',
    status: 'Completed',
    date: 'Jul 2026',
    verificationUrl: 'https://www.freecodecamp.org',
  },
  {
    name: 'Python for Beginners & Advanced',
    organization: 'Jio Institute',
    status: 'Completed',
    date: 'Jun 2026',
    verificationUrl: null,
  },
];

export const Certifications = () => {
  return (
    <section
      id="certifications"
      className="section-padding border-t border-[var(--border)] bg-[var(--surface-muted)]/40"
    >
      <div className="mx-auto max-w-6xl">
        <Reveal>
          <SectionHeading
            eyebrow="02 / Credentials"
            title="Certifications & Training"
            subtitle="Continuous learning across full-stack engineering, data analysis, and AI/ML."
          />
        </Reveal>

        <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-3">
          {certifications.map((cert, i) => (
            <Reveal key={cert.name} delay={i * 0.05}>
              <div className="surface-card flex h-full flex-col justify-between p-6">
                <div>
                  <div className="mb-4 flex items-center justify-between">
                    <div className="rounded-xl bg-[var(--accent-soft)] p-2.5 text-[var(--accent)]">
                      <Award className="h-5 w-5" />
                    </div>
                    <span
                      className={`rounded-full px-2.5 py-0.5 text-xs font-semibold ${
                        cert.status === 'Completed'
                          ? 'bg-emerald-500/15 text-emerald-600 dark:text-emerald-400'
                          : 'bg-amber-500/15 text-amber-600 dark:text-amber-400'
                      }`}
                    >
                      {cert.status}
                    </span>
                  </div>
                  <h3 className="text-base font-bold">{cert.name}</h3>
                  <p className="mt-1.5 flex items-center gap-1.5 text-xs font-medium text-[var(--muted)]">
                    <BookOpen className="h-3.5 w-3.5 text-[var(--accent)]" />
                    {cert.organization}
                  </p>
                </div>

                <div className="mt-5 flex items-center justify-between border-t border-[var(--border)] pt-3 text-xs">
                  <span className="mono-label text-[11px] text-[var(--muted)]">{cert.date}</span>
                  {cert.verificationUrl ? (
                    <a
                      href={cert.verificationUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-1 font-semibold text-[var(--accent)] hover:underline"
                    >
                      Verify <ExternalLink className="h-3 w-3" />
                    </a>
                  ) : (
                    <span className="text-[var(--muted)]">Verified Training</span>
                  )}
                </div>
              </div>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
};
