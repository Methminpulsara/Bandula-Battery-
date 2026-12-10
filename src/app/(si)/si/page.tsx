import type { Metadata } from "next";
import BandulaHome from "@/components/home/bandula-home";
import { buildPageMetadata } from "@/lib/seo";
import { buildFaqSchema } from "@/lib/schema";
import { getHomeFaqs } from "@/data/faqs";

export const metadata: Metadata = buildPageMetadata({
  title: "බැටරි අලුත්වැඩියා සහ චාජ් කිරීම | බන්දුල බැටරි මොරටුව සහ ගල්කිස්ස",
  description:
    "මොරටුව බන්දුල බැටරි සේල්ස් ඇන්ඩ් සර්විස් සහ ගල්කිස්ස චන්දුල බැටරි ශාඛාව වෙතින් වෘත්තීය බැටරි අලුත්වැඩියා, චාජ් කිරීම, පරීක්ෂාව සහ වාහන බැටරි සේවා.",
  path: "/si",
  locale: "si",
  enPath: "/",
  siPath: "/si",
  image: "/images/bandula/moratuwa-storefront.jpg",
  imageAlt: "බන්දුල බැටරි සේල්ස් ඇන්ඩ් සර්විස් — මොරටුව ප්‍රධාන ශාඛාව",
});

export default function SiHomePage() {
  const faqSchema = buildFaqSchema(getHomeFaqs("si"));

  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(faqSchema) }}
      />
      <BandulaHome lang="si" />
    </>
  );
}
