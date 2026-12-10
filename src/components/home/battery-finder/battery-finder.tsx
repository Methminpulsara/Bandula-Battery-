"use client";

import { useMemo, useState } from "react";
import { Phone, MessageCircle, RotateCcw, AlertCircle } from "lucide-react";
import Container from "@/components/shared/container";
import SectionHeading from "@/components/shared/section-heading";
import BatteryResultCard from "@/components/batteries/battery-result-card";
import { batteries } from "@/data/batteries";
import { vehicleFitments } from "@/data/vehicle-fitments";
import { buildWhatsAppUrl } from "@/lib/whatsapp";
import { siteConfig } from "@/config/site";

export default function BatteryFinder() {
  const [vehicleType, setVehicleType] = useState<string>("");
  const [make, setMake] = useState<string>("");
  const [model, setModel] = useState<string>("");
  const [year, setYear] = useState<string>("");
  const [engine, setEngine] = useState<string>("");
  const [batteryBrandFilter, setBatteryBrandFilter] = useState<string>("all");
  const [unlistedSelected, setUnlistedSelected] = useState<boolean>(false);

  // Step 1: Vehicle Types from verified fitment records
  const vehicleTypes = useMemo(
    () => Array.from(new Set(vehicleFitments.map((f) => f.vehicleType))),
    []
  );

  // Step 2: Vehicle Makes dependent on Vehicle Type
  const makes = useMemo(() => {
    if (!vehicleType) return [];
    return Array.from(
      new Set(
        vehicleFitments
          .filter((f) => f.vehicleType === vehicleType)
          .map((f) => f.make)
      )
    );
  }, [vehicleType]);

  // Step 3: Vehicle Models dependent on Type + Make
  const models = useMemo(() => {
    if (!vehicleType || !make) return [];
    return Array.from(
      new Set(
        vehicleFitments
          .filter((f) => f.vehicleType === vehicleType && f.make === make)
          .map((f) => f.model)
      )
    );
  }, [vehicleType, make]);

  // Step 4: Years dependent on Type + Make + Model
  const years = useMemo(() => {
    if (!vehicleType || !make || !model) return [];
    return Array.from(
      new Set(
        vehicleFitments
          .filter(
            (f) =>
              f.vehicleType === vehicleType &&
              f.make === make &&
              f.model === model
          )
          .map((f) => f.year)
      )
    );
  }, [vehicleType, make, model]);

  // Step 5: Engines dependent on Type + Make + Model + Year
  const engines = useMemo(() => {
    if (!vehicleType || !make || !model || !year) return [];
    return Array.from(
      new Set(
        vehicleFitments
          .filter(
            (f) =>
              f.vehicleType === vehicleType &&
              f.make === make &&
              f.model === model &&
              f.year === year
          )
          .map((f) => f.engine)
      )
    );
  }, [vehicleType, make, model, year]);

  const allStepsSelected = Boolean(
    vehicleType && make && model && year && engine && !unlistedSelected
  );

  const matchedFitment = useMemo(() => {
    if (!allStepsSelected) return null;
    return (
      vehicleFitments.find(
        (f) =>
          f.vehicleType === vehicleType &&
          f.make === make &&
          f.model === model &&
          f.year === year &&
          f.engine === engine
      ) || null
    );
  }, [allStepsSelected, vehicleType, make, model, year, engine]);

  const matchedBatteries = useMemo(() => {
    if (!matchedFitment) return [];
    const idSet = new Set(matchedFitment.matchedBatteryIds);
    return batteries.filter((b) => idSet.has(b.id));
  }, [matchedFitment]);

  const matchedBatteryBrands = useMemo(
    () => Array.from(new Set(matchedBatteries.map((b) => b.brand))),
    [matchedBatteries]
  );

  const displayedBatteries = useMemo(() => {
    if (batteryBrandFilter === "all") return matchedBatteries;
    return matchedBatteries.filter((b) => b.brand === batteryBrandFilter);
  }, [matchedBatteries, batteryBrandFilter]);

  function handleVehicleTypeChange(value: string) {
    setUnlistedSelected(false);
    setVehicleType(value);
    setMake("");
    setModel("");
    setYear("");
    setEngine("");
    setBatteryBrandFilter("all");
  }

  function handleMakeChange(value: string) {
    setUnlistedSelected(false);
    setMake(value);
    setModel("");
    setYear("");
    setEngine("");
    setBatteryBrandFilter("all");
  }

  function handleModelChange(value: string) {
    setUnlistedSelected(false);
    setModel(value);
    setYear("");
    setEngine("");
    setBatteryBrandFilter("all");
  }

  function handleYearChange(value: string) {
    setUnlistedSelected(false);
    setYear(value);
    setEngine("");
    setBatteryBrandFilter("all");
  }

  function handleEngineChange(value: string) {
    setUnlistedSelected(false);
    setEngine(value);
    setBatteryBrandFilter("all");
  }

  function handleReset() {
    setVehicleType("");
    setMake("");
    setModel("");
    setYear("");
    setEngine("");
    setBatteryBrandFilter("all");
    setUnlistedSelected(false);
  }

  const vehicleSummary = allStepsSelected
    ? `${vehicleType} — ${make} ${model} (${year}, ${engine})`
    : "";

  const noMatchWhatsapp = buildWhatsAppUrl(
    vehicleSummary
      ? `Hello Bandula Battery, I need help finding a compatible battery for ${vehicleSummary}.`
      : "Hello Bandula Battery, my vehicle is not listed in the Battery Finder. Could you help me find the right battery?"
  );

  return (
    <section
      id="battery-finder"
      className="scroll-mt-20 sm:scroll-mt-28 bg-[#F4F1EA] py-12 sm:py-16 border-b border-slate-200"
      aria-label="Vehicle Battery Finder"
    >
      <Container>
        <SectionHeading
          label="Battery Finder"
          title="Find a Verified Battery for Your Vehicle"
          description="Select your vehicle type, brand, model, year, and engine specification step by step to view matching batteries."
        />

        {/* 5-Step Dependent Selection Panel */}
        <div className="rounded-xl bg-white p-5 sm:p-6 shadow-2xs border border-slate-200">
          <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-5">
            {/* Step 1: Vehicle Type */}
            <div>
              <label
                htmlFor="finder-vehicle-type"
                className="block text-xs font-bold uppercase tracking-wider text-slate-700 mb-1.5"
              >
                1. Vehicle Type
              </label>
              <select
                id="finder-vehicle-type"
                value={vehicleType}
                onChange={(e) => handleVehicleTypeChange(e.target.value)}
                className="w-full rounded-md border border-slate-300 bg-slate-50 px-3 py-2.5 text-sm font-medium text-slate-900 focus:border-[#105452] focus:bg-white focus:outline-none"
              >
                <option value="">Select vehicle type</option>
                {vehicleTypes.map((t) => (
                  <option key={t} value={t}>
                    {t}
                  </option>
                ))}
              </select>
            </div>

            {/* Step 2: Vehicle Brand / Make */}
            <div>
              <label
                htmlFor="finder-make"
                className="block text-xs font-bold uppercase tracking-wider text-slate-700 mb-1.5"
              >
                2. Vehicle Brand
              </label>
              <select
                id="finder-make"
                value={make}
                disabled={!vehicleType}
                onChange={(e) => handleMakeChange(e.target.value)}
                className="w-full rounded-md border border-slate-300 bg-slate-50 px-3 py-2.5 text-sm font-medium text-slate-900 focus:border-[#105452] focus:bg-white focus:outline-none disabled:cursor-not-allowed disabled:opacity-50"
              >
                <option value="">
                  {vehicleType ? "Select vehicle brand" : "Choose type first"}
                </option>
                {makes.map((m) => (
                  <option key={m} value={m}>
                    {m}
                  </option>
                ))}
              </select>
            </div>

            {/* Step 3: Vehicle Model */}
            <div>
              <label
                htmlFor="finder-model"
                className="block text-xs font-bold uppercase tracking-wider text-slate-700 mb-1.5"
              >
                3. Model
              </label>
              <select
                id="finder-model"
                value={model}
                disabled={!make}
                onChange={(e) => handleModelChange(e.target.value)}
                className="w-full rounded-md border border-slate-300 bg-slate-50 px-3 py-2.5 text-sm font-medium text-slate-900 focus:border-[#105452] focus:bg-white focus:outline-none disabled:cursor-not-allowed disabled:opacity-50"
              >
                <option value="">{make ? "Select model" : "Choose brand first"}</option>
                {models.map((mod) => (
                  <option key={mod} value={mod}>
                    {mod}
                  </option>
                ))}
              </select>
            </div>

            {/* Step 4: Vehicle Year */}
            <div>
              <label
                htmlFor="finder-year"
                className="block text-xs font-bold uppercase tracking-wider text-slate-700 mb-1.5"
              >
                4. Year / Spec
              </label>
              <select
                id="finder-year"
                value={year}
                disabled={!model}
                onChange={(e) => handleYearChange(e.target.value)}
                className="w-full rounded-md border border-slate-300 bg-slate-50 px-3 py-2.5 text-sm font-medium text-slate-900 focus:border-[#105452] focus:bg-white focus:outline-none disabled:cursor-not-allowed disabled:opacity-50"
              >
                <option value="">{model ? "Select year / spec" : "Choose model first"}</option>
                {years.map((y) => (
                  <option key={y} value={y}>
                    {y}
                  </option>
                ))}
              </select>
            </div>

            {/* Step 5: Engine */}
            <div>
              <label
                htmlFor="finder-engine"
                className="block text-xs font-bold uppercase tracking-wider text-slate-700 mb-1.5"
              >
                5. Engine / System
              </label>
              <select
                id="finder-engine"
                value={engine}
                disabled={!year}
                onChange={(e) => handleEngineChange(e.target.value)}
                className="w-full rounded-md border border-slate-300 bg-slate-50 px-3 py-2.5 text-sm font-medium text-slate-900 focus:border-[#105452] focus:bg-white focus:outline-none disabled:cursor-not-allowed disabled:opacity-50"
              >
                <option value="">{year ? "Select engine / system" : "Choose year first"}</option>
                {engines.map((eng) => (
                  <option key={eng} value={eng}>
                    {eng}
                  </option>
                ))}
              </select>
            </div>
          </div>

          {/* Selection Summary & Controls */}
          <div className="mt-4 flex flex-wrap items-center justify-between gap-3 border-t border-slate-100 pt-4 text-xs">
            <div className="text-slate-600">
              {vehicleSummary ? (
                <span>
                  Selected: <strong className="text-[#171B20]">{vehicleSummary}</strong>
                </span>
              ) : (
                <span>Complete steps 1 to 5 to view verified battery matches.</span>
              )}
            </div>

            <div className="flex flex-wrap items-center gap-4">
              <button
                type="button"
                onClick={() => setUnlistedSelected(true)}
                className="font-semibold text-[#171B20] underline underline-offset-2 hover:text-[#105452]"
              >
                My vehicle is not listed
              </button>

              {(vehicleType || unlistedSelected) && (
                <button
                  type="button"
                  onClick={handleReset}
                  className="inline-flex items-center gap-1.5 font-bold text-[#105452] hover:text-[#0B3D3B] transition-colors"
                >
                  <RotateCcw className="h-3.5 w-3.5" aria-hidden="true" />
                  <span>Reset</span>
                </button>
              )}
            </div>
          </div>
        </div>

        {/* Results Area */}
        {allStepsSelected && displayedBatteries.length > 0 && (
          <div className="mt-6 space-y-4">
            {/* Optional Battery Brand filter (distinct from Vehicle Brand) */}
            {matchedBatteryBrands.length > 1 && (
              <div className="flex flex-wrap items-center gap-2">
                <span className="text-xs font-bold uppercase tracking-wider text-slate-600 mr-1">
                  Battery Brand:
                </span>
                <button
                  type="button"
                  onClick={() => setBatteryBrandFilter("all")}
                  className={`rounded-md px-3 py-1.5 text-xs font-bold transition-colors ${
                    batteryBrandFilter === "all"
                      ? "bg-[#171B20] text-white"
                      : "bg-white text-slate-700 border border-slate-200 hover:bg-slate-50"
                  }`}
                >
                  All ({matchedBatteries.length})
                </button>
                {matchedBatteryBrands.map((brand) => (
                  <button
                    key={brand}
                    type="button"
                    onClick={() => setBatteryBrandFilter(brand)}
                    className={`rounded-md px-3 py-1.5 text-xs font-bold transition-colors ${
                      batteryBrandFilter === brand
                        ? "bg-[#171B20] text-white"
                        : "bg-white text-slate-700 border border-slate-200 hover:bg-slate-50"
                    }`}
                  >
                    {brand}
                  </button>
                ))}
              </div>
            )}

            <div className="space-y-4">
              {displayedBatteries.map((battery) => (
                <BatteryResultCard
                  key={battery.id}
                  battery={battery}
                  vehicleSummary={vehicleSummary}
                  fitmentNote={matchedFitment?.fitmentNote}
                />
              ))}
            </div>
          </div>
        )}

        {/* Honest No-Match State */}
        {(unlistedSelected || (allStepsSelected && displayedBatteries.length === 0)) && (
          <div className="mt-6 rounded-xl border border-slate-200 bg-white p-6 sm:p-8 text-center">
            <div className="mx-auto flex h-10 w-10 items-center justify-center rounded-full bg-amber-50 text-amber-700 mb-3">
              <AlertCircle className="h-5 w-5" aria-hidden="true" />
            </div>
            <h3 className="text-lg font-bold text-[#171B20]">
              No verified battery match found
            </h3>
            <p className="mt-2 text-sm text-slate-600 max-w-md mx-auto">
              We do not have a verified fitment record listed for that selection yet. Contact our
              Moratuwa shop directly to confirm the right battery size, terminal layout, and
              availability for your vehicle.
            </p>
            <div className="mt-5 flex flex-wrap items-center justify-center gap-3">
              {siteConfig.phone && (
                <a
                  href={`tel:${siteConfig.phone}`}
                  className="inline-flex items-center gap-2 rounded-md bg-[#105452] px-5 py-2.5 text-xs font-bold text-white hover:bg-[#0B3D3B] transition-colors"
                >
                  <Phone className="h-4 w-4" aria-hidden="true" />
                  <span>Call Shop ({siteConfig.displayPhone})</span>
                </a>
              )}
              {noMatchWhatsapp && (
                <a
                  href={noMatchWhatsapp}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2 rounded-md bg-[#15803D] px-5 py-2.5 text-xs font-bold text-white hover:bg-[#166534] transition-colors"
                >
                  <MessageCircle className="h-4 w-4" aria-hidden="true" />
                  <span>WhatsApp Shop</span>
                </a>
              )}
            </div>
          </div>
        )}
      </Container>
    </section>
  );
}
