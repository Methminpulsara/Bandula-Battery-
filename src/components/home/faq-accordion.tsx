"use client";

import { useState } from "react";
import { Plus } from "lucide-react";
import { cn } from "@/lib/utils";
import type { FaqItem } from "@/data/faqs";

export default function FaqAccordion({ faqs }: { faqs: FaqItem[] }) {
  const [openIndex, setOpenIndex] = useState<number | null>(0);

  return (
    <div className="divide-y divide-[#E2DED5] border-y border-[#E2DED5]">
      {faqs.map((faq, idx) => {
        const isOpen = openIndex === idx;
        return (
          <div key={faq.q} className="py-4 sm:py-5">
            <button
              type="button"
              onClick={() => setOpenIndex(isOpen ? null : idx)}
              aria-expanded={isOpen}
              className="group flex w-full items-start justify-between gap-4 text-left focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#F05A28] rounded-sm"
            >
              <div className="flex items-baseline gap-3">
                <span className="font-mono text-xs font-bold text-[#F05A28] shrink-0">
                  {String(idx + 1).padStart(2, "0")}
                </span>
                <span
                  className={cn(
                    "font-display text-[15px] sm:text-base font-bold transition-colors",
                    isOpen
                      ? "text-[#F05A28]"
                      : "text-[#17191C] group-hover:text-[#F05A28]"
                  )}
                >
                  {faq.q}
                </span>
              </div>
              <span
                className={cn(
                  "mt-0.5 flex h-6 w-6 shrink-0 items-center justify-center rounded-sm border transition-all duration-300",
                  isOpen
                    ? "rotate-45 border-[#F05A28] bg-[#F05A28] text-white"
                    : "border-[#E2DED5] bg-[#FFFFFF] text-[#17191C] group-hover:border-[#F05A28]"
                )}
                aria-hidden="true"
              >
                <Plus className="h-3.5 w-3.5" />
              </span>
            </button>

            <div className="faq-panel" data-open={isOpen}>
              <div className="faq-panel-inner">
                <p className="pl-7 pt-2.5 text-sm leading-relaxed text-[#77818A]">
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
