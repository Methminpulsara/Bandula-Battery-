import type { Metadata } from "next";
import MoratuwaBranchPage, { getMoratuwaFaqs } from "@/components/branches/moratuwa-branch-page";
import { buildPageMetadata } from "@/lib/seo";
import { buildFaqSchema } from "@/lib/schema";

export const metadata: Metadata = buildPageMetadata({
  title: "Battery Repair & Charging in Moratuwa | Bandula Battery",
  description:
    "Visit Bandula Battery Sales & Service at No. 05, Old Galle Road, Moratuwa 10400 for battery repair, battery charging, testing, and replacement.",
  path: "/branches/moratuwa",
  locale: "en",
  enPath: "/branches/moratuwa",
  siPath: "/si/branches/moratuwa",
  image: "/images/bandula/moratuwa-storefront.jpg",
});

export default function EnMoratuwaBranchRoute() {
  const faqSchema = buildFaqSchema(getMoratuwaFaqs("en"));
  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(faqSchema) }}
      />
      <MoratuwaBranchPage lang="en" />
    </>
  );
}
