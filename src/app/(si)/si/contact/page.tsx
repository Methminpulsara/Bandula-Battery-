import type { Metadata } from "next";
import BandulaContactPage from "@/components/contact/bandula-contact-page";
import { buildPageMetadata } from "@/lib/seo";

export const metadata: Metadata = buildPageMetadata({
  title: "සම්බන්ධ වන්න — මොරටුව සහ ගල්කිස්ස ශාඛා | බන්දුල බැටරි",
  description:
    "මොරටුව බන්දුල බැටරි (011-2641053, 077-2538789, 077-7438888) සහ ගල්කිස්ස චන්දුල බැටරි (011-4374432) ශාඛා සම්බන්ධ කර ගන්න.",
  path: "/si/contact",
  locale: "si",
  enPath: "/contact",
  siPath: "/si/contact",
});

export default function SiContactPage() {
  return <BandulaContactPage lang="si" />;
}
