import Link from "next/link";
import Image from "next/image";
import { ArrowRight, ShieldCheck, Award } from "lucide-react";
import Container from "@/components/shared/container";
import SectionHeading from "@/components/shared/section-heading";
import { brandProfiles, trustedBrandLogos } from "@/data/brands";

export default function TrustedBrands() {
  return (
    <section
      id="brands"
      className="bg-white py-14 sm:py-16 md:py-20 border-b border-slate-200"
      aria-label="Trusted battery manufacturers"
    >
      <Container>
        <div className="flex flex-col gap-4 md:flex-row md:items-end md:justify-between mb-8 md:mb-10">
          <SectionHeading
            label="Battery Brands"
            title="Trusted Automotive Battery Brands"
            description="We supply batteries for cars, motorcycles, and hybrid vehicles—including Exide, Panasonic, Yuasa, Global AGM, and Amaron."
            className="mb-0 md:mb-0"
          />

          <Link
            href="/brands"
            className="inline-flex items-center gap-1.5 text-xs font-bold uppercase tracking-wider text-[#105452] hover:text-[#0B3D3B] transition-colors shrink-0"
          >
            <span>Compare all brands</span>
            <ArrowRight className="h-4 w-4" />
          </Link>
        </div>

        {/* Brand Cards Grid */}
        <div className="grid grid-cols-2 gap-4 sm:grid-cols-3 lg:grid-cols-6">
          {trustedBrandLogos.map((brand) => {
            const profile = brandProfiles.find((p) => p.slug === brand.slug);
            return (
              <Link
                key={brand.slug}
                href="/brands"
                className="group flex flex-col justify-between rounded-xl bg-slate-50 p-5 border border-slate-200/80 hover:bg-white hover:shadow-md hover:border-[#105452]/30 transition-all"
              >
                <div>
                  {/* Brand Logo */}
                  <div className="relative flex h-20 w-full items-center justify-center overflow-hidden rounded-lg border border-slate-100 bg-white p-2.5">
                    {brand.logoSrc ? (
                      <Image
                        src={brand.logoSrc}
                        alt={`${brand.name} battery brand logo`}
                        fill
                        sizes="(max-width: 639px) 140px, 160px"
                        className="object-contain p-2.5"
                      />
                    ) : (
                      <span className="text-lg font-black tracking-tight text-[#105452] transition-colors text-center group-hover:text-[#105452]">
                        {brand.name}
                      </span>
                    )}
                  </div>

                  {/* Country / origin */}
                  <div className="mt-1 text-center text-[11px] font-medium text-slate-600 leading-tight truncate">
                    {profile?.countryOfOrigin.split(" /")[0]}
                  </div>

                  {/* Brand tagline */}
                  <div className="mt-2 text-center text-[10px] font-semibold text-slate-600 leading-snug line-clamp-2">
                    {brand.tag}
                  </div>
                </div>

                <div className="mt-4 border-t border-slate-200/60 pt-3 flex items-center justify-center">
                  <span className="inline-flex items-center gap-1 text-[10px] font-bold uppercase tracking-wider text-emerald-700 bg-emerald-50 px-2 py-0.5 rounded border border-emerald-100">
                    <ShieldCheck className="h-3 w-3" />
                    <span>Official Warranty</span>
                  </span>
                </div>
              </Link>
            );
          })}
        </div>

        {/* Bottom trust strip */}
        <div className="mt-8 rounded-xl bg-[#F4F1EA] p-5 border border-slate-200/80 flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
          <div className="flex items-start gap-3">
            <Award className="h-5 w-5 text-[#B45309] shrink-0 mt-0.5" aria-hidden="true" />
            <div>
              <span className="text-sm font-bold text-[#105452] block">Zero Counterfeit Guarantee</span>
              <span className="text-xs text-slate-600 leading-relaxed">
                All stock supplied from authorized Sri Lankan distributors with traceable manufacture dates.
              </span>
            </div>
          </div>
          <Link
            href="/brands"
            className="inline-flex items-center gap-1.5 rounded-md bg-[#171B20] px-4 py-2 text-xs font-bold uppercase tracking-wider text-white hover:bg-[#105452] transition-colors shrink-0"
          >
            <span>View brand profiles</span>
            <ArrowRight className="h-3.5 w-3.5" />
          </Link>
        </div>
      </Container>
    </section>
  );
}
