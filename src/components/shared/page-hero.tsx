import Container from "@/components/shared/container";
import Breadcrumb from "@/components/shared/breadcrumb";
import type { BreadcrumbItem } from "@/types";

interface PageHeroProps {
  eyebrow?: string;
  title: string;
  description: string;
  breadcrumbs: BreadcrumbItem[];
  actions?: React.ReactNode;
  highlights?: { label: string; value: string }[];
}

export default function PageHero({
  eyebrow,
  title,
  description,
  breadcrumbs,
  actions,
  highlights,
}: PageHeroProps) {
  return (
    <section className="relative overflow-hidden bg-[#171B20] py-8 text-white sm:py-11 md:py-12 border-b border-white/10">
      <Container className="relative">
        <Breadcrumb items={breadcrumbs} theme="dark" />

        <div className="max-w-3xl">
          {eyebrow && (
            <div className="mb-2 inline-flex items-center gap-2 rounded bg-white/10 px-2.5 py-1 text-xs font-bold uppercase tracking-wider text-[#D87943]">
              <span className="h-1.5 w-1.5 rounded-full bg-[#D87943]" />
              {eyebrow}
            </div>
          )}

          <h1 className="text-[clamp(1.65rem,3.4vw,2.75rem)] font-black tracking-tight text-white leading-[1.14]">
            {title}
          </h1>

          <p className="mt-3 text-sm leading-relaxed text-slate-200 sm:text-base">
            {description}
          </p>

          {actions && <div className="mt-5 flex flex-wrap gap-3">{actions}</div>}

          {highlights && highlights.length > 0 && (
            <div className="mt-6 grid grid-cols-2 gap-3 border-t border-white/15 pt-5 sm:grid-cols-4">
              {highlights.map((h, i) => (
                <div key={i} className="border-l-2 border-[#D87943] pl-3">
                  <div className="text-[11px] font-semibold uppercase tracking-wider text-slate-300">
                    {h.label}
                  </div>
                  <div className="mt-0.5 text-xs sm:text-sm font-bold text-white">
                    {h.value}
                  </div>
                </div>
              ))}
            </div>
          )}
        </div>
      </Container>
    </section>
  );
}
