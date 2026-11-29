'use client';

import Link from 'next/link';
import { Github, Linkedin, Mail } from 'lucide-react';
import { personalInfo } from './personal-info';

export const Footer = () => {
  const currentYear = new Date().getFullYear();

  return (
    <footer className="border-t border-[var(--border)] bg-[var(--surface)] px-4 py-10 sm:px-6">
      <div className="mx-auto flex max-w-6xl flex-col items-center justify-between gap-6 sm:flex-row">
        <div className="flex items-center gap-3">
          <span className="flex h-8 w-8 items-center justify-center rounded-lg bg-[var(--accent)] text-xs font-bold text-white">
            {personalInfo.initials}
          </span>
          <div className="text-sm">
            <span className="font-bold text-[var(--foreground)]">{personalInfo.name}</span>
            <span className="ml-2 text-xs text-[var(--muted)]">© {currentYear}</span>
          </div>
        </div>

        <div className="flex flex-wrap items-center gap-5 text-xs font-medium text-[var(--muted)]">
          <Link href="#about" className="hover:text-[var(--foreground)]">About</Link>
          <Link href="#skills" className="hover:text-[var(--foreground)]">Skills</Link>
          <Link href="#projects" className="hover:text-[var(--foreground)]">Projects</Link>
          <Link href="#contact" className="hover:text-[var(--foreground)]">Contact</Link>
          <a href="#top" className="text-[var(--accent)] hover:underline">Back to top</a>
        </div>

        <div className="flex items-center gap-3">
          <a href={personalInfo.github} target="_blank" rel="noopener noreferrer" aria-label="GitHub" className="text-[var(--muted)] hover:text-[var(--foreground)]">
            <Github className="h-4 w-4" />
          </a>
          <a href={personalInfo.linkedin} target="_blank" rel="noopener noreferrer" aria-label="LinkedIn" className="text-[var(--muted)] hover:text-[var(--foreground)]">
            <Linkedin className="h-4 w-4" />
          </a>
          <a href={`mailto:${personalInfo.email}`} aria-label="Email" className="text-[var(--muted)] hover:text-[var(--foreground)]">
            <Mail className="h-4 w-4" />
          </a>
        </div>
      </div>
    </footer>
  );
};
