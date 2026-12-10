import Link from "next/link";
import { ArrowRight, Check, AlertTriangle } from "lucide-react";
import type { VehicleTypeGuide } from "@/types";

export default function VehicleCategory({ guide }: { guide: VehicleTypeGuide }) {
  return (
    <article
      id={guide.id}
      className="scroll-mt-24 rounded-2xl bg-white p-6 shadow-sm border border-slate-200/90 lg:p-8"
    >
      <div className="flex flex-col gap-6 lg:flex-row lg:items-start lg:justify-between">
        <div className="max-w-3xl">
          {/* Eyebrow & Badge */}
          <div className="flex items-center gap-2 mb-2">
            <span className="rounded bg-red-50 px-2.5 py-0.5 text-xs font-black uppercase tracking-wider text-[#105452] border border-red-100">
              {guide.badge}
            </span>
          </div>

          <h2 className="text-2xl font-black text-[#105452] tracking-tight sm:text-3xl">
            {guide.title}
          </h2>

          <p className="mt-1 text-sm font-bold text-slate-700">
            {guide.headline}
          </p>

          <p className="mt-3 text-xs leading-relaxed text-slate-600 sm:text-sm">
            {guide.summary}
          </p>

          {/* Sri Lankan Driving Context Note */}
          <div className="mt-4 rounded-lg bg-blue-50/70 p-4 border border-blue-100 text-xs text-slate-700">
            <span className="font-bold text-[#105452] block mb-1">
              Local Operating Context:
            </span>
            {guide.sriLankanContext}
          </div>

          {/* Recommended Batteries & Popular Models */}
          <div className="mt-6 grid grid-cols-1 gap-6 sm:grid-cols-2 border-t border-slate-100 pt-5">
            <div>
              <h3 className="text-xs font-bold uppercase tracking-wider text-slate-500 mb-2">
                Recommended Specifications:
              </h3>
              <ul className="space-y-1.5 text-xs text-slate-700">
                {guide.recommendedBatteryTypes.map((type, i) => (
                  <li key={i} className="flex items-start gap-1.5">
                    <Check className="h-3.5 w-3.5 text-[#16834A] shrink-0 mt-0.5" />
                    <span>{type}</span>
                  </li>
                ))}
              </ul>
            </div>

            <div>
              <h3 className="text-xs font-bold uppercase tracking-wider text-slate-500 mb-2">
                Common Compatible Vehicles:
              </h3>
              <ul className="space-y-1.5 text-xs text-slate-700">
                {guide.popularModels.map((model, i) => (
                  <li key={i} className="flex items-start gap-1.5">
                    <span className="h-1.5 w-1.5 rounded-full bg-[#D87943] shrink-0 mt-1.5" />
                    <span>{model}</span>
                  </li>
                ))}
              </ul>
            </div>
          </div>

          {/* Key Considerations Box */}
          <div className="mt-6 border-t border-slate-100 pt-4">
            <h3 className="text-xs font-bold uppercase tracking-wider text-slate-500 mb-2">
              Fitment Inspection Checklist:
            </h3>
            <ul className="space-y-1.5 text-xs text-slate-600">
              {guide.keyConsiderations.map((item, i) => (
                <li key={i} className="flex items-start gap-2">
                  <AlertTriangle className="h-3.5 w-3.5 text-[#D87943] shrink-0 mt-0.5" />
                  <span>{item}</span>
                </li>
              ))}
            </ul>
          </div>
        </div>

        {/* Maintenance Tip Card */}
        <div className="shrink-0 lg:w-72 rounded-xl bg-slate-50 p-5 border border-slate-200/80">
          <span className="text-[10px] font-black uppercase tracking-wider text-[#105452] block mb-1">
            Technician Pro-Tip
          </span>
          <p className="text-xs text-slate-600 leading-relaxed">
            {guide.maintenanceTip}
          </p>

          <div className="mt-5 pt-4 border-t border-slate-200/80">
            <Link
              href="/#battery-finder"
              className="inline-flex w-full items-center justify-center gap-1.5 rounded-md bg-[#105452] py-2 text-xs font-bold uppercase tracking-wider text-white hover:bg-[#171B20] transition-colors"
            >
              <span>Match my vehicle</span>
              <ArrowRight className="h-3.5 w-3.5" />
            </Link>
          </div>
        </div>
      </div>
    </article>
  );
}
