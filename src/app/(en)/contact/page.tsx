import type { Metadata } from "next";
import BandulaContactPage from "@/components/contact/bandula-contact-page";
import { buildPageMetadata } from "@/lib/seo";

export const metadata: Metadata = buildPageMetadata({
  title: "Contact Us — Moratuwa & Mount Lavinia Branches | Bandula Battery",
  description:
    "Contact Bandula Battery Sales & Service in Moratuwa (011-2641053, 077-2538789, 077-7438888) or Chandula Battery in Mount Lavinia (011-4374432).",
  path: "/contact",
  locale: "en",
  enPath: "/contact",
  siPath: "/si/contact",
});

export default function EnContactPage() {
  return <BandulaContactPage lang="en" />;
}
