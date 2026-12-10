import Link from "next/link";
import Image from "next/image";
import { ArrowRight, MessageCircle } from "lucide-react";

import Container from "@/components/shared/container";
import SectionHeading from "@/components/shared/section-heading";
import { featuredBatteries } from "@/data/batteries";
import { businessConfig } from "@/config/business";
import { buildProductEnquiryMessage, buildWhatsAppUrl } from "@/lib/whatsapp";

import type { Battery } from "@/types";

function BatteryCard({ battery }: { battery: Battery }) {
  const whatsappMsg = buildProductEnquiryMessage({
    productName: battery.name,
    categoryName: battery.category,
  });

  const whatsappUrl = buildWhatsAppUrl(whatsappMsg);

  return (
    <article className="group grid grid-cols-[104px_minmax(0,1fr)] overflow-hidden rounded-xl border border-slate-200 bg-white shadow-sm transition-shadow duration-200 hover:border-[#105452]/30 hover:shadow-md sm:flex sm:flex-col">

      {/* Battery Image - Always preserve available product images */}
      <div className="relative min-h-[148px] overflow-hidden bg-slate-100 sm:h-32 sm:min-h-0 sm:w-full">
        {battery.image ? (
          <Image
            src={battery.image}
            alt={battery.imageAlt || battery.name}
            fill
            sizes="(max-width: 639px) 104px, (max-width: 1023px) 45vw, (max-width: 1279px) 22vw, 280px"
            quality={75}
            className="object-contain p-2 transition-transform duration-300 group-hover:scale-[1.04]"
          />
        ) : (
          <div className="flex h-full min-h-[148px] w-full flex-col items-center justify-center bg-gradient-to-br from-[#171B20] to-[#105452] sm:min-h-0">
            <span className="text-2xl font-black tracking-tight text-white">
              TD
            </span>
            <span className="mt-1 text-[10px] font-bold uppercase tracking-wider text-[#D87943]">
              {battery.brand}
            </span>
          </div>
        )}

        {battery.warrantyMonths && (
          <div className="absolute right-1.5 top-1.5 rounded bg-white/95 px-1.5 py-1 text-[9px] font-bold uppercase text-[#171B20] shadow-sm sm:right-2 sm:top-2 sm:px-2">
            {battery.warrantyMonths}M Warranty
          </div>
        )}
      </div>

      {/* Battery Information */}
      <div className="flex min-w-0 flex-col p-3 sm:flex-1 sm:p-4">

        {/* Brand & Category */}
        <div className="mb-1 flex min-w-0 items-center gap-1.5 text-[11px]">
          <span className="shrink-0 font-bold uppercase tracking-wide text-[#105452]">
            {battery.brand}
          </span>

          <span className="text-slate-400" aria-hidden="true">·</span>

          <span className="truncate font-medium text-slate-600">
            {battery.category}
          </span>
        </div>

        {/* Product Name */}
        <h3 className="line-clamp-2 text-sm font-bold leading-snug tracking-tight text-[#105452] transition-colors group-hover:text-[#105452]">
          {battery.name}
        </h3>

        {/* Description */}
        {battery.shortDescription && (
          <p className="mt-1.5 line-clamp-2 text-xs leading-relaxed text-slate-600">
            {battery.shortDescription}
          </p>
        )}

        {/* Battery Specifications */}
        <div className="mt-2 flex flex-wrap gap-1">
          {battery.voltage && (
            <span className="rounded bg-slate-100 px-2 py-1 text-[10px] font-medium text-slate-700">
              {battery.voltage}
            </span>
          )}

          {battery.capacityAh && (
            <span className="rounded bg-slate-100 px-2 py-1 text-[10px] font-medium text-slate-700">
              {battery.capacityAh}
            </span>
          )}

          {battery.maintenanceType && (
            <span className="rounded bg-slate-100 px-2 py-1 text-[10px] font-medium text-slate-700">
              {battery.maintenanceType}
            </span>
          )}
        </div>

        {/* Pricing Information - Preserve existing business wording */}
        <p className="mt-2 text-xs leading-snug text-slate-600">
          {businessConfig.pricing.contactNote}
        </p>
      </div>

      {/* Actions */}
      <div className="col-span-2 flex items-center gap-2 border-t border-slate-100 px-3 py-2.5 sm:mt-auto sm:flex-col sm:items-stretch sm:px-4 sm:py-3">

        {whatsappUrl ? (
          <a
            href={whatsappUrl}
            target="_blank"
            rel="noopener noreferrer"
            aria-label={`Ask about ${battery.name} on WhatsApp`}
            className="inline-flex min-h-9 flex-1 items-center justify-center gap-1.5 rounded-md bg-[#15803D] px-2.5 py-2 text-xs font-bold text-white transition-colors hover:bg-[#166534] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#15803D] focus-visible:ring-offset-2"
          >
            <MessageCircle
              className="h-3.5 w-3.5 shrink-0"
              aria-hidden="true"
            />
            <span>{businessConfig.pricing.whatsappCtaLabel}</span>
          </a>
        ) : (
          <Link
            href="/contact"
            className="inline-flex min-h-9 flex-1 items-center justify-center gap-1.5 rounded-md bg-[#105452] px-2.5 py-2 text-xs font-bold text-white transition-colors hover:bg-[#0B3D3B]"
          >
            Enquire now
          </Link>
        )}

        <Link
          href={`/batteries/products/${battery.slug}`}
          className="shrink-0 py-1 text-center text-[11px] font-semibold text-slate-600 transition-colors hover:text-[#171B20] sm:w-full sm:text-xs"
        >
          View details
          <ArrowRight className="ml-1 inline h-3 w-3" aria-hidden="true" />
        </Link>
      </div>
    </article>
  );
}

