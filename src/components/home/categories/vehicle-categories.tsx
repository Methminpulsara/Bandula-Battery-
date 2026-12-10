import Link from "next/link";
import {
  ArrowRight,
  CarFront,
  BatteryCharging,
  Bike,
  Wrench,
} from "lucide-react";
import type { LucideIcon } from "lucide-react";

import Container from "@/components/shared/container";
import SectionHeading from "@/components/shared/section-heading";

interface SupplyCategoryCard {
  id: string;
  title: string;
  badge: string;
  description: string;
  href: string;
  Icon: LucideIcon;
}

const supplyCategories: SupplyCategoryCard[] = [
  {
    id: "car-batteries",
    title: "Car Batteries",
    badge: "Passenger & SUV",
    description:
      "Maintenance-free, JIS, DIN, and AGM batteries for sedans, hatchbacks, and SUVs from Exide, Yuasa, Amaron, and Global.",
    href: "/batteries/car-batteries",
    Icon: CarFront,
  },
  {
    id: "three-wheeler-batteries",
    title: "Three-Wheeler Batteries",
    badge: "Commercial",
    description:
      "Heavy-duty vibration-resistant batteries for Bajaj, TVS, and Piaggio three-wheelers. Exide and Dagenite 3WB-MF range.",
    href: "/batteries/three-wheeler-batteries",
    Icon: BatteryCharging,
  },
  {
    id: "motorcycle-batteries",
    title: "Motorcycle & Scooter Batteries",
    badge: "Two-Wheelers",
    description:
      "OD Gel Battery Super MF sealed gel batteries (YTZ10, YT12L-BS, YTX20L-BS) for motorcycles and scooters. Made in Thailand.",
    href: "/batteries/motorcycle-batteries",
    Icon: Bike,
  },
  {
    id: "automotive-accessories-parts",
    title: "Automotive Accessories & Parts",
    badge: "Spares & Covers",
    description:
      "Battery chargers, battery cables, fuses, vehicle bulbs, oils, fluids, coolants, car covers, and sun shade covers.",
    href: "/parts",
    Icon: Wrench,
  },
];

function CategoryCard({
  category,
}: {
  category: SupplyCategoryCard;
}) {
  const { Icon } = category;

  return (
    <article className="group flex h-full flex-col justify-between rounded-xl border border-slate-200 bg-white p-3 shadow-2xs transition-all hover:border-[#171B20]/40 hover:shadow-md sm:p-4 lg:p-5">
      <div>
        {/* Icon and badge */}
        <div className="mb-2 flex items-center justify-between gap-2 sm:mb-3 lg:mb-4">
          <div className="flex h-9 w-9 shrink-0 items-center justify-center rounded-lg bg-[#171B20]/5 text-[#171B20] ring-1 ring-[#171B20]/10 transition-colors group-hover:bg-[#171B20] group-hover:text-[#D87943] sm:h-10 sm:w-10 lg:h-12 lg:w-12 lg:rounded-xl">
            <Icon
              className="h-5 w-5 lg:h-6 lg:w-6"
              aria-hidden="true"
            />
          </div>

          <span className="rounded bg-slate-100 px-2 py-0.5 text-[9px] font-bold uppercase tracking-wide text-[#171B20] sm:px-2.5 sm:text-[10px]">
            {category.badge}
          </span>
        </div>

        {/* Category title */}
        <h3 className="text-sm font-bold leading-snug text-[#171B20] transition-colors group-hover:text-[#105452] sm:text-base">
          {category.title}
        </h3>

        {/* Mobile: Read more */}
        <details className="mt-1 md:hidden">
          <summary className="inline-flex min-h-7 cursor-pointer list-none items-center text-[11px] font-semibold text-[#171B20] underline decoration-[#171B20]/40 underline-offset-4 hover:text-[#105452] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#171B20]">
            Read more
          </summary>

          <p className="mt-1 text-[11px] leading-relaxed text-slate-600">
            {category.description}
          </p>
        </details>

        {/* Desktop: Full description */}
        <p className="mt-1.5 hidden text-xs leading-relaxed text-slate-600 md:block lg:text-sm">
          {category.description}
        </p>
      </div>

      {/* Browse link */}
      <div className="mt-2 border-t border-slate-100 pt-2 text-[11px] font-bold text-[#105452] sm:mt-3 sm:pt-2.5 lg:mt-4 lg:pt-3 lg:text-xs">
        <Link
          href={category.href}
          className="inline-flex min-h-7 items-center gap-1 transition-colors hover:text-[#171B20] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#171B20] focus-visible:ring-offset-2"
        >
          <span>Browse options</span>

          <ArrowRight
            className="h-3.5 w-3.5 transition-transform group-hover:translate-x-0.5"
            aria-hidden="true"
          />
        </Link>
      </div>
    </article>
  );
}

export default function VehicleCategories() {
  return (
    <section
      id="categories"
      className="scroll-mt-20 border-b border-slate-200 bg-white py-8 sm:scroll-mt-28 sm:py-12 lg:py-16"
      aria-label="Product categories"
    >
      <Container>
        {/* Section heading */}
        <div className="mb-5 flex flex-col gap-2 sm:mb-6 sm:flex-row sm:items-end sm:justify-between lg:mb-8">
          <SectionHeading
            label="What We Supply"
            title="Batteries & Parts by Category"
            description="Choose a category to view available battery specifications, compatible vehicles, and automotive accessories."
            className="mb-0 md:mb-0"
          />

          <Link
            href="/batteries"
            className="inline-flex min-h-8 shrink-0 items-center gap-1.5 text-xs font-bold uppercase tracking-wide text-[#171B20] transition-colors hover:text-[#105452]"
          >
            <span>All battery categories</span>
            <ArrowRight
              className="h-4 w-4"
              aria-hidden="true"
            />
          </Link>
        </div>

        {/* Responsive category grid */}
        <div className="grid grid-cols-1 min-[380px]:grid-cols-2 gap-2 sm:gap-3 lg:grid-cols-4 lg:gap-4">
          {supplyCategories.map((cat) => (
            <CategoryCard
              key={cat.id}
              category={cat}
            />
          ))}
        </div>
      </Container>
    </section>
  );
}