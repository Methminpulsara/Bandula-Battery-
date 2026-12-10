import type { Metadata } from "next";
import Link from "next/link";
import { ArrowRight } from "lucide-react";
import Container from "@/components/shared/container";
import PageHero from "@/components/shared/page-hero";
import AboutIntro from "@/components/about/about-intro";
import CompanyValues from "@/components/about/company-values";
import { businessConfig } from "@/config/business";
import { buildPageMetadata } from "@/lib/seo";

export const metadata: Metadata = buildPageMetadata({
  title: "About Bandula Battery – Battery & Auto Parts Specialists | Moratuwa",
  description:
    "Learn about Bandula Battery, our commitment to genuine battery warranties, accurate terminal fitments, and honest diagnostics in Moratuwa, Sri Lanka.",
  path: "/about",
  siPath: "/si/about",
  enPath: "/about",
  keywords: [
    "About Bandula Battery",
    "Battery specialist Moratuwa",
    "Battery Shop Moratuwa",
    "Car battery shop Piliyandala Road",
    "Automotive diagnostics Sri Lanka",
  ],
});

export default function AboutPage() {
  return (
    <>
      <PageHero
        eyebrow="Our Story &amp; Values"
        title="About Bandula Battery Moratuwa"
        description="A specialized automotive battery and replacement parts supplier dedicated to saving drivers from preventable starting failures with honest diagnostics and manufacturer warranties."
        breadcrumbs={[{ label: "About", href: "/about" }]}
        highlights={[
          { label: "Location", value: "Moratuwa, Sri Lanka" },
          { label: "Focus", value: "Batteries & Auto Parts" },
          { label: "Stock Guarantee", value: "100% Genuine" },
          { label: "Diagnostics", value: "Free Conductance Check" },
        ]}
      />

      <section className="bg-white py-14 sm:py-16 md:py-20 border-b border-slate-200">
        <Container>
          <AboutIntro />
          <CompanyValues />
        </Container>
      </section>

      {/* Visit Us CTA Banner */}
      <section className="bg-[#171B20] py-14 text-white">
        <Container>
          <div className="flex flex-col gap-6 md:flex-row md:items-center md:justify-between max-w-4xl mx-auto">
            <div>
              <span className="text-xs font-bold uppercase tracking-wider text-[#D87943] block mb-1">
                Roadside Assistance &amp; In-Store Diagnostics
              </span>
              <h3 className="text-2xl font-black text-white">
                Visit our shop at {businessConfig.address.compact}
              </h3>
              <p className="mt-1 text-xs text-slate-300 sm:text-sm">
                {businessConfig.address.landmark}. Open {businessConfig.hours.shopDisplay} ({businessConfig.hours.emergencyService}). Call or WhatsApp {businessConfig.contact.phoneDisplay}.
              </p>
            </div>

            <div className="flex flex-wrap gap-3 shrink-0">
              <Link
                href="/contact"
                className="inline-flex items-center gap-2 rounded-md bg-[#105452] px-5 py-2.5 text-xs font-bold uppercase tracking-wider text-white hover:bg-[#0B3D3B] transition-colors"
              >
                <span>Get Directions &amp; Contact</span>
                <ArrowRight className="h-4 w-4" />
              </Link>
            </div>
          </div>
        </Container>
      </section>
    </>
  );
}
