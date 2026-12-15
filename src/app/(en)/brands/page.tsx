import type { Metadata } from "next";
import BandulaBrandsPage from "@/components/brands/bandula-brands-page";
import { buildPageMetadata } from "@/lib/seo";
import { buildCollectionPageSchema } from "@/lib/schema";

export const metadata: Metadata = buildPageMetadata({
  title: "Trusted Battery Brands – Amaron, Exide, Panasonic, Yuasa, Global, Superject & OD",
  description:
    "Bandula Battery Sales And Service supplies automotive and motorcycle battery brands including Amaron, Exide, Panasonic, Yuasa, Global AGM, Superject, and OD Gel Battery.",
  path: "/brands",
  siPath: "/si/brands",
  enPath: "/brands",
  keywords: [
    "Amaron battery Sri Lanka",
    "Exide battery Moratuwa",
    "Panasonic hybrid battery Sri Lanka",
    "Yuasa battery Sri Lanka",
    "Global AGM car battery",
    "OD Gel motorcycle battery Sri Lanka",
  ],
});

export default function BrandsPage() {
  const collectionSchema = buildCollectionPageSchema({
    name: "Trusted Automotive Battery Brands — Bandula Battery Sales And Service",
    description:
      "Automotive and motorcycle battery brands available at Bandula Battery Sales And Service in Moratuwa and Chandula Battery Sales & Service in Mount Lavinia.",
    path: "/brands",
  });

  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(collectionSchema) }}
      />
      <BandulaBrandsPage lang="en" />
    </>
  );
}
