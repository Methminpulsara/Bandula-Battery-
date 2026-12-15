import Link from "next/link";
import Image from "next/image";
import {
  MapPin,
  Phone,
  MessageCircle,
  Navigation,
  Clock,
  ArrowUpRight,
  Info,
} from "lucide-react";
import Container from "@/components/shared/container";
import Breadcrumb from "@/components/shared/breadcrumb";
import Reveal from "@/components/shared/reveal";
import { businessConfig } from "@/config/business";
import { buildBranchWhatsAppUrl } from "@/lib/whatsapp";
import { localizeHref, type Locale } from "@/lib/i18n";

export default function OurBranchesPage({ lang = "en" }: { lang?: Locale }) {
  const isSi = lang === "si";
  const mainBranch = businessConfig.branches.moratuwa;
  const subBranch = businessConfig.branches["mount-lavinia"];

  return (
    <div className="bg-[#F5F2EB] dark:bg-[#111317] text-[#17191C] dark:text-[#F5F2EB] transition-colors">
      {/* Hero */}
      <section className="border-b border-[#E2DED5] dark:border-white/10 bg-[#17191C] py-12 sm:py-16 text-white">
        <Container>
          <Breadcrumb
            items={[
              { label: isSi ? "මුල් පිටුව" : "Home", href: localizeHref("/", lang) },
              { label: isSi ? "අපගේ ශාඛා" : "Our Branches" },
            ]}
          />

          <div className="mt-5 max-w-3xl">
            <span className="inline-flex items-center gap-2 rounded-full border border-white/15 bg-[#232832] px-3.5 py-1 font-mono text-[11px] font-bold uppercase tracking-[0.16em] text-[#F81E0E]">
              {isSi ? "මොරටුව ප්‍රධාන ශාඛාව සහ ගල්කිස්ස ශාඛාව" : "TWO LOCATIONS · ONE TRUSTED SERVICE"}
            </span>
            <h1 className="mt-4 font-display text-3xl font-extrabold tracking-tight text-white sm:text-5xl leading-[1.08]">
              {isSi
                ? "බන්දුල බැටරි සේල්ස් ඇන්ඩ් සර්විස් — අපගේ ශාඛා දෙක"
                : "Our Branches — Moratuwa & Mount Lavinia"}
            </h1>
            <p className="mt-4 text-sm sm:text-base leading-relaxed text-[#F5F2EB]/80">
              {isSi
                ? "1991 සිට ක්‍රියාත්මක වන මොරටුව බන්දුල බැටරි සේල්ස් ඇන්ඩ් සර්විස් ප්‍රධාන ශාඛාව සහ අපගේ ගල්කිස්ස ශාඛාව වන චන්දුල බැටරි සේල්ස් ඇන්ඩ් සර්විස් වෙතින් බැටරි අලුත්වැඩියා, චාජ් කිරීම සහ බැටරි පරීක්ෂාව ලබා ගන්න."
                : "Bandula Battery Sales And Service (Main Location, Moratuwa) and our Mount Lavinia branch, Chandula Battery Sales & Service, both provide battery inspection, charging, and repair assistance."}
            </p>
          </div>
        </Container>
      </section>

      {/* Both Locations Prominent Side-by-Side Showcase */}
      <section className="py-12 sm:py-16 lg:py-20">
        <Container>
          <div className="grid grid-cols-1 gap-8 lg:grid-cols-12">
            {/* MAIN LOCATION — MORATUWA */}
            <Reveal variant="fade-up" className="lg:col-span-7">
              <article className="flex h-full flex-col overflow-hidden rounded-3xl glass-panel">
                <div className="relative aspect-[16/9] w-full bg-[#17191C]">
                  <Image
                    src="/images/bandula/moratuwa-storefront.jpg"
                    alt={
                      isSi
                        ? "මොරටුව බන්දුල බැටරි සේල්ස් ඇන්ඩ් සර්විස් ප්‍රධාන ශාඛාව"
                        : "Bandula Battery Sales And Service — Moratuwa Main Location"
                    }
                    fill
                    priority
                    sizes="(max-width: 1024px) 100vw, 56vw"
                    className="object-cover"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-[#17191C]/80 via-transparent to-transparent" />
                  <span className="absolute top-4 left-4 rounded-full bg-[#F05A28] px-3.5 py-1 font-mono text-[11px] font-bold uppercase tracking-wider text-white shadow-md">
                    {isSi ? "ප්‍රධාන ව්‍යාපාරික ස්ථානය — මොරටුව" : "Main Location — Moratuwa"}
                  </span>
                </div>

                <div className="flex flex-1 flex-col justify-between p-6 sm:p-8">
                  <div>
                    <h2 className="font-display text-2xl font-extrabold text-[#17191C] dark:text-white sm:text-3xl">
                      {mainBranch.name}
                    </h2>
                    <p className="mt-1 text-xs font-semibold uppercase tracking-wider text-[#0302CF] dark:text-[#6B85FF]">
                      {isSi ? "1991 සිට මොරටුවේ ප්‍රධාන ආයතනය" : "Parent Business · Established 1991"}
                    </p>

                    <div className="mt-5 space-y-3 text-sm text-[#17191C] dark:text-[#F5F2EB]">
                      <p className="flex items-start gap-2.5">
                        <MapPin className="mt-0.5 h-4 w-4 shrink-0 text-[#F81E0E]" aria-hidden="true" />
                        <span>{mainBranch.address.full}</span>
                      </p>
                      <div className="flex items-start gap-2.5">
                        <Phone className="mt-0.5 h-4 w-4 shrink-0 text-[#F81E0E]" aria-hidden="true" />
                        <div className="flex flex-wrap gap-x-3 gap-y-1 font-bold">
                          {mainBranch.phones.map((p) => (
                            <a key={p.raw} href={p.telHref} className="hover:text-[#F81E0E] hover:underline">
                              {p.display}
                            </a>
                          ))}
                        </div>
                      </div>
                      <p className="flex items-start gap-2.5 text-[#5C646D] dark:text-[#A1AAB3]">
                        <Clock className="mt-0.5 h-4 w-4 shrink-0 text-[#0302CF] dark:text-[#6B85FF]" aria-hidden="true" />
                        <span>{isSi ? mainBranch.hours.compactSi : mainBranch.hours.compactEn}</span>
                      </p>
                    </div>
                  </div>

                  <div className="mt-7 flex flex-wrap gap-2.5 border-t border-[#E2DED5] dark:border-white/10 pt-5">
                    <a
                      href={mainBranch.primaryPhone.telHref}
                      className="inline-flex min-h-[44px] items-center gap-2 rounded-2xl bg-[#F81E0E] px-4 py-2 text-xs font-bold text-white shadow-sm hover:bg-[#D91608] transition-colors"
                    >
                      <Phone className="h-3.5 w-3.5 text-white" aria-hidden="true" />
                      <span>{isSi ? `අමතන්න (${mainBranch.primaryPhone.display})` : `Call ${mainBranch.primaryPhone.display}`}</span>
                    </a>
                    <a
                      href={buildBranchWhatsAppUrl("moratuwa", lang)}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex min-h-[44px] items-center gap-2 rounded-2xl bg-[#25D366] px-4 py-2 text-xs font-bold text-white shadow-sm hover:bg-[#1ebe5d] transition-colors"
                    >
                      <MessageCircle className="h-3.5 w-3.5 text-white" aria-hidden="true" />
                      <span>{isSi ? "WhatsApp කරන්න" : "WhatsApp"}</span>
                    </a>
                    <a
                      href={mainBranch.maps.directionsUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex min-h-[44px] items-center gap-2 rounded-2xl border border-[#E2DED5] bg-white px-4 py-2 text-xs font-bold text-[#17191C] hover:bg-[#F5F2EB] transition-colors"
                    >
                      <Navigation className="h-3.5 w-3.5 text-[#F05A28]" aria-hidden="true" />
                      <span>{isSi ? "මගපෙන්වීම" : "Directions"}</span>
                    </a>
                    <Link
                      href={localizeHref("/branches/moratuwa", lang)}
                      className="inline-flex min-h-[44px] items-center gap-1.5 rounded-2xl border border-[#17191C] px-4 py-2 text-xs font-bold text-[#17191C] hover:bg-[#17191C] hover:text-white transition-colors"
                    >
                      <span>{isSi ? "විස්තර" : "Details"}</span>
                      <ArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" />
                    </Link>
                  </div>
                </div>
              </article>
            </Reveal>

            {/* MOUNT LAVINIA BRANCH — CHANDULA BATTERY SALES & SERVICE */}
            <Reveal variant="fade-up" delayMs={80} className="lg:col-span-5">
              <article className="flex h-full flex-col justify-between rounded-3xl glass-dark p-6 sm:p-8 text-white">
                <div>
                  <span className="inline-block rounded-full border border-[#285B50] bg-[#285B50]/35 px-3.5 py-1 font-mono text-[11px] font-bold uppercase tracking-wider text-[#F5F2EB]">
                    {isSi ? "ගල්කිස්ස ශාඛාව" : "Mount Lavinia Branch"}
                  </span>

                  <h2 className="mt-4 font-display text-2xl font-extrabold text-white sm:text-3xl">
                    {subBranch.name}
                  </h2>
                  <p className="mt-1.5 text-xs font-medium text-[#F5F2EB]/80">
                    {isSi ? subBranch.relationshipLabelSi : subBranch.relationshipLabel}
                  </p>

                  <div className="mt-6 space-y-3.5 text-sm text-[#F5F2EB]/90">
                    <p className="flex items-start gap-2.5">
                      <MapPin className="mt-0.5 h-4 w-4 shrink-0 text-[#F05A28]" aria-hidden="true" />
                      <span>{subBranch.address.full}</span>
                    </p>
                    <p className="flex items-center gap-2.5 font-bold text-white">
                      <Phone className="h-4 w-4 shrink-0 text-[#F05A28]" aria-hidden="true" />
                      <a href={subBranch.primaryPhone.telHref} className="hover:text-[#F05A28] hover:underline">
                        {subBranch.primaryPhone.display}
                      </a>
                    </p>
                    <p className="flex items-center gap-2.5">
                      <MessageCircle className="h-4 w-4 shrink-0 text-[#25D366]" aria-hidden="true" />
                      <span>
                        {isSi ? "WhatsApp (හවුල් අංකය): " : "Shared WhatsApp: "}
                        <strong>{businessConfig.whatsapp.display}</strong>
                      </span>
                    </p>
                    <p className="flex items-start gap-2.5 text-xs text-[#F5F2EB]/75">
                      <Clock className="mt-0.5 h-4 w-4 shrink-0 text-[#285B50]" aria-hidden="true" />
                      <span>{isSi ? subBranch.hours.compactSi : subBranch.hours.compactEn}</span>
                    </p>
                  </div>

                  <div className="mt-6 flex items-start gap-2 rounded-2xl border border-white/10 bg-white/[0.05] p-3.5 text-xs text-[#F5F2EB]/75">
                    <Info className="mt-0.5 h-4 w-4 shrink-0 text-[#F05A28]" aria-hidden="true" />
                    <span>
                      {isSi
                        ? "පැමිණීමට පෙර ගල්කිස්ස ශාඛාවේ වේලාවන් හා ස්ථානය තහවුරු කර ගැනීමට 011-4374432 අමතන්න."
                        : "Owner-provided address. Please call 011-4374432 to confirm branch hours before visiting."}
                    </span>
                  </div>
                </div>

                <div className="mt-7 flex flex-wrap gap-2.5 border-t border-white/15 pt-5">
                  <a
                    href={subBranch.primaryPhone.telHref}
                    className="inline-flex min-h-[44px] items-center gap-2 rounded-2xl bg-[#F05A28] px-4 py-2 text-xs font-bold text-white shadow-sm hover:bg-[#d94d1e] transition-colors"
                  >
                    <Phone className="h-3.5 w-3.5 text-white" aria-hidden="true" />
                    <span>{isSi ? `අමතන්න (${subBranch.primaryPhone.display})` : `Call ${subBranch.primaryPhone.display}`}</span>
                  </a>
                  <a
                    href={buildBranchWhatsAppUrl("mount-lavinia", lang)}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex min-h-[44px] items-center gap-2 rounded-2xl bg-[#25D366] px-4 py-2 text-xs font-bold text-white shadow-sm hover:bg-[#1ebe5d] transition-colors"
                  >
                    <MessageCircle className="h-3.5 w-3.5 text-white" aria-hidden="true" />
                    <span>{isSi ? "WhatsApp කරන්න" : "WhatsApp"}</span>
                  </a>
                  <a
                    href={subBranch.maps.directionsUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex min-h-[44px] items-center gap-2 rounded-2xl border border-white/20 px-4 py-2 text-xs font-bold text-white hover:bg-white/10 transition-colors"
                  >
                    <Navigation className="h-3.5 w-3.5 text-[#F05A28]" aria-hidden="true" />
                    <span>{isSi ? "මගපෙන්වීම" : "Directions"}</span>
                  </a>
                  <Link
                    href={localizeHref("/branches/mount-lavinia", lang)}
                    className="inline-flex min-h-[44px] items-center gap-1.5 rounded-2xl bg-white px-4 py-2 text-xs font-bold text-[#17191C] hover:bg-[#F5F2EB] transition-colors"
                  >
                    <span>{isSi ? "විස්තර" : "Details"}</span>
                    <ArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" />
                  </Link>
                </div>
              </article>
            </Reveal>
          </div>
        </Container>
      </section>
    </div>
  );
}
