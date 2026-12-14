"use client";

import type { ReactNode } from "react";

/* --------------------------------------------------------------- icons ---- */

function Glyph({ children, size = 18 }: { children: ReactNode; size?: number }) {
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

/** Filled brand mark (simple-icons path), tinted via currentColor. */
function BrandIcon({ d }: { d: string }) {
  return (
    <svg
      width={18}
      height={18}
      viewBox="0 0 24 24"
      fill="currentColor"
      aria-hidden="true"
    >
      <path d={d} />
    </svg>
  );
}

function GitHubIcon() {
  return (
    <BrandIcon d="M12 .297c-6.63 0-12 5.373-12 12 0 5.303 3.438 9.8 8.205 11.385.6.113.82-.258.82-.577 0-.285-.01-1.04-.015-2.04-3.338.724-4.042-1.61-4.042-1.61C4.422 18.07 3.633 17.7 3.633 17.7c-1.087-.744.084-.729.084-.729 1.205.084 1.838 1.236 1.838 1.236 1.07 1.835 2.809 1.305 3.495.998.108-.776.417-1.305.76-1.605-2.665-.3-5.466-1.332-5.466-5.93 0-1.31.465-2.38 1.235-3.22-.135-.303-.54-1.523.105-3.176 0 0 1.005-.322 3.3 1.23.96-.267 1.98-.399 3-.405 1.02.006 2.04.138 3 .405 2.28-1.552 3.285-1.23 3.285-1.23.645 1.653.24 2.873.12 3.176.765.84 1.23 1.91 1.23 3.22 0 4.61-2.805 5.625-5.475 5.92.42.36.81 1.096.81 2.22 0 1.606-.015 2.896-.015 3.286 0 .315.21.69.825.57C20.565 22.092 24 17.592 24 12.297c0-6.627-5.373-12-12-12" />
  );
}

function LinkedInIcon() {
  return (
    <BrandIcon d="M20.447 20.452h-3.554v-5.569c0-1.328-.027-3.037-1.852-3.037-1.853 0-2.136 1.445-2.136 2.939v5.667H9.351V9h3.414v1.561h.046c.477-.9 1.637-1.85 3.37-1.85 3.601 0 4.267 2.37 4.267 5.455v6.286zM5.337 7.433c-1.144 0-2.063-.926-2.063-2.065 0-1.138.92-2.063 2.063-2.063 1.14 0 2.064.925 2.064 2.063 0 1.139-.925 2.065-2.064 2.063zm1.782 13.019H3.555V9h3.564v11.452zM22.225 0H1.771C.792 0 0 .774 0 1.729v20.542C0 23.227.792 24 1.771 24h20.451C23.2 24 24 23.227 24 22.271V1.729C24 .774 23.2 0 22.222 0h.003z" />
  );
}

function PhoneIcon() {
  return (
    <Glyph>
      <path d="M22 16.92v3a2 2 0 0 1-2.18 2 19.79 19.79 0 0 1-8.63-3.07 19.5 19.5 0 0 1-6-6A19.79 19.79 0 0 1 2.12 4.18 2 2 0 0 1 4.11 2h3a2 2 0 0 1 2 1.72c.13.96.36 1.9.7 2.81a2 2 0 0 1-.45 2.11L8.09 9.91a16 16 0 0 0 6 6l1.27-1.27a2 2 0 0 1 2.11-.45c.91.34 1.85.57 2.81.7A2 2 0 0 1 22 16.92z" />
    </Glyph>
  );
}

function EmailIcon() {
  return (
    <Glyph>
      <rect x="2" y="4" width="20" height="16" rx="2" />
      <path d="M22 6l-10 7L2 6" />
    </Glyph>
  );
}

/* ---------------------------------------------------------------- footer --- */

interface SocialLink {
  label: string;
  href: string;
  icon: ReactNode;
}

const SOCIALS: SocialLink[] = [
  { label: "GitHub", href: "https://github.com/bucel-sebastian", icon: <GitHubIcon /> },
  { label: "LinkedIn", href: "https://www.linkedin.com/in/bucel-ion-sebastian/", icon: <LinkedInIcon /> },
  { label: "Email", href: "mailto:bucel.ionsebastian@gmail.com", icon: <EmailIcon /> },
  { label: "Phone", href: "tel:+40774689080", icon: <PhoneIcon /> },
];

/** Compact closing band: social links first, legal line second. */
export function Footer() {
  const currentYear = new Date().getFullYear();

  return (
    <footer className="hs-footer" aria-label="Site footer" style={{ background: "var(--surface-2)" }}>
      <div className="hs-container flex flex-wrap items-center justify-between gap-5">
        <nav aria-label="Social links" className="hs-footer__inner">
          {SOCIALS.map((social) => {
            const external = social.href.startsWith("http");
            return (
              <a
                key={social.label}
                href={social.href}
                {...(external ? { target: "_blank", rel: "noreferrer" } : {})}
                aria-label={social.label}
                className="hs-icon-btn hs-icon-btn--round"
              >
                {social.icon}
              </a>
            );
          })}
        </nav>

        <p className="hs-footer__note m-0">
          <span>© {currentYear} Ion-Sebastian Bucel. All rights reserved.</span>
        </p>
      </div>
    </footer>
  );
}
