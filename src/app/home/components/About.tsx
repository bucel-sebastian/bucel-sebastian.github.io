"use client";

import type { ReactNode } from "react";
import { PillButton, Reveal } from "../../components/ui/primitives";

/* --------------------------------------------------------------- icons ---- */

function Glyph({ children, size = 16 }: { children: ReactNode; size?: number }) {
  return (
    <svg
      width={size}
      height={size}
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth={1.7}
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden="true"
    >
      {children}
    </svg>
  );
}

function GitHubIcon() {
  return (
    <Glyph>
      <path d="M9 19c-4.3 1.4-4.3-2.5-6-3m12 5v-3.5c0-1 .1-1.4-.5-2 2.8-.3 5.5-1.4 5.5-6a4.6 4.6 0 0 0-1.3-3.2 4.2 4.2 0 0 0-.1-3.2s-1.1-.3-3.5 1.3a12.3 12.3 0 0 0-6.2 0C6.5 2.8 5.4 3.1 5.4 3.1a4.2 4.2 0 0 0-.1 3.2A4.6 4.6 0 0 0 4 9.5c0 4.6 2.7 5.7 5.5 6-.6.6-.6 1.2-.5 2V21" />
    </Glyph>
  );
}

function LinkedInIcon() {
  return (
    <Glyph>
      <rect x="2" y="9" width="4" height="12" />
      <circle cx="4" cy="4" r="2" />
      <path d="M10 21v-7a3 3 0 0 1 6 0v7" />
      <path d="M10 9v12" />
    </Glyph>
  );
}

function PhoneIcon() {
  return (
    <Glyph>
      <path d="M22 16.92v3a2 2 0 0 1-2.18 2 19.79 19.79 0 0 1-8.63-3.07 19.5 19.5 0 0 1-6-6A19.79 19.79 0 0 1 2.12 4.18 2 2 0 0 1 4.11 2h3a2 2 0 0 1 2 1.72c.13.96.36 1.9.7 2.81a2 2 0 0 1-.45 2.11L8.09 9.91a16 16 0 0 0 6 6l1.27-1.27a2 2 0 0 1 2.11-.45c.91.34 1.85.57 2.81.7A2 2 0 0 1 22 16.92z" />
    </Glyph>
  );
}

function MailIcon() {
  return (
    <Glyph>
      <rect x="2" y="4" width="20" height="16" rx="2" />
      <path d="M22 6l-10 7L2 6" />
    </Glyph>
  );
}

/* ----------------------------------------------------------------- about --- */

const CHANNELS: Array<{ label: string; href: string; icon: ReactNode; external?: boolean }> = [
  { label: "GitHub", href: "https://github.com/bucel-sebastian", icon: <GitHubIcon />, external: true },
  { label: "LinkedIn", href: "https://www.linkedin.com/in/bucel-ion-sebastian/", icon: <LinkedInIcon />, external: true },
  { label: "Email", href: "mailto:bucel.ionsebastian@gmail.com", icon: <MailIcon /> },
  { label: "Phone", href: "tel:+40774689080", icon: <PhoneIcon /> },
];

/** Two-column intro: name + role on the left, longer copy + channels right. */
export function About() {
  return (
    <section id="about" className="hs-section" aria-labelledby="about-title">
      <div className="hs-container">
        <div className="hs-about">
          <Reveal className="hs-about__left">
            <span className="eyebrow">About</span>
            <h2 className="h-section" id="about-title">
              Ion-Sebastian Bucel
            </h2>
            <p className="hs-about__role">Full Stack Developer</p>
            <p className="hs-badge">
              <span className="hs-dot" aria-hidden="true" />
              Open to new opportunities
            </p>
          </Reveal>

          <Reveal className="hs-about__right" delay={0.12}>
            <div className="grid gap-5">
              <p className="hs-about__lead">
                Full Stack Developer with 5+ years of experience building SaaS platforms, RESTful APIs, and scalable web applications. Backend-leaning engineer experienced with Laravel, Node.js, TypeScript, Next.js, React, PostgreSQL, and MariaDB, with hands-on experience in microservices, Docker, and Kubernetes.
              </p>
              <p className="text-soft" style={{ margin: 0, maxWidth: "54ch", lineHeight: 1.7 }}>
                Experienced in third-party integrations, performance optimization, and full-stack feature ownership — currently maintaining a courier platform that serves 600+ clients and processes around 100K shipping labels (AWBs) a month.
              </p>
              <p className="hs-index" style={{ margin: 0 }}>
                Constanta, Romania · Romanian — native · English — professional working proficiency (B2)
              </p>
            </div>

            <div className="hs-channels">
              <span className="eyebrow">Direct channels</span>
              <div className="hs-channels__list">
                {CHANNELS.map((channel) => (
                  <PillButton
                    key={channel.label}
                    variant="outline"
                    size="sm"
                    href={channel.href}
                    external={channel.external}
                    leadingIcon={channel.icon}
                  >
                    {channel.label}
                  </PillButton>
                ))}
              </div>
            </div>
          </Reveal>
        </div>
      </div>
    </section>
  );
}
