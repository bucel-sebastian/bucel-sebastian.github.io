"use client";

import { useEffect, useRef, useState } from "react";
import type { KeyboardEvent, ReactNode } from "react";
import Link from "next/link";
import { motion } from "motion/react";
import { PROJECTS, type Project } from "../data/projects";
import {
  Card,
  Chip,
  EASE_OUT_EXPO,
  PillButton,
  Reveal,
  SectionHeader,
  SectionShell,
  usePrefersReducedMotion,
} from "../../components/ui/primitives";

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

function ArrowUpRightIcon() {
  return (
    <Glyph>
      <path d="M7 17 17 7" />
      <path d="M8 7h9v9" />
    </Glyph>
  );
}

/* ---------------------------------------------------------------- data ---- */

/** First tab: shows every card. */
const ALL_WORK = "All work";

const CATEGORIES: string[] = [
  "Web Platforms",
  "Open Source",
  "Distributed Systems",
];

const TABS: string[] = [ALL_WORK, ...CATEGORIES];

/** Diagonal hairline pattern laid over every project thumbnail. */
const THUMB_PATTERN =
  "repeating-linear-gradient(135deg, rgba(255, 255, 255, 0.16) 0 1px, transparent 1px 14px)";

const DISPLAY_FONT = "var(--font-display), ui-sans-serif, system-ui, sans-serif";
const MONO_FONT = "var(--font-geist-mono), ui-monospace, SFMono-Regular, monospace";

/* ------------------------------------------------------------- component --- */

/**
 * Centrepiece of the route: filterable two-column project grid.
 * Tabs are a real `tablist` (roving tabindex + arrow keys) and the active tab
 * indicator glides between them via a measured CSS transition.
 * Cards link to their detail page via a stretched title link; the external
 * live-site arrow is a separate anchor stacked above it (never nested).
 */
