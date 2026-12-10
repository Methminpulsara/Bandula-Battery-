import type { BatteryCategory } from "@/types";

export const batteryCategories: BatteryCategory[] = [
  {
    id: "car-batteries",
    slug: "car-batteries",
    title: "Car & Hybrid Batteries",
    shortTitle: "CAR / HYBRID",
    badge: "Most Requested",
    tagline: "High-cranking sealed maintenance-free, hybrid auxiliary & AGM power for Japanese, European & local passenger cars.",
    description:
      "Reliable starting and auxiliary power engineered for daily commuting, hybrid vehicles, frequent stop-and-go traffic, and air-conditioned tropical driving in Sri Lanka.",
    longDescription:
      "Automotive starter and hybrid auxiliary batteries operate under demanding conditions in Sri Lanka, where high ambient temperatures, traffic congestion, and modern in-cabin electronics accelerate electrolyte degradation. At Bandula Battery, we supply batteries for passenger cars and hybrid vehicles—including Exide, Panasonic, Yuasa, Global AGM, and Amaron—with accurate terminal and tray fitment checks.",
    voltage: "12V",
    ahRange: "35Ah – 100Ah",
    technology: [
      "Silver Calcium Alloy",
      "Sealed Maintenance-Free (SMF)",
      "Absorbent Glass Mat (AGM) for Start-Stop",
      "Enhanced Flooded Battery (EFB)",
    ],
    warrantyRange: "24 – 60 Months (Brand & Model Specific)",
    commonApplications: [
      "Japanese Kei cars (Alto, WagonR, Mira)",
      "Hybrid & conventional sedans (Prius, Aqua, Axio, Grace, Corolla, Civic)",
      "Crossover SUVs (Vezel, CH-R, CR-V, X-Trail, Raize)",
      "European vehicles with AGM requirement (BMW, Mercedes-Benz, Audi)",
    ],
    selectionTips: [
      "Verify DIN vs. JIS casing specification to ensure exact battery tray fitment.",
      "Check terminal polarity (Left vs. Right positive post) before purchasing.",
      "Hybrid auxiliary 12V batteries require specific venting ports and AGM chemistry.",
      "Do not downsize Amp-hour (Ah) rating below factory recommendation.",
    ],
    maintenanceAdvice: [
      "Keep battery terminals clean, tightened, and lightly coated with petroleum jelly.",
      "Have your vehicle's alternator charging voltage tested periodically (ideal: 13.8V – 14.4V).",
      "Avoid running high-drain audio systems or dashcams with the engine off.",
    ],
    featuredModelsCount: 8,
  },
  {
    id: "three-wheeler-batteries",
    slug: "three-wheeler-batteries",
    title: "Three-Wheeler Batteries",
    shortTitle: "3W",
    badge: "Heavy Duty Commercial",
    tagline: "Vibration-proof, quick-recharge starting power for Bajaj, TVS, and Piaggio passenger & cargo three-wheelers.",
    description:
      "Engineered specifically for the intense vibration and relentless start-stop duty cycles of Sri Lankan three-wheelers.",
    longDescription:
      "Three-wheeler tuk-tuks operate under extreme mechanical vibration and frequent passenger stop-and-start cycles. Ordinary motorcycle batteries quickly succumb to internal plate shedding and premature cell shorts. Bandula Battery provides genuine, heavy-duty three-wheeler batteries featuring reinforced polypropylene containers, pasted-plate technologies, and quick-recharge capability to keep commercial operators working without downtime.",
    voltage: "12V",
    ahRange: "26Ah – 35Ah",
    technology: [
      "Vibration-Resistant Heavy Cast Grid",
      "Porous Polyethylene Separators",
      "Factory-Charged Electrolyte Retention",
    ],
    warrantyRange: "12 – 24 Months Manufacturer Warranty",
    commonApplications: [
      "Bajaj RE 2-Stroke & 4-Stroke (Petrol, LPG)",
      "Bajaj Maxima Commercial Cargo",
      "TVS King Passenger & Cargo",
      "Piaggio Ape Diesel & Petrol Three-Wheelers",
    ],
    selectionTips: [
      "Always verify bracket clamp tightness to prevent vibration-induced internal plate fracture.",
      "Confirm cable lug thickness and clean copper grounding straps for easy morning kick/electric start.",
      "Check charging relay output; overcharging three-wheeler batteries will boil off electrolyte rapidly.",
    ],
    maintenanceAdvice: [
      "Inspect battery terminal nuts once a week to ensure vibration has not loosened connections.",
      "Ensure the rubber seating cushion inside the battery tray remains intact.",
      "Visit Bandula Battery for a free 2-minute load test whenever you notice slow morning cranking.",
    ],
    featuredModelsCount: 2,
  },
  {
    id: "motorcycle-batteries",
    slug: "motorcycle-batteries",
    title: "Motorcycle & Scooter Batteries",
    shortTitle: "MOTORCYCLE",
    badge: "Two-Wheelers",
    tagline: "Sealed gel and Super MF motorcycle batteries for Honda, Yamaha, Kawasaki, Suzuki and more — made in Thailand.",
    description:
      "Genuine OD Gel Battery motorcycle and scooter batteries stocked at Bandula Battery. Super MF sealed lead-acid technology, vibration-resistant, and factory-charged ready to fit.",
    longDescription:
      "OD Gel Battery is a registered Thai motorcycle battery brand certified to ISO 9001 and ISO 14001 standards. Their Super MF (Maintenance-Free) sealed gel batteries use Japan-standard grid technology and are made in Thailand (www.odbattery.com). Bandula Battery stocks multiple OD models including YTZ10, YT12L-BS, and YTX20L-BS to cover a wide range of motorcycles and scooters. Contact us with your existing battery code or vehicle model for exact fitment confirmation.",
    voltage: "12V",
    ahRange: "10Ah – 18.9Ah",
    technology: [
      "Gel Sealed Lead-Acid (Super MF)",
      "Japan-Standard Grid Technology",
      "Factory-Activated, Ready to Fit",
      "Vibration-Resistant Design",
    ],
    warrantyRange: "Manufacturer Warranty — Confirm in-store",
    commonApplications: [
      "Honda motorcycles (Magna, CB series, sport bikes)",
      "Kawasaki Ninja ZX-10R, ZX1000-C series",
      "Yamaha Dragstar, XJ750, FZX750, FZ6, YZF-R6",
      "Suzuki motorcycles and scooters",
      "Triumph Bonneville, T100, SE, F1, Thruxton",
      "Ducati Monster 400, 600, 620, 696, 750, 795 series",
    ],
    selectionTips: [
      "Always match the battery model code (e.g., YTZ10, YTX20L-BS) to your existing battery label.",
      "Verify terminal polarity (positive left or right) on your motorcycle before purchasing.",
      "Gel batteries must not be opened or refilled — they are permanently sealed.",
      "Bring your existing battery or model code to our Moratuwa shop for instant fitment check.",
    ],
    maintenanceAdvice: [
      "Sealed gel batteries require no water top-up — do not puncture or open the casing.",
      "Charge using a smart motorcycle charger; standard car chargers can overcharge small cells.",
      "If storing a motorcycle for extended periods, connect a trickle charger to prevent sulfation.",
    ],
    featuredModelsCount: 3,
  },
];
