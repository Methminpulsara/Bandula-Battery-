"use client";

import { useState } from "react";
import { Phone, MessageCircle, MapPin } from "lucide-react";
import { businessConfig, type BranchId } from "@/config/business";
import { buildBranchWhatsAppUrl } from "@/lib/whatsapp";
import { cn } from "@/lib/utils";
import type { Locale } from "@/lib/i18n";

export default function HeroBranchActions({ lang = "en" }: { lang?: Locale }) {
  const [selectedBranch, setSelectedBranch] = useState<BranchId>("moratuwa");
  const isSi = lang === "si";
  const branch = businessConfig.branches[selectedBranch];
  const whatsappUrl = buildBranchWhatsAppUrl(selectedBranch, lang);

  return (
    <div className="mt-7 border-t border-[#E2DED5] pt-5">
      <div className="flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
        <div className="flex items-center gap-2">
          <span className="h-1.5 w-1.5 rounded-full bg-[#F05A28]" aria-hidden="true" />
          <span className="font-mono text-[11px] font-bold uppercase tracking-[0.14em] text-[#77818A]">
            {isSi ? "ශාඛාව තෝරන්න" : "Select Branch"}
          </span>
        </div>

        <div
          className="inline-flex rounded-sm border border-[#E2DED5] bg-[#FFFFFF] p-0.5 gap-0.5"
          role="group"
          aria-label={isSi ? "ශාඛාව තෝරන්න" : "Select branch"}
        >
          <button
            type="button"
            onClick={() => setSelectedBranch("moratuwa")}
            className={cn(
              "rounded-xs px-3 py-1.5 text-xs font-bold transition-all duration-200",
              selectedBranch === "moratuwa"
                ? "bg-[#17191C] text-[#FFFFFF]"
                : "text-[#77818A] hover:text-[#17191C]"
            )}
          >
            {isSi ? "මොරටුව (ප්‍රධාන)" : "Moratuwa Main"}
          </button>
          <button
            type="button"
            onClick={() => setSelectedBranch("mount-lavinia")}
            className={cn(
              "rounded-xs px-3 py-1.5 text-xs font-bold transition-all duration-200",
              selectedBranch === "mount-lavinia"
                ? "bg-[#17191C] text-[#FFFFFF]"
                : "text-[#77818A] hover:text-[#17191C]"
            )}
          >
            {isSi ? "ගල්කිස්ස (චන්දුල)" : "Chandula (Mt. Lavinia)"}
          </button>
        </div>
      </div>

      {/* Primary Orange Call CTA + Secondary WhatsApp Green CTA + Selected Branch Info */}
      <div className="mt-4 rounded-sm border border-[#E2DED5] bg-[#FFFFFF] p-4">
        <div className="flex items-start gap-2 text-xs">
          <MapPin className="mt-0.5 h-4 w-4 shrink-0 text-[#F05A28]" aria-hidden="true" />
          <div className="min-w-0">
            <p className="font-bold text-[#17191C]">{branch.name}</p>
            <p className="text-[#77818A]">{branch.address.compact}</p>
          </div>
        </div>

        <div className="mt-3.5 flex flex-col gap-2.5 sm:flex-row">
          <a
            href={branch.primaryPhone.telHref}
            className="inline-flex min-h-[46px] flex-1 items-center justify-center gap-2 rounded-sm bg-[#F05A28] px-4 py-2.5 text-sm font-bold text-white hover:bg-[#d94d1e] active:scale-[0.99] transition-all"
          >
            <Phone className="h-4 w-4 shrink-0" aria-hidden="true" />
            <span>
              {isSi
                ? `බැටරි සේවාව සඳහා අමතන්න (${branch.primaryPhone.display})`
                : `Call for Battery Service (${branch.primaryPhone.display})`}
            </span>
          </a>

          <a
            href={whatsappUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex min-h-[46px] items-center justify-center gap-2 rounded-sm bg-[#25D366] px-5 py-2.5 text-sm font-bold text-[#17191C] hover:bg-[#1EC05B] active:scale-[0.99] transition-all whitespace-nowrap"
          >
            <MessageCircle className="h-4 w-4 shrink-0" aria-hidden="true" />
            <span>{isSi ? "WhatsApp කරන්න" : "WhatsApp Us"}</span>
          </a>
        </div>
      </div>
    </div>
  );
}
