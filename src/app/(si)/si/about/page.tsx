import type { Metadata } from "next";
import BandulaAboutPage from "@/components/about/bandula-about-page";
import { buildPageMetadata } from "@/lib/seo";

export const metadata: Metadata = buildPageMetadata({
  title: "අප ගැන — 1991 සිට බැටරි සේවාව | බන්දුල බැටරි සේල්ස් ඇන්ඩ් සර්විස්",
  description:
    "1991 වසරේ මොරටුවේ ආරම්භ කළ බන්දුල බැටරි සේල්ස් ඇන්ඩ් සර්විස් සහ ගල්කිස්ස චන්දුල බැටරි සේල්ස් ඇන්ඩ් සර්විස් ශාඛාව පිළිබඳව දැනගන්න.",
  path: "/si/about",
  locale: "si",
  siPath: "/si/about",
  enPath: "/about",
  image: "/images/bandula/moratuwa-storefront.jpg",
  imageAlt: "බන්දුල බැටරි සේල්ස් ඇන්ඩ් සර්විස් — 1991 සිට මොරටුව",
});

export default function SinhalaAboutPage() {
  return <BandulaAboutPage lang="si" />;
}
