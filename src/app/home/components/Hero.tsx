"use client";

import { motion } from "motion/react";
import type { ReactNode } from "react";
import { PillButton, usePrefersReducedMotion } from "../../components/ui/primitives";

const EASE: [number, number, number, number] = [0.16, 1, 0.3, 1];

/* --------------------------------------------------------------- icons ---- */

function Glyph({ children, size = 18 }: { children: ReactNode; size?: number }) {
  return (
    <svg
      width={size}
      height={size}
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth={1.75}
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

/* ----------------------------------------------------------------- hero ---- */

const CV_URL = `${process.env.NEXT_PUBLIC_BASE_PATH ?? ""}/Ion-Sebastian_Bucel_CV.pdf`;

/**
 * First screen: two-line headline (second line gradient), short
 * subtitle, three calls to action and an "explore" scroll cue.
 * Entrance is a staggered timeline; reduced motion renders everything in place.
 */
export function Hero() {
  const prefersReduced = usePrefersReducedMotion();

  return (
    <section id="home-hero" className="hs-hero" aria-labelledby="home-hero-title">
      <div className="hs-container hs-hero__inner">
        <h1 className="h-display hs-hero__title" id="home-hero-title">
          <span className="hs-line-mask">
            <motion.span
              className="hs-line"
              initial={prefersReduced ? false : { y: "120%" }}
              animate={{ y: 0 }}
              transition={{ duration: 0.9, delay: 0.22, ease: EASE }}
            >
              Full-stack developer{" "}
            </motion.span>
          </span>
          <span className="hs-line-mask">
            <motion.span
              className="hs-line gradient-text"
              initial={prefersReduced ? false : { y: "120%" }}
              animate={{ y: 0 }}
              transition={{ duration: 0.9, delay: 0.36, ease: EASE }}
            >
              building for scale.
            </motion.span>
          </span>
        </h1>

        <motion.p
          className="hs-hero__sub"
          initial={prefersReduced ? false : { opacity: 0.001, y: 18 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7, delay: 0.5, ease: EASE }}
        >
          5+ years building SaaS platforms, REST APIs and scalable web applications — backend-leaning, with Laravel, Node.js, TypeScript, Next.js and React.
        </motion.p>

        <motion.div
          className="hs-hero__actions"
          initial={prefersReduced ? false : { opacity: 0.001, y: 18 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7, delay: 0.62, ease: EASE }}
        >
          <PillButton variant="primary" href="#projects" trailingIcon={<ArrowUpRightIcon />}>
            View Projects
          </PillButton>
          <PillButton variant="outline" href={CV_URL}>
            Download CV
          </PillButton>
          <PillButton variant="ghost" href="mailto:bucel.ionsebastian@gmail.com">
            Email me
          </PillButton>
        </motion.div>

        <motion.a
          className="hs-hero__cue"
          href="#projects"
          initial={prefersReduced ? false : { opacity: 0.001 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 0.8, delay: 0.8, ease: EASE }}
        >
          <span>Explore the work</span>
        </motion.a>
      </div>
    </section>
  );
}
