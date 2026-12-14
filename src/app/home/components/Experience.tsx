"use client";

import { Card, Chip, CountUp, Reveal, SectionHeader, SectionShell } from "../../components/ui/primitives";

/* ---------------------------------------------------------------- data ---- */

type EmployerStat = {
  label: string;
  value?: number;
  suffix?: string;
  text?: string;
};

type Employer = {
  index: string;
  name: string;
  monogram: string;
  role: string;
  date: string;
  status?: string;
  tagline: string;
  bullets: string[];
  chips: string[];
  stats?: EmployerStat[];
};

const EMPLOYERS: Employer[] = [
  {
    index: "01",
    name: "Digital Ninja S.R.L.",
    monogram: "DN",
    role: "Full Stack Developer",
    date: "Feb 2024 — Present",
    status: "Current role",
    tagline: "CurieRO — courier-integration SaaS",
    bullets: [
      "Worked on CurieRO (Laravel, MariaDB, Redis) — a platform serving 600+ active clients and ~100K AWBs/month — across its REST API, WooCommerce plugin and Shopify app: new features, integrations and ongoing maintenance.",
      "Shipped operational features including bulk AWB PDF generation, a new Ecolet courier integration, and a React-based unified map for locker and PUDO delivery points.",
      "Designed RESTful APIs for third-party integrations and built modules that expanded the product offering.",
    ],
    chips: [
      "REST APIs",
      "WooCommerce plugin",
      "Shopify app",
      "Bulk AWB PDF generation",
      "Ecolet integration",
      "Locker & PUDO map",
    ],
    stats: [
      { label: "Active clients", value: 600, suffix: "+" },
      { label: "AWBs processed monthly", text: "~100K" },
    ],
  },
  {
    index: "02",
    name: "Social Marketing Platform S.R.L.",
    monogram: "SM",
    role: "Full Stack Developer",
    date: "Oct 2021 — Jan 2024",
    tagline: "Client websites & web applications",
    bullets: [
      "Built and deployed client websites and web applications end to end — implementation, testing, and production deployment.",
    ],
    chips: ["Client websites", "Web applications", "Testing", "Production deployment"],
  },
];

const DISPLAY_FONT = "var(--font-display), ui-sans-serif, system-ui, sans-serif";
const MONO_FONT = "var(--font-geist-mono), ui-monospace, SFMono-Regular, monospace";

/* ------------------------------------------------------------- component --- */

/** Work history: one rich article card per employer. */
export function Experience() {
  return (
    <SectionShell id="experience" ariaLabel="Experience">
      <SectionHeader
        eyebrow="Experience"
        heading="Where I've worked"
        description="Two production roles across SaaS and client platforms — full-stack ownership from first commit to production deploy."
      />

      <div className="grid gap-6">
        {EMPLOYERS.map((employer, employerIndex) => (
          <Reveal key={employer.name} delay={employerIndex * 0.1}>
            <Card padding="lg">
              <article
                className="grid gap-6 md:grid-cols-[4.5rem_1fr] md:gap-10"
                aria-labelledby={`experience-name-${employer.index}`}
              >
                <span
                  aria-hidden="true"
                  className="text-4xl leading-none tabular-nums md:text-5xl"
                  style={{
                    fontFamily: MONO_FONT,
                    fontWeight: 500,
                    color: "var(--muted)",
                    letterSpacing: "-0.03em",
                  }}
                >
                  {employer.index}
                </span>

                <div className="grid gap-6">
                  <div className="flex flex-wrap items-center justify-between gap-4">
                    <div className="flex min-w-0 flex-wrap items-center gap-4">
                      <span
                        aria-hidden="true"
                        className="grid h-14 w-14 flex-none place-items-center text-xl"
                        style={{
                          borderRadius: "var(--radius)",
                          background:
                            "linear-gradient(135deg, var(--primary) 0%, var(--primary-strong) 100%)",
                          color: "var(--primary-foreground)",
                          fontFamily: DISPLAY_FONT,
                          fontWeight: 600,
                          boxShadow: "0 10px 24px var(--primary-glow)",
                        }}
                      >
                        {employer.monogram}
                      </span>

                      <div className="grid gap-2">
                        <h3 id={`experience-name-${employer.index}`} className="h-card">
                          {employer.name}
                        </h3>
                        <div className="flex flex-wrap gap-2">
                          <Chip size="sm">{employer.role}</Chip>
                          <Chip size="sm">{employer.date}</Chip>
                        </div>
                      </div>
                    </div>

                    {employer.status ? (
                      <span
                        className="inline-flex flex-none items-center gap-2 rounded-[var(--radius-pill)] px-3 py-1.5 text-xs font-semibold"
                        style={{
                          background: "color-mix(in srgb, var(--success) 16%, transparent)",
                          color: "color-mix(in srgb, var(--success) 70%, var(--foreground))",
                          border: "1px solid color-mix(in srgb, var(--success) 45%, transparent)",
                        }}
                      >
                        <span
                          aria-hidden="true"
                          className="h-1.5 w-1.5 rounded-full"
                          style={{ background: "var(--success)" }}
                        />
                        {employer.status}
                      </span>
                    ) : null}
                  </div>

                  <p
                    className="max-w-[60ch] text-lg leading-relaxed"
                    style={{ color: "var(--primary-text)" }}
                  >
                    {employer.tagline}
                  </p>

                  <ul
                    className="m-0 grid max-w-[70ch] list-none gap-2 p-0"
                    style={{ color: "var(--foreground-soft)" }}
                  >
                    {employer.bullets.map((bullet) => (
                      <li key={bullet} className="relative pl-5 leading-relaxed">
                        <span
                          aria-hidden="true"
                          className="absolute left-0"
                          style={{ color: "var(--primary-text)" }}
                        >
                          •
                        </span>
                        {bullet}
                      </li>
                    ))}
                  </ul>

                  {employer.stats && employer.stats.length > 0 ? (
                    <div
                      className={`grid grid-cols-1 gap-3 ${
                        employer.stats.length > 2 ? "sm:grid-cols-3" : "sm:grid-cols-2"
                      }`}
                    >
                      {employer.stats.map((stat) => (
                        <div
                          key={stat.label}
                          className="grid gap-1 px-4 py-4"
                          style={{
                            borderRadius: "var(--radius-sm)",
                            background: "var(--surface-2)",
                            border: "1px solid var(--border)",
                          }}
                        >
                          <p
                            className="text-2xl leading-none tabular-nums"
                            style={{
                              fontFamily: DISPLAY_FONT,
                              fontWeight: 500,
                              letterSpacing: "-0.03em",
                              color: "var(--foreground)",
                            }}
                          >
                            {stat.value !== undefined ? (
                              <CountUp value={stat.value} suffix={stat.suffix} />
                            ) : (
                              stat.text
                            )}
                          </p>
                          <p className="text-sm" style={{ color: "var(--muted)" }}>
                            {stat.label}
                          </p>
                        </div>
                      ))}
                    </div>
                  ) : null}

                  <div className="grid gap-3">
                    <span className="eyebrow eyebrow--plain">Key work</span>
                    <div className="flex flex-wrap gap-2">
                      {employer.chips.map((chip) => (
                        <Chip key={chip} size="sm">
                          {chip}
                        </Chip>
                      ))}
                    </div>
                  </div>
                </div>
              </article>
            </Card>
          </Reveal>
        ))}
      </div>
    </SectionShell>
  );
}
