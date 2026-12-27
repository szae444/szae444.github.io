import type { Metadata, Viewport } from "next";
import { Source_Serif_4 } from "next/font/google";
import { GeistSans } from "geist/font/sans";
import { GeistMono } from "geist/font/mono";
import { GeistPixelSquare } from "geist/font/pixel/square";
import "./globals.css";
import { siteJsonLd } from "@/data/jsonld";
import MonographShell from "@/components/monograph/MonographShell";

const sourceSerif = Source_Serif_4({
  variable: "--font-source-serif",
  subsets: ["latin"],
  display: "swap",
});

export const metadata: Metadata = {
  metadataBase: new URL("https://szae444.github.io"),
  title: "Sebastian Lazarte — AI & Software Engineer",
  description:
    "Sebastian Lazarte builds AI products that work where people actually are: EskwelaGo, EDGAR-Sentinel, 800k, Archive, Foreman, Tantiya, and RETICLE. AI engineering student at National University, founder of szae.dev.",
  openGraph: {
    title: "Sebastian Lazarte — AI & Software Engineer",
    description:
      "Head engineer of EskwelaGo. Local-first builds: EDGAR-Sentinel, 800k, Archive, Foreman, Tantiya. Founder of szae.dev.",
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
    "EDGAR-Sentinel",
    "Foreman",
    "Tantiya",
    "szae.dev",
    "National University",
  ],
  robots: { index: true, follow: true },
  // Google Search Console ownership (etrazalsebastian@gmail.com)
  verification: { google: "6iTXOqKTy41NsFhq9LBLxgSL2Cu6b2_pZm9RSRlIMnc" },
};

export const viewport: Viewport = {
  themeColor: "#0c0c0f",
};

const themeScript = `try{var t=localStorage.getItem("szae-theme")||"dark";var d=t==="dark"||(t==="system"&&window.matchMedia("(prefers-color-scheme: dark)").matches);document.documentElement.classList.toggle("dark",d);}catch(e){document.documentElement.classList.add("dark");}`;

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return (
    <html
      lang="en"
      className={`dark ${GeistSans.variable} ${GeistMono.variable} ${GeistPixelSquare.variable} ${sourceSerif.variable}`}
      suppressHydrationWarning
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
        <MonographShell>{children}</MonographShell>
      </body>
    </html>
  );
}
