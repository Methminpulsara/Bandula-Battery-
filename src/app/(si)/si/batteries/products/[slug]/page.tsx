import type { Metadata } from "next";
import { notFound } from "next/navigation";
import Link from "next/link";
import Image from "next/image";
import { ArrowLeft, MessageCircle, Phone, ShieldCheck } from "lucide-react";
import Container from "@/components/shared/container";
import PageHero from "@/components/shared/page-hero";
import { batteries } from "@/data/batteries";
import { businessConfig } from "@/config/business";
import { buildPageMetadata } from "@/lib/seo";
import { buildProductSchema } from "@/lib/schema";
import { buildProductEnquiryMessage, buildWhatsAppUrl } from "@/lib/whatsapp";

interface SiProductPageProps {
  params: Promise<{ slug: string }>;
}

export async function generateStaticParams() {
  return batteries.map((b) => ({ slug: b.slug }));
}

export async function generateMetadata({
  params,
}: SiProductPageProps): Promise<Metadata> {
  const { slug } = await params;
  const battery = batteries.find((b) => b.slug === slug);

  if (!battery) {
    return buildPageMetadata({
      title: "බැටරි මාදිලිය හමු නොවීය",
      path: `/si/batteries/products/${slug}`,
      locale: "si",
    });
  }

  return buildPageMetadata({
    title: `${battery.name} – මිල විමසීම් සහ තාක්ෂණික විස්තර | Bandula Battery මොරටුව`,
    description: `${battery.shortDescription} මොරටුව Bandula Battery වෙතින් ලබාගත හැකිය. මිල දැනගැනීමට ${businessConfig.contact.phoneDisplay} අමතන්න.`,
    path: `/si/batteries/products/${battery.slug}`,
    locale: "si",
    siPath: `/si/batteries/products/${battery.slug}`,
    enPath: `/batteries/products/${battery.slug}`,
    image: battery.image,
    imageAlt: battery.imageAlt || battery.name,
  });
}

