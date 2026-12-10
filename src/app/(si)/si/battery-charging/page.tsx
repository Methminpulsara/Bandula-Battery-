import type { Metadata } from "next";
import BatteryChargingPage, { getBatteryChargingFaqs } from "@/components/services/battery-charging-page";
import { buildPageMetadata } from "@/lib/seo";
import { buildFaqSchema } from "@/lib/schema";

export const metadata: Metadata = buildPageMetadata({
  title: "බැටරි චාජ් කිරීමේ සේවාව මොරටුව සහ ගල්කිස්ස | බන්දුල බැටරි",
  description:
    "මොරටුව බන්දුල බැටරි සහ ගල්කිස්ස චන්දුල බැටරි ශාඛාවේදී මෝටර් රථ, ත්‍රීරෝද රථ සහ යතුරුපැදි බැටරි චාජ් කිරීමේ සේවාව.",
  path: "/si/battery-charging",
  locale: "si",
  enPath: "/battery-charging",
  siPath: "/si/battery-charging",
});

export default function SiBatteryChargingRoute() {
  const faqSchema = buildFaqSchema(getBatteryChargingFaqs("si"));
  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(faqSchema) }}
      />
      <BatteryChargingPage lang="si" />
    </>
  );
}
