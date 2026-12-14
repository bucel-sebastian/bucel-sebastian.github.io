import type { Metadata } from "next";
import { Geist, Geist_Mono } from "next/font/google";
import "./globals.css";
import Header from "./components/Header";
import PageTransition from "./components/PageTransition";

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});

export const metadata: Metadata = {
  metadataBase: new URL("https://bucel-sebastian.github.io"),
};

const jsonLd = {
  "@context": "https://schema.org",
  "@graph": [
    {
      "@type": "Person",
      "@id": "https://bucel-sebastian.github.io/#person",
      name: "Ion-Sebastian Bucel",
      url: "https://bucel-sebastian.github.io/",
      jobTitle: "Full Stack Developer",
      description:
        "Full Stack Developer with 5+ years building SaaS platforms, REST APIs and scalable web applications with Laravel, Node.js, TypeScript, Next.js and React.",
      email: "mailto:bucel.ionsebastian@gmail.com",
      telephone: "+40774689080",
      address: {
        "@type": "PostalAddress",
        addressLocality: "Constanta",
        addressCountry: "RO",
      },
      sameAs: [
        "https://github.com/bucel-sebastian",
        "https://www.linkedin.com/in/bucel-ion-sebastian/",
        "https://www.npmjs.com/package/fancourier-node-sdk",
        "https://www.npmjs.com/package/sameday-node-sdk",
      ],
      knowsAbout: [
        "TypeScript",
        "JavaScript",
        "Node.js",
        "NestJS",
        "Rust",
        "Laravel",
        "React",
        "Next.js",
        "PostgreSQL",
        "MariaDB",
        "Redis",
        "Docker",
        "Kubernetes",
        "REST APIs",
        "LangChain",
        "LangGraph",
        "OCR",
        "Three.js",
      ],
      alumniOf: [
        {
          "@type": "CollegeOrUniversity",
          name: "Ovidius University of Constanta",
        },
        {
          "@type": "CollegeOrUniversity",
          name: "\"Mircea cel Batran\" Naval Academy",
        },
      ],
      worksFor: {
        "@type": "Organization",
        name: "Digital Ninja S.R.L.",
      },
    },
    {
      "@type": "WebSite",
      "@id": "https://bucel-sebastian.github.io/#website",
      url: "https://bucel-sebastian.github.io/",
      name: "Ion-Sebastian Bucel",
      publisher: {
        "@id": "https://bucel-sebastian.github.io/#person",
      },
      inLanguage: "en",
    },
    {
      "@type": "ProfilePage",
      "@id": "https://bucel-sebastian.github.io/#profile",
      url: "https://bucel-sebastian.github.io/",
      mainEntity: {
        "@id": "https://bucel-sebastian.github.io/#person",
      },
      isPartOf: {
        "@id": "https://bucel-sebastian.github.io/#website",
      },
      dateModified: "2026-12-14",
    },
  ],
};


export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html
      lang="en"
      className={`${geistSans.variable} ${geistMono.variable} h-full antialiased`}
    >
      <body className="min-h-full flex flex-col">
        <Header />

        <main>
          <PageTransition>{children}</PageTransition>
        </main>

        {/* No-flash theme resolve: placed AFTER the children (parser-blocking
            pre-paint in static HTML) — stored choice → OS preference → light,
            then paints `html[data-theme]` with the right tokens. The attribute
            lives on <html>, which persists across SPA navigations (a per-page
            `.home` host would remount without it and lose the theme). */}
        <script
          dangerouslySetInnerHTML={{
            __html:
              'try{var t=localStorage.getItem("hs-theme");if(t!=="light"&&t!=="dark"){t=window.matchMedia("(prefers-color-scheme: dark)").matches?"dark":"light"}document.documentElement.setAttribute("data-theme",t)}catch(e){}',
          }}
        />
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
        />
      </body>
    </html>
  );
}
