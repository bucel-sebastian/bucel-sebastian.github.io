"use client";

import { Chip, Reveal, SectionHeader, SectionShell } from "../../components/ui/primitives";

/* ------------------------------------------------------------- education --- */

interface EducationEntry {
  title: string;
  dateRange: string;
  description: string;
  chip: string;
}

const ENTRIES: EducationEntry[] = [
  {
    title: "MSc — Cyber Security and Machine Learning",
    dateRange: "Oct 2024 – Jul 2026",
    description:
      "Ovidius University of Constanta, Faculty of Mathematics and Informatics — master's programme in cyber security and machine learning.",
    chip: "Master's",
  },
  {
    title: "Computer Science",
    dateRange: "Oct 2020 – Jul 2023",
    description:
      "Ovidius University of Constanta, Faculty of Mathematics and Informatics. Thesis: distributed notification system for serving large volumes of clients.",
    chip: "BSc thesis",
  },
  {
    title: "Naval Electromechanics",
    dateRange: "Oct 2018 – Jul 2022",
    description:
      '"Mircea cel Batran" Naval Academy, Faculty of Marine Electromechanics engineering.',
    chip: "Marine Electromechanics engineering",
  },
];

/**
 * Chronological education list: one bordered row per entry with a large
 * muted index, dates, description and a chip. Rows tint on hover and
 * stagger in as they enter the viewport. Newest first.
 */
export function Education() {
  return (
    <SectionShell id="education" ariaLabel="Education">
      <SectionHeader
        eyebrow="Education"
        heading="Education"
        description="Computer science foundations, a systems thesis, and a master's in cyber security and machine learning."
      />

      <ol className="m-0 list-none p-0">
        {ENTRIES.map((entry, index) => {
          const isLast = index === ENTRIES.length - 1;

          return (
            <li
              key={entry.title}
              style={{
                borderTop: "1px solid var(--border)",
                borderBottom: isLast ? "1px solid var(--border)" : undefined,
              }}
            >
              <Reveal
                delay={index * 0.08}
                className="-mx-4 flex flex-col gap-3 px-4 py-7 transition-colors hover:bg-[var(--surface-2)]"
                style={{ borderRadius: "var(--radius)" }}
              >
                <div className="flex items-start justify-between gap-5">
                  <h3 className="h-card">{entry.title}</h3>
                  <span
                    aria-hidden="true"
                    style={{
                      flex: "none",
                      fontFamily: "var(--font-geist-mono), ui-monospace, SFMono-Regular, monospace",
                      fontSize: "clamp(2rem, 4vw, 3rem)",
                      fontWeight: 500,
                      lineHeight: 1,
                      letterSpacing: "-0.02em",
                      color: "var(--muted)",
                      opacity: 0.55,
                    }}
                  >
                    {String(index + 1).padStart(2, "0")}
                  </span>
                </div>

                <p className="hs-index" style={{ margin: 0 }}>
                  {entry.dateRange}
                </p>

                <p className="text-soft" style={{ margin: 0, maxWidth: "64ch" }}>
                  {entry.description}
                </p>

                <div>
                  <Chip variant="accent">{entry.chip}</Chip>
                </div>
              </Reveal>
            </li>
          );
        })}
      </ol>
    </SectionShell>
  );
}
