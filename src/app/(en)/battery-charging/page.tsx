import type { Metadata } from "next";
import BatteryChargingPage, { getBatteryChargingFaqs } from "@/components/services/battery-charging-page";
import { buildPageMetadata } from "@/lib/seo";
import { buildFaqSchema } from "@/lib/schema";

export const metadata: Metadata = buildPageMetadata({
  title: "Car & Vehicle Battery Charging in Moratuwa & Mount Lavinia | Bandula Battery",
  description:
    "Controlled battery charging and condition testing for cars, three-wheelers, and motorcycles at Bandula Battery (Moratuwa) and Chandula Battery (Mount Lavinia).",
  path: "/battery-charging",
  locale: "en",
  enPath: "/battery-charging",
  siPath: "/si/battery-charging",
});

export default function EnBatteryChargingRoute() {
  const faqSchema = buildFaqSchema(getBatteryChargingFaqs("en"));
  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(faqSchema) }}
      />
      <BatteryChargingPage lang="en" />
    </>
  );
}
