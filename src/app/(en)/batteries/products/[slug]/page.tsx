import type { Metadata } from "next";
import { notFound } from "next/navigation";
import Link from "next/link";
import Image from "next/image";
import {
  ArrowLeft,
  ArrowRight,
  CheckCircle2,
  MessageCircle,
  Phone,
  ShieldCheck,
} from "lucide-react";
import Container from "@/components/shared/container";
import PageHero from "@/components/shared/page-hero";
import { batteries } from "@/data/batteries";
import { businessConfig } from "@/config/business";
import { buildPageMetadata } from "@/lib/seo";
import { buildBreadcrumbSchema, buildProductSchema } from "@/lib/schema";
import { buildProductEnquiryMessage, buildWhatsAppUrl } from "@/lib/whatsapp";

interface ProductPageProps {
  params: Promise<{
    slug: string;
  }>;
}

export async function generateStaticParams() {
  return batteries.map((battery) => ({
    slug: battery.slug,
  }));
}

export async function generateMetadata({
  params,
}: ProductPageProps): Promise<Metadata> {
  const { slug } = await params;
  const battery = batteries.find((b) => b.slug === slug);

  if (!battery) {
    return buildPageMetadata({
      title: "Battery Product Not Found",
      description: "The requested battery model could not be found at Bandula Battery.",
      path: `/batteries/products/${slug}`,
    });
  }

  return buildPageMetadata({
    title: `${battery.name} – Price Enquiry & Specs | Moratuwa`,
    description: `${battery.shortDescription} Available at ${businessConfig.displayName}, ${businessConfig.address.full}. Call or WhatsApp ${businessConfig.contact.phoneDisplay} for current Sri Lanka price & fitment.`,
    path: `/batteries/products/${battery.slug}`,
    siPath: `/si/batteries/products/${battery.slug}`,
    enPath: `/batteries/products/${battery.slug}`,
    image: battery.image,
    imageAlt: battery.imageAlt || `${battery.name} at Bandula Battery Moratuwa`,
    keywords: [
      battery.name,
      `${battery.brand} ${battery.modelCode} price Sri Lanka`,
      `${battery.brand} battery Moratuwa`,
      `${battery.modelCode} battery Sri Lanka`,
      battery.category,
      "Battery Price Sri Lanka",
    ],
  });
}

