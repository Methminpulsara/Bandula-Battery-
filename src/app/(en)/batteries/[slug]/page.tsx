import type { Metadata } from "next";
import { notFound } from "next/navigation";
import Link from "next/link";
import { ArrowRight, Check, ShieldCheck, Wrench, ChevronRight } from "lucide-react";
import Container from "@/components/shared/container";
import PageHero from "@/components/shared/page-hero";
import SectionHeading from "@/components/shared/section-heading";
import BatteryGrid from "@/components/batteries/battery-grid";
import BatteryEnquiry from "@/components/batteries/battery-enquiry";
import { batteryCategories } from "@/data/battery-categories";
import { batteries } from "@/data/batteries";
import { buildPageMetadata } from "@/lib/seo";
import {
  buildBreadcrumbSchema,
  buildCollectionPageSchema,
  buildProductListSchema,
} from "@/lib/schema";

interface CategoryPageProps {
  params: Promise<{
    slug: string;
  }>;
}

export async function generateStaticParams() {
  return batteryCategories.map((cat) => ({
    slug: cat.slug,
  }));
}

export async function generateMetadata({ params }: CategoryPageProps): Promise<Metadata> {
  const { slug } = await params;
  const category = batteryCategories.find((c) => c.slug === slug);

  if (!category) {
    return buildPageMetadata({
      title: "Battery Category Not Found",
      description: "The requested battery category could not be located at Bandula Battery.",
      path: `/batteries/${slug}`,
    });
  }

  const priceKeyword =
    category.slug === "car-batteries"
      ? "Car Battery Price Moratuwa"
      : category.slug === "three-wheeler-batteries"
      ? "Three Wheeler Battery Moratuwa"
      : "Motorcycle Battery Moratuwa";

  return buildPageMetadata({
    title: `${category.title} – Specifications, Fitment & Price Enquiry | Moratuwa`,
    description: `${category.description} Genuine stock available at Bandula Battery, No. 05, Old Galle Road, Moratuwa. Contact us via WhatsApp or phone for current battery prices and fitment.`,
    path: `/batteries/${category.slug}`,
    siPath: `/si/batteries/${category.slug}`,
    enPath: `/batteries/${category.slug}`,
    keywords: [
      category.title,
      `${category.title} Sri Lanka`,
      `${category.title} Moratuwa`,
      priceKeyword,
      "Battery Price Sri Lanka",
      ...category.technology,
    ],
  });
}

