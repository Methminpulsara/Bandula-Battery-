import type { Metadata } from "next";
import Link from "next/link";
import { ArrowRight, ShieldCheck, Zap, Wrench } from "lucide-react";
import Container from "@/components/shared/container";
import PageHero from "@/components/shared/page-hero";
import { businessConfig } from "@/config/business";
import { buildPageMetadata } from "@/lib/seo";

export const metadata: Metadata = buildPageMetadata({
  title: "Bandula Battery පිළිබඳව – මොරටුව බැටරි සහ වාහන අමතර කොටස් විශේෂඥයෝ",
  description:
    "මොරටුව Bandula Battery Sales & Service වෙතින් නියම නිෂ්පාදක වගකීම්, නිවැරදි බැටරි පරීක්ෂාව සහ විශ්වාසනීය සේවාව පිළිබඳ දැනගන්න.",
  path: "/si/about",
  locale: "si",
  siPath: "/si/about",
  enPath: "/about",
});

export default function SinhalaAboutPage() {
  return (
    <>
      <PageHero
        eyebrow="අප ගැන"
        title="Bandula Battery මොරටුව පිළිබඳව"
        description="නිවැරදි බැටරි පරීක්ෂාව සහ නිල නිෂ්පාදක වගකීම් සමඟින් මොරටුව ප්‍රදේශයේ රියදුරන්ට විශ්වාසනීය බැටරි සහ අමතර කොටස් සේවාවක් සපයන ආයතනයකි."
        breadcrumbs={[
          { label: "මුල් පිටුව", href: "/si" },
          { label: "අප ගැන", href: "/si/about" },
        ]}
        highlights={[
          { label: "ස්ථානය", value: "මොරටුව, ශ්‍රී ලංකාව" },
          { label: "විශේෂත්වය", value: "බැටරි සහ අමතර කොටස්" },
          { label: "තොග සහතිකය", value: "100% නියම නිෂ්පාදන" },
          { label: "පරීක්ෂාව", value: "නොමිලේ" },
        ]}
      />

      <section className="bg-white py-12 sm:py-16 border-b border-slate-200">
        <Container>
          <div className="grid grid-cols-1 gap-6 md:grid-cols-3">
            <div className="rounded-xl border border-slate-200 bg-[#F4F1EA] p-6">
              <ShieldCheck className="h-6 w-6 text-[#105452] mb-3" aria-hidden="true" />
              <h2 className="text-lg font-black text-[#171B20]">100% නියම වගකීම</h2>
              <p className="mt-2 text-xs sm:text-sm text-slate-600 leading-relaxed">
                අප අලෙවි කරන සෑම බැටරියක් සමඟම දිවයින පුරා බලයලත් සේවා මධ්‍යස්ථානවල පිළිගන්නා නිල නිෂ්පාදක වගකීමක් ලබාදේ.
              </p>
            </div>
            <div className="rounded-xl border border-slate-200 bg-[#F4F1EA] p-6">
              <Zap className="h-6 w-6 text-[#105452] mb-3" aria-hidden="true" />
              <h2 className="text-lg font-black text-[#171B20]">නොමිලේ බැටරි පරීක්ෂාව</h2>
              <p className="mt-2 text-xs sm:text-sm text-slate-600 leading-relaxed">
                නව බැටරියක් මිලදී ගැනීමට පෙර ඔබේ දැනට ඇති බැටරිය සහ alternator ආරෝපණ පද්ධතිය නොමිලේ පරීක්ෂා කරවා ගත හැකිය.
              </p>
            </div>
            <div className="rounded-xl border border-slate-200 bg-[#F4F1EA] p-6">
              <Wrench className="h-6 w-6 text-[#105452] mb-3" aria-hidden="true" />
              <h2 className="text-lg font-black text-[#171B20]">නිවැරදි සවිකිරීම</h2>
              <p className="mt-2 text-xs sm:text-sm text-slate-600 leading-relaxed">
                JIS, DIN සහ AGM ප්‍රමිතීන්ට අනුකූලව ඔබේ ජපන්, යුරෝපීය හෝ Hybrid වාහනයට නිවැරදිවම ගැළපෙන බැටරිය තෝරා සවිකර දෙනු ලැබේ.
              </p>
            </div>
          </div>

          <div className="mt-10 rounded-xl bg-[#171B20] p-6 sm:p-8 text-white flex flex-col md:flex-row md:items-center md:justify-between gap-4">
            <div>
              <h3 className="text-xl font-black text-white">
                {businessConfig.address.full} ({businessConfig.address.landmark})
              </h3>
              <p className="mt-1 text-xs sm:text-sm text-slate-300">
                විවෘත වේලාවන්: {businessConfig.hours.shopDisplay} · දුරකථන / WhatsApp: {businessConfig.contact.phoneDisplay}
              </p>
            </div>
            <Link
              href="/si/contact"
              className="inline-flex items-center gap-2 rounded-md bg-[#105452] px-5 py-2.5 text-xs font-bold uppercase tracking-wider text-white hover:bg-[#0B3D3B] transition-colors shrink-0"
            >
              <span>සම්බන්ධ වන්න</span>
              <ArrowRight className="h-4 w-4" aria-hidden="true" />
            </Link>
          </div>
        </Container>
      </section>
    </>
  );
}
