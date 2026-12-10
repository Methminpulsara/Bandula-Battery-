import type { Metadata } from "next";
import Link from "next/link";
import { ArrowRight, MessageCircle, Phone } from "lucide-react";
import Container from "@/components/shared/container";
import PageHero from "@/components/shared/page-hero";
import { batteryCategories } from "@/data/battery-categories";
import { batteries } from "@/data/batteries";
import { businessConfig } from "@/config/business";
import { buildPageMetadata } from "@/lib/seo";
import { buildProductEnquiryMessage, buildWhatsAppUrl } from "@/lib/whatsapp";

export const metadata: Metadata = buildPageMetadata({
  title: "වාහන බැටරි – කාර්, හයිබ්‍රිඩ්, මෝටර් සයිකල් සහ ත්‍රීවීල් | Bandula Battery",
  description: `මොරටුව Bandula Battery වෙතින් Exide, Panasonic, Yuasa, Global AGM, Amaron, Dagenite සහ OD බැටරි ලබාගන්න. මිල ගණන් දැනගැනීමට අමතන්න: ${businessConfig.contact.phoneDisplay}.`,
  path: "/si/batteries",
  locale: "si",
  siPath: "/si/batteries",
  enPath: "/batteries",
});

export default function SinhalaBatteriesPage() {
  return (
    <>
      <PageHero
        eyebrow="වාහන බැටරි"
        title="සියලුම වාහන සඳහා නියම බැටරි"
        description={`මෝටර් රථ, හයිබ්‍රිඩ් වාහන, ත්‍රීරථ සහ යතුරුපැදි සඳහා නිල වගකීම් සහිත බැටරි ${businessConfig.address.compact} (${businessConfig.address.landmark}) වෙතින් ලබාගත හැකිය.`}
        breadcrumbs={[
          { label: "මුල් පිටුව", href: "/si" },
          { label: "බැටරි", href: "/si/batteries" },
        ]}
        highlights={[
          { label: "ස්ථානය", value: businessConfig.address.compact },
          { label: "වෙළඳ නාම", value: "Exide, Panasonic, Yuasa, Global, Amaron, Dagenite, OD" },
          { label: "විවෘත වේලාවන්", value: businessConfig.hours.shopCompact },
          { label: "දුරකථන / WhatsApp", value: businessConfig.contact.phoneDisplay },
        ]}
      />

      {/* Categories */}
      <section className="bg-[#F4F1EA] py-12 border-b border-slate-200">
        <Container>
          <h2 className="text-2xl font-black text-[#171B20] mb-6">
            වර්ගය අනුව බැටරි තෝරන්න
          </h2>
          <div className="grid grid-cols-1 gap-5 md:grid-cols-3">
            {batteryCategories.map((cat) => (
              <Link
                key={cat.id}
                href={`/si/batteries/${cat.slug}`}
                className="group rounded-xl bg-white p-6 border border-slate-200 shadow-2xs hover:border-[#105452]/40 hover:shadow-md transition-all flex flex-col justify-between"
              >
                <div>
                  <span className="inline-block rounded bg-slate-100 px-2.5 py-0.5 text-xs font-bold text-[#171B20] mb-2">
                    {cat.voltage} · {cat.ahRange}
                  </span>
                  <h3 className="text-xl font-black text-[#171B20] group-hover:text-[#105452] transition-colors">
                    {cat.title}
                  </h3>
                  <p className="mt-2 text-xs sm:text-sm text-slate-600 leading-relaxed">
                    {cat.description}
                  </p>
                </div>
                <div className="mt-4 pt-3 border-t border-slate-100 inline-flex items-center gap-1.5 text-xs font-bold text-[#105452]">
                  <span>විස්තර බලන්න</span>
                  <ArrowRight className="h-3.5 w-3.5" aria-hidden="true" />
                </div>
              </Link>
            ))}
          </div>
        </Container>
      </section>

      {/* All Products */}
      <section className="bg-white py-12 sm:py-16 border-b border-slate-200">
        <Container>
          <h2 className="text-2xl font-black text-[#171B20] mb-2">
            අප සතු බැටරි මාදිලි ({batteries.length})
          </h2>
          <p className="text-xs sm:text-sm text-slate-600 mb-8">
            වත්මන් මිල ගණන් දැනගැනීමට සහ ඔබේ වාහනයට ගැළපෙන බැටරිය තහවුරු කර ගැනීමට WhatsApp හෝ දුරකථනයෙන් විමසන්න.
          </p>

          <div className="grid grid-cols-1 gap-5 md:grid-cols-2">
            {batteries.map((b) => {
              const waUrl = buildWhatsAppUrl(
                buildProductEnquiryMessage({
                  productName: b.name,
                  categoryName: b.category,
                })
              );
              return (
                <article
                  key={b.id}
                  className="rounded-xl border border-slate-200 bg-slate-50/60 p-5 flex flex-col justify-between gap-4"
                >
                  <div>
                    <div className="flex items-center justify-between gap-2 mb-1">
                      <span className="text-xs font-black uppercase text-[#105452]">
                        {b.brand} · {b.maintenanceType}
                      </span>
                      <span className="rounded bg-[#171B20] px-2 py-0.5 text-[11px] font-bold text-white">
                        {b.modelCode}
                      </span>
                    </div>
                    <h3 className="text-lg font-black text-[#171B20]">
                      <Link
                        href={`/si/batteries/products/${b.slug}`}
                        className="hover:text-[#105452] transition-colors"
                      >
                        {b.name}
                      </Link>
                    </h3>
                    <p className="mt-1.5 text-xs text-slate-600 leading-relaxed">
                      {b.shortDescription}
                    </p>
                    <div className="mt-3 flex flex-wrap gap-2 text-xs font-bold text-[#171B20]">
                      <span className="rounded bg-white px-2.5 py-1 border border-slate-200">
                        {b.voltage}
                      </span>
                      <span className="rounded bg-white px-2.5 py-1 border border-slate-200">
                        {b.capacityAh}
                      </span>
                      {b.cca && (
                        <span className="rounded bg-white px-2.5 py-1 border border-slate-200">
                          CCA {b.cca}
                        </span>
                      )}
                    </div>
                  </div>
                  <div className="flex flex-wrap gap-2.5 pt-3 border-t border-slate-200/80">
                    {waUrl && (
                      <a
                        href={waUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="inline-flex min-h-[40px] items-center gap-1.5 rounded-md bg-[#15803D] px-4 py-2 text-xs font-bold text-white hover:bg-[#166534] transition-colors"
                      >
                        <MessageCircle className="h-3.5 w-3.5" aria-hidden="true" />
                        <span>WhatsApp මිල විමසීම</span>
                      </a>
                    )}
                    <a
                      href={businessConfig.contact.telHref}
                      className="inline-flex min-h-[40px] items-center gap-1.5 rounded-md bg-[#105452] px-4 py-2 text-xs font-bold text-white hover:bg-[#0B3D3B] transition-colors"
                    >
                      <Phone className="h-3.5 w-3.5" aria-hidden="true" />
                      <span>අමතන්න</span>
                    </a>
                    <Link
                      href={`/si/batteries/products/${b.slug}`}
                      className="inline-flex min-h-[40px] items-center gap-1.5 rounded-md border border-slate-300 bg-white px-4 py-2 text-xs font-bold text-[#171B20] hover:bg-slate-100 transition-colors"
                    >
                      <span>විස්තර</span>
                      <ArrowRight className="h-3.5 w-3.5" aria-hidden="true" />
                    </Link>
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