export function Projects() {
  const prefersReduced = usePrefersReducedMotion();
  const [active, setActive] = useState<string>(ALL_WORK);
  const tablistRef = useRef<HTMLDivElement | null>(null);
  const tabRefs = useRef<Array<HTMLButtonElement | null>>([]);

  const activeIndex = Math.max(0, TABS.indexOf(active));

  /* Sliding tab indicator, measured from the active button and moved with a
     CSS transition. (Motion's layoutId span shared the static-export
     initial-style failure: it snapped instead of gliding.) Measured in an
     effect after mount; first placement mounts already at the right spot,
     subsequent tab changes glide.

     Observed with a ResizeObserver on the tablist and every tab button —
     not a window resize listener: a font swap, a viewport/orientation or
     scrollbar-width change, or tab text wrapping inside a button can all
     resize a button, or move the active one (a sibling grew or wrapped to
     the next line) without resizing it, none of which reliably fires
     `resize`. Re-measuring whenever any of those boxes changes keeps the
     highlight matched to the active button instead of stuck at a stale,
     too-small size (the mobile failure: a wrapped two-line label). The
     no-op guard in `measure` keeps the observer's initial callback and
     unchanged notifications from re-rendering (or looping). */
  const [indicator, setIndicator] = useState<{
    x: number;
    y: number;
    width: number;
    height: number;
  } | null>(null);

  useEffect(() => {
    const measure = () => {
      const el = tabRefs.current[activeIndex];
      if (!el) return;
      const next = {
        x: el.offsetLeft,
        y: el.offsetTop,
        width: el.offsetWidth,
        height: el.offsetHeight,
      };
      setIndicator((prev) =>
        prev &&
        prev.x === next.x &&
        prev.y === next.y &&
        prev.width === next.width &&
        prev.height === next.height
          ? prev
          : next,
      );
    };
    measure();

    const observer = new ResizeObserver(measure);
    if (tablistRef.current) observer.observe(tablistRef.current);
    for (const el of tabRefs.current) {
      if (el) observer.observe(el);
    }
    return () => observer.disconnect();
  }, [activeIndex]);

  const visible =
    active === ALL_WORK ? PROJECTS : PROJECTS.filter((project) => project.category === active);

  const selectTab = (index: number, moveFocus: boolean) => {
    const next = (index + TABS.length) % TABS.length;
    setActive(TABS[next]);
    if (moveFocus) tabRefs.current[next]?.focus();
  };

  const onTabKeyDown = (event: KeyboardEvent<HTMLButtonElement>, index: number) => {
    let target = -1;
    if (event.key === "ArrowRight") target = index + 1;
    else if (event.key === "ArrowLeft") target = index - 1;
    else if (event.key === "Home") target = 0;
    else if (event.key === "End") target = TABS.length - 1;
    if (target < 0) return;
    event.preventDefault();
    selectTab(target, true);
  };

  const renderCard = (project: Project) => {
    const primaryLink = project.links[0];
    return (
    <Card
      hover
      padding="none"
      className="relative flex h-full flex-col overflow-hidden focus-within:ring-2 focus-within:ring-[color:var(--primary)]"
    >
      <motion.div
        aria-hidden="true"
        layoutId={prefersReduced ? undefined : `project-visual-${project.slug}`}
        transition={
          prefersReduced
            ? undefined
            : { layout: { duration: 0.45, ease: EASE_OUT_EXPO } }
        }
        className="relative block aspect-[16/10] w-full overflow-hidden"
        style={{ backgroundImage: project.gradient, borderRadius: 0 }}
      >
        <div
          className="absolute inset-0"
          style={{ backgroundImage: THUMB_PATTERN, opacity: 0.55 }}
        />
        <div
          className="absolute inset-0 grid place-items-center"
          style={{
            fontFamily: DISPLAY_FONT,
            fontSize: "clamp(3rem, 9vw, 5.5rem)",
            fontWeight: 500,
            letterSpacing: "-0.05em",
            color: "rgba(255, 255, 255, 0.28)",
          }}
        >
          {project.monogram}
        </div>
      </motion.div>

      <div className="flex flex-1 flex-col gap-3 p-5 md:p-6">
        <div className="flex flex-wrap items-center justify-between gap-3">
          <span className="flex flex-wrap items-center gap-2">
            <span className="eyebrow eyebrow--plain">{project.category}</span>
            {project.featured ? (
              <Chip variant="accent" size="sm">
                Featured
              </Chip>
            ) : null}
          </span>
          <span
            style={{
              fontFamily: MONO_FONT,
              fontSize: "0.75rem",
              letterSpacing: "0.08em",
              color: "var(--muted)",
            }}
          >
            {project.meta}
          </span>
        </div>

        <h3 className="h-card">
          {/* Stretched link: the ::after covers the whole card (positioned
              ancestor above), so the entire card navigates to the detail
              page; the external-link anchor below sits at z-10 over it. */}
          <Link
            href={`/projects/${project.slug}/`}
            aria-label={`View ${project.title} project details`}
            className="after:absolute after:inset-0 after:content-[''] focus-visible:outline-none"
          >
            {project.title}
          </Link>
        </h3>
        <p
          className="text-sm leading-relaxed"
          style={{ color: "var(--foreground-soft)" }}
        >
          {project.description}
        </p>

        <div className="mt-auto flex items-center justify-between gap-4 pt-3">
          <div className="flex flex-wrap gap-2">
            {project.tags.map((tag) => (
              <Chip key={tag} size="sm">
                {tag}
              </Chip>
            ))}
          </div>
          {primaryLink ? (
            <a
              href={primaryLink.href}
              target="_blank"
              rel="noreferrer"
              aria-label={`Open ${project.title} — ${primaryLink.label} (external)`}
              className="relative z-10 grid h-9 w-9 flex-none place-items-center rounded-[var(--radius-pill)] border transition-transform duration-300 group-hover:-translate-y-1 group-hover:translate-x-1 hover:-translate-y-1 hover:translate-x-1 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[color:var(--primary)]"
              style={{
                borderColor: "rgba(109, 94, 252, 0.35)",
                background: "var(--primary-glow)",
                color: "var(--primary-text)",
              }}
            >
              <ArrowUpRightIcon />
            </a>
          ) : null}
        </div>
      </div>
    </Card>
    );
  };

  return (
    <SectionShell id="projects" ariaLabel="Projects">
      <SectionHeader
        eyebrow="Selected Work"
        heading="Things I've built and shipped"
        description="Production platforms serving hundreds of clients, hundreds of thousands of submissions, and ~100K shipping labels a month."
        action={
          <PillButton
            variant="outline"
            href="https://github.com/bucel-sebastian"
            external
            trailingIcon={<ArrowUpRightIcon />}
          >
            View GitHub
          </PillButton>
        }
      />

      <div
        ref={tablistRef}
        role="tablist"
        aria-label="Filter projects"
        className="relative flex flex-wrap items-center gap-3 pt-4"
      >
        {indicator ? (
          <span
            aria-hidden="true"
            className="pointer-events-none absolute left-0 top-0 rounded-[var(--radius-pill)]"
            style={{
              width: indicator.width,
              height: indicator.height,
              transform: `translate(${indicator.x}px, ${indicator.y}px)`,
              background: "var(--primary-glow)",
              border: "1px solid rgba(109, 94, 252, 0.35)",
              transitionProperty: prefersReduced
                ? "none"
                : "transform, width, height",
              transitionDuration: prefersReduced ? "0s" : "0.4s",
              transitionTimingFunction: "var(--ease-out-expo)",
            }}
          />
        ) : null}
        {TABS.map((tab, index) => {
          const isActive = tab === active;
          return (
            <button
              key={tab}
              ref={(node) => {
                tabRefs.current[index] = node;
              }}
              id={`projects-tab-${index}`}
              type="button"
              role="tab"
              aria-selected={isActive}
              aria-controls="projects-panel"
              tabIndex={isActive ? 0 : -1}
              onClick={() => selectTab(index, false)}
              onKeyDown={(event) => onTabKeyDown(event, index)}
              className="relative cursor-pointer rounded-[var(--radius-pill)] px-4 py-2 text-sm font-medium transition-[color,opacity] duration-200 hover:opacity-80"
              style={{ color: isActive ? "var(--primary-text)" : "var(--foreground-soft)" }}
            >
              <span className="relative">{tab}</span>
            </button>
          );
        })}
      </div>

      {/* Re-keyed on filter change so the cards re-run their staggered reveal. */}
      <div
        key={active}
        id="projects-panel"
        role="tabpanel"
        aria-labelledby={`projects-tab-${activeIndex}`}
        className="mt-8 grid grid-cols-1 gap-5 md:grid-cols-2 md:mt-10 md:gap-6"
      >
        {visible.map((project, index) => (
          <Reveal key={project.title} delay={index * 0.08} className="group h-full">
            {renderCard(project)}
          </Reveal>
        ))}

        {visible.length === 0 ? (
          <p className="hs-placeholder">Nothing here yet.</p>
        ) : null}
      </div>
    </SectionShell>
  );
}
