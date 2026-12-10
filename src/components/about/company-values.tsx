import { Shield, Wrench, HeartHandshake, Eye } from "lucide-react";
import SectionHeading from "@/components/shared/section-heading";

const values = [
  {
    icon: Wrench,
    title: "Precision Fitment First",
    description:
      "We never guess battery specifications. Every vehicle's terminal orientation, bracket clearance, and alternator charging curve are physically confirmed before installation.",
  },
  {
    icon: Shield,
    title: "Zero Counterfeits, Full Warranties",
    description:
      "We source exclusively through authorized Sri Lankan brand channels. You receive an official warranty booklet registered for after-sales peace of mind.",
  },
  {
    icon: Eye,
    title: "Transparent Diagnostics",
    description:
      "If your battery has healthy capacity remaining and only needs a terminal cleaning or an alternator belt adjustment, we tell you honestly. We do not sell unnecessary replacements.",
  },
  {
    icon: HeartHandshake,
    title: "Community Commitment",
    description:
      "From daily tuk-tuk operators who earn their livelihood on the road to family cars and commercial logistics vans, we treat every driver with prompt, courteous, and respectful service.",
  },
];

export default function CompanyValues() {
  return (
    <div className="border-t border-slate-200 pt-14 md:pt-16">
      <SectionHeading
        label="Our Principles"
        title="What drives our automotive service"
        description="The commitments that guide how we treat every customer, every battery diagnostic, and every vehicle that pulls into our Moratuwa shop."
      />

      <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-4">
        {values.map((v, i) => {
          const Icon = v.icon;
          return (
            <div
              key={i}
              className="rounded-xl bg-white p-6 shadow-sm border border-slate-200/90 flex flex-col justify-between"
            >
              <div>
                <div className="flex h-11 w-11 items-center justify-center rounded-lg bg-[#105452] text-[#D87943] mb-4">
                  <Icon className="h-5 w-5" />
                </div>
                <h3 className="text-base font-bold text-[#105452] tracking-tight">
                  {v.title}
                </h3>
                <p className="mt-2 text-xs leading-relaxed text-slate-600 sm:text-sm">
                  {v.description}
                </p>
              </div>

              <div className="mt-6 pt-3 border-t border-slate-100 text-[10px] font-bold uppercase tracking-wider text-slate-600">
                Standard 0{i + 1}
              </div>
            </div>
          );
        })}
      </div>
    </div>
  );
}
