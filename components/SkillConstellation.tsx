'use client';

import { useState } from 'react';
import {
  BookOpen,
  Cloud,
  Code2,
  Cpu,
  Database,
  FileCode2,
  GitBranch,
  Globe,
  Layers,
  Server,
  Shield,
  Terminal,
} from 'lucide-react';

interface HubNode {
  id: string;
  label: string;
  x: number;
  y: number;
  summary: string;
  children: Array<{ label: string; x: number; y: number }>;
}

const HUBS: HubNode[] = [
  {
    id: 'frontend',
    label: 'Frontend Architecture',
    x: 24,
    y: 22,
    summary: 'Responsive, accessible SPAs & SSR apps with modern CSS and motion.',
    children: [
      { label: 'React 19', x: 10, y: 12 },
      { label: 'Next.js', x: 38, y: 10 },
      { label: 'TypeScript', x: 12, y: 36 },
      { label: 'Tailwind CSS', x: 36, y: 34 },
    ],
  },
  {
    id: 'backend',
    label: 'Backend & APIs',
    x: 74,
    y: 26,
    summary: 'RESTful APIs, role-based access control, and auth pipelines.',
    children: [
      { label: 'Node.js', x: 60, y: 12 },
      { label: 'Express.js', x: 88, y: 14 },
      { label: 'Django / DRF', x: 62, y: 40 },
      { label: 'FastAPI', x: 89, y: 40 },
    ],
  },
  {
    id: 'data',
    label: 'Databases & Cloud',
    x: 28,
    y: 74,
    summary: 'Relational schema design, cloud storage, and CI/CD deployment.',
    children: [
      { label: 'Supabase', x: 12, y: 62 },
      { label: 'PostgreSQL', x: 12, y: 86 },
      { label: 'Docker', x: 42, y: 88 },
      { label: 'AWS & Render', x: 46, y: 64 },
    ],
  },
  {
    id: 'ai',
    label: 'Python, AI & Core CS',
    x: 74,
    y: 74,
    summary: 'Algorithmic problem solving, OCR automation, and systems fundamentals.',
    children: [
      { label: 'Python', x: 60, y: 62 },
      { label: 'OCR / AI', x: 90, y: 62 },
      { label: 'DSA & DBMS', x: 62, y: 88 },
      { label: 'OS & Networks', x: 88, y: 88 },
    ],
  },
];

const STACK_ICONS = [
  { name: 'React', icon: Code2 },
  { name: 'Next.js', icon: Globe },
  { name: 'TypeScript', icon: FileCode2 },
  { name: 'Tailwind', icon: Layers },
  { name: 'Node.js', icon: Server },
  { name: 'Express', icon: Terminal },
  { name: 'Supabase', icon: Shield },
  { name: 'PostgreSQL', icon: Database },
  { name: 'Python', icon: Cpu },
  { name: 'Git / GitHub', icon: GitBranch },
  { name: 'Cloud / AWS', icon: Cloud },
  { name: 'Core CS', icon: BookOpen },
];

