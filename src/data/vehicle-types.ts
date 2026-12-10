import type { VehicleTypeGuide, VehicleCategory } from "@/types";

export const vehicleCategoriesHome: VehicleCategory[] = [
  {
    id: "car",
    slug: "car-batteries",
    title: "Car & Hybrid Batteries",
    shortTitle: "CAR / HYBRID",
    badge: "Passenger & Hybrid",
    description: "Batteries for passenger cars and hybrid vehicles, including Exide, Panasonic, Yuasa, Global AGM & Amaron.",
    typicalApplications: ["Sedans", "Hatchbacks", "Hybrids", "Kei Cars"],
    icon: "Car",
  },
  {
    id: "three-wheeler",
    slug: "three-wheeler-batteries",
    title: "Three-Wheeler Batteries",
    shortTitle: "3W",
    badge: "Tuk-Tuk",
    description: "Vibration-resistant starting batteries for Bajaj, TVS & Piaggio three-wheelers.",
    typicalApplications: ["Bajaj RE", "TVS King", "Piaggio Ape"],
    icon: "Zap",
  },
  {
    id: "motorcycle",
    slug: "motorcycle-batteries",
    title: "Motorcycle Batteries",
    shortTitle: "MOTO",
    badge: "Two-Wheelers",
    description: "OD Gel Battery Super MF sealed gel batteries for motorcycles and scooters. Use our Battery Finder or message us on WhatsApp to confirm fitment.",
    typicalApplications: ["Motorcycles", "Scooters"],
    icon: "Bike",
  },
  {
    id: "parts",
    slug: "parts",
    title: "Accessories, Parts & Covers",
    shortTitle: "PARTS",
    badge: "Spares & Protection",
    description: "Battery chargers, cables, fuses, bulbs, oils, fluids, coolants, car covers, and car sun shade covers.",
    typicalApplications: ["Chargers & Cables", "Oils & Coolants", "Car Covers"],
    icon: "Settings",
  },
];

