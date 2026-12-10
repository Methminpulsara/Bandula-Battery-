import type { Metadata } from "next";
import Link from "next/link";
import { ArrowRight, ShieldCheck, Check, Globe } from "lucide-react";
import Container from "@/components/shared/container";
import PageHero from "@/components/shared/page-hero";
import { brandProfiles } from "@/data/brands";
import { buildPageMetadata } from "@/lib/seo";
import { buildCollectionPageSchema } from "@/lib/schema";

export const metadata: Metadata = buildPageMetadata({
  title: "Trusted Battery Brands – Amaron, Exide, Panasonic, Yuasa, Global, Dagenite & OD",
  description:
    "Bandula Battery carries genuine, authorized automotive battery brands in Moratuwa including Amaron, Exide, Panasonic, Yuasa, Global AGM, Dagenite, and OD Gel Battery.",
  path: "/brands",
  siPath: "/si/brands",
  enPath: "/brands",
  keywords: [
    "Amaron battery Sri Lanka",
    "Exide battery dealer Moratuwa",
    "Exide Battery Price Sri Lanka",
    "Panasonic hybrid battery Sri Lanka",
    "Yuasa battery price Sri Lanka",
    "Global AGM car battery",
    "Dagenite three-wheeler battery Sri Lanka",
    "OD Gel motorcycle battery Sri Lanka",
  ],
});

