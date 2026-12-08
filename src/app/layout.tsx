import type { Metadata, Viewport } from "next";
import { Archivo, Bodoni_Moda, Martian_Mono } from "next/font/google";
import "./globals.css";
import Caret from "@/components/effects/Caret";
import Frame from "@/components/effects/Frame";
import { siteJsonLd } from "@/data/jsonld";

const archivo = Archivo({
  variable: "--font-archivo",
  subsets: ["latin"],
  axes: ["wdth"],
});

const bodoni = Bodoni_Moda({
  variable: "--font-bodoni",
  subsets: ["latin"],
  style: ["italic"],
  axes: ["opsz"],
});

const martian = Martian_Mono({
  variable: "--font-martian",
  subsets: ["latin"],
  axes: ["wdth"],
});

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
  themeColor: "#0b0b0b",
};

// Runs before paint so a saved light theme never flashes dark.
const themeScript = `try{var t=localStorage.getItem("theme");if(t==="light"||t==="dark")document.documentElement.dataset.theme=t;}catch(e){}`;

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return (
    <html
      lang="en"
      data-theme="dark"
      suppressHydrationWarning
      className={`${archivo.variable} ${bodoni.variable} ${martian.variable}`}
    >
      <head>
        <script
          type={typeof window === "undefined" ? "text/javascript" : "text/plain"}
          suppressHydrationWarning
          dangerouslySetInnerHTML={{ __html: themeScript }}
        />
      </head>
      <body className="font-sans antialiased">
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(siteJsonLd()).replace(/</g, "\\u003c") }}
        />
        <Caret />
        <Frame />
        {children}
      </body>
    </html>
  );
}
