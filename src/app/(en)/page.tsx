import type { Metadata } from "next";
import BandulaHome from "@/components/home/bandula-home";
import { buildPageMetadata } from "@/lib/seo";
import { buildFaqSchema } from "@/lib/schema";
import { getHomeFaqs } from "@/data/faqs";

export const metadata: Metadata = buildPageMetadata({
  title: "Battery Repair & Charging Specialists | Bandula Battery Moratuwa & Mount Lavinia",
  description:
    "Professional battery repair, battery charging, battery testing, and replacement at Bandula Battery Sales & Service (Moratuwa) and Chandula Battery (Mount Lavinia).",
  path: "/",
  locale: "en",
  enPath: "/",
  siPath: "/si",
  image: "/images/bandula/moratuwa-storefront.jpg",
  imageAlt: "Bandula Battery Sales & Service — Moratuwa Main Branch",
});

export default function HomePage() {
  const faqSchema = buildFaqSchema(getHomeFaqs("en"));

  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(faqSchema) }}
      />
      <BandulaHome lang="en" />
    </>
  );
}
