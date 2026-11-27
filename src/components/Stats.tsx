import { stats } from "@/data/content";
import DotMatrix from "@/components/ui/DotMatrix";

export default function Stats() {
  return (
    <section aria-label="By the numbers" className="border-b border-line">
      <div className="mx-auto grid max-w-[1360px] grid-cols-2 px-4 sm:px-6 lg:grid-cols-5">
        {stats.map((s, i) => (
          <div
            key={s.label}
            className={`flex flex-col gap-4 border-line py-8 pr-4 sm:pr-6 ${i > 0 ? "lg:border-l lg:pl-6" : ""} ${
              i % 2 === 1 ? "border-l pl-4 sm:pl-6" : ""
            } ${i < stats.length - 1 ? "max-lg:border-b" : ""} ${i === stats.length - 1 ? "max-lg:col-span-2" : ""}`}
          >
            <span className="label flex items-center gap-2 text-muted">
              <span className="h-1 w-1 rounded-full bg-signal" />
              {s.label}
            </span>
            <span className="text-fg">
              <DotMatrix value={s.value} />
            </span>
            <span className="text-[13px] leading-snug text-muted [font-variation-settings:'wdth'_90]">{s.note}</span>
          </div>
        ))}
      </div>
    </section>
  );
}
