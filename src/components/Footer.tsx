import { profile } from "@/data/content";

export default function Footer() {
  return (
    <footer className="border-t border-line py-8">
      <div className="label mx-auto flex max-w-[1360px] flex-col gap-3 px-4 text-faint sm:flex-row sm:items-center sm:justify-between sm:px-6">
        <span>
          {`© ${new Date().getFullYear()} ${profile.name} · designed & written from scratch`}
        </span>
        <span className="hidden sm:inline">{profile.location} · UTC+8</span>
        <a href="#top" className="link-u w-fit text-muted hover:text-fg">
          Back to top ↑
        </a>
      </div>
    </footer>
  );
}
