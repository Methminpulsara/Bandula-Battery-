import type { Metadata } from "next";
import Link from "next/link";
import { ArrowRight } from "lucide-react";
import Container from "@/components/shared/container";
import PageHero from "@/components/shared/page-hero";
import VehicleCategory from "@/components/vehicles/vehicle-category";
import { vehicleTypeGuides } from "@/data/vehicle-types";
import { buildPageMetadata } from "@/lib/seo";
import { buildCollectionPageSchema } from "@/lib/schema";

export const metadata: Metadata = buildPageMetadata({
  title: "Vehicle Battery Fitment Guide – Cars, Hybrids, Three-Wheelers & Commercial | Moratuwa",
  description:
    "Comprehensive Sri Lankan vehicle battery compatibility guide. Learn exact battery specifications, CCA ratings, and terminal standards for Prius, WagonR, Alto, Bajaj tuk-tuks, motorcycles, and commercial lorries.",
  path: "/vehicle-types",
  siPath: "/si/vehicle-types",
  enPath: "/vehicle-types",
  keywords: [
    "Car battery compatibility Sri Lanka",
    "Hybrid battery Moratuwa",
    "Prius 12V auxiliary battery Moratuwa",
    "Bajaj three wheeler battery fitment",
    "WagonR car battery price Moratuwa",
    "Commercial vehicle battery Colombo",
  ],
});

export default function VehicleTypesPage() {
  const collectionSchema = buildCollectionPageSchema({
    name: "Vehicle Battery Compatibility Guide — Bandula Battery",
    description:
      "Detailed technical guide matching vehicles to correct starter and deep-cycle battery specifications in Sri Lanka.",
    path: "/vehicle-types",
  });

  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(collectionSchema) }}
      />

      <PageHero
        eyebrow="Compatibility & Fitment"
        title="Vehicle Battery Compatibility Guide"
        description="Every vehicle segment has unique electrical demands, starter motor draw, and engine bay dimensions. Learn how we verify exact battery chemistry and terminal post alignment for your specific vehicle."
        breadcrumbs={[{ label: "Vehicle Types", href: "/vehicle-types" }]}
        highlights={[
          { label: "Vehicles Covered", value: "Cars, 3W, E-Bikes, Fleets" },
          { label: "Fitment Assurance", value: "100% Guaranteed" },
          { label: "Testing", value: "Complimentary In-Store" },
          { label: "Terminal Standard", value: "JIS & DIN Compliant" },
        ]}
      />

      {/* Quick Jump Bar */}
      <section className="bg-slate-100 py-4 border-b border-slate-200">
        <Container>
          <div className="flex flex-wrap items-center justify-between gap-3 text-xs">
            <span className="font-bold uppercase tracking-wider text-slate-500">
              Jump to Vehicle Class:
            </span>
            <div className="flex flex-wrap gap-2">
              {vehicleTypeGuides.map((guide) => (
                <a
                  key={guide.id}
                  href={`#${guide.id}`}
                  className="rounded-md bg-white px-3 py-1.5 font-semibold text-slate-700 shadow-xs border border-slate-200 hover:text-[#105452] hover:border-[#105452] transition-colors"
                >
                  {guide.title}
                </a>
              ))}
            </div>
          </div>
        </Container>
      </section>

      {/* Vehicle Type Detail Sections */}
      <section className="bg-[#F4F1EA] py-14 sm:py-16 md:py-20 border-b border-slate-200">
        <Container>
          <div className="space-y-10">
            {vehicleTypeGuides.map((guide) => (
              <VehicleCategory key={guide.id} guide={guide} />
            ))}
          </div>

          {/* Bottom Finder CTA */}
          <div className="mt-14 rounded-2xl bg-[#171B20] p-8 text-white text-center border border-white/10 max-w-3xl mx-auto">
            <span className="text-xs font-bold uppercase tracking-[0.18em] text-[#D87943] block mb-2">
              Ready to find your match?
            </span>
            <h3 className="text-2xl font-black text-white sm:text-3xl">
              Match your exact vehicle right now
            </h3>
            <p className="mt-2 text-xs leading-relaxed text-slate-300 sm:text-sm max-w-lg mx-auto">
              Use our interactive vehicle selector to send your vehicle specs directly to our
              technicians on WhatsApp.
            </p>
            <div className="mt-6">
              <Link
                href="/#battery-finder"
                className="inline-flex items-center gap-2 rounded-md bg-[#105452] px-6 py-3 text-xs font-bold uppercase tracking-wider text-white shadow-md hover:bg-[#0B3D3B] transition-colors"
              >
                <span>Open Smart Battery Finder</span>
                <ArrowRight className="h-4 w-4" />
              </Link>
            </div>
          </div>
        </Container>
      </section>
    </>
  );
}
