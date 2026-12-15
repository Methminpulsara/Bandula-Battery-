import type { Metadata } from "next";
import BandulaBrandsPage from "@/components/brands/bandula-brands-page";
import { buildPageMetadata } from "@/lib/seo";

export const metadata: Metadata = buildPageMetadata({
  title: "විශ්වාසනීය බැටරි වෙළඳ නාම – Amaron, Exide, Panasonic, Yuasa, Global, Superject & OD",
  description:
    "මොරටුව බන්දුල බැටරි සේල්ස් ඇන්ඩ් සර්විස් වෙතින් Amaron, Exide, Panasonic, Yuasa, Global AGM, Superject සහ OD Gel Battery වෙළඳ නාම පරීක්ෂා කර ලබාගන්න.",
  path: "/si/brands",
  locale: "si",
  siPath: "/si/brands",
  enPath: "/brands",
});

export default function SinhalaBrandsPage() {
  return <BandulaBrandsPage lang="si" />;
}
