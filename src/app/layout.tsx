import type { Metadata, Viewport } from "next";
import Link from "next/link";
import { Source_Serif_4 } from "next/font/google";
import { GeistSans } from "geist/font/sans";
import { GeistMono } from "geist/font/mono";
import { GeistPixelSquare } from "geist/font/pixel/square";
import "./globals.css";
import { siteJsonLd } from "@/data/jsonld";
import ThemeNav from "@/components/minimal/ThemeNav";
import { profile } from "@/data/content";

const sourceSerif = Source_Serif_4({ variable: "--font-source-serif", subsets: ["latin"], display: "swap" });

export const metadata: Metadata = {
  metadataBase: new URL("https://szae444.github.io"),
  title: "Sebastian Lazarte — AI engineer, Philippines",
  description:
    "Sebastian Lazarte builds AI products that run where people are: EskwelaGo, 800k, Archive, Foreman and Tantiya. AI engineering student at National University, founder of szae.dev.",
  openGraph: {
    title: "Sebastian Lazarte — AI engineer, Philippines",
    description: "Head engineer of EskwelaGo. Local-first builds: 800k, Archive, Foreman, Tantiya. Founder of szae.dev.",
    url: "https://szae444.github.io",
    images: ["/work/eskwelago.jpg"],
    type: "profile",
    firstName: "Sebastian",
    lastName: "Lazarte",
    siteName: "Sebastian Lazarte",
  },
  alternates: { canonical: "/" },
  authors: [{ name: "Sebastian Lazarte", url: "https://szae444.github.io" }],
  creator: "Sebastian Lazarte",
  keywords: [
    "Sebastian Lazarte",
    "AI engineer Philippines",
    "EskwelaGo",
    "Foreman",
    "Tantiya",
    "szae.dev",
    "National University",
  ],
  robots: { index: true, follow: true },
  // Google Search Console ownership (etrazalsebastian@gmail.com). Keep this.
  verification: { google: "6iTXOqKTy41NsFhq9LBLxgSL2Cu6b2_pZm9RSRlIMnc" },
};

export const viewport: Viewport = {
  themeColor: "#ffffff",
};

// Runs before paint so a saved light theme never flashes dark.
const themeScript = `try{var t=localStorage.getItem("theme");document.documentElement.dataset.theme=t==="light"||t==="dark"?t:"system";}catch(e){}`;

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return (
    <html
      lang="en"
      data-theme="system"
      suppressHydrationWarning
      className={`${GeistSans.variable} ${GeistMono.variable} ${GeistPixelSquare.variable} ${sourceSerif.variable}`}
    >
      <head>
        <script
          type={typeof window === "undefined" ? "text/javascript" : "text/plain"}
          suppressHydrationWarning
          dangerouslySetInnerHTML={{ __html: themeScript }}
        />
      </head>
      <body>
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(siteJsonLd()).replace(/</g, "\\u003c") }}
        />
        <a className="skip-link" href="#main">Skip to content</a>
        <ThemeNav />
        {children}
        <footer className="site-footer"><span>© {new Date().getFullYear()} {profile.name}</span><span>Built in the Philippines.</span><Link href="/#top">Back to top ↑</Link></footer>
      </body>
    </html>
  );
}
