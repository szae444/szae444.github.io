import Image from "next/image";
import { MILESTONES } from "@/data/portfolio";

export default function CertificationsPage() {
  return (
    <div className="page-wrap">
      <h1 className="page-h1">milestones</h1>
      <p className="page-lead">Selected hackathon builds with public project repositories. These entries document participation and work, not issued certifications.</p>
      <h2 className="cat-label">HACKATHON PROJECTS</h2>
      <div className="cert-deck">
        {MILESTONES.map((c) => (
          <a
            key={c.title}
            href={c.href}
            target="_blank"
            rel="noopener noreferrer"
            className="cert-card sheen-card"
          >
            <div className="cert-logo"><Image src={c.logo} alt={`${c.code} logo`} width={130} height={55} /></div>
            <h3 className="cert-title">{c.title}</h3>
            <span className="cert-issuer">{c.kind}</span>
            <span className="cert-verify">VIEW PROJECT ↗</span>
          </a>
        ))}
      </div>
    </div>
  );
}
