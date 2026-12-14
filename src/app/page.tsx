import type { Metadata } from "next";
import HomePage from "./home/page";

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

export default function RootPage() {
  return <HomePage />;
}