export default async function BatteryProductPage({ params }: ProductPageProps) {
  const { slug } = await params;
  const battery = batteries.find((b) => b.slug === slug);

  if (!battery) {
    notFound();
  }

  const relatedBatteries = batteries
    .filter((b) => b.categorySlug === battery.categorySlug && b.id !== battery.id)
    .slice(0, 3);

  const productSchema = buildProductSchema(battery);
  const breadcrumbSchema = buildBreadcrumbSchema([
    { label: "Home", href: "/" },
    { label: "Batteries", href: "/batteries" },
    { label: battery.category, href: `/batteries/${battery.categorySlug}` },
    { label: battery.name, href: `/batteries/products/${battery.slug}` },
  ]);

  const whatsappMsg = buildProductEnquiryMessage({
    productName: battery.name,
    categoryName: battery.category,
  });
  const whatsappUrl = buildWhatsAppUrl(whatsappMsg);

  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(productSchema) }}
      />
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(breadcrumbSchema) }}
      />

      <PageHero
        eyebrow={`${battery.brand} · ${battery.category}`}
        title={battery.name}
        description={battery.shortDescription}
        breadcrumbs={[
          { label: "Batteries", href: "/batteries" },
          { label: battery.category, href: `/batteries/${battery.categorySlug}` },
          { label: battery.modelCode, href: `/batteries/products/${battery.slug}` },
        ]}
        highlights={[
          { label: "Voltage", value: battery.voltage },
          { label: "Capacity", value: battery.capacityAh },
          { label: "Model Code", value: battery.modelCode },
          {
            label: "Warranty",
            value: battery.warrantyLabel || "Contact for details",
          },
        ]}
      />

      <section className="bg-white py-12 sm:py-16 border-b border-slate-200">
        <Container>
          <div className="mb-6">
            <Link
              href={`/batteries/${battery.categorySlug}`}
              className="inline-flex items-center gap-1.5 text-xs font-bold uppercase tracking-wider text-[#105452] hover:text-[#105452] transition-colors"
            >
              <ArrowLeft className="h-3.5 w-3.5" aria-hidden="true" />
              <span>Back to {battery.category}</span>
            </Link>
          </div>

          <div className="grid grid-cols-1 gap-8 lg:grid-cols-12">
            <div className="lg:col-span-5 space-y-4">
              {battery.image ? (
                <div className="relative aspect-[4/3] w-full overflow-hidden rounded-xl border border-slate-200 bg-slate-50">
                  <Image
                    src={battery.image}
                    alt={battery.imageAlt || `${battery.name} product photo`}
                    fill
                    priority
                    sizes="(max-width: 1023px) calc(100vw - 2rem), 460px"
                    className="object-contain p-4"
                  />
                </div>
              ) : (
                <div className="flex aspect-[4/3] w-full flex-col items-center justify-center rounded-xl bg-gradient-to-br from-[#171B20] to-[#105452] text-white">
                  <span className="text-4xl font-black">TD</span>
                  <span className="mt-1 text-xs font-bold uppercase tracking-widest text-[#D87943]">
                    {battery.brand} · {battery.modelCode}
                  </span>
                </div>
              )}

              <div className="rounded-xl bg-[#F4F1EA] p-4 border border-slate-200 text-xs text-slate-600 flex items-start gap-2.5">
                <ShieldCheck
                  className="h-4 w-4 text-[#16834A] shrink-0 mt-0.5"
                  aria-hidden="true"
                />
                <span>
                  100% genuine stock at {businessConfig.displayName},{" "}
                  {businessConfig.address.full} ({businessConfig.address.landmark}).
                </span>
              </div>
            </div>

            <div className="lg:col-span-7 space-y-6">
              <div>
                <div className="flex flex-wrap items-center gap-2 mb-2">
                  <Link
                    href={`/brands#${battery.brandSlug}`}
                    className="rounded bg-red-50 px-2.5 py-1 text-xs font-black uppercase tracking-wider text-[#105452] border border-red-100 hover:bg-red-100 transition-colors"
                  >
                    {battery.brand}
                  </Link>
                  <span className="rounded bg-slate-100 px-2.5 py-1 text-xs font-semibold text-slate-700">
                    {battery.maintenanceType}
                  </span>
                </div>

                <h2 className="text-2xl font-black text-[#171B20] tracking-tight sm:text-3xl">
                  Technical Specifications
                </h2>
                <p className="mt-2 text-sm text-slate-600 leading-relaxed">
                  {battery.shortDescription}
                </p>
              </div>

              <div className="rounded-xl border border-slate-200 overflow-hidden">
                <dl className="divide-y divide-slate-100 text-sm">
                  <div className="flex justify-between px-4 py-3 bg-slate-50/60">
                    <dt className="text-slate-500 font-medium">Brand</dt>
                    <dd className="font-bold text-[#171B20]">{battery.brand}</dd>
                  </div>
                  <div className="flex justify-between px-4 py-3">
                    <dt className="text-slate-500 font-medium">Model Code</dt>
                    <dd className="font-bold text-[#171B20]">{battery.modelCode}</dd>
                  </div>
                  <div className="flex justify-between px-4 py-3 bg-slate-50/60">
                    <dt className="text-slate-500 font-medium">Voltage</dt>
                    <dd className="font-bold text-[#171B20]">{battery.voltage}</dd>
                  </div>
                  <div className="flex justify-between px-4 py-3">
                    <dt className="text-slate-500 font-medium">Capacity</dt>
                    <dd className="font-bold text-[#171B20]">{battery.capacityAh}</dd>
                  </div>
                  {battery.cca && (
                    <div className="flex justify-between px-4 py-3 bg-slate-50/60">
                      <dt className="text-slate-500 font-medium">
                        Cold Cranking Amps (CCA)
                      </dt>
                      <dd className="font-bold text-[#171B20]">{battery.cca}</dd>
                    </div>
                  )}
                  {battery.reserveCapacity && (
                    <div className="flex justify-between px-4 py-3">
                      <dt className="text-slate-500 font-medium">Reserve Capacity</dt>
                      <dd className="font-bold text-[#171B20]">
                        {battery.reserveCapacity}
                      </dd>
                    </div>
                  )}
                  {battery.detailedSpecs.terminalType && (
                    <div className="flex justify-between px-4 py-3 bg-slate-50/60">
                      <dt className="text-slate-500 font-medium">
                        Terminal / Standard
                      </dt>
                      <dd className="font-bold text-[#171B20]">
                        {battery.detailedSpecs.terminalType}
                      </dd>
                    </div>
                  )}
                  {battery.detailedSpecs.layout && (
                    <div className="flex justify-between px-4 py-3">
                      <dt className="text-slate-500 font-medium">Layout / Group</dt>
                      <dd className="font-bold text-[#171B20]">
                        {battery.detailedSpecs.layout}
                      </dd>
                    </div>
                  )}
                  {battery.detailedSpecs.madeIn && (
                    <div className="flex justify-between px-4 py-3 bg-slate-50/60">
                      <dt className="text-slate-500 font-medium">Origin</dt>
                      <dd className="font-bold text-[#171B20]">
                        {battery.detailedSpecs.madeIn}
                      </dd>
                    </div>
                  )}
                  {battery.warrantyLabel && (
                    <div className="flex justify-between px-4 py-3">
                      <dt className="text-slate-500 font-medium">Warranty</dt>
                      <dd className="font-bold text-[#16834A]">
                        {battery.warrantyLabel}
                      </dd>
                    </div>
                  )}
                </dl>
              </div>

              {battery.recommendedVehicles.length > 0 && (
                <div className="rounded-xl bg-slate-50 p-5 border border-slate-200">
                  <h3 className="text-sm font-black uppercase tracking-wider text-[#171B20] mb-3">
                    Listed Compatible Vehicles
                  </h3>
                  <ul className="grid grid-cols-1 sm:grid-cols-2 gap-2 text-xs text-slate-700">
                    {battery.recommendedVehicles.map((vehicle) => (
                      <li key={vehicle} className="flex items-start gap-2">
                        <CheckCircle2
                          className="h-4 w-4 text-[#16834A] shrink-0 mt-0.5"
                          aria-hidden="true"
                        />
                        <span>{vehicle}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              )}

              <div className="rounded-xl bg-[#171B20] p-6 text-white space-y-4">
                <div>
                  <span className="text-[11px] font-bold uppercase tracking-wider text-[#D87943] block mb-1">
                    Current Price &amp; Fitment Check
                  </span>
                  <h3 className="text-lg font-black text-white">
                    Enquire About {battery.brand} {battery.modelCode} Price
                  </h3>
                  <p className="mt-1 text-xs text-slate-300 leading-relaxed">
                    {businessConfig.pricing.contactNote}{" "}
                    {businessConfig.pricing.variationNote}
                  </p>
                </div>

                <div className="flex flex-wrap gap-3">
                  {whatsappUrl && (
                    <a
                      href={whatsappUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex min-h-[44px] items-center gap-2 rounded-md bg-[#15803D] px-5 py-2.5 text-xs sm:text-sm font-bold text-white hover:bg-[#166534] transition-colors"
                    >
                      <MessageCircle className="h-4 w-4" aria-hidden="true" />
                      <span>{businessConfig.pricing.whatsappCtaLabel}</span>
                    </a>
                  )}
                  <a
                    href={businessConfig.contact.telHref}
                    className="inline-flex min-h-[44px] items-center gap-2 rounded-md bg-[#105452] px-5 py-2.5 text-xs sm:text-sm font-bold text-white hover:bg-[#0B3D3B] transition-colors"
                  >
                    <Phone className="h-4 w-4" aria-hidden="true" />
                    <span>Call {businessConfig.contact.phoneDisplay}</span>
                  </a>
                </div>
              </div>
            </div>
          </div>
        </Container>
      </section>

      {relatedBatteries.length > 0 && (
        <section className="bg-[#F4F1EA] py-12 sm:py-14 border-b border-slate-200">
          <Container>
            <div className="flex items-center justify-between mb-6">
              <h2 className="text-xl sm:text-2xl font-black text-[#171B20]">
                More {battery.category}
              </h2>
              <Link
                href={`/batteries/${battery.categorySlug}`}
                className="inline-flex items-center gap-1 text-xs font-bold uppercase tracking-wider text-[#105452] hover:underline"
              >
                <span>View all</span>
                <ArrowRight className="h-3.5 w-3.5" aria-hidden="true" />
              </Link>
            </div>

            <div className="grid grid-cols-1 gap-4 sm:grid-cols-3">
              {relatedBatteries.map((rel) => (
                <Link
                  key={rel.id}
                  href={`/batteries/products/${rel.slug}`}
                  className="group rounded-xl border border-slate-200 bg-white p-5 shadow-2xs hover:border-[#105452]/40 hover:shadow-md transition-all flex flex-col justify-between"
                >
                  <div>
                    <span className="text-[11px] font-bold uppercase tracking-wider text-[#105452]">
                      {rel.brand} · {rel.modelCode}
                    </span>
                    <h3 className="mt-1 text-base font-bold text-[#171B20] group-hover:text-[#105452] transition-colors">
                      {rel.name}
                    </h3>
                    <p className="mt-1.5 text-xs text-slate-600 line-clamp-2">
                      {rel.shortDescription}
                    </p>
                  </div>
                  <div className="mt-4 pt-3 border-t border-slate-100 flex items-center justify-between text-xs font-bold text-[#105452]">
                    <span>
                      {rel.voltage} · {rel.capacityAh}
                    </span>
                    <span className="inline-flex items-center gap-1 group-hover:translate-x-0.5 transition-transform">
                      View Specs <ArrowRight className="h-3 w-3" aria-hidden="true" />
                    </span>
                  </div>
                </Link>
              ))}
            </div>
          </Container>
        </section>
      )}
    </>
  );
}
