'use client';

import { useState } from 'react';
import { motion } from 'framer-motion';
import { BookOpen, Cloud, Cpu, Server, Terminal } from 'lucide-react';
import { SectionHeading } from './SectionHeading';
import { Reveal } from './MotionPrimitives';
import { SkillConstellation } from './SkillConstellation';

const skillsCategories = [
  {
    key: 'Languages',
    title: 'Languages',
    icon: Terminal,
    skills: ['Python', 'TypeScript', 'JavaScript', 'SQL', 'C++', 'Java'],
  },
  {
    key: 'Frontend',
    title: 'Frontend',
    icon: Cpu,
    skills: ['React.js', 'Next.js', 'Tailwind CSS', 'Framer Motion', 'HTML5 / CSS3'],
  },
  {
    key: 'Backend',
    title: 'Backend & Databases',
    icon: Server,
    skills: ['Node.js', 'Express.js', 'Django', 'DRF', 'Supabase', 'PostgreSQL', 'FastAPI'],
  },
  {
    key: 'Cloud',
    title: 'Cloud & DevOps',
    icon: Cloud,
    skills: ['AWS (EC2, S3)', 'Docker', 'Render', 'Git / GitHub', 'CI/CD'],
  },
  {
    key: 'Core CS',
    title: 'Core Computer Science',
    icon: BookOpen,
    skills: ['Data Structures', 'Algorithms', 'DBMS', 'Operating Systems', 'Computer Networks'],
  },
];

export const Skills = () => {
  const [active, setActive] = useState<string>('All');
  const tabs = ['All', ...skillsCategories.map((c) => c.key)];
  const visible =
    active === 'All' ? skillsCategories : skillsCategories.filter((c) => c.key === active);

  return (
    <section
      id="skills"
      className="section-padding border-t border-[var(--border)] bg-[var(--surface-muted)]/40"
    >
      <div className="mx-auto max-w-6xl">
        <div className="mb-10 flex flex-col justify-between gap-6 md:flex-row md:items-end">
          <Reveal>
            <SectionHeading
              eyebrow="Technical Stack"
              title="Skills & Technologies"
              subtitle="Tools and frameworks I use to design, build, and deploy full-stack applications."
            />
          </Reveal>

          <div className="flex flex-wrap gap-2">
            {tabs.map((tab) => (
              <button
                key={tab}
                type="button"
                onClick={() => setActive(tab)}
                className={`rounded-xl px-3.5 py-1.5 text-xs font-semibold transition ${
                  active === tab
                    ? 'bg-[var(--accent)] text-white shadow-sm'
                    : 'border border-[var(--border)] bg-[var(--surface)] text-[var(--muted)] hover:text-[var(--foreground)]'
                }`}
              >
                {tab}
              </button>
            ))}
          </div>
        </div>

        <div className="mb-14 grid gap-5 md:grid-cols-2 lg:grid-cols-3">
          {visible.map((cat, idx) => (
            <motion.div
              key={cat.key}
              layout
              initial={{ opacity: 0, y: 16 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.3, delay: idx * 0.04 }}
              className="surface-card p-6"
            >
              <div className="mb-4 flex items-center gap-3">
                <div className="rounded-xl bg-[var(--accent-soft)] p-2.5 text-[var(--accent)]">
                  <cat.icon className="h-5 w-5" />
                </div>
                <h3 className="text-base font-bold">{cat.title}</h3>
              </div>
              <div className="flex flex-wrap gap-2">
                {cat.skills.map((skill) => (
                  <span
                    key={skill}
                    className="rounded-lg border border-[var(--border)] bg-[var(--background)] px-3 py-1.5 text-xs font-medium text-[var(--foreground)] transition hover:border-[var(--accent)]"
                  >
                    {skill}
                  </span>
                ))}
              </div>
            </motion.div>
          ))}
        </div>

        <SkillConstellation />
      </div>
    </section>
  );
};