export default function BrandsPage() {
  const collectionSchema = buildCollectionPageSchema({
    name: "Trusted Automotive Battery Brands — Bandula Battery",
    description:
      "Authorized automotive battery manufacturers represented at Bandula Battery Moratuwa with official manufacturer warranty support.",
    path: "/brands",
  });

  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(collectionSchema) }}
      />

      <PageHero
        eyebrow="Authorized Inventory"
        title="Trusted Automotive Battery Brands"
        description="We partner with recognized manufacturers and authorized Sri Lankan distributors to supply 100% authentic automotive batteries with official warranty registration."
        breadcrumbs={[{ label: "Brands", href: "/brands" }]}
        highlights={[
          { label: "Stock Origin", value: "Authorized Only" },
          { label: "Warranty Cards", value: "Official Included" },
          { label: "Technologies", value: "Silven-X, AGM, SMF" },
          { label: "Testing", value: "Pre-Fitment Verified" },
        ]}
      />

      {/* Brand Profiles Section */}
      <section className="bg-[#F4F1EA] py-14 sm:py-16 md:py-20 border-b border-slate-200">
        <Container>
          <div className="space-y-12">
            {brandProfiles.map((brand, idx) => (
              <article
                key={brand.id}
                id={brand.slug}
                className="scroll-mt-24 rounded-2xl bg-white p-6 shadow-sm border border-slate-200/90 lg:p-8"
              >
                <div className="flex flex-col gap-8 lg:flex-row lg:items-start lg:justify-between">
                  {/* Left Column: Brand Identity & Narrative */}
                  <div className="max-w-3xl">
                    <div className="flex flex-wrap items-center gap-2 mb-3">
                      <span className="rounded bg-red-50 px-2.5 py-0.5 text-xs font-black uppercase tracking-wider text-[#105452] border border-red-100">
                        Brand 0{idx + 1}
                      </span>
                      <span className="inline-flex items-center gap-1 rounded bg-slate-100 px-2.5 py-0.5 text-xs font-semibold text-slate-700">
                        <Globe className="h-3 w-3 text-slate-400" />
                        <span>{brand.countryOfOrigin}</span>
                      </span>
                    </div>

                    <h2 className="text-3xl font-black text-[#105452] tracking-tight">
                      {brand.name}
                    </h2>

                    <p className="mt-1 text-sm font-bold text-slate-700">
                      {brand.headline}
                    </p>

                    <p className="mt-3 text-xs leading-relaxed text-slate-600 sm:text-sm">
                      {brand.description}
                    </p>

                    {/* Key Technologies */}
                    <div className="mt-6 border-t border-slate-100 pt-4">
                      <h3 className="text-xs font-bold uppercase tracking-wider text-slate-500 mb-2">
                        Core Technologies:
                      </h3>
                      <ul className="grid grid-cols-1 gap-2 sm:grid-cols-2 text-xs text-slate-700">
                        {brand.keyTechnologies.map((tech, i) => (
                          <li key={i} className="flex items-start gap-2">
                            <Check className="h-3.5 w-3.5 text-[#16834A] shrink-0 mt-0.5" />
                            <span>{tech}</span>
                          </li>
                        ))}
                      </ul>
                    </div>

                    {/* Recommended Applications */}
                    <div className="mt-6 border-t border-slate-100 pt-4">
                      <h3 className="text-xs font-bold uppercase tracking-wider text-slate-500 mb-2">
                        Recommended For:
                      </h3>
                      <ul className="space-y-1 text-xs text-slate-600">
                        {brand.recommendedFor.map((rec, i) => (
                          <li key={i} className="flex items-center gap-2">
                            <span className="h-1.5 w-1.5 rounded-full bg-[#105452] shrink-0" />
                            <span>{rec}</span>
                          </li>
                        ))}
                      </ul>
                    </div>
                  </div>

                  {/* Right Column: Warranty & Series Card */}
                  <div className="shrink-0 lg:w-80 space-y-4">
                    <div className="rounded-xl bg-[#171B20] p-5 text-white border border-white/10">
                      <div className="flex items-center gap-2 text-[#D87943] font-bold text-xs uppercase tracking-wider mb-2">
                        <ShieldCheck className="h-4 w-4" />
                        <span>Warranty Coverage</span>
                      </div>
                      <p className="text-xs text-slate-200 leading-relaxed font-medium">
                        {brand.warrantyHighlights}
                      </p>
                    </div>

                    <div className="rounded-xl bg-slate-50 p-5 border border-slate-200/80">
                      <span className="text-[10px] font-black uppercase tracking-wider text-[#105452] block mb-2">
                        Popular Series Stocked:
                      </span>
                      <ul className="space-y-1 text-xs font-semibold text-slate-700">
                        {brand.popularSeries.map((s, i) => (
                          <li key={i} className="flex items-center gap-1.5">
                            <span className="h-1 w-1 rounded-full bg-slate-400" />
                            <span>{s}</span>
                          </li>
                        ))}
                      </ul>

                      <div className="mt-4 pt-3 border-t border-slate-200">
                        <Link
                          href="/#battery-finder"
                          className="inline-flex w-full items-center justify-center gap-1.5 rounded-md bg-[#105452] py-2 text-xs font-bold uppercase tracking-wider text-white hover:bg-[#171B20] transition-colors"
                        >
                          <span>Find {brand.name} for my car</span>
                          <ArrowRight className="h-3 w-3" />
                        </Link>
                      </div>
                    </div>
                  </div>
                </div>
              </article>
            ))}
          </div>
        </Container>
      </section>

      {/* Authenticity Guarantee Banner */}
      <section className="bg-white py-14 border-b border-slate-200">
        <Container>
          <div className="rounded-2xl bg-amber-50/70 p-8 border border-amber-200/80">
            <div className="flex flex-col gap-4 md:flex-row md:items-center md:justify-between">
              <div>
                <span className="text-xs font-bold uppercase tracking-wider text-amber-800 block mb-1">
                  Our Quality Guarantee
                </span>
                <h3 className="text-xl font-black text-[#105452] sm:text-2xl">
                  Strict Zero Counterfeit Policy
                </h3>
                <p className="mt-1 text-xs leading-relaxed text-slate-600 sm:text-sm max-w-2xl">
                  Automotive batteries with re-printed labels or old manufacturing dates circulate in
                  unregulated markets. Bandula Battery guarantees factory-fresh, verified manufacturing codes
                  with official warranty registration cards for every customer.
                </p>
              </div>

              <div className="shrink-0">
                <Link
                  href="/contact"
                  className="inline-flex items-center gap-2 rounded-md bg-[#105452] px-5 py-3 text-xs font-bold uppercase tracking-wider text-white hover:bg-[#171B20] transition-colors"
                >
                  <span>Visit Our Shop</span>
                  <ArrowRight className="h-4 w-4" />
                </Link>
              </div>
            </div>
          </div>
        </Container>
      </section>
    </>
  );
}