export default function FeaturedBatteries() {
  return (
    <section
      id="batteries"
      className="border-b border-slate-200 bg-[#F4F1EA] py-8 sm:py-10 md:py-12"
      aria-label="Featured batteries"
    >
      <Container>

        {/* Section Heading */}
        <div className="mb-5 flex flex-col gap-4 sm:mb-6 md:flex-row md:items-end md:justify-between">
          <SectionHeading
            label="Popular Picks"
            title="Batteries customers trust"
            description={`${businessConfig.pricing.contactNote} ${businessConfig.pricing.variationNote}`}
            className="mb-0"
          />

          {/* Desktop Contact Actions — currently shown via individual card WhatsApp buttons */}
        </div>

        {/* Show only four featured batteries on homepage */}
        <div className="grid grid-cols-1 gap-3 sm:grid-cols-2 sm:gap-4 xl:grid-cols-4">
          {featuredBatteries.slice(0, 4).map((battery) => (
            <BatteryCard key={battery.id} battery={battery} />
          ))}
        </div>

        {/* Browse All Batteries */}
        <div className="mt-6 flex justify-center">
          <Link
            href="/batteries"
            className="inline-flex min-h-10 items-center justify-center gap-2 rounded-md border border-[#105452] bg-white px-5 py-2.5 text-xs font-bold uppercase tracking-wide text-[#105452] transition-colors hover:bg-[#105452] hover:text-white focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#105452] focus-visible:ring-offset-2"
          >
            Browse All Batteries
            <ArrowRight className="h-4 w-4" aria-hidden="true" />
          </Link>
        </div>

        {/* Accessories and Parts - Preserve existing SEO keywords */}
        <div className="mt-7 rounded-xl border border-white/10 bg-[#171B20] p-4 text-white sm:mt-8 sm:p-5 md:flex md:items-center md:justify-between md:gap-6">
          <div className="min-w-0 md:max-w-2xl">
            <span className="mb-1 block text-[11px] font-bold uppercase tracking-[0.16em] text-[#D87943]">
              More than batteries
            </span>

            <h3 className="text-base font-black leading-snug text-white sm:text-lg">
              Need vehicle accessories, parts, or car covers too?
            </h3>

            <p className="mt-1.5 text-xs leading-relaxed text-slate-300">
              We supply battery chargers, battery cables, fuses, vehicle bulbs,
              vehicle oils, automotive fluids, coolants, car covers, and car
              sun shade covers.
            </p>
          </div>

          <div className="mt-4 shrink-0 md:mt-0">
            <Link
              href="/parts"
              className="inline-flex min-h-10 w-full items-center justify-center gap-2 rounded-md bg-[#D87943] px-5 py-2.5 text-xs font-bold uppercase tracking-wide text-[#171B20] transition-colors hover:bg-[#e0a614] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-white focus-visible:ring-offset-2 focus-visible:ring-offset-[#171B20] md:w-auto"
            >
              Browse Parts
              <ArrowRight className="h-4 w-4" aria-hidden="true" />
            </Link>
          </div>
        </div>

      </Container>
    </section>
  );
}