export default async function BatteryCategoryPage({ params }: CategoryPageProps) {
  const { slug } = await params;
  const category = batteryCategories.find((c) => c.slug === slug);

  if (!category) {
    notFound();
  }

  // Find batteries matching this category
  const matchingBatteries = batteries.filter(
    (b) => b.categorySlug === category.slug || (category.slug === "car-batteries" && b.categorySlug === "car-batteries")
  );

  const otherCategories = batteryCategories.filter((c) => c.slug !== category.slug);

  const collectionSchema = buildCollectionPageSchema({
    name: `${category.title} — Bandula Battery Moratuwa`,
    description: category.longDescription,
    path: `/batteries/${category.slug}`,
  });
  const breadcrumbSchema = buildBreadcrumbSchema([
    { label: "Home", href: "/" },
    { label: "Batteries", href: "/batteries" },
    { label: category.title, href: `/batteries/${category.slug}` },
  ]);
  const productListSchema = buildProductListSchema(matchingBatteries);

  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(collectionSchema) }}
      />
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(breadcrumbSchema) }}
      />
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(productListSchema) }}
      />

      <PageHero
        eyebrow={category.badge}
        title={category.title}
        description={category.longDescription}
        breadcrumbs={[
          { label: "Batteries", href: "/batteries" },
          { label: category.title, href: `/batteries/${category.slug}` },
        ]}
        highlights={[
          { label: "Nominal Voltage", value: category.voltage },
          { label: "Capacity Range", value: category.ahRange },
          { label: "Warranty Coverage", value: category.warrantyRange },
          { label: "In-Store Testing", value: "Complimentary" },
        ]}
      />

      {/* Main Content Area */}
      <section className="bg-white py-14 sm:py-16 md:py-20 border-b border-slate-200">
        <Container>
          <div className="grid grid-cols-1 gap-12 lg:grid-cols-12">
            {/* Left Main Column: Models & Guides */}
            <div className="lg:col-span-8 space-y-12">
              {/* Compatible Vehicle Applications */}
              <div>
                <SectionHeading
                  label="Target Applications"
                  title="Vehicles Powered by this Category"
                  description="Typical Sri Lankan vehicle models designed for this battery format and chemistry."
                />

                <div className="rounded-xl bg-slate-50 p-6 border border-slate-200/80">
                  <ul className="grid grid-cols-1 gap-3 sm:grid-cols-2 text-xs text-slate-700">
                    {category.commonApplications.map((app, i) => (
                      <li key={i} className="flex items-start gap-2">
                        <Check className="h-4 w-4 text-[#16834A] shrink-0 mt-0.5" />
                        <span className="font-medium">{app}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              </div>

              {/* In-Stock Models in this Category */}
              <div>
                <div className="flex items-center justify-between mb-6">
                  <div>
                    <span className="text-xs font-bold uppercase tracking-wider text-[#105452] block mb-1">
                      Featured In-Stock Models
                    </span>
                    <h3 className="text-2xl font-black text-[#105452] tracking-tight">
                      Available {category.title}
                    </h3>
                  </div>
                </div>

                {matchingBatteries.length > 0 ? (
                  <BatteryGrid batteries={matchingBatteries} showFilters={false} />
                ) : (
                  <div className="rounded-xl bg-slate-50 p-8 text-center border border-slate-200 text-slate-600 text-sm">
                    <p className="font-semibold text-slate-800">
                      We stock several additional {category.title.toLowerCase()} configurations at our Moratuwa shop.
                    </p>
                    <p className="mt-1 text-xs text-slate-500">
                      Contact us with your vehicle model or existing battery code for instant availability and price.
                    </p>
                  </div>
                )}
              </div>

              {/* Fitment Checklist & Maintenance Advice */}
              <div className="grid grid-cols-1 gap-6 sm:grid-cols-2">
                <div className="rounded-xl bg-slate-50 p-6 border border-slate-200/80">
                  <div className="flex items-center gap-2 mb-3 text-xs font-bold uppercase tracking-wider text-[#105452]">
                    <Wrench className="h-4 w-4 text-[#105452]" />
                    <span>Fitment Checklist</span>
                  </div>
                  <ul className="space-y-2 text-xs text-slate-600">
                    {category.selectionTips.map((tip, i) => (
                      <li key={i} className="flex items-start gap-2">
                        <span className="h-1.5 w-1.5 rounded-full bg-[#105452] shrink-0 mt-1.5" />
                        <span>{tip}</span>
                      </li>
                    ))}
                  </ul>
                </div>

                <div className="rounded-xl bg-slate-50 p-6 border border-slate-200/80">
                  <div className="flex items-center gap-2 mb-3 text-xs font-bold uppercase tracking-wider text-[#105452]">
                    <ShieldCheck className="h-4 w-4 text-[#16834A]" />
                    <span>Maintenance Advice</span>
                  </div>
                  <ul className="space-y-2 text-xs text-slate-600">
                    {category.maintenanceAdvice.map((advice, i) => (
                      <li key={i} className="flex items-start gap-2">
                        <span className="h-1.5 w-1.5 rounded-full bg-[#16834A] shrink-0 mt-1.5" />
                        <span>{advice}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              </div>
            </div>

            {/* Right Sidebar: Enquiry & Cross-Navigation */}
            <div className="lg:col-span-4 space-y-6">
              {/* Category-Specific Enquiry Card */}
              <BatteryEnquiry categoryTitle={category.title} />

              {/* Other Battery Categories Navigation */}
              <div className="rounded-xl bg-white p-6 shadow-sm border border-slate-200/90">
                <h4 className="text-xs font-bold uppercase tracking-wider text-slate-500 mb-3">
                  Other Battery Categories
                </h4>
                <ul className="divide-y divide-slate-100 text-xs" role="list">
                  {otherCategories.map((other) => (
                    <li key={other.slug}>
                      <Link
                        href={`/batteries/${other.slug}`}
                        className="group flex items-center justify-between py-2.5 text-slate-700 hover:text-[#105452] transition-colors"
                      >
                        <span className="font-semibold">{other.title}</span>
                        <ChevronRight className="h-3.5 w-3.5 text-slate-400 group-hover:text-[#105452] group-hover:translate-x-0.5 transition-all" />
                      </Link>
                    </li>
                  ))}
                </ul>

                <div className="mt-5 pt-4 border-t border-slate-100">
                  <Link
                    href="/vehicle-types"
                    className="inline-flex w-full items-center justify-center gap-1.5 rounded-md bg-slate-100 py-2.5 text-xs font-bold uppercase tracking-wider text-[#105452] hover:bg-slate-200 transition-colors"
                  >
                    <span>View Vehicle Compatibility Guide</span>
                    <ArrowRight className="h-3.5 w-3.5" />
                  </Link>
                </div>
              </div>
            </div>
          </div>
        </Container>
      </section>
    </>
  );
}
