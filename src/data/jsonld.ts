// Structured data (schema.org) so Google and AI answers can tell who
// "Sebastian Lazarte" is and what he built. Built from content.ts, so the
// facts here stay the same as the facts on the page.
import { profile, work, education } from "./content";

export const SITE = "https://szae444.github.io";
const PERSON_ID = `${SITE}/#person`;

export function siteJsonLd() {
  const person = {
    "@type": "Person",
    "@id": PERSON_ID,
    name: profile.name,
    givenName: profile.first,
    familyName: profile.last,
    url: `${SITE}/`,
    image: `${SITE}/work/sebastian.jpg`,
    jobTitle: "AI Engineer",
    description:
      "Sebastian Lazarte is an AI engineer and product builder from the Philippines. He is the head engineer of EskwelaGo, built the 800k budget app, the Archive film camera, Foreman and Tantiya, studies BS Artificial Intelligence Engineering at National University, and founded the web studio szae.dev.",
    nationality: { "@type": "Country", name: "Philippines" },
    homeLocation: { "@type": "Place", name: "Philippines" },
    alumniOf: { "@type": "CollegeOrUniversity", name: education.school },
    worksFor: [
      { "@type": "Organization", name: "EskwelaGo", url: "https://eskwelago.vercel.app" },
      { "@type": "Organization", name: profile.studio.name, founder: { "@id": PERSON_ID } },
    ],
    knowsAbout: [
      "Artificial intelligence",
      "Machine learning",
      "Local AI models",
      "Web development",
      "Next.js",
      "React",
      "TypeScript",
      "Python",
      "Firebase",
      "WebGL",
      "Progressive web apps",
      "Web design",
    ],
    sameAs: [profile.github, profile.linkedin],
  };

  const projects = work.map((p) => ({
    "@type": "CreativeWork",
    "@id": `${SITE}/#${p.slug}`,
    name: p.name,
    description: p.oneLiner,
    dateCreated: p.year,
    genre: p.kind,
    ...(p.url ? { url: p.url } : {}),
    ...(p.code ? { codeRepository: p.code } : {}),
    image: `${SITE}${p.image}`,
    creator: { "@id": PERSON_ID },
  }));

  return {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": "ProfilePage",
        "@id": `${SITE}/#page`,
        url: `${SITE}/`,
        name: "Sebastian Lazarte — AI engineer, Philippines",
        inLanguage: "en",
        mainEntity: { "@id": PERSON_ID },
        hasPart: projects.map((p) => ({ "@id": p["@id"] })),
      },
      person,
      ...projects,
    ],
  };
}
