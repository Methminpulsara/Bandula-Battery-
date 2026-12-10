import Image from "next/image";
import Link from "next/link";
import { Phone, MessageCircle, CheckCircle2, ArrowRight } from "lucide-react";
import type { Battery } from "@/types";
import { buildWhatsAppUrl } from "@/lib/whatsapp";
import { businessConfig } from "@/config/business";
import { siteConfig } from "@/config/site";

interface BatteryResultCardProps {
  battery: Battery;
  vehicleSummary?: string;
  fitmentNote?: string;
}

export default function BatteryResultCard({
  battery,
  vehicleSummary,
  fitmentNote,
}: BatteryResultCardProps) {
  const enquiryText = vehicleSummary
    ? `Hello Bandula Battery, I checked the Battery Finder for ${vehicleSummary} and would like to ask about ${battery.name} (${battery.modelCode}, ${battery.voltage} ${battery.capacityAh}).`
    : `Hello Bandula Battery, I would like to ask about ${battery.name} (${battery.modelCode}, ${battery.voltage} ${battery.capacityAh}).`;

  const whatsappUrl = buildWhatsAppUrl(enquiryText);
  const hasImage = Boolean(battery.image);

  return (
    <article className="rounded-xl border border-slate-200 bg-white overflow-hidden shadow-2xs">
      <div className={hasImage ? "grid grid-cols-1 md:grid-cols-12" : ""}>
        {/* Render photo column ONLY when a real product image exists */}
        {hasImage && battery.image && (
          <div className="md:col-span-4 relative aspect-[4/3] md:aspect-auto md:min-h-[210px] bg-slate-100 border-b md:border-b-0 md:border-r border-slate-200">
            <Image
              src={battery.image}
              alt={battery.imageAlt || `${battery.brand} ${battery.modelCode} battery`}
              fill
              sizes="(max-width: 767px) calc(100vw - 2rem), 320px"
              className="object-cover"
            />
          </div>
        )}

        {/* Details column uses full width when no image exists */}
        <div
          className={`${
            hasImage ? "md:col-span-8" : ""
          } p-5 sm:p-6 flex flex-col justify-between gap-4`}
        >
          <div>
            {/* Top Brand & Group Code */}
            <div className="flex flex-wrap items-center justify-between gap-2 mb-1.5">
              <div className="flex items-center gap-2">
                <span className="text-xs font-black uppercase tracking-wider text-[#105452]">
                  {battery.brand}
                </span>
                <span className="text-xs text-slate-400" aria-hidden="true">
                  &middot;
                </span>
                <span className="text-xs font-semibold text-slate-600">
                  {battery.maintenanceType}
                </span>
              </div>
              <span className="rounded bg-[#171B20] px-2.5 py-0.5 text-[11px] font-bold text-white">
                {battery.modelCode}
              </span>
            </div>

            <h3 className="text-lg sm:text-xl font-black text-[#171B20] tracking-tight">
              {battery.name}
            </h3>

            {/* Key Electrical Specifications (verified fields only) */}
            <dl className="mt-3 grid grid-cols-2 sm:grid-cols-4 gap-2 text-xs">
              <div className="rounded-lg bg-slate-50 px-3 py-2 border border-slate-200/80">
                <dt className="text-[10px] font-bold uppercase text-slate-600">Voltage</dt>
                <dd className="font-black text-[#171B20] mt-0.5">{battery.voltage}</dd>
              </div>
              <div className="rounded-lg bg-slate-50 px-3 py-2 border border-slate-200/80">
                <dt className="text-[10px] font-bold uppercase text-slate-600">Capacity</dt>
                <dd className="font-black text-[#171B20] mt-0.5">{battery.capacityAh}</dd>
              </div>
              {battery.cca && (
                <div className="rounded-lg bg-slate-50 px-3 py-2 border border-slate-200/80">
                  <dt className="text-[10px] font-bold uppercase text-slate-600">CCA</dt>
                  <dd className="font-black text-[#171B20] mt-0.5">{battery.cca}</dd>
                </div>
              )}
              {battery.reserveCapacity && (
                <div className="rounded-lg bg-slate-50 px-3 py-2 border border-slate-200/80">
                  <dt className="text-[10px] font-bold uppercase text-slate-600">Reserve Cap.</dt>
                  <dd className="font-black text-[#171B20] mt-0.5">{battery.reserveCapacity}</dd>
                </div>
              )}
            </dl>

            {/* Technical & Verified Fitment Details (only non-empty rows) */}
            <div className="mt-3 space-y-1.5 text-xs text-slate-600">
              {battery.detailedSpecs.terminalType && (
                <p>
                  <strong className="text-slate-800">Terminal / Standard:</strong>{" "}
                  {battery.detailedSpecs.terminalType}
                </p>
              )}
              {battery.detailedSpecs.layout && (
                <p>
                  <strong className="text-slate-800">Group / Layout:</strong>{" "}
                  {battery.detailedSpecs.layout}
                </p>
              )}
              {battery.detailedSpecs.madeIn && (
                <p>
                  <strong className="text-slate-800">Origin:</strong>{" "}
                  {battery.detailedSpecs.madeIn}
                </p>
              )}
              {battery.warrantyLabel && (
                <p>
                  <strong className="text-slate-800">Warranty:</strong>{" "}
                  {battery.warrantyLabel}
                </p>
              )}
              {battery.indicativePrice && (
                <p>
                  <strong className="text-slate-800">Price:</strong>{" "}
                  {battery.indicativePrice}
                </p>
              )}
              {fitmentNote && (
                <p className="flex items-start gap-1.5 pt-1 text-[#171B20] font-medium">
                  <CheckCircle2 className="h-3.5 w-3.5 text-[#16834A] shrink-0 mt-0.5" aria-hidden="true" />
                  <span>{fitmentNote}</span>
                </p>
              )}
              <p className="text-slate-500 pt-1">
                {businessConfig.pricing.contactNote} {businessConfig.pricing.variationNote}
              </p>
            </div>
          </div>

          {/* Contact Actions */}
          <div className="pt-3 border-t border-slate-100 flex flex-wrap gap-2.5">
            {whatsappUrl && (
              <a
                href={whatsappUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex min-h-[42px] items-center justify-center gap-2 rounded-md bg-[#15803D] px-4 py-2.5 text-xs font-bold text-white hover:bg-[#166534] transition-colors"
              >
                <MessageCircle className="h-3.5 w-3.5" aria-hidden="true" />
                <span>{businessConfig.pricing.whatsappCtaLabel}</span>
              </a>
            )}
            {siteConfig.phone && (
              <a
                href={`tel:${siteConfig.phone}`}
                className="inline-flex min-h-[42px] items-center justify-center gap-2 rounded-md bg-[#105452] px-4 py-2.5 text-xs font-bold text-white hover:bg-[#0B3D3B] transition-colors"
              >
                <Phone className="h-3.5 w-3.5" aria-hidden="true" />
                <span>Call Shop</span>
              </a>
            )}
            <Link
              href={`/batteries/products/${battery.slug}`}
              className="inline-flex min-h-[42px] items-center justify-center gap-1.5 rounded-md border border-slate-300 bg-white px-4 py-2.5 text-xs font-bold text-[#171B20] hover:bg-slate-50 transition-colors"
            >
              <span>Full Specs</span>
              <ArrowRight className="h-3.5 w-3.5" aria-hidden="true" />
            </Link>
          </div>
        </div>
      </div>
    </article>
  );
}
