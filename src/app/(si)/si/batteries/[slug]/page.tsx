import type { Metadata } from "next";
import { notFound } from "next/navigation";
import Link from "next/link";
import { ArrowRight, MessageCircle, Phone } from "lucide-react";
import Container from "@/components/shared/container";
import PageHero from "@/components/shared/page-hero";
import { batteryCategories } from "@/data/battery-categories";
import { batteries } from "@/data/batteries";
import { businessConfig } from "@/config/business";
import { buildPageMetadata } from "@/lib/seo";
import { buildProductEnquiryMessage, buildWhatsAppUrl } from "@/lib/whatsapp";

interface SiCategoryPageProps {
  params: Promise<{ slug: string }>;
}

export async function generateStaticParams() {
  return batteryCategories.map((cat) => ({ slug: cat.slug }));
}

export async function generateMetadata({
  params,
}: SiCategoryPageProps): Promise<Metadata> {
  const { slug } = await params;
  const category = batteryCategories.find((c) => c.slug === slug);

  if (!category) {
    return buildPageMetadata({
      title: "බැටරි වර්ගය හමු නොවීය",
      path: `/si/batteries/${slug}`,
      locale: "si",
    });
  }

  return buildPageMetadata({
    title: `${category.title} – මිල විමසීම් සහ විස්තර | Bandula Battery මොරටුව`,
    description: `${category.description} මොරටුව Bandula Battery වෙතින් නියම වගකීම් සහිතව ලබාගන්න.`,
    path: `/si/batteries/${category.slug}`,
    locale: "si",
    siPath: `/si/batteries/${category.slug}`,
    enPath: `/batteries/${category.slug}`,
  });
}

export default async function SinhalaBatteryCategoryPage({
  params,
}: SiCategoryPageProps) {
  const { slug } = await params;
  const category = batteryCategories.find((c) => c.slug === slug);

  if (!category) {
    notFound();
  }

  const matchingBatteries = batteries.filter((b) => b.categorySlug === category.slug);

  return (
    <>
      <PageHero
        eyebrow={category.badge}
        title={category.title}
        description={category.longDescription}
        breadcrumbs={[
          { label: "මුල් පිටුව", href: "/si" },
          { label: "බැටරි", href: "/si/batteries" },
          { label: category.title, href: `/si/batteries/${category.slug}` },
        ]}
        highlights={[
          { label: "Voltage", value: category.voltage },
          { label: "Capacity", value: category.ahRange },
          { label: "වගකීම", value: category.warrantyRange },
          { label: "පරීක්ෂාව", value: "නොමිලේ" },
        ]}
      />

      <section className="bg-white py-12 sm:py-16 border-b border-slate-200">
        <Container>
          <h2 className="text-2xl font-black text-[#171B20] mb-2">
            ලබාගත හැකි {category.title}
          </h2>
          <p className="text-xs sm:text-sm text-slate-600 mb-8">
            වත්මන් මිල ගණන් සහ ඔබේ වාහනයට ගැළපෙන බැටරිය තහවුරු කර ගැනීමට WhatsApp හෝ දුරකථනයෙන් අප අමතන්න.
          </p>

          <div className="grid grid-cols-1 gap-5 md:grid-cols-2">
            {matchingBatteries.map((b) => {
              const waUrl = buildWhatsAppUrl(
                buildProductEnquiryMessage({
                  productName: b.name,
                  categoryName: b.category,
                })
              );
              return (
                <article
                  key={b.id}
                  className="rounded-xl border border-slate-200 bg-slate-50/70 p-5 flex flex-col justify-between gap-4"
                >
                  <div>
                    <span className="text-xs font-black uppercase text-[#105452]">
                      {b.brand} · {b.modelCode}
                    </span>
                    <h3 className="mt-1 text-lg font-black text-[#171B20]">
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
