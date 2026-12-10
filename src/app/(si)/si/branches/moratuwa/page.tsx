import type { Metadata } from "next";
import MoratuwaBranchPage, { getMoratuwaFaqs } from "@/components/branches/moratuwa-branch-page";
import { buildPageMetadata } from "@/lib/seo";
import { buildFaqSchema } from "@/lib/schema";

export const metadata: Metadata = buildPageMetadata({
  title: "මොරටුව බැටරි අලුත්වැඩියා සහ චාජ් කිරීම | බන්දුල බැටරි",
  description:
    "නො. 05, පැරණි ගාලු පාර, මොරටුව 10400 ලිපිනයේ පිහිටි බන්දුල බැටරි ප්‍රධාන ශාඛාව වෙතින් බැටරි අලුත්වැඩියා සහ චාජ් කිරීමේ සේවා.",
  path: "/si/branches/moratuwa",
  locale: "si",
  enPath: "/branches/moratuwa",
  siPath: "/si/branches/moratuwa",
  image: "/images/bandula/moratuwa-storefront.jpg",
});

export default function SiMoratuwaBranchRoute() {
  const faqSchema = buildFaqSchema(getMoratuwaFaqs("si"));
  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(faqSchema) }}
      />
      <MoratuwaBranchPage lang="si" />
    </>
  );
}
