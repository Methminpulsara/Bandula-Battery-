import Link from "next/link";
import Image from "next/image";
import { ArrowRight, MessageCircle, Phone } from "lucide-react";
import type { Battery } from "@/types";
import { buildProductEnquiryMessage, buildWhatsAppUrl } from "@/lib/whatsapp";
import { businessConfig } from "@/config/business";
import { siteConfig } from "@/config/site";

export default function BatteryDetails({ battery }: { battery: Battery }) {
  const whatsappMsg = buildProductEnquiryMessage({
    productName: battery.name,
    categoryName: battery.category,
  });
  const whatsappUrl = buildWhatsAppUrl(whatsappMsg);

  return (
    <div className="rounded-xl bg-white p-6 shadow-2xs border border-slate-200 lg:p-8">
      <div className={battery.image ? "grid grid-cols-1 gap-8 lg:grid-cols-12" : ""}>
        {battery.image && (
          <div className="lg:col-span-5">
            <div className="relative aspect-[4/3] w-full overflow-hidden rounded-xl border border-slate-200 bg-slate-100">
              <Image
                src={battery.image}
                alt={battery.imageAlt || `${battery.name} product image`}
                fill
                sizes="(max-width: 1023px) calc(100vw - 4rem), 360px"
                className="object-cover"
              />
            </div>

            <div className="mt-4 grid grid-cols-3 gap-2 text-center">
              <div className="rounded-lg bg-slate-50 p-2.5 border border-slate-200/80">
                <span className="block text-[10px] font-bold uppercase text-slate-600">Voltage</span>
                <span className="text-sm font-black text-[#171B20]">{battery.voltage}</span>
              </div>
              <div className="rounded-lg bg-slate-50 p-2.5 border border-slate-200/80">
                <span className="block text-[10px] font-bold uppercase text-slate-600">Capacity</span>
                <span className="text-sm font-black text-[#171B20]">{battery.capacityAh}</span>
              </div>
              <div className="rounded-lg bg-slate-50 p-2.5 border border-slate-200/80">
                <span className="block text-[10px] font-bold uppercase text-slate-600">Model</span>
                <span className="text-xs font-black text-[#105452]">{battery.modelCode}</span>
              </div>
            </div>
          </div>
        )}

        <div className={`${battery.image ? "lg:col-span-7" : ""} flex flex-col justify-between`}>
          <div>
            <div className="flex items-center gap-2 text-xs font-semibold text-slate-600 mb-1">
              <span className="text-[#105452] font-bold uppercase">{battery.brand}</span>
              <span aria-hidden="true">&middot;</span>
              <span>{battery.category}</span>
            </div>

            <h3 className="text-xl sm:text-2xl font-black text-[#171B20] tracking-tight">
              <Link
                href={`/batteries/products/${battery.slug}`}
                className="hover:text-[#105452] transition-colors"
              >
                {battery.name}
              </Link>
            </h3>

            <p className="mt-3 text-sm text-slate-600 leading-relaxed">
              {battery.shortDescription}
            </p>

            <div className="mt-5 space-y-2 border-t border-slate-100 pt-4 text-xs">
              <div className="text-xs font-bold uppercase tracking-wider text-slate-500 mb-2">
                Verified Specifications:
              </div>
              {battery.cca && (
                <div className="flex justify-between py-1 border-b border-slate-100">
                  <span className="text-slate-500">CCA:</span>
                  <span className="font-bold text-slate-800">{battery.cca}</span>
                </div>
              )}
              {battery.reserveCapacity && (
                <div className="flex justify-between py-1 border-b border-slate-100">
                  <span className="text-slate-500">Reserve Capacity (RC):</span>
                  <span className="font-bold text-slate-800">{battery.reserveCapacity}</span>
                </div>
              )}
              {battery.warrantyLabel && (
                <div className="flex justify-between py-1 border-b border-slate-100">
                  <span className="text-slate-500">Warranty:</span>
                  <span className="font-bold text-slate-800">{battery.warrantyLabel}</span>
                </div>
              )}
              {battery.detailedSpecs.terminalType && (
                <div className="flex justify-between py-1 border-b border-slate-100">
                  <span className="text-slate-500">Terminal / Standard:</span>
                  <span className="font-bold text-slate-800">{battery.detailedSpecs.terminalType}</span>
                </div>
              )}
              {battery.detailedSpecs.layout && (
                <div className="flex justify-between py-1 border-b border-slate-100">
                  <span className="text-slate-500">Model Code:</span>
                  <span className="font-bold text-slate-800">{battery.detailedSpecs.layout}</span>
                </div>
              )}
              {battery.detailedSpecs.madeIn && (
                <div className="flex justify-between py-1 border-b border-slate-100">
                  <span className="text-slate-500">Origin:</span>
                  <span className="font-bold text-slate-800">{battery.detailedSpecs.madeIn}</span>
                </div>
              )}
            </div>
          </div>

          <p className="mt-4 text-xs text-slate-500">
            {businessConfig.pricing.contactNote} {businessConfig.pricing.variationNote}
          </p>

          <div className="mt-3 flex flex-wrap gap-3 border-t border-slate-100 pt-4">
            {whatsappUrl && (
              <a
                href={whatsappUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex min-h-[42px] items-center gap-2 rounded-md bg-[#15803D] px-4 py-2.5 text-xs font-bold text-white shadow-xs hover:bg-[#166534] transition-colors"
              >
                <MessageCircle className="h-4 w-4" aria-hidden="true" />
                <span>{businessConfig.pricing.whatsappCtaLabel}</span>
              </a>
            )}

            {siteConfig.phone && (
              <a
                href={`tel:${siteConfig.phone}`}
                className="inline-flex min-h-[42px] items-center gap-2 rounded-md bg-[#105452] px-4 py-2.5 text-xs font-bold text-white shadow-xs hover:bg-[#0B3D3B] transition-colors"
              >
                <Phone className="h-4 w-4" aria-hidden="true" />
                <span>Call Shop</span>
              </a>
            )}

            <Link
              href={`/batteries/products/${battery.slug}`}
              className="inline-flex min-h-[42px] items-center gap-2 rounded-md border border-slate-300 bg-white px-4 py-2.5 text-xs font-bold text-[#171B20] hover:bg-slate-50 transition-colors"
            >
              <span>Full Specs</span>
              <ArrowRight className="h-4 w-4" aria-hidden="true" />
            </Link>
          </div>
        </div>
      </div>
    </div>
  );
}
