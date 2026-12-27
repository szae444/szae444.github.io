import Link from "next/link";

export default function SectionHead({ number, title, href, action }: { number: string; title: string; href?: string; action?: string }) {
  return <div className="section-head"><h2><span>{number}</span><span aria-hidden="true">—</span>{title}</h2>{href && <Link href={href}>{action ?? "view all"} <span aria-hidden="true">→</span></Link>}</div>;
}
