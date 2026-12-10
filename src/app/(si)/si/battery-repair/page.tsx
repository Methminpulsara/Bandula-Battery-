import type { Metadata } from "next";
import BatteryRepairPage, { getBatteryRepairFaqs } from "@/components/services/battery-repair-page";
import { buildPageMetadata } from "@/lib/seo";
import { buildFaqSchema } from "@/lib/schema";

export const metadata: Metadata = buildPageMetadata({
  title: "බැටරි අලුත්වැඩියාව මොරටුව සහ ගල්කිස්ස | බන්දුල බැටරි",
  description:
    "මොරටුව බන්දුල බැටරි සහ ගල්කිස්ස චන්දුල බැටරි ශාඛාවේදී බැටරි පරීක්ෂාව සහ සුදුසු බැටරි සඳහා අලුත්වැඩියා සේවා.",
  path: "/si/battery-repair",
  locale: "si",
  enPath: "/battery-repair",
  siPath: "/si/battery-repair",
});

export default function SiBatteryRepairRoute() {
  const faqSchema = buildFaqSchema(getBatteryRepairFaqs("si"));
  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(faqSchema) }}
      />
      <BatteryRepairPage lang="si" />
    </>
  );
}
