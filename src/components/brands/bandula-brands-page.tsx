import Link from "next/link";
import Image from "next/image";
import { ArrowRight, ShieldCheck, HelpCircle, Globe, MessageCircle } from "lucide-react";
import Container from "@/components/shared/container";
import Breadcrumb from "@/components/shared/breadcrumb";
import Reveal from "@/components/shared/reveal";
import { brandProfiles } from "@/data/brands";
import { buildBranchWhatsAppUrl } from "@/lib/whatsapp";
import { localizeHref, type Locale } from "@/lib/i18n";

export default function BandulaBrandsPage({ lang = "en" }: { lang?: Locale }) {
  const isSi = lang === "si";
  const whatsappUrl = buildBranchWhatsAppUrl("moratuwa", lang);

  return (
    <div className="bg-[#F5F2EB] dark:bg-[#111317] text-[#17191C] dark:text-[#F5F2EB] transition-colors">
      {/* Header */}
      <section className="border-b border-[#E2DED5] dark:border-white/10 bg-[#17191C] py-12 sm:py-16 text-white">
        <Container>
          <Breadcrumb
            items={[
              { label: isSi ? "මුල් පිටුව" : "Home", href: localizeHref("/", lang) },
              { label: isSi ? "බැටරි වෙළඳ නාම" : "Battery Brands" },
            ]}
          />
          <div className="mt-5 max-w-3xl">
            <span className="inline-flex items-center gap-2 rounded-full border border-white/15 bg-[#232832] px-3.5 py-1 font-mono text-[11px] font-bold uppercase tracking-[0.16em] text-[#F81E0E]">
              {isSi ? "බැටරි වෙළඳ නාම" : "AUTOMOTIVE & MOTORCYCLE BRANDS"}
            </span>
            <h1 className="mt-4 font-display text-3xl font-extrabold tracking-tight text-white sm:text-5xl leading-[1.08]">
              {isSi
                ? "අප සතු විශ්වාසනීය බැටරි වෙළඳ නාම"
                : "Trusted Automotive Battery Brands"}
            </h1>
            <p className="mt-4 text-sm sm:text-base leading-relaxed text-[#F5F2EB]/80">
              {isSi
                ? "මෝටර් රථ, හයිබ්‍රිඩ්, ත්‍රීරෝද රථ සහ යතුරුපැදි සඳහා Amaron, Exide, Panasonic, Yuasa, Global, Superject සහ OD Gel Battery වෙළඳ නාම පරීක්ෂා කර ලබාගන්න."
                : "We supply and service leading automotive and motorcycle battery brands including Amaron, Exide, Panasonic, Yuasa, Global, Superject, and OD Gel Battery."}
            </p>
          </div>
        </Container>
      </section>

      {/* Balanced Responsive Brand Grid */}
      <section className="py-12 sm:py-16 lg:py-20">
        <Container className="max-w-6xl">
          <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3">
            {brandProfiles.map((brand, idx) => (
              <Reveal key={brand.id} variant="fade-up" delayMs={idx * 40}>
                <article
                  id={brand.slug}
                  className="flex h-full flex-col justify-between rounded-2xl border border-[#E2DED5] dark:border-white/10 bg-[#FFFFFF] dark:bg-[#1A1D24] p-5 sm:p-6 shadow-xs transition-colors"
                >
                  <div>
                    {/* Top Row: Index + Warranty Status */}
                    <div className="flex flex-wrap items-center justify-between gap-2 mb-4">
                      <span className="font-mono text-xs font-bold text-[#0302CF] dark:text-[#6B85FF]">
                        0{idx + 1}
                      </span>

                      {brand.isAuthorizedDistributorStock ? (
                        <span className="inline-flex items-center gap-1 rounded-full bg-[#285B50]/10 dark:bg-[#285B50]/30 px-2.5 py-1 text-[11px] font-bold text-[#285B50] dark:text-[#6EE7B7]">
                          <ShieldCheck className="h-3.5 w-3.5 shrink-0" aria-hidden="true" />
                          <span>{isSi ? "වගකීම් කාඩ්පත සහිතයි" : "Warranty Card Included"}</span>
                        </span>
                      ) : (
                        <span className="inline-flex items-center gap-1 rounded-full border border-[#E2DED5] dark:border-white/15 bg-[#F5F2EB] dark:bg-[#232832] px-2.5 py-1 text-[11px] font-bold text-[#17191C] dark:text-[#F5F2EB]">
                          <HelpCircle className="h-3.5 w-3.5 shrink-0 text-[#F81E0E]" aria-hidden="true" />
                          <span>{isSi ? "වගකීම පිළිබඳ විමසන්න" : "Ask About Warranty"}</span>
                        </span>
                      )}
                    </div>

                    {/* Brand Logo Box — Always white background so manufacturer logos render cleanly */}
                    <div className="relative flex h-24 w-full items-center justify-center overflow-hidden rounded-xl border border-[#E2DED5] bg-white p-3">
                      {brand.logoSrc ? (
                        <Image
                          src={brand.logoSrc}
                          alt={`${brand.name} battery brand logo`}
                          fill
                          sizes="(max-width: 640px) 90vw, (max-width: 1024px) 45vw, 320px"
                          className="object-contain p-2.5"
                        />
                      ) : (
                        <span className="font-display text-2xl font-extrabold tracking-tight text-[#17191C]">
                          {brand.name}
                        </span>
                      )}
                    </div>

                    {/* Brand Name & Country (No truncation!) */}
                    <h2 className="mt-4 font-display text-xl font-extrabold text-[#17191C] dark:text-[#F5F2EB]">
                      {brand.name}
                    </h2>

                    <p className="mt-1.5 flex items-start gap-1.5 text-xs font-medium text-[#5C646D] dark:text-[#A1AAB3]">
                      <Globe className="mt-0.5 h-3.5 w-3.5 shrink-0 text-[#0302CF] dark:text-[#6B85FF]" aria-hidden="true" />
                      <span>{brand.countryOfOrigin}</span>
                    </p>

                    <p className="mt-3 text-xs sm:text-sm leading-relaxed text-[#5C646D] dark:text-[#A1AAB3]">
                      {brand.description}
                    </p>

                    {/* Warranty Note */}
                    <div className="mt-4 rounded-xl border border-[#E2DED5] dark:border-white/10 bg-[#F5F2EB] dark:bg-[#232832] p-3 text-xs text-[#17191C] dark:text-[#F5F2EB]/90">
                      {brand.warrantyHighlights}
                    </div>
                  </div>

                  {/* Actions */}
                  <div className="mt-5 flex flex-wrap items-center justify-between gap-2 border-t border-[#E2DED5] dark:border-white/10 pt-4">
                    <Link
                      href={localizeHref("/batteries", lang)}
                      className="inline-flex items-center gap-1.5 text-xs font-bold text-[#0302CF] dark:text-[#6B85FF] hover:text-[#F81E0E] transition-colors"
                    >
                      <span>{isSi ? "බැටරි මාදිලි බලන්න" : "View Batteries"}</span>
                      <ArrowRight className="h-3.5 w-3.5" aria-hidden="true" />
                    </Link>

                    <a
                      href={whatsappUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-1.5 rounded-xl bg-[#25D366] px-3 py-1.5 text-xs font-bold text-white hover:bg-[#1ebe5d] transition-colors"
                    >
                      <MessageCircle className="h-3.5 w-3.5 text-white" aria-hidden="true" />
                      <span>{isSi ? "විමසන්න" : "Enquire"}</span>
                    </a>
                  </div>
                </article>
              </Reveal>
            ))}
          </div>
        </Container>
      </section>
    </div>
  );
}