export const SkillConstellation = () => {
  const [activeHub, setActiveHub] = useState<string>('frontend');
  const currentHub = HUBS.find((h) => h.id === activeHub) || HUBS[0];

  return (
    <div className="space-y-12">
      {/* Interactive Constellation Graph */}
      <div className="surface-card overflow-hidden p-4 sm:p-6">
        <div className="mb-4 flex flex-wrap items-center justify-between gap-3">
          <div>
            <span className="mono-label text-[11px] font-semibold text-[var(--accent)]">
              Interactive Skill Graph
            </span>
            <p className="mt-0.5 text-xs text-[var(--muted)]">
              Click or hover any domain node to inspect connected technologies.
            </p>
          </div>
          <div className="flex flex-wrap gap-1.5">
            {HUBS.map((hub) => (
              <button
                key={hub.id}
                type="button"
                onClick={() => setActiveHub(hub.id)}
                className={`rounded-full px-3 py-1 text-[11px] font-semibold transition ${
                  activeHub === hub.id
                    ? 'bg-[var(--accent)] text-white'
                    : 'border border-[var(--border)] bg-[var(--background)] text-[var(--muted)] hover:text-[var(--foreground)]'
                }`}
              >
                {hub.label}
              </button>
            ))}
          </div>
        </div>

        {/* Desktop & Tablet Constellation SVG */}
        <div className="relative hidden h-[360px] w-full overflow-hidden rounded-2xl border border-[var(--border)] bg-[var(--background)] sm:block">
          <svg
            viewBox="0 0 100 100"
            preserveAspectRatio="none"
            className="h-full w-full"
            aria-label="Interactive Engineering Skill Constellation"
          >
            {/* Cross-hub backbone lines */}
            {HUBS.map((h, i) =>
              HUBS.slice(i + 1).map((h2) => (
                <path
                  key={`${h.id}-${h2.id}`}
                  d={`M ${h.x} ${h.y} Q 50 50 ${h2.x} ${h2.y}`}
                  fill="none"
                  stroke="currentColor"
                  strokeOpacity={0.1}
                  strokeWidth={0.25}
                />
              ))
            )}

            {/* Hub -> Child curved Bezier edges */}
            {HUBS.map((hub) => {
              const isSelected = hub.id === activeHub;
              return hub.children.map((child) => (
                <path
                  key={`${hub.id}-${child.label}`}
                  d={`M ${hub.x} ${hub.y} Q ${(hub.x + child.x) / 2} ${hub.y} ${child.x} ${child.y}`}
                  fill="none"
                  stroke={isSelected ? 'var(--accent)' : 'currentColor'}
                  strokeOpacity={isSelected ? 0.75 : 0.14}
                  strokeWidth={isSelected ? 0.4 : 0.22}
                  className="transition-all duration-300"
                />
              ));
            })}
          </svg>

          {/* Interactive HTML Node Overlays for crisp typography */}
          {HUBS.map((hub) => {
            const isSelected = hub.id === activeHub;
            return (
              <div key={hub.id}>
                <button
                  type="button"
                  onClick={() => setActiveHub(hub.id)}
                  onMouseEnter={() => setActiveHub(hub.id)}
                  style={{ left: `${hub.x}%`, top: `${hub.y}%` }}
                  className={`absolute -translate-x-1/2 -translate-y-1/2 rounded-full border px-3 py-1 text-xs font-bold transition ${
                    isSelected
                      ? 'z-20 scale-105 border-[var(--accent)] bg-[var(--accent)] text-white shadow-lg'
                      : 'z-10 border-[var(--border)] bg-[var(--surface)] text-[var(--foreground)] hover:border-[var(--accent)]'
                  }`}
                >
                  {hub.label}
                </button>

                {hub.children.map((child) => (
                  <span
                    key={child.label}
                    style={{ left: `${child.x}%`, top: `${child.y}%` }}
                    className={`pointer-events-none absolute -translate-x-1/2 -translate-y-1/2 whitespace-nowrap rounded-full border px-2.5 py-0.5 text-[11px] font-medium transition ${
                      isSelected
                        ? 'z-10 border-[var(--accent)]/50 bg-[var(--surface)] text-[var(--foreground)] opacity-100'
                        : 'border-[var(--border)] bg-[var(--background)] text-[var(--muted)] opacity-50'
                    }`}
                  >
                    {child.label}
                  </span>
                ))}
              </div>
            );
          })}
        </div>

        {/* Mobile Responsive Node Summary */}
        <div className="rounded-xl border border-[var(--border)] bg-[var(--background)] p-4 sm:mt-4">
          <div className="text-xs font-bold text-[var(--accent)]">{currentHub.label}</div>
          <p className="mt-1 text-xs text-[var(--muted)]">{currentHub.summary}</p>
          <div className="mt-3 flex flex-wrap gap-1.5">
            {currentHub.children.map((c) => (
              <span
                key={c.label}
                className="rounded-lg border border-[var(--border)] bg-[var(--surface)] px-2.5 py-1 text-xs font-medium"
              >
                {c.label}
              </span>
            ))}
          </div>
        </div>
      </div>

      {/* poulo.site "My Stack" Monochrome Icon Grid */}
      <div>
        <h3 className="mb-4 text-lg font-bold">My Stack</h3>
        <div className="grid grid-cols-3 gap-3 sm:grid-cols-4 md:grid-cols-6">
          {STACK_ICONS.map((item) => {
            const Icon = item.icon;
            return (
              <div
                key={item.name}
                className="surface-card group flex flex-col items-center justify-center gap-2 p-4 text-center"
              >
                <Icon className="h-6 w-6 text-[var(--muted)] transition group-hover:scale-110 group-hover:text-[var(--accent)]" />
                <span className="text-[11px] font-medium text-[var(--muted)] group-hover:text-[var(--foreground)]">
                  {item.name}
                </span>
              </div>
            );
          })}
        </div>
      </div>
    </div>
  );
};
