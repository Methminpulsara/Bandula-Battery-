import Link from "next/link";
import { ArrowRight, Check } from "lucide-react";
import type { BatteryCategory } from "@/types";

export default function BatteryCategoryCard({ category }: { category: BatteryCategory }) {
  return (
    <article className="group flex flex-col justify-between rounded-2xl bg-white p-6 shadow-sm border border-slate-200/90 hover:shadow-md hover:border-[#105452]/30 transition-all">
      <div>
        {/* Top Badges */}
        <div className="flex items-center justify-between mb-4">
          <span className="rounded bg-red-50 px-2.5 py-1 text-xs font-black tracking-widest text-[#105452] border border-red-100">
            {category.shortTitle}
          </span>
          <span className="rounded bg-slate-100 px-2 py-0.5 text-[11px] font-bold text-slate-600">
            {category.voltage} · {category.ahRange}
          </span>
        </div>

        {/* Title */}
        <h3 className="text-xl font-black text-[#105452] tracking-tight group-hover:text-[#105452] transition-colors">
          {category.title}
        </h3>

        {/* Tagline */}
        <p className="mt-2 text-xs font-semibold text-slate-700 leading-snug">
          {category.tagline}
        </p>

        {/* Description */}
        <p className="mt-2 text-xs leading-relaxed text-slate-600 sm:text-sm">
          {category.description}
        </p>

        {/* Key Features bullets */}
        <div className="mt-4 space-y-1.5 border-t border-slate-100 pt-3">
          <div className="text-[11px] font-bold uppercase tracking-wider text-slate-600">
            Key Technologies:
          </div>
          {category.technology.slice(0, 3).map((tech, i) => (
            <div key={i} className="flex items-center gap-1.5 text-xs text-slate-700">
              <Check className="h-3.5 w-3.5 text-[#15803D] shrink-0" />
              <span>{tech}</span>
            </div>
          ))}
        </div>
      </div>

      {/* Bottom Action */}
      <div className="mt-6 pt-4 border-t border-slate-100 flex items-center justify-between">
        <span className="text-xs font-semibold text-slate-600">
          Warranty: <strong className="text-slate-800">{category.warrantyRange}</strong>
        </span>

        <Link
          href={`/batteries/${category.slug}`}
          className="inline-flex items-center gap-1 text-xs font-bold uppercase tracking-wider text-[#105452] group-hover:gap-2 transition-all"
        >
          <span>View specs</span>
          <ArrowRight className="h-3.5 w-3.5" />
        </Link>
      </div>
    </article>
  );
}
