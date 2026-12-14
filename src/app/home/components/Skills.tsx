"use client";

import { Reveal, SectionHeader, SectionShell } from "../../components/ui/primitives";

/* ---------------------------------------------------------------- data ---- */

type SkillGroup = {
  title: string;
  skills: string[];
};

const GROUPS: SkillGroup[] = [
  {
    title: "Languages",
    skills: ["TypeScript", "JavaScript", "PHP", "Python", "SQL", "C++", "C", "Java", "Rust"],
  },
  {
    title: "Frontend",
    skills: [
      "React",
      "Next.js",
      "Vue 3",
      "React Native",
      "Redux",
      "Tailwind CSS",
      "Three.js",
      "GSAP",
      "Framer Motion",
    ],
  },
  {
    title: "Backend & Data",
    skills: [
      "Node.js",
      "NestJS",
      "Express.js",
      "Laravel",
      "REST APIs",
      "PostgreSQL",
      "MariaDB",
      "MySQL",
      "MongoDB",
      "Redis",
    ],
  },
  {
    title: "DevOps & Platforms",
    skills: [
      "Docker",
      "Kubernetes",
      "GitHub Actions",
      "Git",
      "Shopify",
      "WooCommerce",
      "WordPress",
      "Magento",
      "VTEX",
    ],
  },
  {
    title: "AI Orchestration & OCR",
    skills: [
      "LangChain",
      "LangGraph",
      "LlamaIndex",
      "CrewAI",
      "OpenAI API",
      "Hugging Face",
      "Tesseract OCR",
      "EasyOCR",
    ],
  },
];

const DISPLAY_FONT = "var(--font-display), ui-sans-serif, system-ui, sans-serif";

/* ---------------------------------------------------------------- icons --- */

/**
 * Brand marks under `public/icons/skills/`, downloaded from the official
 * devicon/devicon and simple-icons/simple-icons repos. Skills without an
 * entry have no official generic logo (SQL, REST APIs, LlamaIndex, OpenAI API,
 * Tesseract OCR, EasyOCR) and keep the
 * first-letter glyph fallback below.
 */
const SKILL_ICON_FILES: Record<string, string> = {
  TypeScript: "typescript.svg",
  JavaScript: "javascript.svg",
  PHP: "php.svg",
  Python: "python.svg",
  "C++": "cplusplus.svg",
  C: "c.svg",
  Java: "java.svg",
  Rust: "rust.svg",
  React: "react.svg",
  "Next.js": "nextjs.svg",
  "Vue 3": "vue3.svg",
  "React Native": "reactnative.svg",
  Redux: "redux.svg",
  "Tailwind CSS": "tailwindcss.svg",
  "Three.js": "threejs.svg",
  GSAP: "gsap.svg",
  "Framer Motion": "framermotion.svg",
  "Node.js": "nodejs.svg",
  NestJS: "nestjs.svg",
  "Express.js": "express.svg",
  Laravel: "laravel.svg",
  PostgreSQL: "postgresql.svg",
  MariaDB: "mariadb.svg",
  MySQL: "mysql.svg",
  MongoDB: "mongodb.svg",
  Redis: "redis.svg",
  Docker: "docker.svg",
  Kubernetes: "kubernetes.svg",
  "GitHub Actions": "githubactions.svg",
  Git: "git.svg",
  Shopify: "shopify.svg",
  WooCommerce: "woocommerce.svg",
  WordPress: "wordpress.svg",
  Magento: "magento.svg",
  VTEX: "vtex.svg",
  LangChain: "langchain.svg",
  LangGraph: "langgraph.svg",
  CrewAI: "crewai.svg",
  "Hugging Face": "huggingface.svg",
};

/** Public assets need the base-path prefix themselves (see next.config.ts). */
const ICON_BASE = `${process.env.NEXT_PUBLIC_BASE_PATH ?? ""}/icons/skills/`;

/* ------------------------------------------------------------- component --- */

/** Two columns of group cards, each holding wrapping logo + label pills. */
export function Skills() {
  return (
    <SectionShell id="skills" ariaLabel="Skills">
      <SectionHeader
        eyebrow="Tech Stack"
        heading="What I work with"
        description="The languages, frameworks, databases and platforms behind five years of production software."
      />

      <div className="grid grid-cols-1 gap-5 md:grid-cols-2 md:gap-6">
        {GROUPS.map((group, groupIndex) => (
          <Reveal
            key={group.title}
            delay={groupIndex * 0.08}
            className="flex h-full flex-col gap-4"
            style={{
              padding: "clamp(1.25rem, 2.5vw, 1.75rem)",
              borderRadius: "var(--radius)",
              background: "var(--surface-2)",
              border: "1px solid var(--border)",
            }}
          >
            <h3 className="h-card">{group.title}</h3>

            {/*
              Pills at natural width, wrapping across the card. Pill treatment:
              card background against the surface-2 card, hairline border token,
              tight 4px left inset so the circular logo tile nests concentrically
              inside the pill's end cap, 16px right padding for label breathing
              room. Hover lifts 2px, tints the border toward primary and adds
              shadow-1 — transform/shadow only, so nothing shifts layout.
            */}
            <div className="flex flex-wrap gap-x-2 gap-y-2">
              {group.skills.map((skill, skillIndex) => (
                <Reveal key={skill} delay={skillIndex * 0.05} className="w-max max-w-full">
                  <span className="group inline-flex w-max max-w-full items-center gap-2.5 rounded-[var(--radius-pill)] border border-[color:var(--border)] bg-[var(--card)] py-1 pl-1 pr-4 transition-all duration-300 hover:-translate-y-0.5 hover:border-[color:rgba(109,94,252,0.5)] hover:shadow-[var(--shadow-1)]">
                    {/*
                      Pale circular tile nested at the pill's left edge: constant
                      in both themes, because brand marks are authored for light
                      backgrounds (several are black or very dark — Next.js,
                      Three.js, Express, MariaDB), so a themed background would
                      swallow them in dark mode. No filters on the marks.
                    */}
                    <span
                      aria-hidden="true"
                      className="grid h-7 w-7 flex-none place-items-center rounded-full transition-transform duration-300 group-hover:scale-105"
                      style={{
                        background: "#f4f3f8",
                        border: "1px solid var(--border)",
                      }}
                    >
                      {SKILL_ICON_FILES[skill] ? (
                        // Decorative — the skill name sits right beside it.
                        // eslint-disable-next-line @next/next/no-img-element
                        <img
                          src={`${ICON_BASE}${SKILL_ICON_FILES[skill]}`}
                          alt=""
                          aria-hidden="true"
                          className="transition-transform duration-300 group-hover:scale-110"
                          width={18}
                          height={18}
                          loading="lazy"
                          decoding="async"
                          draggable={false}
                          style={{ width: 18, height: 18, objectFit: "contain", display: "block" }}
                        />
                      ) : (
                        // Fallback only where no official logo exists (SQL, REST APIs).
                        <span
                          className="text-xs font-semibold"
                          style={{ color: "#5546d6", fontFamily: DISPLAY_FONT }}
                        >
                          {skill.charAt(0).toUpperCase()}
                        </span>
                      )}
                    </span>
                    <span className="text-[0.9375rem] leading-snug text-[color:var(--foreground-soft)] transition-colors duration-300 group-hover:text-[color:var(--foreground)]">
                      {skill}
                    </span>
                  </span>
                </Reveal>
              ))}
            </div>
          </Reveal>
        ))}
      </div>
    </SectionShell>
  );
}
