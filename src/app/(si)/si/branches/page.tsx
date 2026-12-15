import type { Metadata } from "next";
import OurBranchesPage from "@/components/branches/our-branches-page";
import { buildPageMetadata } from "@/lib/seo";

export const metadata: Metadata = buildPageMetadata({
  title: "අපගේ ශාඛා — මොරටුව සහ ගල්කිස්ස | බන්දුල බැටරි සේල්ස් ඇන්ඩ් සර්විස්",
  description:
    "මොරටුව බන්දුල බැටරි සේල්ස් ඇන්ඩ් සර්විස් ප්‍රධාන ශාඛාව සහ ගල්කිස්ස චන්දුල බැටරි සේල්ස් ඇන්ඩ් සර්විස් ශාඛාව පිළිබඳ තොරතුරු.",
  path: "/si/branches",
  locale: "si",
  siPath: "/si/branches",
  enPath: "/branches",
  image: "/images/bandula/moratuwa-storefront.jpg",
  imageAlt: "බන්දුල බැටරි සේල්ස් ඇන්ඩ් සර්විස් — මොරටුව සහ ගල්කිස්ස ශාඛා",
});

export default function SinhalaBranchesPage() {
  return <OurBranchesPage lang="si" />;
}
