import type { Metadata } from "next";
import MountLaviniaBranchPage, { getMountLaviniaFaqs } from "@/components/branches/mount-lavinia-branch-page";
import { buildPageMetadata } from "@/lib/seo";
import { buildFaqSchema } from "@/lib/schema";

export const metadata: Metadata = buildPageMetadata({
  title: "Battery Repair & Charging in Mount Lavinia | Chandula Battery",
  description:
    "Chandula Battery — the Mount Lavinia sub-branch of Bandula Battery Sales & Service at No. 227, Templers Road, Mount Lavinia. Call 011-4374432.",
  path: "/branches/mount-lavinia",
  locale: "en",
  enPath: "/branches/mount-lavinia",
  siPath: "/si/branches/mount-lavinia",
});

export default function EnMountLaviniaBranchRoute() {
  const faqSchema = buildFaqSchema(getMountLaviniaFaqs("en"));
  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(faqSchema) }}
      />
      <MountLaviniaBranchPage lang="en" />
    </>
  );
}
