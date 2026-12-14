import type { Metadata } from "next";
import "./home.css";
import { homeFontClass } from "./fonts";

import { Hero } from "./components/Hero";
import { Highlights } from "./components/Highlights";
import { About } from "./components/About";
import { Projects } from "./components/Projects";
import { Services } from "./components/Services";
import { Experience } from "./components/Experience";
import { GithubSection } from "./components/GithubSection";
import { Skills } from "./components/Skills";
import { NpmPackages } from "./components/NpmPackages";
import { Education } from "./components/Education";
import { Contact } from "./components/Contact";
import { Footer } from "./components/Footer";

export const metadata: Metadata = {
  title: "Ion-Sebastian Bucel — Full Stack Developer",
  description: "Full Stack Developer with 5+ years building SaaS platforms, REST APIs and scalable web applications with Laravel, Node.js, TypeScript, Next.js and React. Open-source author of the fancourier-node-sdk and sameday-node-sdk TypeScript SDKs.",
  keywords: ["Ion-Sebastian Bucel", "Full Stack Developer", "Software Developer Constanta", "TypeScript", "Node.js", "NestJS", "Laravel", "Next.js", "React", "PostgreSQL", "Docker", "Kubernetes", "fancourier-node-sdk", "sameday-node-sdk"],
  authors: [{ name: "Ion-Sebastian Bucel", url: "https://github.com/bucel-sebastian" }],
  creator: "Ion-Sebastian Bucel",
  publisher: "Ion-Sebastian Bucel",
  alternates: { canonical: "/" },
  openGraph: {
    type: "website",
    locale: "en_US",
    url: "/",
    siteName: "Ion-Sebastian Bucel",
    title: "Ion-Sebastian Bucel — Full Stack Developer",
    description: "Full Stack Developer with 5+ years building SaaS platforms, REST APIs and scalable web applications with Laravel, Node.js, TypeScript, Next.js and React. Open-source author of the fancourier-node-sdk and sameday-node-sdk TypeScript SDKs.",
  },
  twitter: {
    card: "summary_large_image",
    title: "Ion-Sebastian Bucel — Full Stack Developer",
    description: "Full Stack Developer with 5+ years building SaaS platforms, REST APIs and scalable web applications with Laravel, Node.js, TypeScript, Next.js and React. Open-source author of the fancourier-node-sdk and sameday-node-sdk TypeScript SDKs.",
  },
  robots: {
    index: true,
    follow: true,
    googleBot: {
      index: true,
      follow: true,
      "max-image-preview": "large",
      "max-snippet": -1,
      "max-video-preview": -1,
    },
  },
};

/**
 * Portfolio — rendered at both `/` (via `src/app/page.tsx`) and `/home` (this
 * route), under the root layout.
 * Everything is scoped under the `.home` wrapper (colours, type, tokens).
 */
export default function HomePage() {
  return (
    <div className={`home ${homeFontClass}`}>
      <a className="hs-skip-link" href="#home-main">
        Skip to content
      </a>

      {/* Safety net for browsers without `@media (scripting: none)` support —
          keep in sync with the no-script block at the bottom of home.css. */}
      <noscript>
        <style>{`
          .hs-nav, .hs-reveal, .hs-hero__eyebrow, .hs-line, .hs-hero__sub,
          .hs-hero__actions, .hs-hero__cue {
            opacity: 1 !important;
            transform: none !important;
          }
        `}</style>
      </noscript>

      <div id="home-main" tabIndex={-1} className="hs-main">
        <Hero />
        <Highlights />
        <About />
        <Projects />
        <Services />
        <Experience />
        <GithubSection />
        <Skills />
        <NpmPackages />
        <Education />
        <Contact />
        <Footer />
      </div>
    </div>
  );
}
