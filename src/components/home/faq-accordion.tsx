"use client";

import { useState } from "react";
import { Plus } from "lucide-react";
import { cn } from "@/lib/utils";
import type { FaqItem } from "@/data/faqs";

export default function FaqAccordion({ faqs }: { faqs: FaqItem[] }) {
  const [openIndex, setOpenIndex] = useState<number | null>(0);

  return (
    <div className="divide-y divide-[#E2DED5] dark:divide-white/10 border-y border-[#E2DED5] dark:border-white/10">
      {faqs.map((faq, idx) => {
        const isOpen = openIndex === idx;
        return (
          <div key={faq.q} className="py-4 sm:py-5">
            <button
              type="button"
              onClick={() => setOpenIndex(isOpen ? null : idx)}
              aria-expanded={isOpen}
              className="group flex w-full items-start justify-between gap-4 text-left focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#F81E0E] rounded-sm"
            >
              <div className="flex items-baseline gap-3">
                <span className="font-mono text-xs font-bold text-[#F81E0E] shrink-0">
                  {String(idx + 1).padStart(2, "0")}
                </span>
                <span
                  className={cn(
                    "font-display text-[15px] sm:text-base font-bold transition-colors",
                    isOpen
                      ? "text-[#0302CF] dark:text-[#6B85FF]"
                      : "text-[#17191C] dark:text-[#F5F2EB] group-hover:text-[#0302CF] dark:group-hover:text-[#6B85FF]"
                  )}
                >
                  {faq.q}
                </span>
              </div>
              <span
                className={cn(
                  "mt-0.5 flex h-6 w-6 shrink-0 items-center justify-center rounded-lg border transition-all duration-300",
                  isOpen
                    ? "rotate-45 border-[#F81E0E] bg-[#F81E0E] text-white"
                    : "border-[#E2DED5] dark:border-white/15 bg-[#FFFFFF] dark:bg-[#1A1D24] text-[#17191C] dark:text-[#F5F2EB] group-hover:border-[#F81E0E]"
                )}
                aria-hidden="true"
              >
                <Plus className="h-3.5 w-3.5" />
              </span>
            </button>

            <div className="faq-panel" data-open={isOpen}>
              <div className="faq-panel-inner">
                <p className="pl-7 pt-2.5 text-sm leading-relaxed text-[#5C646D] dark:text-[#A1AAB3]">
                  {faq.a}
                </p>
              </div>
            </div>
          </div>
        );
      })}
    </div>
  );
}
