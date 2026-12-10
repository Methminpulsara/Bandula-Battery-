"use client";

import { useState } from "react";
import type { Battery } from "@/types";
import BatteryDetails from "@/components/batteries/battery-details";

interface BatteryGridProps {
  batteries: Battery[];
  showFilters?: boolean;
}

export default function BatteryGrid({
  batteries,
  showFilters = true,
}: BatteryGridProps) {
  const [selectedBrand, setSelectedBrand] = useState<string>("all");

  const brands = Array.from(new Set(batteries.map((b) => b.brand)));

  const filtered =
    selectedBrand === "all"
      ? batteries
      : batteries.filter((b) => b.brand === selectedBrand);

  return (
    <div className="space-y-6">
      {/* Brand Filter Buttons */}
      {showFilters && brands.length > 1 && (
        <div className="flex flex-wrap items-center gap-2">
          <span className="text-xs font-bold uppercase tracking-wider text-slate-500 mr-1">
            Filter by Brand:
          </span>
          <button
            type="button"
            onClick={() => setSelectedBrand("all")}
            className={`rounded-md px-3 py-1.5 text-xs font-bold uppercase tracking-wider transition-colors ${
              selectedBrand === "all"
                ? "bg-[#105452] text-white"
                : "bg-slate-100 text-slate-700 hover:bg-slate-200"
            }`}
          >
            All Brands ({batteries.length})
          </button>
          {brands.map((brand) => (
            <button
              key={brand}
              type="button"
              onClick={() => setSelectedBrand(brand)}
              className={`rounded-md px-3 py-1.5 text-xs font-bold uppercase tracking-wider transition-colors ${
                selectedBrand === brand
                  ? "bg-[#105452] text-white"
                  : "bg-slate-100 text-slate-700 hover:bg-slate-200"
              }`}
            >
              {brand} ({batteries.filter((b) => b.brand === brand).length})
            </button>
          ))}
        </div>
      )}

      {/* Grid of Battery Specs Cards */}
      <div className="space-y-6">
        {filtered.map((battery) => (
          <BatteryDetails key={battery.id} battery={battery} />
        ))}
      </div>
    </div>
  );
}