export const vehicleTypeGuides: VehicleTypeGuide[] = [
  {
    id: "cars-and-suvs",
    slug: "cars-and-suvs",
    title: "Passenger Cars, Kei Cars & SUVs",
    headline: "Precision Battery Matching for Sri Lanka's Most Popular Family & Commercial Cars",
    summary:
      "From compact Japanese city hatchbacks (Alto, WagonR) to popular hybrid sedans (Prius, Axio, Grace) and European start-stop vehicles, choosing the exact Ah capacity and DIN/JIS casing is vital for trouble-free driving.",
    sriLankanContext:
      "Urban driving along Piliyandala Road, Moratuwa and Colombo suburbs subjects automotive starter batteries to prolonged engine bay heat and high alternator loads from full-time air conditioning. Undersized or incorrect JIS/DIN fitments cause chronic undercharging and early battery failure.",
    recommendedBatteryTypes: [
      "Sealed Maintenance-Free (SMF) 35Ah – 45Ah for Kei & compact cars",
      "Silver-Alloy 45Ah – 65Ah for 1.3L – 1.8L petrol sedans",
      "AGM / EFB 60Ah – 80Ah for Hybrid auxiliary and modern Start-Stop systems",
    ],
    popularModels: [
      "Toyota: Prius, Aqua, Axio, Premio, Allion, Vitz, Yaris, Corolla",
      "Suzuki: Alto, WagonR, Spacia, Hustler, Swift, Celerio, Every",
      "Honda: Fit, Grace, Vezel, Civic, Insight, CR-V",
      "Nissan: Leaf (12V aux), X-Trail, Sunny, Note e-Power",
      "European: BMW 3/5 Series, Mercedes-Benz C/E-Class (AGM required)",
    ],
    keyConsiderations: [
      "Always verify whether your vehicle requires JIS (Japanese Industrial Standard) or DIN (European recessed post) format.",
      "Check terminal orientation (L vs. R post) to avoid straining vehicle battery cables.",
      "Hybrid models require a specific auxiliary 12V battery with an external vent hose connection.",
    ],
    maintenanceTip:
      "Have your alternator output verified at Bandula Battery whenever you install a new battery; healthy charging systems deliver 13.8V to 14.4V with lights and air-conditioning running.",
    badge: "Passenger Vehicles",
  },
  {
    id: "three-wheelers",
    slug: "three-wheelers",
    title: "Commercial Three-Wheelers (Tuk-Tuks)",
    headline: "Vibration-Resistant Heavy-Duty Power for Daily Livelihoods",
    summary:
      "Sri Lanka's tuk-tuks clock thousands of short stops, passenger drop-offs, and potholed road miles every month. Standard automotive batteries crack internally under this stress; purpose-built 3W batteries are mandatory.",
    sriLankanContext:
      "Three-wheeler drivers depend on immediate restarting at traffic lights and passenger hails. A flat battery means lost daily wages. Bandula Battery supplies reinforced 3-wheeler batteries specifically engineered with thicker plates and vibration anchors.",
    recommendedBatteryTypes: [
      "26Ah – 32Ah Heavy-Duty Cast Grid Starter Batteries",
      "Amaron 3W Tuk-Tuk Special Series",
      "Exide Power-Safe 3W Commercial Line",
    ],
    popularModels: [
      "Bajaj RE 2-Stroke & 4-Stroke (Petrol, LPG, Diesel)",
      "Bajaj Maxima Commercial Cargo",
      "TVS King Deluxe & Duramax",
      "Piaggio Ape City & Diesel 3-Wheelers",
    ],
    keyConsiderations: [
      "Ensure the battery tie-down bracket is secured with a clean rubber base mat to absorb road shocks.",
      "Confirm cable lug tightness; loose terminals cause arcing and melting of terminal posts.",
      "Test charging voltage after replacing the stator coil or regulator rectifier.",
    ],
    maintenanceTip:
      "Inspect battery terminals weekly and wipe away dust; coat with a thin film of grease to prevent copper sulfate corrosion.",
    badge: "Commercial Transport",
  },
  {
    id: "ebikes-and-light-evs",
    slug: "ebikes-and-light-evs",
    title: "E-Bikes & Electric Scooters",
    headline: "High-Cyclic Deep Discharge Batteries for Urban Green Commuting",
    summary:
      "Unlike car batteries that deliver high bursts of starter current, e-bikes and electric delivery scooters need batteries capable of repeated deep discharge cycles without rapid range degradation.",
    sriLankanContext:
      "With rising fuel costs, electric bicycles and delivery scooters have surged in popularity throughout Moratuwa and surrounding urban centers. Bandula Battery provides genuine deep-cycle VRLA and cyclic AGM batteries matched to 36V, 48V, and 60V scooter battery packs.",
    recommendedBatteryTypes: [
      "12V 12Ah – 20Ah Deep-Cycle VRLA Gel Batteries",
      "High-Density Cyclic AGM Power Packs",
    ],
    popularModels: [
      "Volta Electric Urban Scooters",
      "Atomic Urban Commuters",
      "Ravi Electric Commuter E-Bikes",
      "Generic Chinese 48V/60V e-scooter imports",
    ],
    keyConsiderations: [
      "Never mix old and new batteries within the same series pack; always replace the entire set together.",
      "Confirm physical battery dimensions (L x W x H) in millimeters to ensure it fits the scooter under-seat or floor tray.",
      "Ensure charger cutoff voltage matches the battery manufacturer's specification.",
    ],
    maintenanceTip:
      "Charge your e-bike batteries immediately after use. Leaving lead-based deep cycle batteries in a discharged state causes irreversible plate sulfation.",
    badge: "Eco Mobility",
  },
  {
    id: "commercial-trucks-and-buses",
    slug: "commercial-trucks-and-buses",
    title: "Light Trucks, Delivery Vans & Commercial Vehicles",
    headline: "High Cold-Cranking Power & Reserve Capacity for Diesel Fleets",
    summary:
      "Heavy diesel engines with high compression ratios require massive cranking current. From Tata Ace and Dimo Batta mini-trucks to Toyota HiAce KDH vans and Isuzu Elf commercial lorries, we supply high-reserve starting power.",
    sriLankanContext:
      "Commercial delivery vehicles run tight logistics schedules across Sri Lanka. Bandula Battery supplies high-cranking commercial batteries from Exide, Yuasa, and Amaron designed for heavy duty cycles, high tropical temperatures, and long service intervals.",
    recommendedBatteryTypes: [
      "65Ah – 75Ah for HiAce, Caravan, and commercial delivery vans",
      "90Ah – 100Ah for Isuzu Elf, Mitsubishi Canter, and light commercial lorries",
      "120Ah – 150Ah+ for Ashok Leyland, Tata, and heavy bus applications",
    ],
    popularModels: [
      "Toyota: HiAce (LH113, KDH200/201), Dyna, TownAce",
      "Nissan: Caravan (E25, NV350), Vanette",
      "Isuzu: Elf NKR, NPR, Forward",
      "Mitsubishi: Canter, Rosa",
      "Tata: Ace, Dimo Batta, 407, 1613",
      "Ashok Leyland: Dost, Comet, Viking",
    ],
    keyConsiderations: [
      "Inspect battery terminal cables for internal copper oxidation, which creates voltage drops during morning diesel starts.",
      "Check starter motor draw and glow plug operation if batteries appear to drain rapidly.",
      "In 24V twin-battery setups, ensure both batteries have identical internal resistance to prevent one battery from boiling while the other undercharges.",
    ],
    maintenanceTip:
      "For unsealed commercial batteries, inspect fluid levels monthly and replenish with pure distilled water only—never tap water or acid.",
    badge: "Fleet & Logistics",
  },
];

export const vehicleMakesForFinder: Record<string, string[]> = {
  Car: [
    "Toyota",
    "Honda",
    "Nissan",
    "Suzuki",
    "Mitsubishi",
    "Mazda",
    "Hyundai",
    "Kia",
    "Perodua",
    "BMW",
    "Mercedes-Benz",
    "Audi",
    "Other",
  ],
  "Three-Wheeler": [
    "Bajaj",
    "TVS",
    "Piaggio",
    "Mahindra",
    "Other",
  ],
  "E-Bike / Scooter": [
    "Volta",
    "Atomic",
    "Ravi",
    "Tailg",
    "Yadea",
    "E-Bicycle Conversion",
    "Other",
  ],
  "Commercial / Van / Truck": [
    "Toyota (HiAce/Dyna)",
    "Nissan (Caravan)",
    "Isuzu",
    "Mitsubishi Fuso / Canter",
    "Tata / Dimo",
    "Ashok Leyland",
    "Other",
  ],
  Motorcycle: [
    "Hero",
    "Bajaj",
    "TVS",
    "Yamaha",
    "Honda",
    "Suzuki",
    "Other",
  ],
};
