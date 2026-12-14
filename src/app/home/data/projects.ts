/**
 * Single source of truth for portfolio projects — consumed by the home
 * Projects grid (cards) and the `/projects/[slug]` detail route.
 * Card fields (title/description/tags/meta/monogram/gradient/featured,
 * category) are the unchanged home-page content; `overview`, `highlights`,
 * `stack`, and `links` feed the detail pages and only state verified facts.
 */

export interface ProjectLink {
  label: string;
  href: string;
}

export interface Project {
  slug: string;
  title: string;
  category: string;
  meta: string;
  monogram: string;
  /** Short card description, also used as the detail page meta description. */
  description: string;
  tags: string[];
  gradient: string;
  featured?: boolean;
  /** Detail-page overview paragraphs. */
  overview: string[];
  /** Detail-page highlight bullets. */
  highlights: string[];
  /** Fuller tech list for the detail page (may be empty when unknown). */
  stack: string[];
  /** External links; the first entry is the card's external icon link. */
  links: ProjectLink[];
}

export const PROJECTS: Project[] = [
  {
    slug: "promoapp",
    title: "Promoapp",
    category: "Web Platforms",
    meta: "400K+ submissions in year one",
    monogram: "PA",
    description:
      "Campaign-management platform built with Next.js, TypeScript and PostgreSQL. Handled 400K+ participant submissions in its first year, with a concurrency-safe prize-distribution system and asynchronous file processing.",
    tags: ["Next.js", "TypeScript", "PostgreSQL"],
    gradient: "linear-gradient(135deg, var(--primary) 0%, var(--primary-strong) 100%)",
    featured: true,
    overview: [
      "Promoapp is a campaign-management platform built with Next.js, TypeScript and PostgreSQL.",
      "In its first year it handled 400K+ participant submissions. Prize distribution is concurrency-safe, and file processing runs asynchronously — so campaign traffic and file-heavy work don't block each other.",
    ],
    highlights: [
      "400K+ participant submissions handled in its first year",
      "Concurrency-safe prize distribution",
      "Asynchronous file processing",
      "Built with Next.js, TypeScript and PostgreSQL",
    ],
    stack: ["Next.js", "TypeScript", "PostgreSQL"],
    links: [{ label: "Live site", href: "https://app.promoapp.ro" }],
  },
  {
    slug: "revista-piata",
    title: "Revista Piata",
    category: "Web Platforms",
    meta: "10s → under 0.6s load times",
    monogram: "RP",
    description:
      "Full rebuild from Joomla to Laravel 12 + React, cutting page load times from 10+ seconds to under 0.6 seconds. Redis caching, lazy loading and a queue-based image/PDF pipeline — including PDF-to-flipbook rendering served from cache.",
    tags: ["Laravel 12", "React", "Redis", "Queues"],
    gradient:
      "linear-gradient(150deg, #4a86ff 0%, var(--primary) 50%, #2a1f6b 100%)",
    featured: true,
    overview: [
      "Revista Piata was fully rebuilt from Joomla to Laravel 12 + React after load times of 10+ seconds.",
      "The rebuild cut page load times to under 0.6 seconds, using Redis caching and lazy loading, with a queue-based image/PDF pipeline — including PDF-to-flipbook rendering served from cache.",
    ],
    highlights: [
      "Full rebuild from Joomla to Laravel 12 + React",
      "Page load times cut from 10+ seconds to under 0.6 seconds",
      "Redis caching and lazy loading",
      "Queue-based image/PDF pipeline, including PDF-to-flipbook rendering served from cache",
    ],
    stack: ["Laravel 12", "React", "Redis", "Queues"],
    links: [{ label: "Live site", href: "https://revista-piata.ro" }],
  },
  {
    slug: "selco-pitesti",
    title: "Selco Pitești",
    category: "Web Platforms",
    meta: "Client website",
    monogram: "SP",
    description:
      "Corporate website for Selco Pitești, an electrical-installations company — presenting 30+ years of projects, certifications and client references.",
    tags: ["WordPress", "Corporate site"],
    gradient: "linear-gradient(135deg, #2f6bff 0%, #38bdf8 100%)",
    overview: [
      "Selco Pitești is an electrical installations company. Its website is a WordPress corporate site.",
    ],
    highlights: [
      "Corporate website for an electrical installations company",
      "WordPress corporate site",
      "Presents the company's projects, certifications and client references",
    ],
    stack: ["WordPress"],
    links: [{ label: "Live site", href: "https://selcopitesti.ro" }],
  },
  {
    slug: "inventive-plus",
    title: "Inventive+",
    category: "Web Platforms",
    meta: "Client website",
    monogram: "I+",
    description:
      "Website for Inventive+, a digital marketing agency — brand activation, events, shopper marketing and social media.",
    tags: ["Marketing agency", "Brand site"],
    gradient: "linear-gradient(135deg, #a855f7 0%, #ec4899 100%)",
    overview: [
      "Inventive+ is a digital marketing agency. Its website is a brand site for the agency.",
    ],
    highlights: [
      "Brand website for a digital marketing agency",
      "Covers brand activation, events, shopper marketing and social media",
    ],
    stack: [],
    links: [{ label: "Live site", href: "https://inventiveplus.ro" }],
  },
  {
    slug: "kandia-dulce",
    title: "Kandia Dulce",
    category: "Web Platforms",
    meta: "Client website",
    monogram: "KD",
    description:
      "Brand website for Kandia Dulce confectionery — Măgura, Sugus, ROM and Laura chocolates and sweets, with product launches and news.",
    tags: ["Brand site"],
    gradient: "linear-gradient(135deg, #92400e 0%, #db2777 100%)",
    overview: [
      "Kandia Dulce is a confectionery brand — home to Măgura, Sugus, ROM and Laura chocolates and sweets. Its website is a brand site with product launches and news.",
    ],
    highlights: [
      "Brand website for Kandia Dulce confectionery",
      "Covers the Măgura, Sugus, ROM and Laura brands",
      "Product launches and news",
    ],
    stack: [],
    links: [{ label: "Live site", href: "https://kandia-dulce.ro" }],
  },
  {
    slug: "batonul-fagaras",
    title: "Batonul Făgăraș",
    category: "Web Platforms",
    meta: "Client website",
    monogram: "BF",
    description:
      "Product website for the iconic Batonul Făgăraș rum-and-raisin bar — flavours, ingredients and nutritional values.",
    tags: ["WordPress", "Product site"],
    gradient: "linear-gradient(135deg, #b45309 0%, #f59e0b 100%)",
    overview: [
      "Batonul Făgăraș is a rum-and-raisin chocolate bar first produced in 1970. Its product website is built on WordPress.",
    ],
    highlights: [
      "Product website for the Batonul Făgăraș rum-and-raisin chocolate bar, since 1970",
      "Flavours, ingredients and nutritional values",
      "Built on WordPress",
    ],
    stack: ["WordPress"],
    links: [{ label: "Live site", href: "https://batonulfagaras.ro" }],
  },
  {
    slug: "distributed-notification-system",
    title: "Distributed notification system",
    category: "Distributed Systems",
    meta: "BSc thesis",
    monogram: "DN",
    description:
      "Fault-tolerant microservices notification system for high-throughput asynchronous message delivery, built on Node.js, Apache Kafka, Kubernetes and ZooKeeper.",
    tags: ["Node.js", "Kafka", "Kubernetes", "ZooKeeper"],
    gradient: "linear-gradient(120deg, #8b5cf6 0%, #4a86ff 100%)",
    overview: [
      "This is my BSc thesis project: a fault-tolerant microservices notification system for high-throughput asynchronous message delivery.",
      "It is built on Node.js, Apache Kafka, Kubernetes and ZooKeeper.",
    ],
    highlights: [
      "BSc thesis project",
      "Fault-tolerant microservices architecture",
      "High-throughput asynchronous message delivery",
      "Built on Node.js, Apache Kafka, Kubernetes and ZooKeeper",
    ],
    stack: ["Node.js", "Apache Kafka", "Kubernetes", "ZooKeeper"],
    links: [
      { label: "GitHub repository", href: "https://github.com/bucel-sebastian/licenta-fmi" },
    ],
  },
  {
    slug: "fancourier-node-sdk",
    title: "fancourier-node-sdk",
    category: "Open Source",
    meta: "Open source · TypeScript",
    monogram: "FC",
    description:
      "TypeScript SDK for the FanCourier API — courier shipping integrations for Node.js applications.",
    tags: ["TypeScript", "Courier", "AWB", "Romania"],
    gradient:
      "radial-gradient(80% 70% at 80% 20%, rgba(139, 92, 246, 0.75), transparent 60%), linear-gradient(180deg, #8e83f6 0%, var(--primary) 100%)",
    overview: [
      "fancourier-node-sdk is a TypeScript SDK for the FanCourier API, for courier shipping integrations in Node.js applications.",
      "It is published on npm as v1.0.0.",
    ],
    highlights: [
      "TypeScript SDK for the FanCourier API",
      "Courier shipping integrations for Node.js applications",
      "Published on npm (v1.0.0)",
    ],
    stack: ["TypeScript", "Node.js"],
    links: [
      { label: "npm package", href: "https://www.npmjs.com/package/fancourier-node-sdk" },
    ],
  },
  {
    slug: "sameday-node-sdk",
    title: "sameday-node-sdk",
    category: "Open Source",
    meta: "Open source · TypeScript",
    monogram: "SS",
    description:
      "TypeScript SDK for the Sameday courier API — AWBs, pickup points, lockers & more. Zero dependencies, native fetch, typed errors, automatic pagination.",
    tags: ["TypeScript", "Courier", "AWB"],
    gradient: "linear-gradient(90deg, var(--primary) 0%, #4a86ff 100%)",
    overview: [
      "sameday-node-sdk is a TypeScript SDK for the Sameday courier API — covering AWBs, pickup points and lockers.",
      "It has zero dependencies and uses native fetch, with typed errors and automatic pagination. It is published on npm as v0.1.1.",
    ],
    highlights: [
      "TypeScript SDK for the Sameday courier API — AWBs, pickup points, lockers & more",
      "Zero dependencies, native fetch",
      "Typed errors and automatic pagination",
      "Published on npm (v0.1.1)",
    ],
    stack: ["TypeScript"],
    links: [
      { label: "npm package", href: "https://www.npmjs.com/package/sameday-node-sdk" },
    ],
  },
];

/** Lookup for the detail route; `undefined` for unknown slugs. */
export function getProjectBySlug(slug: string): Project | undefined {
  return PROJECTS.find((project) => project.slug === slug);
}

/** Neighbours in data order for prev/next navigation (edges are undefined). */
export function getAdjacentProjects(slug: string): {
  previous?: Project;
  next?: Project;
} {
  const index = PROJECTS.findIndex((project) => project.slug === slug);
  if (index === -1) return {};
  return {
    previous: PROJECTS[index - 1],
    next: PROJECTS[index + 1],
  };
}
