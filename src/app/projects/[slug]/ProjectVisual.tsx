"use client";

import { motion } from "motion/react";
import {
  EASE_OUT_EXPO,
  usePrefersReducedMotion,
} from "../../components/ui/primitives";

/** Diagonal hairline pattern, matching the home card thumbnails. */
const THUMB_PATTERN =
  "repeating-linear-gradient(135deg, rgba(255, 255, 255, 0.16) 0 1px, transparent 1px 14px)";

const DISPLAY_FONT = "var(--font-display), ui-sans-serif, system-ui, sans-serif";

/**
 * Detail hero visual. Shares `layoutId` `project-visual-<slug>` with the
 * home card thumbnail so navigating morphs the card panel into this one
 * (Framer crossfades the pattern/monogram content between the two).
 * Border radius travels 0 (card, clipped by the card shell) → var(--radius).
 */
export function ProjectVisual({
  slug,
  monogram,
  gradient,
}: {
  slug: string;
  monogram: string;
  gradient: string;
}) {
  const prefersReduced = usePrefersReducedMotion();

  return (
    <motion.div
      aria-hidden="true"
      layoutId={prefersReduced ? undefined : `project-visual-${slug}`}
      transition={
        prefersReduced
          ? undefined
          : { layout: { duration: 0.45, ease: EASE_OUT_EXPO } }
      }
      className="relative block aspect-[16/10] w-full overflow-hidden"
      style={{
        backgroundImage: gradient,
        borderRadius: "var(--radius)",
        border: "1px solid var(--border)",
        boxShadow: "var(--shadow-2)",
      }}
    >
      <div
        className="absolute inset-0"
        style={{ backgroundImage: THUMB_PATTERN, opacity: 0.55 }}
      />
      <div
        className="absolute inset-0 grid place-items-center"
        style={{
          fontFamily: DISPLAY_FONT,
          fontSize: "clamp(4rem, 10vw, 7rem)",
          fontWeight: 500,
          letterSpacing: "-0.05em",
          color: "rgba(255, 255, 255, 0.28)",
        }}
      >
        {monogram}
      </div>
    </motion.div>
  );
}
