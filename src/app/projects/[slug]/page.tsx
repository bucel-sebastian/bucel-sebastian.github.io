import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import type { ReactNode } from "react";
import "../../home/home.css";
import { homeFontClass } from "../../home/fonts";
import {
  PROJECTS,
  getAdjacentProjects,
  getProjectBySlug,
} from "../../home/data/projects";
import { Footer } from "../../home/components/Footer";
import { ProjectVisual } from "./ProjectVisual";
import {
  Card,
  Chip,
  PillButton,
  Reveal,
  SectionHeader,
  SectionShell,
} from "../../components/ui/primitives";

/* ------------------------------------------------------------------ icons -- */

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

function ArrowLeftIcon() {
  return (
    <Glyph>
      <path d="M19 12H5" />
      <path d="m12 19-7-7 7-7" />
    </Glyph>
  );
}

function ArrowRightIcon() {
  return (
    <Glyph>
      <path d="M5 12h14" />
      <path d="m12 5 7 7-7 7" />
    </Glyph>
  );
}

/* --------------------------------------------------------------- constants -- */

const MONO_FONT = "var(--font-geist-mono), ui-monospace, SFMono-Regular, monospace";

/* ------------------------------------------------------------ static params -- */

export const dynamicParams = false;

export function generateStaticParams() {
  return PROJECTS.map((project) => ({ slug: project.slug }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}): Promise<Metadata> {
  const { slug } = await params;
  const project = getProjectBySlug(slug);
  if (!project) {
    return { title: { absolute: "Project not found — Ion-Sebastian Bucel" } };
  }
  return {
    title: { absolute: `${project.title} — Ion-Sebastian Bucel` },
    description: project.description,
    alternates: { canonical: `/projects/${project.slug}/` },
  };
}

/* ------------------------------------------------------------------- page -- */

export default async function ProjectDetailPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const project = getProjectBySlug(slug);
  if (!project) notFound();

  const { previous, next } = getAdjacentProjects(slug);

  return (
    <div className={`home ${homeFontClass}`}>
      <div className="hs-main">
        {/* -------------------------------------------------------------- hero */}
        <section
          className="hs-section"
          aria-labelledby="project-title"
          style={{
            paddingTop: "clamp(7rem, 15vh, 9.5rem)",
            paddingBottom: "2rem",
          }}
        >
          <div className="hs-container">
            <Reveal>
              <Link
                href="/#projects"
                className="eyebrow eyebrow--plain items-center gap-2 transition-opacity duration-200 hover:opacity-75"
                style={{ textDecoration: "none" }}
              >
                <span aria-hidden="true" className="inline-flex">
                  <ArrowLeftIcon />
                </span>
                Back to all projects
              </Link>
            </Reveal>

            <div className="mt-10 grid grid-cols-1 items-center gap-10 lg:grid-cols-[1.05fr_0.95fr] lg:gap-16">
              <Reveal>
                <div className="flex flex-wrap items-center gap-3">
                  <span className="eyebrow">{project.category}</span>
                  {project.featured ? (
                    <Chip variant="accent" size="sm">
                      Featured
                    </Chip>
                  ) : null}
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

                <h1 className="h-display mt-6" id="project-title">
                  {project.title}
                </h1>

                <p
                  className="mt-6"
                  style={{
                    fontSize: "1.125rem",
                    lineHeight: 1.7,
                    color: "var(--foreground-soft)",
                    maxWidth: "56ch",
                    marginBottom: 0,
                  }}
                >
                  {project.description}
                </p>

                <div className="mt-8 flex flex-wrap items-center gap-3">
                  {project.links.map((link, index) => (
                    <PillButton
                      key={link.href}
                      variant={index === 0 ? "primary" : "outline"}
                      href={link.href}
                      external
                      trailingIcon={<ArrowUpRightIcon />}
                    >
                      {link.label}
                    </PillButton>
                  ))}
                </div>
              </Reveal>

              <ProjectVisual
                slug={project.slug}
                monogram={project.monogram}
                gradient={project.gradient}
              />
            </div>
          </div>
        </section>

        {/* ------------------------------------------- overview / highlights */}
        <SectionShell id="overview" ariaLabel={`${project.title} overview`}>
          <SectionHeader eyebrow="Overview" heading={`About ${project.title}`} />

          <Reveal>
            <div className="grid gap-5" style={{ maxWidth: "68ch" }}>
              {project.overview.map((paragraph) => (
                <p
                  key={paragraph}
                  className="text-soft"
                  style={{ margin: 0, fontSize: "1.0625rem", lineHeight: 1.75 }}
                >
                  {paragraph}
                </p>
              ))}
            </div>
          </Reveal>

          <div className="mt-16">
            <span className="eyebrow">Highlights</span>
            <ul className="m-0 mt-6 grid list-none gap-4 p-0 sm:grid-cols-2">
              {project.highlights.map((highlight, index) => (
                <li key={highlight}>
                  <Reveal delay={index * 0.06} className="h-full">
                    <Card padding="md" className="flex h-full items-start gap-3">
                      <span
                        aria-hidden="true"
                        className="mt-0.5 flex-none text-base font-bold leading-none"
                        style={{ color: "var(--primary-text)" }}
                      >
                        •
                      </span>
                      <p
                        className="text-soft"
                        style={{ margin: 0, lineHeight: 1.65 }}
                      >
                        {highlight}
                      </p>
                    </Card>
                  </Reveal>
                </li>
              ))}
            </ul>
          </div>

          {project.stack.length > 0 ? (
            <div className="mt-16">
              <span className="eyebrow">Tech stack</span>
              <Reveal delay={0.08}>
                <div className="mt-6 flex flex-wrap gap-2">
                  {project.stack.map((tech) => (
                    <Chip key={tech}>{tech}</Chip>
                  ))}
                </div>
              </Reveal>
            </div>
          ) : null}
        </SectionShell>

        {/* --------------------------------------------------- prev/next + CTA */}
        <section aria-label="More projects" className="hs-section" style={{ paddingTop: 0 }}>
          <div className="hs-container">
            <nav
              aria-label="Project navigation"
              className="grid grid-cols-1 gap-4 border-t pt-10 sm:grid-cols-2"
              style={{ borderColor: "var(--border)" }}
            >
              {previous ? (
                <Link
                  href={`/projects/${previous.slug}/`}
                  aria-label={`Previous project: ${previous.title}`}
                  className="group block"
                >
                  <div className="hs-card hs-card--lift h-full p-5 md:p-6">
                    <span className="eyebrow eyebrow--plain inline-flex items-center gap-2">
                      <ArrowLeftIcon />
                      Previous project
                    </span>
                    <h3 className="h-card mt-3">{previous.title}</h3>
                    <p className="text-muted mt-2 text-sm">{previous.meta}</p>
                  </div>
                </Link>
              ) : (
                <span aria-hidden="true" className="hidden sm:block" />
              )}

              {next ? (
                <Link
                  href={`/projects/${next.slug}/`}
                  aria-label={`Next project: ${next.title}`}
                  className="group block text-right"
                >
                  <div className="hs-card hs-card--lift h-full p-5 md:p-6">
                    <span className="eyebrow eyebrow--plain inline-flex items-center gap-2">
                      Next project
                      <ArrowRightIcon />
                    </span>
                    <h3 className="h-card mt-3">{next.title}</h3>
                    <p className="text-muted mt-2 text-sm">{next.meta}</p>
                  </div>
                </Link>
              ) : (
                <span aria-hidden="true" className="hidden sm:block" />
              )}
            </nav>

            <Reveal className="mt-20 text-center">
              <h2
                className="h-section"
                style={{ fontSize: "clamp(1.5rem, 3vw, 2.25rem)" }}
              >
                Interested in working together?
              </h2>
              <div className="mt-7 flex justify-center">
                <PillButton
                  variant="primary"
                  href="mailto:bucel.ionsebastian@gmail.com"
                  trailingIcon={<ArrowUpRightIcon />}
                >
                  Let&apos;s Talk
                </PillButton>
              </div>
              <p className="text-muted mt-5 text-sm">bucel.ionsebastian@gmail.com</p>
            </Reveal>
          </div>
        </section>

        <Footer />
      </div>
    </div>
  );
}
