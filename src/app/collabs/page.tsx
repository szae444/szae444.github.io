import Image from "next/image";
import { InquiryCard } from "@/components/monograph/InquiryCard";

export default function CollabsPage() {
  return (
    <div className="page-wrap">
      <h1 className="page-h1">collabs</h1>
      <p className="page-lead">I collaborate on student tools, client websites, and local AI experiments. A few projects with shared work are below.</p>
      <div className="logo-strip">
        {[
          { name: "EskwelaGo", logo: "/brands/eskwelago.webp", type: "Civic EdTech", href: "https://eskwelago.vercel.app" },
          { name: "Uno Headwear", logo: "/brands/uno.webp", type: "Storefront", href: "https://unoheadwear.com" },
          { name: "Attitude Design Studio", logo: "/brands/attitude.svg", type: "Creative studio", href: "https://attitudedesignstudio.org" },
        ].map((b) => (
          <a key={b.name} href={b.href} target="_blank" rel="noopener noreferrer" className="logo-cell">
            <div className="collab-logo"><Image src={b.logo} alt="" width={140} height={66} /></div>
            <strong>{b.name} <span aria-hidden="true">↗</span></strong><span>{b.type}</span>
          </a>
        ))}
      </div>
      <div className="world-map-card sheen-card">
        <Image src="/brands/world-dots.svg" alt="Dotted world map marking the Philippines" width={680} height={230} className="world-map-svg" />
        <div className="mono-meta" style={{ marginTop: 10, letterSpacing: "0.16em" }}>
          BASED IN THE PHILIPPINES · OPEN TO REMOTE COLLABORATION
        </div>
      </div>
      <InquiryCard kicker="COLLABORATION INQUIRY" />
    </div>
  );
}
