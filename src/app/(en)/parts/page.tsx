import type { Metadata } from "next";
import { Phone, MessageCircle, ShieldCheck } from "lucide-react";
import Container from "@/components/shared/container";
import PageHero from "@/components/shared/page-hero";
import SectionHeading from "@/components/shared/section-heading";
import { autoPartsCategories } from "@/data/parts";
import { businessConfig } from "@/config/business";
import { buildPartEnquiryMessage, buildWhatsAppUrl } from "@/lib/whatsapp";
import { buildPageMetadata } from "@/lib/seo";
import { buildCollectionPageSchema } from "@/lib/schema";

export const metadata: Metadata = buildPageMetadata({
  title: "Auto Accessories, Parts, Car Covers & Sun Shades – Moratuwa",
  description: `Battery chargers, battery cables, fuses, vehicle bulbs, vehicle oils, automotive fluids, coolants, car covers, and car sun shade covers at ${businessConfig.displayName}, ${businessConfig.address.full}.`,
  path: "/parts",
  siPath: "/si/parts",
  enPath: "/parts",
  keywords: [
    "Auto Parts Moratuwa",
    "Car covers Moratuwa",
    "Car sun shade covers Sri Lanka",
    "Car parts",
    "Moratuwa car parts",
    "Bandula Battery Moratuwa",
  ],
});

export default function PartsPage() {
  const collectionSchema = buildCollectionPageSchema({
    name: `Accessories, Parts & Covers — ${businessConfig.displayName}`,
    description: `Battery chargers, battery cables, fuses, vehicle bulbs, vehicle oils, automotive fluids, coolants, car covers, and car sun shade covers at ${businessConfig.address.full}.`,
    path: "/parts",
  });

  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(collectionSchema) }}
      />

      <PageHero
        eyebrow="Accessories &amp; Parts"
        title="Accessories, Parts, Car Covers &amp; Sun Shades"
        description={`${businessConfig.displayName} supplies battery chargers, battery cables, fuses, vehicle bulbs, vehicle oils, automotive fluids, coolants, car covers, and car sun shade covers at ${businessConfig.address.compact} (${businessConfig.address.landmark}).`}
        breadcrumbs={[{ label: "Auto Parts", href: "/parts" }]}
        highlights={[
          { label: "Electrical", value: "Chargers, Cables, Fuses, Bulbs" },
          { label: "Maintenance", value: "Oils, Fluids & Coolants" },
          { label: "Protection", value: "Car Covers & Sun Shades" },
          { label: "Location", value: businessConfig.address.compact },
        ]}
      />

      {/* Accessories & Parts Categories */}
      <section className="bg-[#F4F1EA] py-12 sm:py-16 border-b border-slate-200">
        <Container>
          <SectionHeading
            label="Available Categories"
            title="Accessories, Parts &amp; Vehicle Covers"
            description="Contact our Moratuwa shop directly by phone or WhatsApp to confirm availability and pricing for your vehicle."
          />

          <div className="grid grid-cols-1 gap-6 md:grid-cols-2 lg:grid-cols-3">
            {autoPartsCategories.map((cat) => {
              const whatsappMsg = buildPartEnquiryMessage({
                partCategory: cat.name,
              });
              const whatsappUrl = buildWhatsAppUrl(whatsappMsg);

              return (
                <article
                  key={cat.id}
                  id={cat.slug}
                  className="rounded-xl bg-white p-6 shadow-2xs border border-slate-200 flex flex-col justify-between"
                >
                  <div>
                    <div className="flex items-center justify-between mb-3">
                      <span className="rounded bg-slate-100 px-2.5 py-0.5 text-xs font-bold uppercase tracking-wider text-[#171B20]">
                        {cat.badge}
                      </span>
                    </div>

                    <h2 className="text-xl font-black text-[#171B20] tracking-tight">
                      {cat.name}
                    </h2>

                    <p className="mt-2.5 text-sm leading-relaxed text-slate-600">
                      {cat.shortDescription}
                    </p>

                    <div className="mt-5 rounded-lg bg-[#F4F1EA] p-3.5 text-xs text-slate-700 border border-slate-200/80">
                      <div className="flex items-start gap-2">
                        <ShieldCheck className="h-4 w-4 text-[#171B20] shrink-0 mt-0.5" aria-hidden="true" />
                        <span>{cat.enquiryTip}</span>
                      </div>
                    </div>
                  </div>

                  {/* Actions */}
                  <div className="mt-6 pt-4 border-t border-slate-100 flex flex-wrap gap-3">
                    <a
                      href={businessConfig.contact.telHref}
                      className="inline-flex min-h-[40px] items-center gap-1.5 rounded-md bg-[#105452] px-4 py-2.5 text-xs font-bold text-white shadow-xs hover:bg-[#0B3D3B] transition-colors"
                    >
                      <Phone className="h-3.5 w-3.5" aria-hidden="true" />
                      <span>Call Shop</span>
                    </a>

                    {whatsappUrl && (
                      <a
                        href={whatsappUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="inline-flex min-h-[40px] items-center gap-1.5 rounded-md bg-[#15803D] px-4 py-2.5 text-xs font-bold text-white shadow-xs hover:bg-[#166534] transition-colors"
                      >
                        <MessageCircle className="h-3.5 w-3.5" aria-hidden="true" />
                        <span>{businessConfig.pricing.whatsappCtaLabel}</span>
                      </a>
                    )}
                  </div>
                </article>
              );
            })}
          </div>
        </Container>
      </section>
    </>
  );
}
