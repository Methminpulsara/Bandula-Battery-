import type { Metadata } from "next";
import BandulaAboutPage from "@/components/about/bandula-about-page";
import { buildPageMetadata } from "@/lib/seo";

export const metadata: Metadata = buildPageMetadata({
  title: "About Us — Serving Drivers Since 1991 | Bandula Battery Sales And Service",
  description:
    "Established in 1991 in Moratuwa, Bandula Battery Sales And Service—together with our Mount Lavinia branch Chandula Battery Sales & Service—provides specialist battery repair, charging, and testing.",
  path: "/about",
  siPath: "/si/about",
  enPath: "/about",
  image: "/images/bandula/moratuwa-storefront.jpg",
  imageAlt: "Bandula Battery Sales And Service — Established in 1991, Moratuwa",
  keywords: [
    "Bandula Battery Sales And Service",
    "Chandula Battery Sales & Service",
    "battery repair Moratuwa since 1991",
    "battery shop Moratuwa",
    "battery charging Moratuwa",
    "battery service Mount Lavinia",
  ],
});

export default function AboutPage() {
  return <BandulaAboutPage lang="en" />;
}
