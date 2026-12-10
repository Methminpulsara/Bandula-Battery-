import type { Metadata } from "next";
import MountLaviniaBranchPage, { getMountLaviniaFaqs } from "@/components/branches/mount-lavinia-branch-page";
import { buildPageMetadata } from "@/lib/seo";
import { buildFaqSchema } from "@/lib/schema";

export const metadata: Metadata = buildPageMetadata({
  title: "ගල්කිස්ස බැටරි අලුත්වැඩියා සහ චාජ් කිරීම | චන්දුල බැටරි",
  description:
    "බන්දුල බැටරි සේල්ස් ඇන්ඩ් සර්විස් හි ගල්කිස්ස අනුබද්ධ ශාඛාව වන චන්දුල බැටරි (නො. 227, ටෙම්ප්ලර්ස් පාර, ගල්කිස්ස). දුරකථන: 011-4374432.",
  path: "/si/branches/mount-lavinia",
  locale: "si",
  enPath: "/branches/mount-lavinia",
  siPath: "/si/branches/mount-lavinia",
});

export default function SiMountLaviniaBranchRoute() {
  const faqSchema = buildFaqSchema(getMountLaviniaFaqs("si"));
  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(faqSchema) }}
      />
      <MountLaviniaBranchPage lang="si" />
    </>
  );
}
