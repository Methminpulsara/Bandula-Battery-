import { businessConfig } from "@/config/business";

export interface NavLink {
  label: string;
  href: string;
  description?: string;
  badge?: string;
}

export const mainNavigation: NavLink[] = [
  { label: "Home", href: "/" },
  { label: "Battery Repair", href: "/battery-repair" },
  { label: "Battery Charging", href: "/battery-charging" },
  { label: "Our Branches", href: "/branches" },
  { label: "Batteries", href: "/batteries" },
  { label: "About Us", href: "/about" },
  { label: "Contact", href: "/contact" },
];

export const branchNavigation: NavLink[] = [
  {
    label: "Bandula Battery Sales And Service — Moratuwa",
    href: "/branches/moratuwa",
    description: businessConfig.branches.moratuwa.address.compact,
    badge: "Main Branch",
  },
  {
    label: "Chandula Battery Sales & Service — Mount Lavinia",
    href: "/branches/mount-lavinia",
    description: businessConfig.branches["mount-lavinia"].address.compact,
    badge: "Mount Lavinia Branch",
  },
];

export const batteryCategoryNav: NavLink[] = [
  {
    label: "Car & Hybrid Batteries",
    href: "/batteries/car-batteries",
    description: "Maintenance-free, JIS, DIN & AGM batteries for passenger cars and hybrid vehicles",
  },
  {
    label: "Three-Wheeler Batteries",
    href: "/batteries/three-wheeler-batteries",
    description: "Vibration-resistant batteries for Bajaj, TVS & Piaggio three-wheelers",
  },
  {
    label: "Motorcycle Batteries",
    href: "/batteries/motorcycle-batteries",
    description: "Sealed gel and maintenance-free batteries for motorcycles and scooters",
  },
];

export const footerServiceLinks: NavLink[] = [
  { label: "Battery Repair", href: "/battery-repair" },
  { label: "Battery Charging", href: "/battery-charging" },
  { label: "Battery Products", href: "/batteries" },
  { label: "Trusted Battery Brands", href: "/brands" },
  { label: "Vehicle Compatibility", href: "/vehicle-types" },
];

export const footerBranchLinks: NavLink[] = [
  { label: "About Us (Est. 1991)", href: "/about" },
  { label: "Moratuwa Main Branch", href: "/branches/moratuwa" },
  { label: "Chandula Battery Sales & Service", href: "/branches/mount-lavinia" },
  { label: "Contact & Directions", href: "/contact" },
  { label: "Privacy Policy", href: "/privacy-policy" },
];

export const topBarAnnouncement = {
  location: "Bandula Battery Sales And Service (Moratuwa) | Chandula Battery Sales & Service (Mount Lavinia)",
  tagline: "Battery Repair · Battery Charging · Battery Testing",
};
