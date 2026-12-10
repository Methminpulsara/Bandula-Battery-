import Link from "next/link";
import { CheckCircle2, Zap, Shield, KeyRound, ArrowRight } from "lucide-react";
import Container from "@/components/shared/container";
import SectionHeading from "@/components/shared/section-heading";
import { businessConfig } from "@/config/business";

const expertisePillars = [
  {
    icon: Zap,
    iconBg: "bg-[#171B20]",
    iconColor: "text-[#D87943]",
    title: "Battery Testing & Charging",
    description:
      "Battery & charging system checks before replacement, plus in-store charging.",
    detail: "Testing & Charging",
  },
  {
    icon: Shield,
    iconBg: "bg-emerald-900/80",
    iconColor: "text-emerald-300",
    title: "Cars, Bikes & Hybrid Batteries",
    description:
      "Exide, Amaron, Panasonic, Yuasa & Global AGM fitted accurately in Moratuwa.",
    detail: "Exide · Amaron · Panasonic · Yuasa",
  },
  {
    icon: KeyRound,
    iconBg: "bg-[#105452]",
    iconColor: "text-white",
    title: "Vehicle Key Programming",
    description:
      "Dedicated key programming & automotive electrical accessories at our shop.",
    detail: `${businessConfig.address.landmark}`,
  },
  {
    icon: CheckCircle2,
    iconBg: "bg-amber-700/80",
    iconColor: "text-amber-200",
    title: "24/7 Emergency Roadside Help",
    description: `Shop open ${businessConfig.hours.shopDisplay}; 24/7 urgent roadside battery support.`,
    detail: "24/7 Roadside Service",
  },
];

export default function ExpertiseSection() {
  return (
    <section
      id="why-choose-us"
      className="bg-[#F4F1EA] py-8 sm:py-14 md:py-16 border-b border-slate-200"
      aria-label="Services at Bandula Battery"
    >
      <Container>
        <SectionHeading
          label="Our Services"
          title="Battery Services &amp; Roadside Support"
          description={`${businessConfig.address.compact} (${businessConfig.address.landmark}) · Open ${businessConfig.hours.shopDisplay} + 24/7 Roadside Help.`}
        />

        <div className="grid grid-cols-1 gap-2.5 sm:grid-cols-2 sm:gap-4 lg:grid-cols-4">
          {expertisePillars.map((pillar, idx) => {
            const Icon = pillar.icon;
            return (
              <article
                key={idx}
                className="group flex items-start gap-3 sm:flex-col sm:justify-between rounded-lg sm:rounded-xl bg-white p-3 sm:p-5 shadow-xs border border-slate-200/90 hover:shadow-md hover:border-[#105452]/20 transition-all"
              >
                {/* Left Icon on Mobile | Top Icon on Desktop */}
                <div
                  className={`flex h-8 w-8 sm:h-10 sm:w-10 shrink-0 items-center justify-center rounded-md sm:rounded-lg ${pillar.iconBg} ${pillar.iconColor} mt-0.5 sm:mt-0 sm:mb-3 shadow-xs`}
                >
                  <Icon className="h-4 w-4 sm:h-5 sm:w-5" />
                </div>

                {/* Content Wrapper */}
                <div className="flex-1 min-w-0 flex flex-col justify-between">
                  <div>
                    <div className="flex flex-wrap items-center justify-between gap-1">
                      <h3 className="text-[13px] sm:text-base font-bold text-[#105452] leading-tight tracking-tight group-hover:text-[#105452] transition-colors">
                        {pillar.title}
                      </h3>
                    </div>

                    <p className="mt-1 sm:mt-2 text-[11px] sm:text-xs leading-snug sm:leading-relaxed text-slate-600">
                      {pillar.description}
                    </p>
                  </div>

                  {/* Ultra-compact inline badge on mobile, bottom bar on desktop */}
                  <div className="mt-1.5 sm:mt-4 sm:pt-3 sm:border-t sm:border-slate-100">
                    <span className="inline-block rounded bg-slate-50 px-1.5 py-0.5 sm:px-2.5 sm:py-1 text-[9px] sm:text-[11px] font-bold uppercase tracking-wider text-[#105452] border border-slate-200/80">
                      {pillar.detail}
                    </span>
                  </div>
                </div>
              </article>
            );
          })}
        </div>

        {/* Compact Home Battery Delivery & Installation Promo */}
        <div className="mt-10 rounded-xl border border-slate-200 bg-white p-6 sm:p-8 flex flex-col gap-4 md:flex-row md:items-center md:justify-between shadow-2xs">
          <div className="max-w-2xl">
            <span className="text-xs font-bold uppercase tracking-[0.16em] text-[#105452] block mb-1">
              At Your Location
            </span>
            <h3 className="text-lg sm:text-xl font-black text-[#171B20]">
              Car Battery Delivery &amp; Installation at Home
            </h3>
            <p className="mt-1 text-xs sm:text-sm text-slate-600 leading-relaxed">
              Need a replacement car battery without visiting the shop? Share your vehicle details
              to arrange delivery and installation at your location.
            </p>
          </div>

          <Link
            href="/home-battery-delivery-installation"
            className="inline-flex min-h-[44px] items-center justify-center gap-2 rounded-md bg-[#171B20] px-5 py-2.5 text-xs font-bold text-white hover:bg-[#105452] transition-colors shrink-0"
          >
            <span>View Home Battery Service</span>
            <ArrowRight className="h-4 w-4" aria-hidden="true" />
          </Link>
        </div>
      </Container>
    </section>
  );
}