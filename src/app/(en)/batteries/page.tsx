import type { Metadata } from "next";
import Link from "next/link";
import { ArrowRight, ShieldCheck, Zap, SlidersHorizontal } from "lucide-react";
import Container from "@/components/shared/container";
import PageHero from "@/components/shared/page-hero";
import SectionHeading from "@/components/shared/section-heading";
import BatteryCategoryCard from "@/components/batteries/battery-category-card";
import BatteryGrid from "@/components/batteries/battery-grid";
import { batteryCategories } from "@/data/battery-categories";
import { batteries } from "@/data/batteries";
import { businessConfig } from "@/config/business";
import { buildPageMetadata } from "@/lib/seo";
import { buildCollectionPageSchema, buildProductListSchema } from "@/lib/schema";

export const metadata: Metadata = buildPageMetadata({
  title: "Automotive Batteries – Car, Hybrid, Motorcycle & Three-Wheeler | Moratuwa",
  description: `Explore automotive batteries for cars, motorcycles, hybrid vehicles, and three-wheelers at ${businessConfig.displayName}, ${businessConfig.address.full}. Brands include Exide, Panasonic, Yuasa, Global AGM, Amaron, Dagenite & OD. Enquire for current battery prices in Sri Lanka.`,
  path: "/batteries",
  siPath: "/si/batteries",
  enPath: "/batteries",
  keywords: [
    "Battery Price Sri Lanka",
    "Car Battery Price Sri Lanka",
    "Car Battery Price Moratuwa",
    "Three Wheeler Battery Moratuwa",
    "Motorcycle Battery Moratuwa",
    "Hybrid Battery Moratuwa",
    "Exide Battery Price Sri Lanka",
    "Yuasa Battery Price Sri Lanka",
    "Panasonic Hybrid Battery Sri Lanka",
  ],
});

export default function BatteriesPage() {
  const collectionSchema = buildCollectionPageSchema({
    name: "Automotive Batteries Collection — Bandula Battery",
    description:
      "Full catalog of automotive starting, deep cycle, and commercial vehicle batteries available at Bandula Battery Moratuwa.",
    path: "/batteries",
  });
  const productListSchema = buildProductListSchema(batteries);

  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(collectionSchema) }}
      />
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(productListSchema) }}
      />

      <PageHero
        eyebrow="Automotive Batteries"
        title="Automotive Batteries for Every Vehicle"
        description={`Whether you need a car battery, motorcycle battery, hybrid auxiliary battery, or three-wheeler battery, ${businessConfig.displayName} supplies genuine stock at ${businessConfig.address.compact} (${businessConfig.address.landmark}).`}
        breadcrumbs={[{ label: "Batteries", href: "/batteries" }]}
        highlights={[
          { label: "Location", value: businessConfig.address.compact },
          { label: "Shop Hours", value: businessConfig.hours.shopCompact },
          { label: "Phone / WhatsApp", value: businessConfig.contact.phoneDisplay },
        ]}
      />

      {/* Categories Overview */}
      <section className="bg-[#F4F1EA] py-14 border-b border-slate-200">
        <Container>
          <SectionHeading
            label="Categorized Selection"
            title="Browse by Battery Type"
            description="Select a battery category to view engineering specifications, compatible vehicle applications, and maintenance guidance."
          />

          <div className="grid grid-cols-1 gap-6 md:grid-cols-2 lg:grid-cols-3">
            {batteryCategories.map((cat) => (
              <BatteryCategoryCard key={cat.id} category={cat} />
            ))}
          </div>
        </Container>
      </section>

      {/* Featured Models Grid with Filters */}
      <section className="bg-white py-14 md:py-20 border-b border-slate-200">
        <Container>
          <div className="flex flex-col gap-4 md:flex-row md:items-end md:justify-between mb-8">
            <SectionHeading
              label="In-Stock Models"
              title="Featured Battery Models"
              description={`${businessConfig.pricing.contactNote} ${businessConfig.pricing.variationNote}`}
              className="mb-0 md:mb-0"
            />

            <Link
              href="/#battery-finder"
              className="inline-flex items-center gap-1.5 text-xs font-bold uppercase tracking-wider text-[#105452] hover:text-[#0B3D3B] transition-colors shrink-0"
            >
              <span>Use Battery Finder</span>
              <ArrowRight className="h-4 w-4" />
            </Link>
          </div>

          <BatteryGrid batteries={batteries} showFilters={true} />
        </Container>
      </section>

      {/* Tech Advice Section */}
      <section className="bg-[#171B20] py-14 text-white">
        <Container>
          <div className="grid grid-cols-1 gap-8 lg:grid-cols-3">
            <div className="rounded-xl bg-white/5 p-6 border border-white/10">
              <div className="flex h-10 w-10 items-center justify-center rounded-lg bg-[#105452] text-white mb-4">
                <ShieldCheck className="h-5 w-5" />
              </div>
              <h3 className="text-base font-bold text-white">Official Warranty Registration</h3>
              <p className="mt-2 text-xs leading-relaxed text-slate-300">
                Every battery purchased comes with an official manufacturer warranty card stamped by Bandula Battery,
                honored at authorized service centers island-wide.
              </p>
            </div>

            <div className="rounded-xl bg-white/5 p-6 border border-white/10">
              <div className="flex h-10 w-10 items-center justify-center rounded-lg bg-[#D87943] text-[#171B20] mb-4">
                <Zap className="h-5 w-5" />
              </div>
              <h3 className="text-base font-bold text-white">Free Conductance Diagnostic</h3>
              <p className="mt-2 text-xs leading-relaxed text-slate-300">
                Experiencing slow morning starts? Pull in for a 2-minute digital load test. We check Cold Cranking
                Amperes (CCA) and state-of-health before recommending replacement.
              </p>
            </div>

            <div className="rounded-xl bg-white/5 p-6 border border-white/10">
              <div className="flex h-10 w-10 items-center justify-center rounded-lg bg-[#15803D] text-white mb-4">
                <SlidersHorizontal className="h-5 w-5" />
              </div>
              <h3 className="text-base font-bold text-white">Exact JIS / DIN Fitment</h3>
              <p className="mt-2 text-xs leading-relaxed text-slate-300">
                We guarantee proper terminal post orientation (Left vs. Right positive) and correct tray hold-down
                clamp fitment so your battery sits securely on Sri Lankan roads.
              </p>
            </div>
          </div>
        </Container>
      </section>
    </>
  );
}
