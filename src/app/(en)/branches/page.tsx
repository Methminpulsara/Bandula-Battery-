import type { Metadata } from "next";
import OurBranchesPage from "@/components/branches/our-branches-page";
import { buildPageMetadata } from "@/lib/seo";

export const metadata: Metadata = buildPageMetadata({
  title: "Our Branches — Moratuwa & Mount Lavinia | Bandula Battery Sales And Service",
  description:
    "Visit Bandula Battery Sales And Service (Main Location, Moratuwa) or Chandula Battery Sales & Service (Mount Lavinia Branch) for battery repair, charging, and testing.",
  path: "/branches",
  siPath: "/si/branches",
  enPath: "/branches",
  image: "/images/bandula/moratuwa-storefront.jpg",
  imageAlt: "Bandula Battery Sales And Service — Moratuwa & Mount Lavinia Branches",
});

export default function BranchesPage() {
  return <OurBranchesPage lang="en" />;
}
