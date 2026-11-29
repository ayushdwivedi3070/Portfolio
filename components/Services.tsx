'use client';

import { Cloud, Database, Globe, Server, ShieldCheck, Zap } from 'lucide-react';
import { SectionHeading } from './SectionHeading';
import { Reveal } from './MotionPrimitives';

const services = [
  {
    icon: Globe,
    title: 'Full-Stack Web Apps',
    description:
      'End-to-end web applications built with React, Next.js, TypeScript, Node.js, and Supabase/PostgreSQL.',
  },
  {
    icon: Server,
    title: 'Backend & REST APIs',
    description:
      'Scalable REST APIs and server architectures using Express.js, Python/Django, and FastAPI.',
  },
  {
    icon: Database,
    title: 'Database Architecture',
    description:
      'Normalized PostgreSQL and MySQL schemas with clean indexing, relationships, and storage integration.',
  },
  {
    icon: ShieldCheck,
    title: 'Auth & Role-Based Access',
    description:
      'Secure authentication flows, admin approval pipelines, and strict role-based permission guards.',
  },
  {
    icon: Cloud,
    title: 'Cloud & Deployment',
    description:
      'Deploying production services to Render, Vercel, and AWS (EC2/S3) with GitHub CI/CD workflows.',
  },
  {
    icon: Zap,
    title: 'UI/UX & Performance',
    description:
      'Accessible, mobile-responsive interfaces with fast load times, light/dark themes, and clean typography.',
  },
];

export const Services = () => {
  return (
    <section id="services" className="section-padding border-t border-[var(--border)]">
      <div className="mx-auto max-w-6xl">
        <Reveal>
          <SectionHeading
            eyebrow="Capabilities"
            title="What I Can Build For You"
            subtitle="From MVPs and college/enterprise portals to scalable backend APIs."
          />
        </Reveal>

        <div className="grid gap-5 md:grid-cols-2 lg:grid-cols-3">
          {services.map((service, i) => (
            <Reveal key={service.title} delay={i * 0.05}>
              <div className="surface-card h-full p-6">
                <div className="mb-4 inline-flex rounded-xl bg-[var(--accent-soft)] p-3 text-[var(--accent)]">
                  <service.icon className="h-5 w-5" />
                </div>
                <h3 className="text-base font-bold">{service.title}</h3>
                <p className="mt-2 text-sm leading-relaxed text-[var(--muted)]">
                  {service.description}
                </p>
              </div>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
};
