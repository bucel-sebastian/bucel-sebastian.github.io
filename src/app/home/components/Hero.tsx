import type { ReactNode } from "react";
import { PillButton } from "../../components/ui/primitives";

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
 * Entrance is a staggered CSS keyframe timeline (home.css, gated behind
 * `@media (scripting: enabled)` so content is never hidden without JS);
 * reduced motion disables the keyframes there. CSS — not Motion `initial` —
 * because Motion's initial values don't reach the DOM reliably in the
 * production static export (first paint already reads final state).
 */
export function Hero() {
  return (
    <section id="home-hero" className="hs-hero" aria-labelledby="home-hero-title">
      <div className="hs-container hs-hero__inner">
        <h1 className="h-display hs-hero__title" id="home-hero-title">
          <span className="hs-line-mask">
            <span className="hs-line">Full-stack developer </span>
          </span>
          <span className="hs-line-mask">
            <span className="hs-line gradient-text">building for scale.</span>
          </span>
        </h1>

        <p className="hs-hero__sub">
          5+ years building SaaS platforms, REST APIs and scalable web applications — backend-leaning, with Laravel, Node.js, TypeScript, Next.js and React.
        </p>

        <div className="hs-hero__actions">
          <PillButton variant="primary" href="#projects" trailingIcon={<ArrowUpRightIcon />}>
            View Projects
          </PillButton>
          <PillButton variant="outline" href={CV_URL}>
            Download CV
          </PillButton>
          <PillButton variant="ghost" href="mailto:bucel.ionsebastian@gmail.com">
            Email me
          </PillButton>
        </div>

        <a className="hs-hero__cue" href="#projects">
          <span>Explore the work</span>
        </a>
      </div>
    </section>
  );
}
