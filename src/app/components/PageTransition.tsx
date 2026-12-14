"use client";

import { AnimatePresence, motion, usePresence } from "motion/react";
import { usePathname } from "next/navigation";
import { useEffect, useRef, type ReactNode } from "react";
import {
  EASE_OUT_EXPO,
  usePrefersReducedMotion,
} from "./ui/primitives";

/**
 * Route transition shell, rendered by the root layout inside <main> so this
 * instance PERSISTS across every navigation (unlike a template, which
 * remounts when the first segment changes and would cut exits/morphs).
 *
 * `mode="sync"` keeps the exiting and entering pages mounted together so
 * shared-element (`layoutId`) morphs between the home card thumbnails and
 * the detail hero can run in both directions. The exiting page is switched
 * to absolute positioning via `usePresence` so the two pages overlay
 * instead of stacking and doubling the document height during the
 * transition; the relative wrapper below is its positioned ancestor.
 * Page content arrives as `children` (server-rendered) and passes through.
 */
function PageWrap({
  children,
  reduced,
}: {
  children: ReactNode;
  reduced: boolean;
}) {
  const [isPresent] = usePresence();

  return (
    <motion.div
      style={
        isPresent
          ? undefined
          : { position: "absolute", top: 0, left: 0, right: 0 }
      }
      initial={reduced ? { opacity: 0 } : { opacity: 0, y: 16 }}
      animate={{ opacity: 1, y: 0 }}
      exit={
        reduced
          ? { opacity: 0, transition: { duration: 0.12 } }
          : {
              opacity: 0,
              y: -8,
              transition: { duration: 0.18, ease: [0.76, 0, 0.24, 1] },
            }
      }
      transition={{
        duration: reduced ? 0.15 : 0.3,
        ease: EASE_OUT_EXPO,
      }}
    >
      {children}
    </motion.div>
  );
}

export default function PageTransition({
  children,
}: {
  children: ReactNode;
}) {
  const pathname = usePathname();
  const prefersReduced = usePrefersReducedMotion();
  const previousPathname = useRef<string | null>(null);

  /* Reset scroll on navigation, except: first mount (browser scroll
     restoration / deep links own it) and hash navigations such as the
     detail back link `/#projects`, where the browser's anchor landing
     must win. Same-pathname hash clicks never change the key, so this
     effect (and the whole transition) does not run for them at all. */
  useEffect(() => {
    const previous = previousPathname.current;
    previousPathname.current = pathname;
    if (previous === null || previous === pathname) return;
    if (window.location.hash) return;
    window.scrollTo(0, 0);
  }, [pathname]);

  return (
    <div style={{ position: "relative" }}>
      <AnimatePresence mode="sync" initial={false}>
        <PageWrap key={pathname} reduced={prefersReduced}>
          {children}
        </PageWrap>
      </AnimatePresence>
    </div>
  );
}
