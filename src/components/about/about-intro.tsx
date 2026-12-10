import Image from "next/image";
import { Check } from "lucide-react";
import { businessConfig } from "@/config/business";

export default function AboutIntro() {
  return (
    <div className="space-y-12">
      <div className="grid grid-cols-1 items-center gap-10 lg:grid-cols-12">
        <div className="lg:col-span-7">
          <span className="text-xs font-bold uppercase tracking-[0.18em] text-[#105452] block mb-2">
            Automotive Energy Specialists
          </span>
          <h2 className="text-2xl font-black text-[#105452] tracking-tight sm:text-3xl lg:text-4xl leading-tight">
            Built on honest advice, accurate terminal fitments, and genuine stock.
          </h2>

          <div className="mt-5 space-y-3.5 text-sm leading-relaxed text-slate-600 sm:text-base">
            <p>
              Located at No. 05, Old Galle Road, Moratuwa (next to Asiri Laboratory), Bandula Battery Parts &amp; Batteries
              supplies genuine batteries and auto parts for cars, hybrids, three-wheelers, and motorcycles across Moratuwa,
              Pannipitiya, Kottawa, and Boralesgamuwa.
            </p>
            <p>
              We match your vehicle with the right JIS, DIN, AGM, or maintenance-free battery from trusted brands including
              Exide, Amaron, Panasonic, Yuasa, Global, Dagenite, and OD Gel—all backed by official manufacturer warranties.
            </p>
            <p>
              Every visitor gets a free battery health and alternator charging check before replacement. We also offer key
              programming, car covers, oils, coolants, and accessories, supported by 7:00 AM–10:00 PM daily shop hours, home
              delivery, and 24/7 roadside assistance.
            </p>
          </div>


        </div>

        <div className="lg:col-span-5">
          <div className="rounded-2xl bg-[#171B20] p-8 text-white shadow-xl border border-white/10">
            <div className="flex items-center gap-3 mb-6 border-b border-white/10 pb-4">
              <div className="relative h-12 w-12 shrink-0 overflow-hidden rounded-full border border-white/20 bg-white">
                <Image
                  src="/logo.jpeg"
                  alt="Bandula Battery Sales & Service logo"
                  width={48}
                  height={48}
                  className="h-full w-full object-cover"
                />
              </div>
              <div>
                <span className="text-base font-black tracking-tight text-white block">
                  {businessConfig.displayName}
                </span>
                <span className="text-xs text-slate-400 font-medium">
                  {businessConfig.address.compact} ({businessConfig.address.landmark})
                </span>
              </div>
            </div>

            <div className="space-y-3.5 text-xs text-slate-300">
              <div className="flex items-start gap-2.5">
                <Check className="h-4 w-4 text-[#25D366] shrink-0 mt-0.5" />
                <span>100% Genuine manufacturer stock with official warranty</span>
              </div>
              <div className="flex items-start gap-2.5">
                <Check className="h-4 w-4 text-[#25D366] shrink-0 mt-0.5" />
                <span>Free battery health &amp; alternator charging check</span>
              </div>
              <div className="flex items-start gap-2.5">
                <Check className="h-4 w-4 text-[#25D366] shrink-0 mt-0.5" />
                <span>JIS, DIN, and AGM specifications in stock</span>
              </div>
              <div className="flex items-start gap-2.5">
                <Check className="h-4 w-4 text-[#25D366] shrink-0 mt-0.5" />
                <span>Conveniently located at No. 05, Old Galle Road, Moratuwa</span>
              </div>
            </div>


            <div className="mt-8 pt-4 border-t border-white/10 text-xs text-slate-400 space-y-1">
              <div>
                <span className="font-semibold text-white">Shop Hours:</span> {businessConfig.hours.shopDisplay}
              </div>
              <div className="text-[#D87943] font-medium">
                {businessConfig.hours.emergencyService}
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