export default async function SinhalaBatteryProductPage({
  params,
}: SiProductPageProps) {
  const { slug } = await params;
  const battery = batteries.find((b) => b.slug === slug);

  if (!battery) {
    notFound();
  }

  const productSchema = buildProductSchema(battery);
  const waUrl = buildWhatsAppUrl(
    buildProductEnquiryMessage({
      productName: battery.name,
      categoryName: battery.category,
    })
  );

  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(productSchema) }}
      />

      <PageHero
        eyebrow={`${battery.brand} · ${battery.category}`}
        title={battery.name}
        description={battery.shortDescription}
        breadcrumbs={[
          { label: "මුල් පිටුව", href: "/si" },
          { label: "බැටරි", href: "/si/batteries" },
          { label: battery.modelCode, href: `/si/batteries/products/${battery.slug}` },
        ]}
        highlights={[
          { label: "Voltage", value: battery.voltage },
          { label: "Capacity", value: battery.capacityAh },
          { label: "Model Code", value: battery.modelCode },
          { label: "වගකීම", value: battery.warrantyLabel || "විමසා දැනගන්න" },
        ]}
      />

      <section className="bg-white py-12 sm:py-16 border-b border-slate-200">
        <Container>
          <div className="mb-6">
            <Link
              href={`/si/batteries/${battery.categorySlug}`}
              className="inline-flex items-center gap-1.5 text-xs font-bold uppercase tracking-wider text-[#105452] hover:text-[#105452] transition-colors"
            >
              <ArrowLeft className="h-3.5 w-3.5" aria-hidden="true" />
              <span>ආපසු {battery.category} වෙත</span>
            </Link>
          </div>

          <div className="grid grid-cols-1 gap-8 lg:grid-cols-12">
            <div className="lg:col-span-5 space-y-4">
              {battery.image && (
                <div className="relative aspect-[4/3] w-full overflow-hidden rounded-xl border border-slate-200 bg-slate-50">
                  <Image
                    src={battery.image}
                    alt={battery.imageAlt || battery.name}
                    fill
                    priority
                    sizes="(max-width: 1023px) calc(100vw - 2rem), 460px"
                    className="object-contain p-4"
                  />
                </div>
              )}
              <div className="rounded-xl bg-[#F4F1EA] p-4 border border-slate-200 text-xs text-slate-600 flex items-start gap-2.5">
                <ShieldCheck className="h-4 w-4 text-[#16834A] shrink-0 mt-0.5" aria-hidden="true" />
                <span>
                  {businessConfig.displayName}, {businessConfig.address.full} ({businessConfig.address.landmark}) වෙතින් 100% නියම බැටරි ලබාගන්න.
                </span>
              </div>
            </div>

            <div className="lg:col-span-7 space-y-6">
              <div>
                <h2 className="text-2xl font-black text-[#171B20]">
                  තාක්ෂණික විස්තර
                </h2>
                <p className="mt-2 text-sm text-slate-600">{battery.shortDescription}</p>
              </div>

              <div className="rounded-xl border border-slate-200 overflow-hidden">
                <dl className="divide-y divide-slate-100 text-sm">
                  <div className="flex justify-between px-4 py-3 bg-slate-50/60">
                    <dt className="text-slate-500">වෙළඳ නාමය (Brand)</dt>
                    <dd className="font-bold text-[#171B20]">{battery.brand}</dd>
                  </div>
                  <div className="flex justify-between px-4 py-3">
                    <dt className="text-slate-500">මාදිලි අංකය (Model)</dt>
                    <dd className="font-bold text-[#171B20]">{battery.modelCode}</dd>
                  </div>
                  <div className="flex justify-between px-4 py-3 bg-slate-50/60">
                    <dt className="text-slate-500">වෝල්ටීයතාව (Voltage)</dt>
                    <dd className="font-bold text-[#171B20]">{battery.voltage}</dd>
                  </div>
                  <div className="flex justify-between px-4 py-3">
                    <dt className="text-slate-500">ධාරිතාව (Capacity)</dt>
                    <dd className="font-bold text-[#171B20]">{battery.capacityAh}</dd>
                  </div>
                  {battery.cca && (
                    <div className="flex justify-between px-4 py-3 bg-slate-50/60">
                      <dt className="text-slate-500">CCA</dt>
                      <dd className="font-bold text-[#171B20]">{battery.cca}</dd>
                    </div>
                  )}
                  {battery.warrantyLabel && (
                    <div className="flex justify-between px-4 py-3">
                      <dt className="text-slate-500">වගකීම (Warranty)</dt>
                      <dd className="font-bold text-[#16834A]">{battery.warrantyLabel}</dd>
                    </div>
                  )}
                </dl>
              </div>

              <div className="rounded-xl bg-[#171B20] p-6 text-white space-y-4">
                <div>
                  <h3 className="text-lg font-black text-white">
                    {battery.brand} {battery.modelCode} වත්මන් මිල විමසන්න
                  </h3>
                  <p className="mt-1 text-xs text-slate-300">
                    වාහන මාදිලිය අනුව මිල ගණන් වෙනස් විය හැකිය. වත්මන් මිල සහ තොග විස්තර සඳහා WhatsApp හෝ දුරකථනයෙන් අප අමතන්න.
                  </p>
                </div>

                <div className="flex flex-wrap gap-3">
                  {waUrl && (
                    <a
                      href={waUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex min-h-[44px] items-center gap-2 rounded-md bg-[#15803D] px-5 py-2.5 text-xs sm:text-sm font-bold text-white hover:bg-[#166534] transition-colors"
                    >
                      <MessageCircle className="h-4 w-4" aria-hidden="true" />
                      <span>WhatsApp මගින් මිල විමසන්න</span>
                    </a>
                  )}
                  <a
                    href={businessConfig.contact.telHref}
                    className="inline-flex min-h-[44px] items-center gap-2 rounded-md bg-[#105452] px-5 py-2.5 text-xs sm:text-sm font-bold text-white hover:bg-[#0B3D3B] transition-colors"
                  >
                    <Phone className="h-4 w-4" aria-hidden="true" />
                    <span>අමතන්න {businessConfig.contact.phoneDisplay}</span>
                  </a>
                </div>
              </div>
            </div>
          </div>
        </Container>
      </section>
    </>
  );
}
