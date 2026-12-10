import type { Metadata } from "next";
import { MessageCircle, Phone } from "lucide-react";
import Container from "@/components/shared/container";
import PageHero from "@/components/shared/page-hero";
import { autoPartsCategories } from "@/data/parts";
import { businessConfig } from "@/config/business";
import { buildPageMetadata } from "@/lib/seo";
import { buildPartEnquiryMessage, buildWhatsAppUrl } from "@/lib/whatsapp";

export const metadata: Metadata = buildPageMetadata({
  title: "වාහන අමතර කොටස්, කාර් කවර් සහ උපාංග | Bandula Battery මොරටුව",
  description: `මොරටුව Bandula Battery වෙතින් බැටරි චාජර්, කේබල්, ෆියුස්, බල්බ්, ඔයිල්, කූලන්ට්, කාර් කවර් සහ සන් ෂේඩ් කවර් ලබාගන්න.`,
  path: "/si/parts",
  locale: "si",
  siPath: "/si/parts",
  enPath: "/parts",
});

export default function SinhalaPartsPage() {
  return (
    <>
      <PageHero
        eyebrow="අමතර කොටස් සහ උපාංග"
        title="වාහන අමතර කොටස්, කාර් කවර් සහ සන් ෂේඩ්"
        description={`${businessConfig.displayName} (${businessConfig.address.compact}) වෙතින් බැටරි චාජර්, කේබල්, ෆියුස්, බල්බ්, වාහන ඔයිල්, කූලන්ට්, කාර් කවර් සහ සන් ෂේඩ් කවර් ලබාගත හැකිය.`}
        breadcrumbs={[
          { label: "මුල් පිටුව", href: "/si" },
          { label: "අමතර කොටස්", href: "/si/parts" },
        ]}
        highlights={[
          { label: "විදුලි උපාංග", value: "චාජර්, කේබල්, ෆියුස්, බල්බ්" },
          { label: "නඩත්තු", value: "ඔයිල් සහ කූලන්ට්" },
          { label: "ආරක්ෂාව", value: "කාර් කවර් සහ සන් ෂේඩ්" },
          { label: "ස්ථානය", value: businessConfig.address.compact },
        ]}
      />

      <section className="bg-[#F4F1EA] py-12 sm:py-16 border-b border-slate-200">
        <Container>
          <div className="grid grid-cols-1 gap-6 md:grid-cols-2 lg:grid-cols-3">
            {autoPartsCategories.map((cat) => {
              const waUrl = buildWhatsAppUrl(
                buildPartEnquiryMessage({ partCategory: cat.name })
              );
              return (
                <article
                  key={cat.id}
                  className="rounded-xl bg-white p-6 border border-slate-200 shadow-2xs flex flex-col justify-between gap-4"
                >
                  <div>
                    <span className="inline-block rounded bg-slate-100 px-2.5 py-0.5 text-xs font-bold text-[#171B20] mb-2">
                      {cat.badge}
                    </span>
                    <h2 className="text-xl font-black text-[#171B20]">{cat.name}</h2>
                    <p className="mt-2 text-xs sm:text-sm text-slate-600 leading-relaxed">
                      {cat.shortDescription}
                    </p>
                  </div>

                  <div className="flex flex-wrap gap-2.5 pt-3 border-t border-slate-100">
                    <a
                      href={businessConfig.contact.telHref}
                      className="inline-flex min-h-[40px] items-center gap-1.5 rounded-md bg-[#105452] px-4 py-2 text-xs font-bold text-white hover:bg-[#0B3D3B] transition-colors"
                    >
                      <Phone className="h-3.5 w-3.5" aria-hidden="true" />
                      <span>අමතන්න</span>
                    </a>
                    {waUrl && (
                      <a
                        href={waUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="inline-flex min-h-[40px] items-center gap-1.5 rounded-md bg-[#15803D] px-4 py-2 text-xs font-bold text-white hover:bg-[#166534] transition-colors"
                      >
                        <MessageCircle className="h-3.5 w-3.5" aria-hidden="true" />
                        <span>WhatsApp විමසීම</span>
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
