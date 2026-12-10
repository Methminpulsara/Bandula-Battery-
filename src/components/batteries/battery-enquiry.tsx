"use client";

import { useState } from "react";
import { MessageCircle, Phone, CheckCircle2 } from "lucide-react";
import { siteConfig } from "@/config/site";
import { buildBatteryFinderMessage, buildWhatsAppUrl } from "@/lib/whatsapp";

interface BatteryEnquiryProps {
  categoryTitle: string;
}

export default function BatteryEnquiry({ categoryTitle }: BatteryEnquiryProps) {
  const [vehicleModel, setVehicleModel] = useState("");
  const [year, setYear] = useState("");
  const [submitted, setSubmitted] = useState(false);

  function handleWhatsAppSubmit(e: React.FormEvent) {
    e.preventDefault();
    setSubmitted(true);
    const msg = buildBatteryFinderMessage({
      vehicleType: categoryTitle,
      make: "Customer Specified",
      model: vehicleModel || "Not specified",
      year: year || "Not specified",
    });
    const url = buildWhatsAppUrl(msg);
    if (url) {
      window.open(url, "_blank", "noopener,noreferrer");
    }
  }

  return (
    <div className="rounded-2xl bg-[#171B20] p-6 text-white md:p-8 border border-white/10">
      <div className="max-w-xl">
        <span className="text-xs font-bold uppercase tracking-[0.16em] text-[#D87943] block mb-1">
          Fast In-Store Check
        </span>
        <h3 className="text-xl font-black text-white sm:text-2xl">
          Not sure which {categoryTitle.toLowerCase()} matches your vehicle?
        </h3>
        <p className="mt-2 text-xs leading-relaxed text-slate-300 sm:text-sm">
          Send us your vehicle make, model, and year. Our technician team in Moratuwa will look up
          the exact DIN/JIS size, positive terminal position, and Amp-hour requirement.
        </p>

        <form onSubmit={handleWhatsAppSubmit} className="mt-6 space-y-4">
          <div className="grid grid-cols-1 gap-3 sm:grid-cols-2">
            <div>
              <label htmlFor="enquiry-model" className="block text-[11px] font-bold uppercase tracking-wider text-slate-300 mb-1">
                Vehicle Model
              </label>
              <input
                id="enquiry-model"
                type="text"
                value={vehicleModel}
                onChange={(e) => setVehicleModel(e.target.value)}
                placeholder="e.g. Prius, Axio, RE 205"
                required
                className="min-h-[44px] w-full rounded-md border border-white/20 bg-white/10 px-3.5 py-2 text-sm text-white placeholder:text-slate-400 focus:border-[#D87943] focus:bg-white/15 focus:outline-none"
              />
            </div>
            <div>
              <label htmlFor="enquiry-year" className="block text-[11px] font-bold uppercase tracking-wider text-slate-300 mb-1">
                Year / Fuel Type
              </label>
              <input
                id="enquiry-year"
                type="text"
                value={year}
                onChange={(e) => setYear(e.target.value)}
                placeholder="e.g. 2017 Petrol / Hybrid"
                required
                className="min-h-[44px] w-full rounded-md border border-white/20 bg-white/10 px-3.5 py-2 text-sm text-white placeholder:text-slate-400 focus:border-[#D87943] focus:bg-white/15 focus:outline-none"
              />
            </div>
          </div>

          <div className="flex flex-wrap items-center gap-3 pt-1">
            <button
              type="submit"
              className="inline-flex min-h-[44px] items-center gap-2 rounded-md bg-[#15803D] px-5 py-2.5 text-xs font-bold uppercase tracking-wider text-white shadow-sm hover:bg-[#166534] transition-colors"
            >
              <MessageCircle className="h-4 w-4" />
              <span>Ask on WhatsApp</span>
            </button>

            {siteConfig.phone ? (
              <a
                href={`tel:${siteConfig.phone}`}
                className="inline-flex min-h-[44px] items-center gap-2 rounded-md bg-white/10 px-4 py-2.5 text-xs font-bold uppercase tracking-wider text-white hover:bg-white/20 transition-colors"
              >
                <Phone className="h-3.5 w-3.5" />
                <span>Call Store</span>
              </a>
            ) : null}
          </div>

          {submitted && (
            <div className="flex items-center gap-2 rounded bg-emerald-950/60 p-2.5 text-xs text-emerald-300 border border-emerald-800">
              <CheckCircle2 className="h-4 w-4 text-[#25D366] shrink-0" />
              <span>Opening WhatsApp with your vehicle details...</span>
            </div>
          )}
        </form>
      </div>
    </div>
  );
}
