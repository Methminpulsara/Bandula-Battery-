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
    <div className="mt-7 rounded-2xl glass-panel p-4 sm:p-5">
      <div className="flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
        <div className="flex items-center gap-2">
          <span className="h-2 w-2 rounded-full bg-[#F81E0E]" aria-hidden="true" />
          <span className="font-mono text-[11px] font-bold uppercase tracking-[0.14em] text-[#5C646D] dark:text-[#A1AAB3]">
            {isSi ? "ශාඛාව තෝරන්න" : "Select Branch"}
          </span>
        </div>

        <div
          className="inline-flex rounded-xl border border-[#E2DED5] dark:border-white/15 bg-[#F5F2EB] dark:bg-[#232832] p-1 gap-1"
          role="group"
          aria-label={isSi ? "ශාඛාව තෝරන්න" : "Select branch"}
        >
          <button
            type="button"
            onClick={() => setSelectedBranch("moratuwa")}
            className={cn(
              "rounded-lg px-3 py-1.5 text-xs font-bold transition-all duration-200",
              selectedBranch === "moratuwa"
                ? "bg-[#0302CF] text-[#FFFFFF] shadow-xs"
                : "text-[#5C646D] dark:text-[#A1AAB3] hover:text-[#17191C] dark:hover:text-white"
            )}
          >
            {isSi ? "මොරටුව (ප්‍රධාන)" : "Moratuwa Main"}
          </button>
          <button
            type="button"
            onClick={() => setSelectedBranch("mount-lavinia")}
            className={cn(
              "rounded-lg px-3 py-1.5 text-xs font-bold transition-all duration-200",
              selectedBranch === "mount-lavinia"
                ? "bg-[#0302CF] text-[#FFFFFF] shadow-xs"
                : "text-[#5C646D] dark:text-[#A1AAB3] hover:text-[#17191C] dark:hover:text-white"
            )}
          >
            {isSi ? "චන්දුල (ගල්කිස්ස)" : "Chandula (Mt. Lavinia)"}
          </button>
        </div>
      </div>

      <div className="mt-3.5 flex items-start gap-2.5 border-t border-[#E2DED5] dark:border-white/10 pt-3.5 text-xs">
        <MapPin className="mt-0.5 h-4 w-4 shrink-0 text-[#F81E0E]" aria-hidden="true" />
        <div className="min-w-0">
          <p className="font-bold text-[#17191C] dark:text-[#F5F2EB]">{branch.name}</p>
          <p className="text-[#5C646D] dark:text-[#A1AAB3]">{branch.address.compact}</p>
        </div>
      </div>

      <div className="mt-3.5 flex flex-col gap-2.5 sm:flex-row">
        <a
          href={branch.primaryPhone.telHref}
          className="inline-flex min-h-[46px] flex-1 items-center justify-center gap-2 rounded-2xl bg-[#F81E0E] px-4 py-2.5 text-sm font-bold text-white shadow-md shadow-[#F81E0E]/20 hover:bg-[#D91608] active:scale-[0.98] transition-all"
        >
          <Phone className="h-4 w-4 shrink-0 text-white" aria-hidden="true" />
          <span>
            {isSi
              ? `අමතන්න (${branch.primaryPhone.display})`
              : `Call for Battery Service (${branch.primaryPhone.display})`}
          </span>
        </a>

        <a
          href={whatsappUrl}
          target="_blank"
          rel="noopener noreferrer"
          className="inline-flex min-h-[46px] items-center justify-center gap-2 rounded-2xl bg-[#25D366] px-5 py-2.5 text-sm font-bold text-white shadow-md shadow-[#25D366]/25 hover:bg-[#1ebe5d] active:scale-[0.98] transition-all whitespace-nowrap"
        >
          <MessageCircle className="h-4 w-4 shrink-0 text-white" aria-hidden="true" />
          <span>{isSi ? "WhatsApp කරන්න" : "WhatsApp Us"}</span>
        </a>
      </div>
    </div>
  );
}
