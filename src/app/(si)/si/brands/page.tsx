import type { Metadata } from "next";
import Link from "next/link";
import { ArrowRight, Globe, ShieldCheck } from "lucide-react";
import Container from "@/components/shared/container";
import PageHero from "@/components/shared/page-hero";
import { brandProfiles } from "@/data/brands";
import { buildPageMetadata } from "@/lib/seo";

export const metadata: Metadata = buildPageMetadata({
  title: "විශ්වාසනීය බැටරි වෙළඳ නාම – Amaron, Exide, Panasonic, Yuasa, Global, Dagenite & OD",
  description:
    "මොරටුව Bandula Battery වෙතින් Amaron, Exide, Panasonic, Yuasa, Global AGM, Dagenite සහ OD Gel Battery නියම නිෂ්පාදක වගකීම් සහිතව ලබාගන්න.",
  path: "/si/brands",
  locale: "si",
  siPath: "/si/brands",
  enPath: "/brands",
});

export default function SinhalaBrandsPage() {
  return (
    <>
      <PageHero
        eyebrow="නිල වෙළඳ නාම"
        title="අප සතු විශ්වාසනීය බැටරි වෙළඳ නාම"
        description="නිල නිෂ්පාදක වගකීම් කාඩ්පත් සහිත 100% නියම ජාත්‍යන්තර සහ දේශීය බැටරි වෙළඳ නාම."
        breadcrumbs={[
          { label: "මුල් පිටුව", href: "/si" },
          { label: "වෙළඳ නාම", href: "/si/brands" },
        ]}
        highlights={[
          { label: "තොග", value: "100% නියම නිෂ්පාදන" },
          { label: "වගකීම", value: "නිල වගකීම් කාඩ්පත" },
          { label: "පරීක්ෂාව", value: "නොමිලේ" },
          { label: "ස්ථානය", value: "මොරටුව" },
        ]}
      />

      <section className="bg-[#F4F1EA] py-12 sm:py-16 border-b border-slate-200">
        <Container>
          <div className="grid grid-cols-1 gap-6 md:grid-cols-2">
            {brandProfiles.map((brand) => (
              <article
                key={brand.id}
                className="rounded-xl bg-white p-6 border border-slate-200 shadow-2xs flex flex-col justify-between gap-4"
              >
                <div>
                  <div className="flex items-center justify-between gap-2 mb-2">
                    <h2 className="text-2xl font-black text-[#171B20]">{brand.name}</h2>
                    <span className="inline-flex items-center gap-1 rounded bg-slate-100 px-2.5 py-0.5 text-xs font-semibold text-slate-700">
                      <Globe className="h-3 w-3 text-slate-400" aria-hidden="true" />
                      <span>{brand.countryOfOrigin}</span>
                    </span>
                  </div>
                  <p className="text-xs font-bold text-[#105452] mb-2">{brand.headline}</p>
                  <p className="text-xs sm:text-sm text-slate-600 leading-relaxed">
                    {brand.description}
                  </p>
                  <div className="mt-4 rounded-lg bg-[#171B20] p-3.5 text-white text-xs flex items-start gap-2">
                    <ShieldCheck className="h-4 w-4 text-[#D87943] shrink-0 mt-0.5" aria-hidden="true" />
                    <span>{brand.warrantyHighlights}</span>
                  </div>
                </div>

                <Link
                  href="/si/batteries"
                  className="inline-flex items-center gap-1.5 text-xs font-bold text-[#105452] hover:text-[#105452]"
                >
                  <span>බැටරි මාදිලි බලන්න</span>
                  <ArrowRight className="h-3.5 w-3.5" aria-hidden="true" />
                </Link>
              </article>
            ))}
          </div>
        </Container>
      </section>
    </>
  );
}
