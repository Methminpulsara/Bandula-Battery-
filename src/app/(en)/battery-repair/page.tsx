import type { Metadata } from "next";
import BatteryRepairPage, { getBatteryRepairFaqs } from "@/components/services/battery-repair-page";
import { buildPageMetadata } from "@/lib/seo";
import { buildFaqSchema } from "@/lib/schema";

export const metadata: Metadata = buildPageMetadata({
  title: "Battery Repair & Reconditioning in Moratuwa & Mount Lavinia | Bandula Battery",
  description:
    "Battery inspection, repair, and reconditioning where battery type and condition permit at Bandula Battery Sales & Service (Moratuwa) and Chandula Battery (Mount Lavinia).",
  path: "/battery-repair",
  locale: "en",
  enPath: "/battery-repair",
  siPath: "/si/battery-repair",
});

export default function EnBatteryRepairRoute() {
  const faqSchema = buildFaqSchema(getBatteryRepairFaqs("en"));
  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(faqSchema) }}
      />
      <BatteryRepairPage lang="en" />
    </>
  );
}
