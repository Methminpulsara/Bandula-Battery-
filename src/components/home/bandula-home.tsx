import Link from "next/link";
import Image from "next/image";
import {
  Wrench,
  BatteryCharging,
  Activity,
  BatteryFull,
  CarFront,
  MapPin,
  Phone,
  MessageCircle,
  Navigation,
  Clock,
  ArrowRight,
  ArrowUpRight,
  CheckCircle2,
  AlertTriangle,
} from "lucide-react";
import Container from "@/components/shared/container";
import Reveal from "@/components/shared/reveal";
import HeroBranchActions from "@/components/home/hero-branch-actions";
import FaqAccordion from "@/components/home/faq-accordion";
import { businessConfig } from "@/config/business";
import { buildBranchWhatsAppUrl, buildServiceWhatsAppUrl } from "@/lib/whatsapp";
import { getHomeFaqs } from "@/data/faqs";
import { localizeHref, type Locale } from "@/lib/i18n";

export default function BandulaHome({ lang = "en" }: { lang?: Locale }) {
  const isSi = lang === "si";
  const mainBranch = businessConfig.branches.moratuwa;
  const subBranch = businessConfig.branches["mount-lavinia"];
  const faqs = getHomeFaqs(lang);

  return (
    <div className="bg-[#F5F2EB] dark:bg-[#111317] text-[#17191C] dark:text-[#F5F2EB] transition-colors">
      {/* 1. ASYMMETRIC EDITORIAL HERO */}
      <section className="relative overflow-hidden border-b border-[#E2DED5] dark:border-white/10 bg-[#F5F2EB] dark:bg-[#111317]">
        <Container>
          <div className="grid grid-cols-1 items-center gap-8 py-8 sm:py-12 lg:grid-cols-12 lg:gap-12 lg:py-16">
            {/* Left Editorial Column */}
            <div className="lg:col-span-7">
              <div className="animate-hero-in inline-flex items-center gap-2.5 rounded-full border border-[#E2DED5] dark:border-white/15 bg-white/80 dark:bg-[#1A1D24]/80 px-3.5 py-1.5 backdrop-blur-md">
                <span className="h-2 w-2 rounded-full bg-[#F81E0E]" aria-hidden="true" />
                <span className="font-mono text-[11px] font-bold uppercase tracking-[0.14em] text-[#0302CF] dark:text-[#6B85FF]">
                  {isSi
                    ? "1991 සිට මොරටුව සහ ගල්කිස්ස"
                    : "Serving Drivers Since 1991 · Moratuwa & Mount Lavinia"}
                </span>
              </div>

              <h1 className="animate-hero-in-delay-1 mt-5 font-display text-[32px] font-extrabold tracking-tight text-[#17191C] dark:text-[#F5F2EB] sm:text-5xl lg:text-[52px] leading-[1.08]">
                {isSi
                  ? "බැටරි අලුත්වැඩියා සහ චාජ් කිරීමේ විශේෂඥයෝ"
                  : "Battery Repair & Charging Specialists"}
              </h1>

              <p className="animate-hero-in-delay-2 mt-4 max-w-xl text-[15px] leading-relaxed text-[#5C646D] dark:text-[#A1AAB3] sm:text-base">
                {isSi
                  ? "බන්දුල බැටරි සේල්ස් ඇන්ඩ් සර්විස් (මොරටුව) සහ චන්දුල බැටරි සේල්ස් ඇන්ඩ් සර්විස් (ගල්කිස්ස) වෙතින් වෘත්තීය බැටරි අලුත්වැඩියා, චාජ් කිරීම සහ බැටරි රැකවරණ සේවා."
                  : "Professional battery repair, charging and battery care services from Bandula Battery Sales And Service and Chandula Battery Sales & Service."}
              </p>

              {/* Glass Branch Selector + Red Call CTA + Official Green WhatsApp CTA */}
              <div className="animate-hero-in-delay-2">
                <HeroBranchActions lang={lang} />
              </div>

              {/* Direct Service Links */}
              <div className="animate-hero-in-delay-2 mt-5 flex flex-wrap items-center gap-4 text-xs font-bold">
                <Link
                  href={localizeHref("/battery-repair", lang)}
                  className="inline-flex items-center gap-1.5 text-[#17191C] dark:text-[#F5F2EB] hover:text-[#F81E0E] transition-colors"
                >
                  <Wrench className="h-3.5 w-3.5 text-[#F81E0E]" aria-hidden="true" />
                  <span>{isSi ? "බැටරි අලුත්වැඩියා සේවාව" : "Battery Repair Service"}</span>
                  <ArrowRight className="h-3.5 w-3.5" aria-hidden="true" />
                </Link>
                <span className="text-[#E2DED5] dark:text-white/20" aria-hidden="true">|</span>
                <Link
                  href={localizeHref("/battery-charging", lang)}
                  className="inline-flex items-center gap-1.5 text-[#17191C] dark:text-[#F5F2EB] hover:text-[#0302CF] dark:hover:text-[#6B85FF] transition-colors"
                >
                  <BatteryCharging className="h-3.5 w-3.5 text-[#0302CF] dark:text-[#6B85FF]" aria-hidden="true" />
                  <span>{isSi ? "බැටරි චාජ් කිරීමේ සේවාව" : "Battery Charging Service"}</span>
                  <ArrowRight className="h-3.5 w-3.5" aria-hidden="true" />
                </Link>
              </div>
            </div>

            {/* Right Tall Photographic Frame with Frosted Glass Spec Overlay */}
            <div className="animate-hero-image lg:col-span-5">
              <div className="relative overflow-hidden rounded-3xl border border-[#E2DED5] dark:border-white/15 bg-[#17191C] shadow-[0_20px_50px_-15px_rgba(23,25,28,0.25)]">
                <div className="relative aspect-[16/10] sm:aspect-[4/3] lg:aspect-[4/5] w-full">
                  <Image
                    src="/images/bandula/yuasa-battery-installation.jpg"
                    alt={
                      isSi
                        ? "වාහන බැටරි පරීක්ෂාව සහ සේවා කටයුතු"
                        : "Automotive battery servicing and installation in vehicle engine bay"
                    }
                    fill
                    priority
                    sizes="(max-width: 1024px) 100vw, 40vw"
                    className="object-cover"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-[#17191C]/80 via-transparent to-transparent" />

                  <div className="absolute inset-x-3 bottom-3 sm:inset-x-4 sm:bottom-4 rounded-2xl glass-dark p-3.5 sm:p-4 text-white">
                    <div className="flex items-center justify-between gap-2">
                      <div>
                        <p className="font-mono text-[10px] uppercase tracking-[0.16em] text-[#F81E0E]">
                          {isSi ? "ප්‍රධාන බැටරි සේවාවන්" : "WORKSHOP SPECIALTIES"}
                        </p>
                        <p className="mt-0.5 text-xs sm:text-sm font-semibold text-white">
                          {isSi
                            ? "පරීක්ෂාව · අලුත්වැඩියාව · චාජ් කිරීම"
                            : "Testing · Repair · Controlled Charging"}
                        </p>
                      </div>
                      <span className="rounded-xl bg-white/10 px-2.5 py-1 font-mono text-[11px] font-bold text-[#F81E0E] shrink-0">
                        12V · AGM
                      </span>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </Container>
      </section>

      {/* 2. LARGE SERVICE FEATURE 01 — BATTERY REPAIR */}
      <section className="border-b border-[#E2DED5] dark:border-white/10 bg-[#FFFFFF] dark:bg-[#1A1D24] py-14 sm:py-20 transition-colors">
        <Container>
          <div className="grid grid-cols-1 items-center gap-8 lg:grid-cols-12 lg:gap-12">
            {/* Large Workshop Photograph */}
            <div className="lg:col-span-7">
              <Reveal variant="image-clip">
                <div className="group relative overflow-hidden rounded-3xl border border-[#E2DED5] dark:border-white/15 bg-[#17191C] shadow-lg">
                  <div className="relative aspect-[4/3] w-full">
                    <Image
                      src="/images/bandula/moratuwa-workshop-interior.jpeg"
                      alt={
                        isSi
                          ? "බන්දුල බැටරි සේල්ස් ඇන්ඩ් සර්විස් වැඩපොළ"
                          : "Bandula Battery Sales And Service workshop interior in Moratuwa"
                      }
                      fill
                      sizes="(max-width: 1024px) 100vw, 56vw"
                      className="object-cover transition-transform duration-700 ease-out group-hover:scale-[1.03]"
                    />
                  </div>
                  <div className="flex items-center justify-between bg-[#17191C] px-5 py-3 text-[11px] text-white">
                    <span className="font-mono uppercase tracking-wider text-[#F81E0E]">
                      {isSi ? "මොරටුව වැඩපොළ" : "MORATUWA WORKSHOP"}
                    </span>
                    <span className="text-white/75">
                      {isSi ? "බැටරි අලුත්වැඩියා සහ පරීක්ෂාව" : "Inspection & Reconditioning"}
                    </span>
                  </div>
                </div>
              </Reveal>
            </div>

            {/* Service Content */}
            <div className="lg:col-span-5">
              <Reveal variant="fade-up" delayMs={80}>
                <div className="flex items-baseline gap-3">
                  <span className="font-mono text-3xl font-bold text-[#F81E0E]">01</span>
                  <span className="font-mono text-[11px] font-bold uppercase tracking-[0.16em] text-[#0302CF] dark:text-[#6B85FF]">
                    {isSi ? "ප්‍රධාන සේවාව" : "PRIMARY SERVICE"}
                  </span>
                </div>

                <h2 className="mt-2 font-display text-3xl font-extrabold tracking-tight text-[#17191C] dark:text-[#F5F2EB] sm:text-4xl">
                  {isSi ? "බැටරි අලුත්වැඩියාව" : "Battery Repair"}
                </h2>

                <p className="mt-3 text-sm sm:text-base leading-relaxed text-[#5C646D] dark:text-[#A1AAB3]">
                  {isSi
                    ? "අලුත් බැටරියක් මිලදී ගැනීමට පෙර ඔබේ බැටරියේ තත්ත්වය නිවැරදිව පරීක්ෂා කර, සුදුසු නම් අලුත්වැඩියා සහ නඩත්තු සේවා සපයනු ලැබේ."
                    : "Before recommending replacement, we inspect your battery's physical condition, terminals, and electrical response to determine whether safe repair or reconditioning is suitable."}
                </p>

                <ul className="mt-5 divide-y divide-[#E2DED5] dark:divide-white/10 border-y border-[#E2DED5] dark:border-white/10 text-xs sm:text-sm" role="list">
                  <li className="flex items-center gap-2.5 py-3 text-[#17191C] dark:text-[#F5F2EB]">
                    <CheckCircle2 className="h-4 w-4 shrink-0 text-[#0302CF] dark:text-[#6B85FF]" aria-hidden="true" />
                    <span>
                      {isSi
                        ? "වෝල්ටීයතාවය සහ ටර්මිනල් සම්බන්ධතා පරීක්ෂාව"
                        : "Voltage, terminal, and casing inspection first"}
                    </span>
                  </li>
                  <li className="flex items-center gap-2.5 py-3 text-[#17191C] dark:text-[#F5F2EB]">
                    <CheckCircle2 className="h-4 w-4 shrink-0 text-[#0302CF] dark:text-[#6B85FF]" aria-hidden="true" />
                    <span>
                      {isSi
                        ? "සුදුසු බැටරි සඳහා පුනරුත්ථාපන සහ අලුත්වැඩියා සේවා"
                        : "Reconditioning for repairable automotive batteries"}
                    </span>
                  </li>
                </ul>

                <div className="mt-4 flex items-start gap-2.5 rounded-2xl border border-[#F81E0E]/25 bg-[#F5F2EB] dark:bg-[#232832] p-3.5 text-xs text-[#17191C] dark:text-[#F5F2EB]">
                  <AlertTriangle className="mt-0.5 h-4 w-4 shrink-0 text-[#F81E0E]" aria-hidden="true" />
                  <span>
                    {isSi
                      ? "සෑම බැටරියක්ම අලුත්වැඩියා කළ නොහැක. ඉදිමුණු, කාන්දු වන හෝ දැඩි ලෙස හානි වූ බැටරි අලුත්වැඩියා නොකෙරේ."
                      : "Not all batteries are repairable. Swollen, cracked, leaking, or internally failed batteries cannot be safely repaired."}
                  </span>
                </div>

                <div className="mt-6 flex flex-wrap gap-3">
                  <Link
                    href={localizeHref("/battery-repair", lang)}
                    className="inline-flex min-h-[44px] items-center gap-2 rounded-2xl bg-[#F81E0E] px-5 py-2 text-xs font-bold text-white shadow-sm hover:bg-[#D91608] transition-colors"
                  >
                    <span>{isSi ? "අලුත්වැඩියා විස්තර" : "Explore Battery Repair"}</span>
                    <ArrowRight className="h-3.5 w-3.5" aria-hidden="true" />
                  </Link>
                  <a
                    href={buildServiceWhatsAppUrl({ service: "repair", branchId: "moratuwa", lang })}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex min-h-[44px] items-center gap-2 rounded-2xl bg-[#25D366] px-5 py-2 text-xs font-bold text-white shadow-sm hover:bg-[#1ebe5d] transition-colors"
                  >
                    <MessageCircle className="h-3.5 w-3.5 text-white" aria-hidden="true" />
                    <span>{isSi ? "WhatsApp කරන්න" : "WhatsApp Enquiry"}</span>
                  </a>
                </div>
              </Reveal>
            </div>
          </div>
        </Container>
      </section>

      {/* 3. LARGE SERVICE FEATURE 02 — BATTERY CHARGING */}
      <section className="border-b border-white/10 bg-[#17191C] py-14 sm:py-20 text-white">
        <Container>
          <div className="grid grid-cols-1 items-center gap-8 lg:grid-cols-12 lg:gap-12">
            {/* Editorial Content Left */}
            <div className="order-2 lg:order-1 lg:col-span-5">
              <Reveal variant="fade-up">
                <div className="flex items-baseline gap-3">
                  <span className="font-mono text-3xl font-bold text-[#F81E0E]">02</span>
                  <span className="font-mono text-[11px] font-bold uppercase tracking-[0.16em] text-[#6B85FF]">
                    {isSi ? "ප්‍රධාන සේවාව" : "PRIMARY SERVICE"}
                  </span>
                </div>

                <h2 className="mt-2 font-display text-3xl font-extrabold tracking-tight text-white sm:text-4xl">
                  {isSi ? "බැටරි චාජ් කිරීම" : "Battery Charging"}
                </h2>

                <p className="mt-3 text-sm sm:text-base leading-relaxed text-[#F5F2EB]/80">
                  {isSi
                    ? "විදුලිය බැස ගිය මෝටර් රථ, හයිබ්‍රිඩ්, ත්‍රීරෝද රථ සහ යතුරුපැදි බැටරි ඒවායේ වර්ගය හා තත්ත්වය අනුව ආරක්ෂිතව චාජ් කර දෙනු ලැබේ."
                    : "Controlled, condition-checked battery charging matched to your battery type—for passenger cars, hybrids, three-wheelers, and motorcycles."}
                </p>

                <div className="mt-5 flex flex-wrap gap-2">
                  {[
                    isSi ? "මෝටර් රථ / JIS / DIN" : "Car JIS & DIN",
                    "EFB / Start-Stop",
                    "AGM Hybrid",
                    isSi ? "ත්‍රීරෝද රථ" : "Three-Wheeler",
                    isSi ? "යතුරුපැදි" : "Motorcycle Gel",
                  ].map((tag) => (
                    <span
                      key={tag}
                      className="rounded-xl border border-white/15 bg-[#232832] px-3 py-1 font-mono text-[11px] text-[#F5F2EB]"
                    >
                      {tag}
                    </span>
                  ))}
                </div>

                <div className="mt-5 rounded-2xl glass-dark p-3.5 text-xs text-[#F5F2EB]/90">
                  {isSi
                    ? "චාජ් කිරීමට පෙර බැටරියේ තත්ත්වය පරීක්ෂා කෙරේ. අභ්‍යන්තරව හානි වූ බැටරි චාජ් කිරීමෙන් පමණක් යථා තත්ත්වයට පත් කළ නොහැක."
                    : "Checking battery condition first is essential—charging alone cannot restore a battery with damaged internal cells."}
                </div>

                <div className="mt-6 flex flex-wrap gap-3">
                  <Link
                    href={localizeHref("/battery-charging", lang)}
                    className="inline-flex min-h-[44px] items-center gap-2 rounded-2xl bg-[#F81E0E] px-5 py-2 text-xs font-bold text-white shadow-sm hover:bg-[#D91608] transition-colors"
                  >
                    <span>{isSi ? "චාජ් කිරීමේ විස්තර" : "Explore Battery Charging"}</span>
                    <ArrowRight className="h-3.5 w-3.5" aria-hidden="true" />
                  </Link>
                  <a
                    href={buildServiceWhatsAppUrl({ service: "charging", branchId: "moratuwa", lang })}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex min-h-[44px] items-center gap-2 rounded-2xl bg-[#25D366] px-5 py-2 text-xs font-bold text-white shadow-sm hover:bg-[#1ebe5d] transition-colors"
                  >
                    <MessageCircle className="h-3.5 w-3.5 text-white" aria-hidden="true" />
                    <span>{isSi ? "WhatsApp කරන්න" : "WhatsApp Enquiry"}</span>
                  </a>
                </div>
              </Reveal>
            </div>

            {/* Photographic Frame Right */}
            <div className="order-1 lg:order-2 lg:col-span-7">
              <Reveal variant="image-clip" delayMs={80}>
                <div className="group relative overflow-hidden rounded-3xl border border-white/15 bg-[#232832] shadow-xl">
                  <div className="relative aspect-[4/3] w-full">
                    <Image
                      src="/images/bandula/yuasa-efb-start-stop-batteries.jpg"
                      alt={
                        isSi
                          ? "නවීන EFB සහ Start-Stop වාහන බැටරි චාජ් කිරීම සහ සේවාව"
                          : "Automotive EFB and Start-Stop batteries serviced and charged"
                      }
                      fill
                      sizes="(max-width: 1024px) 100vw, 56vw"
                      className="object-cover transition-transform duration-700 ease-out group-hover:scale-[1.03]"
                    />
                  </div>
                </div>
              </Reveal>
            </div>
          </div>
        </Container>
      </section>

      {/* 4. COMPACT SUPPORTING SERVICES */}
      <section className="border-b border-[#E2DED5] dark:border-white/10 bg-[#F5F2EB] dark:bg-[#111317] py-14 sm:py-20 transition-colors">
        <Container>
          <div className="grid grid-cols-1 gap-10 lg:grid-cols-12 lg:gap-12">
            <div className="lg:col-span-5">
              <Reveal variant="fade-up">
                <p className="font-mono text-[11px] font-bold uppercase tracking-[0.16em] text-[#0302CF] dark:text-[#6B85FF]">
                  {isSi ? "සහායක බැටරි සේවාවන්" : "SUPPORTING BATTERY SERVICES"}
                </p>
                <h2 className="mt-2 font-display text-3xl font-extrabold tracking-tight text-[#17191C] dark:text-[#F5F2EB] sm:text-4xl">
                  {isSi
                    ? "නිවැරදි පරීක්ෂාවෙන් පසු සුදුසුම විසඳුම"
                    : "Testing, Diagnosis & Replacement"}
                </h2>
                <p className="mt-3 text-sm leading-relaxed text-[#5C646D] dark:text-[#A1AAB3]">
                  {isSi
                    ? "අලුත්වැඩියාවට හෝ චාජ් කිරීමට පෙර බැටරියේ තත්ත්වය පරීක්ෂා කර අවශ්‍ය විටෙක නව බැටරි සවිකිරීමද සිදු කෙරේ."
                    : "Alongside repair and charging, we provide condition testing, diagnosis, replacement batteries, and clean installation."}
                </p>
              </Reveal>

              <Reveal variant="image-clip" delayMs={100} className="mt-6">
                <div className="overflow-hidden rounded-3xl border border-[#E2DED5] dark:border-white/15 bg-[#17191C] shadow-md">
                  <div className="relative aspect-[16/10] w-full">
                    <Image
                      src="/images/batteries/global-agm-start-stop-battery-closeup.jpg"
                      alt={
                        isSi
                          ? "බැටරි ටර්මිනල් සහ තත්ත්ව පරීක්ෂාව"
                          : "Close-up of automotive battery terminals and casing during health check"
                      }
                      fill
                      sizes="(max-width: 1024px) 100vw, 40vw"
                      className="object-cover"
                    />
                  </div>
                </div>
              </Reveal>
            </div>

            <div className="lg:col-span-7">
              <div className="divide-y divide-[#E2DED5] dark:divide-white/10 border-y border-[#E2DED5] dark:border-white/10">
                {[
                  {
                    icon: Activity,
                    title: isSi ? "බැටරි පරීක්ෂාව" : "Battery Testing",
                    desc: isSi
                      ? "බැටරි වෝල්ටීයතාවය සහ ආරෝපණ ප්‍රතිචාරය නිවැරදිව පරීක්ෂා කිරීම."
                      : "Voltage and charge response checks to verify battery health before service.",
                  },
                  {
                    icon: Wrench,
                    title: isSi ? "බැටරි තත්ත්ව රෝග විනිශ්චය" : "Battery Condition Diagnosis",
                    desc: isSi
                      ? "ආවරණය, ටර්මිනල් සහ අභ්‍යන්තර තත්ත්වය පරීක්ෂා කර අලුත්වැඩියාව හෝ චාජ් කිරීම සුදුසුද යන්න තීරණය කිරීම."
                      : "Assessing casing, terminals, and suitability for repair, charging, or replacement.",
                  },
                  {
                    icon: BatteryFull,
                    title: isSi ? "බැටරි ප්‍රතිස්ථාපනය" : "Battery Replacement",
                    desc: isSi
                      ? "බැටරියේ ආයු කාලය අවසන් නම් ඔබේ වාහනයට ගැළපෙන විශ්වාසදායී නව බැටරියක් ලබා දීම."
                      : "Honest replacement recommendations when a battery has reached end-of-life.",
                  },
                  {
                    icon: CarFront,
                    title: isSi ? "බැටරි සවිකිරීම" : "Battery Installation",
                    desc: isSi
                      ? "නිවැරදි ටර්මිනල් පිරිසිදු කිරීම සහ ආරක්ෂිත බැටරි සවිකිරීම."
                      : "Proper terminal check and safe fitment for cars, three-wheelers, and motorcycles.",
                  },
                ].map((item, idx) => {
                  const Icon = item.icon;
                  return (
                    <Reveal key={item.title} variant="fade-up" delayMs={idx * 60}>
                      <div className="grid grid-cols-1 gap-2 py-5 sm:grid-cols-[56px_1fr] sm:items-start sm:gap-4">
                        <div className="flex h-11 w-11 items-center justify-center rounded-2xl glass-panel text-[#F81E0E]">
                          <Icon className="h-5 w-5" aria-hidden="true" />
                        </div>
                        <div>
                          <h3 className="font-display text-lg font-bold text-[#17191C] dark:text-[#F5F2EB]">
                            {item.title}
                          </h3>
                          <p className="mt-1 text-sm leading-relaxed text-[#5C646D] dark:text-[#A1AAB3]">
                            {item.desc}
                          </p>
                        </div>
                      </div>
                    </Reveal>
                  );
                })}
              </div>
            </div>
          </div>
        </Container>
      </section>

      {/* 5. OUR BRANCHES — BOTH LOCATIONS CLEARLY VISIBLE WITH HIGH CONTRAST */}
      <section className="border-b border-[#E2DED5] dark:border-white/10 bg-[#FFFFFF] dark:bg-[#1A1D24] py-14 sm:py-20 transition-colors" id="branches">
        <Container>
          <Reveal variant="fade-up">
            <div className="flex flex-col gap-3 border-b border-[#E2DED5] dark:border-white/10 pb-6 sm:flex-row sm:items-end sm:justify-between">
              <div>
                <p className="font-mono text-[11px] font-bold uppercase tracking-[0.16em] text-[#F81E0E]">
                  {isSi ? "අපගේ ශාඛා දෙක" : "OUR TWO LOCATIONS"}
                </p>
                <h2 className="mt-1.5 font-display text-3xl font-extrabold tracking-tight text-[#17191C] dark:text-[#F5F2EB] sm:text-4xl">
                  {isSi
                    ? "බන්දුල බැටරි (මොරටුව) සහ චන්දුල බැටරි (ගල්කිස්ස)"
                    : "Moratuwa Main Location & Mount Lavinia Branch"}
                </h2>
              </div>
              <div className="max-w-md text-xs sm:text-sm text-[#5C646D] dark:text-[#A1AAB3]">
                <p>
                  {isSi
                    ? "බන්දුල බැටරි සේල්ස් ඇන්ඩ් සර්විස් (මොරටුව ප්‍රධාන ආයතනය — 1991 සිට) සහ අපගේ ගල්කිස්ස ශාඛාව වන චන්දුල බැටරි සේල්ස් ඇන්ඩ් සර්විස්."
                    : "Bandula Battery Sales And Service is our main location in Moratuwa (Est. 1991), and Chandula Battery Sales & Service is our Mount Lavinia branch."}
                </p>
                <div className="mt-2 flex flex-wrap gap-3">
                  <Link
                    href={localizeHref("/branches", lang)}
                    className="font-bold text-[#0302CF] dark:text-[#6B85FF] underline underline-offset-2 hover:text-[#F81E0E]"
                  >
                    {isSi ? "ශාඛා පිටුව බලන්න" : "View Our Branches"}
                  </Link>
                  <Link
                    href={localizeHref("/about", lang)}
                    className="font-bold text-[#17191C] dark:text-[#F5F2EB] underline underline-offset-2 hover:text-[#F81E0E]"
                  >
                    {isSi ? "අපේ කතාව (1991 සිට)" : "About Us (Since 1991)"}
                  </Link>
                </div>
              </div>
            </div>
          </Reveal>

          <div className="mt-8 grid grid-cols-1 gap-6 lg:grid-cols-12">
            {/* Moratuwa Main Location */}
            <Reveal variant="fade-up" delayMs={60} className="lg:col-span-7">
              <article className="grid h-full grid-cols-1 overflow-hidden rounded-3xl border border-[#E2DED5] dark:border-white/15 bg-[#F5F2EB] dark:bg-[#232832] sm:grid-cols-12">
                <div className="relative aspect-[16/10] sm:aspect-auto sm:col-span-5 bg-[#17191C]">
                  <Image
                    src="/images/bandula/moratuwa-storefront.jpg"
                    alt={
                      isSi
                        ? "මොරටුව බන්දුල බැටරි සේල්ස් ඇන්ඩ් සර්විස් ප්‍රධාන ශාඛාව"
                        : "Bandula Battery Sales And Service main location on Old Galle Road, Moratuwa"
                    }
                    fill
                    sizes="(max-width: 640px) 100vw, 25vw"
                    className="object-cover"
                  />
                </div>
                <div className="flex flex-col justify-between p-5 sm:p-6 sm:col-span-7">
                  <div>
                    <span className="inline-block rounded-full bg-[#F81E0E] px-3 py-0.5 font-mono text-[10px] font-bold uppercase tracking-wider text-white">
                      {isSi ? mainBranch.relationshipLabelSi : "Main Location — Moratuwa"}
                    </span>
                    <h3 className="mt-2.5 font-display text-xl font-bold text-[#17191C] dark:text-white">
                      {mainBranch.name}
                    </h3>

                    <div className="mt-4 space-y-2.5 text-xs text-[#17191C] dark:text-[#F5F2EB]/90">
                      <p className="flex items-start gap-2">
                        <MapPin className="mt-0.5 h-3.5 w-3.5 shrink-0 text-[#F81E0E]" aria-hidden="true" />
                        <span>{mainBranch.address.full}</span>
                      </p>
                      <div className="flex items-start gap-2">
                        <Phone className="mt-0.5 h-3.5 w-3.5 shrink-0 text-[#F81E0E]" aria-hidden="true" />
                        <div className="flex flex-wrap gap-x-3 gap-y-1 font-bold">
                          {mainBranch.phones.map((p) => (
                            <a key={p.raw} href={p.telHref} className="hover:text-[#F81E0E] hover:underline">
                              {p.display}
                            </a>
                          ))}
                        </div>
                      </div>
                      <p className="flex items-start gap-2 text-[#5C646D] dark:text-[#A1AAB3]">
                        <Clock className="mt-0.5 h-3.5 w-3.5 shrink-0 text-[#0302CF] dark:text-[#6B85FF]" aria-hidden="true" />
                        <span>{isSi ? mainBranch.hours.compactSi : mainBranch.hours.compactEn}</span>
                      </p>
                    </div>
                  </div>

                  <div className="mt-6 flex flex-wrap gap-2">
                    <a
                      href={mainBranch.primaryPhone.telHref}
                      className="inline-flex min-h-[40px] items-center gap-1.5 rounded-xl bg-[#F81E0E] px-3.5 py-1.5 text-xs font-bold text-white hover:bg-[#D91608] transition-colors"
                    >
                      <Phone className="h-3.5 w-3.5 text-white" aria-hidden="true" />
                      <span>{mainBranch.primaryPhone.display}</span>
                    </a>
                    <a
                      href={buildBranchWhatsAppUrl("moratuwa", lang)}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex min-h-[40px] items-center gap-1.5 rounded-xl bg-[#25D366] px-3.5 py-1.5 text-xs font-bold text-white hover:bg-[#1ebe5d] transition-colors"
                    >
                      <MessageCircle className="h-3.5 w-3.5 text-white" aria-hidden="true" />
                      <span>{isSi ? "WhatsApp කරන්න" : "WhatsApp"}</span>
                    </a>
                    <a
                      href={mainBranch.maps.directionsUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex min-h-[40px] items-center gap-1 rounded-xl border border-[#E2DED5] dark:border-white/20 bg-white dark:bg-[#1A1D24] px-3 py-1.5 text-xs font-bold text-[#17191C] dark:text-white hover:bg-[#F5F2EB] dark:hover:bg-white/10 transition-colors"
                    >
                      <Navigation className="h-3 w-3 text-[#0302CF] dark:text-[#6B85FF]" aria-hidden="true" />
                      <span>{isSi ? "මගපෙන්වීම" : "Directions"}</span>
                    </a>
                  </div>
                </div>
              </article>
            </Reveal>

            {/* Mount Lavinia Branch — Chandula Battery Sales & Service (High-contrast in BOTH themes) */}
            <Reveal variant="fade-up" delayMs={120} className="lg:col-span-5">
              <article className="flex h-full flex-col justify-between rounded-3xl border border-[#0302CF]/20 dark:border-white/15 bg-[#F5F2EB] dark:bg-[#232832] p-5 sm:p-6">
                <div>
                  <span className="inline-block rounded-full bg-[#0302CF] px-3 py-0.5 font-mono text-[10px] font-bold uppercase tracking-wider text-white">
                    {isSi ? "ගල්කිස්ස ශාඛාව" : "Mount Lavinia Branch"}
                  </span>
                  <h3 className="mt-2.5 font-display text-xl font-bold text-[#17191C] dark:text-white">
                    {subBranch.name}
                  </h3>
                  <p className="mt-0.5 text-xs font-medium text-[#5C646D] dark:text-[#A1AAB3]">
                    {isSi ? subBranch.relationshipLabelSi : subBranch.relationshipLabel}
                  </p>

                  <div className="mt-4 space-y-2.5 text-xs text-[#17191C] dark:text-[#F5F2EB]/90">
                    <p className="flex items-start gap-2">
                      <MapPin className="mt-0.5 h-3.5 w-3.5 shrink-0 text-[#F81E0E]" aria-hidden="true" />
                      <span>{subBranch.address.full}</span>
                    </p>
                    <p className="flex items-center gap-2 font-bold">
                      <Phone className="h-3.5 w-3.5 shrink-0 text-[#F81E0E]" aria-hidden="true" />
                      <a href={subBranch.primaryPhone.telHref} className="hover:text-[#F81E0E] hover:underline">
                        {subBranch.primaryPhone.display}
                      </a>
                    </p>
                    <p className="flex items-start gap-2 text-[#5C646D] dark:text-[#A1AAB3]">
                      <Clock className="mt-0.5 h-3.5 w-3.5 shrink-0 text-[#0302CF] dark:text-[#6B85FF]" aria-hidden="true" />
                      <span>{isSi ? subBranch.hours.compactSi : subBranch.hours.compactEn}</span>
                    </p>
                  </div>
                </div>

                <div className="mt-6 flex flex-wrap gap-2">
                  <a
                    href={subBranch.primaryPhone.telHref}
                    className="inline-flex min-h-[40px] items-center gap-1.5 rounded-xl bg-[#F81E0E] px-3.5 py-1.5 text-xs font-bold text-white hover:bg-[#D91608] transition-colors"
                  >
                    <Phone className="h-3.5 w-3.5 text-white" aria-hidden="true" />
                    <span>{subBranch.primaryPhone.display}</span>
                  </a>
                  <a
                    href={buildBranchWhatsAppUrl("mount-lavinia", lang)}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex min-h-[40px] items-center gap-1.5 rounded-xl bg-[#25D366] px-3.5 py-1.5 text-xs font-bold text-white hover:bg-[#1ebe5d] transition-colors"
                  >
                    <MessageCircle className="h-3.5 w-3.5 text-white" aria-hidden="true" />
                    <span>{isSi ? "WhatsApp කරන්න" : "WhatsApp"}</span>
                  </a>
                  <a
                    href={subBranch.maps.directionsUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex min-h-[40px] items-center gap-1 rounded-xl border border-[#E2DED5] dark:border-white/20 bg-white dark:bg-[#1A1D24] px-3 py-1.5 text-xs font-bold text-[#17191C] dark:text-white hover:bg-[#F5F2EB] dark:hover:bg-white/10 transition-colors"
                  >
                    <Navigation className="h-3 w-3 text-[#0302CF] dark:text-[#6B85FF]" aria-hidden="true" />
                    <span>{isSi ? "මගපෙන්වීම" : "Directions"}</span>
                  </a>
                </div>
              </article>
            </Reveal>
          </div>
        </Container>
      </section>

      {/* 6. SECONDARY BATTERY PRODUCTS */}
      <section className="border-b border-[#E2DED5] dark:border-white/10 bg-[#F5F2EB] dark:bg-[#111317] py-14 sm:py-20 transition-colors">
        <Container>
          <Reveal variant="fade-up">
            <div className="flex flex-col gap-3 border-b border-[#E2DED5] dark:border-white/10 pb-6 sm:flex-row sm:items-end sm:justify-between">
              <div>
                <p className="font-mono text-[11px] font-bold uppercase tracking-[0.16em] text-[#F81E0E]">
                  {isSi ? "බැටරි නිෂ්පාදන" : "REPLACEMENT BATTERIES"}
                </p>
                <h2 className="mt-1 font-display text-3xl font-extrabold tracking-tight text-[#17191C] dark:text-[#F5F2EB] sm:text-4xl">
                  {isSi
                    ? "අවශ්‍ය විටෙක විශ්වාසදායී බැටරි වර්ග"
                    : "Quality Batteries When Replacement Is Needed"}
                </h2>
              </div>
              <Link
                href={localizeHref("/batteries", lang)}
                className="inline-flex items-center gap-1.5 text-sm font-bold text-[#0302CF] dark:text-[#6B85FF] hover:text-[#F81E0E] transition-colors"
              >
                <span>{isSi ? "සියලුම බැටරි බලන්න" : "Browse All Batteries"}</span>
                <ArrowRight className="h-4 w-4" aria-hidden="true" />
              </Link>
            </div>
          </Reveal>

          <div className="mt-8 grid grid-cols-1 gap-6 lg:grid-cols-12">
            <Reveal variant="fade-up" delayMs={40} className="lg:col-span-6">
              <Link
                href={localizeHref("/batteries/car-batteries", lang)}
                className="group block overflow-hidden rounded-3xl border border-[#E2DED5] dark:border-white/10 bg-[#FFFFFF] dark:bg-[#1A1D24] transition-colors hover:border-[#F81E0E]"
              >
                <div className="relative aspect-[16/10] w-full overflow-hidden bg-white">
                  <Image
                    src="/images/bandula/yuasa-agm-hybrid-batteries.jpg"
                    alt={isSi ? "Yuasa AGM හයිබ්‍රිඩ් බැටරි" : "Yuasa AGM hybrid auxiliary batteries"}
                    fill
                    sizes="(max-width: 1024px) 100vw, 48vw"
                    className="object-cover transition-transform duration-500 group-hover:scale-105"
                  />
                </div>
                <div className="flex items-center justify-between p-5 sm:p-6">
                  <div>
                    <span className="font-mono text-[10px] font-bold uppercase tracking-wider text-[#0302CF] dark:text-[#6B85FF]">
                      JIS · DIN · EFB · AGM
                    </span>
                    <h3 className="mt-1 font-display text-lg font-bold text-[#17191C] dark:text-[#F5F2EB] group-hover:text-[#F81E0E]">
                      {isSi ? "කාර් සහ හයිබ්‍රිඩ් බැටරි" : "Car & Hybrid Batteries"}
                    </h3>
                    <p className="mt-0.5 text-xs text-[#5C646D] dark:text-[#A1AAB3]">
                      {isSi
                        ? "Yuasa, Amaron, Exide, Panasonic සහ Global AGM."
                        : "Yuasa, Amaron, Exide, Panasonic, and Global AGM."}
                    </p>
                  </div>
                  <ArrowUpRight className="h-5 w-5 shrink-0 text-[#F81E0E] transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5" aria-hidden="true" />
                </div>
              </Link>
            </Reveal>

            <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:col-span-6 lg:grid-cols-1">
              {[
                {
                  img: "/images/batteries/exide-3wb-mf-three-wheeler-battery.jpg",
                  alt: isSi ? "ත්‍රීරෝද රථ බැටරි" : "Three-wheeler MF battery",
                  tag: "BAJAJ · TVS · PIAGGIO",
                  title: isSi ? "ත්‍රීරෝද රථ බැටරි" : "Three-Wheeler Batteries",
                  desc: isSi
                    ? "Bajaj, TVS සහ Piaggio ත්‍රීරෝද රථ සඳහා කල්පවතින බැටරි."
                    : "Vibration-resistant batteries for Bajaj, TVS, and Piaggio.",
                  href: "/batteries/three-wheeler-batteries",
                },
                {
                  img: "/images/od-ytx20l-bs-motorcycle-battery.jpg",
                  alt: isSi ? "යතුරුපැදි බැටරි" : "Sealed motorcycle battery",
                  tag: "SEALED GEL · MF",
                  title: isSi ? "යතුරුපැදි බැටරි" : "Motorcycle Batteries",
                  desc: isSi
                    ? "යතුරුපැදි සහ ස්කූටර් සඳහා සීල් කළ ජෙල් බැටරි."
                    : "Sealed gel and maintenance-free bike & scooter batteries.",
                  href: "/batteries/motorcycle-batteries",
                },
              ].map((item, idx) => (
                <Reveal key={item.title} variant="fade-up" delayMs={80 + idx * 60}>
                  <Link
                    href={localizeHref(item.href, lang)}
                    className="group grid h-full grid-cols-1 overflow-hidden rounded-3xl border border-[#E2DED5] dark:border-white/10 bg-[#FFFFFF] dark:bg-[#1A1D24] transition-colors hover:border-[#F81E0E] sm:grid-cols-12"
                  >
                    <div className="relative aspect-[16/10] sm:aspect-auto sm:col-span-5 overflow-hidden bg-white">
                      <Image
                        src={item.img}
                        alt={item.alt}
                        fill
                        sizes="(max-width: 1024px) 100vw, 22vw"
                        className="object-cover transition-transform duration-500 group-hover:scale-105"
                      />
                    </div>
                    <div className="flex flex-col justify-center p-5 sm:col-span-7">
                      <span className="font-mono text-[10px] font-bold uppercase tracking-wider text-[#0302CF] dark:text-[#6B85FF]">
                        {item.tag}
                      </span>
                      <h3 className="mt-1 font-display text-base font-bold text-[#17191C] dark:text-[#F5F2EB] group-hover:text-[#F81E0E]">
                        {item.title}
                      </h3>
                      <p className="mt-1 text-xs text-[#5C646D] dark:text-[#A1AAB3]">{item.desc}</p>
                    </div>
                  </Link>
                </Reveal>
              ))}
            </div>
          </div>
        </Container>
      </section>

      {/* 7. CUSTOMER FAQS */}
      <section className="border-b border-[#E2DED5] dark:border-white/10 bg-[#FFFFFF] dark:bg-[#1A1D24] py-14 sm:py-20 transition-colors" id="faq">
        <Container>
          <div className="grid grid-cols-1 gap-8 lg:grid-cols-12 lg:gap-12">
            <div className="lg:col-span-4">
              <Reveal variant="fade-up">
                <p className="font-mono text-[11px] font-bold uppercase tracking-[0.16em] text-[#F81E0E]">
                  {isSi ? "නිතර අසන ප්‍රශ්න" : "FREQUENTLY ASKED QUESTIONS"}
                </p>
                <h2 className="mt-2 font-display text-3xl font-extrabold tracking-tight text-[#17191C] dark:text-[#F5F2EB]">
                  {isSi
                    ? "බැටරි අලුත්වැඩියාව සහ චාජ් කිරීම පිළිබඳව"
                    : "Common Questions"}
                </h2>
                <p className="mt-3 text-sm leading-relaxed text-[#5C646D] dark:text-[#A1AAB3]">
                  {isSi
                    ? "ඔබේ බැටරිය පිළිබඳව තවත් විමසීමක් ඇත්නම් අපගේ ශාඛාවක් අමතන්න හෝ WhatsApp පණිවිඩයක් යවන්න."
                    : "Have questions about battery repair, charging, or visiting our branches? Reach out directly."}
                </p>
                <a
                  href={buildBranchWhatsAppUrl("moratuwa", lang)}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="mt-5 inline-flex min-h-[44px] items-center gap-2 rounded-2xl bg-[#25D366] px-5 py-2 text-xs font-bold text-white shadow-sm hover:bg-[#1ebe5d] transition-colors"
                >
                  <MessageCircle className="h-4 w-4 text-white" aria-hidden="true" />
                  <span>{isSi ? "WhatsApp කරන්න" : "WhatsApp Us"}</span>
                </a>
              </Reveal>
            </div>

            <div className="lg:col-span-8">
              <Reveal variant="fade-up" delayMs={80}>
                <FaqAccordion faqs={faqs} />
              </Reveal>
            </div>
          </div>
        </Container>
      </section>

      {/* 8. FINAL CONVERSION-FOCUSED CONTACT SECTION */}
      <section className="bg-[#17191C] py-14 sm:py-16 text-white">
        <Container>
          <Reveal variant="fade-up">
            <div className="grid grid-cols-1 gap-8 lg:grid-cols-12 lg:items-center">
              <div className="lg:col-span-5">
                <p className="font-mono text-[11px] font-bold uppercase tracking-[0.16em] text-[#F81E0E]">
                  {isSi ? "සෘජු සම්බන්ධතා" : "DIRECT BRANCH CONTACT"}
                </p>
                <h2 className="mt-2 font-display text-3xl font-extrabold tracking-tight text-white sm:text-4xl">
                  {isSi
                    ? "බැටරි අලුත්වැඩියාවක් හෝ චාජ් කිරීමක් අවශ්‍යද?"
                    : "Call or Visit Our Two Branches"}
                </h2>
                <p className="mt-3 text-sm text-[#F5F2EB]/75">
                  {isSi
                    ? "මොරටුව බන්දුල බැටරි සේල්ස් ඇන්ඩ් සර්විස් ප්‍රධාන ශාඛාව හෝ ගල්කිස්ස චන්දුල බැටරි සේල්ස් ඇන්ඩ් සර්විස් ශාඛාව සමඟ සම්බන්ධ වන්න."
                    : "Contact Bandula Battery Sales And Service (Moratuwa) or Chandula Battery Sales & Service (Mount Lavinia)."}
                </p>
              </div>

              <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:col-span-7">
                <div className="rounded-2xl glass-dark p-5">
                  <p className="font-mono text-[10px] font-bold uppercase tracking-wider text-[#F81E0E]">
                    {isSi ? "මොරටුව ප්‍රධාන ශාඛාව" : "Moratuwa Main Location"}
                  </p>
                  <p className="mt-1 font-display text-base font-bold text-white">{mainBranch.name}</p>
                  <p className="mt-1 text-xs text-[#F5F2EB]/70">{mainBranch.address.compact}</p>
                  <div className="mt-4 flex flex-col gap-2">
                    <a
                      href={mainBranch.primaryPhone.telHref}
                      className="inline-flex min-h-[42px] items-center justify-center gap-2 rounded-xl bg-[#F81E0E] px-3 py-1.5 text-xs font-bold text-white hover:bg-[#D91608] transition-colors"
                    >
                      <Phone className="h-3.5 w-3.5 text-white" aria-hidden="true" />
                      <span>{mainBranch.primaryPhone.display}</span>
                    </a>
                    <div className="grid grid-cols-2 gap-2">
                      <a
                        href={buildBranchWhatsAppUrl("moratuwa", lang)}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="inline-flex min-h-[40px] items-center justify-center gap-1.5 rounded-xl bg-[#25D366] px-2.5 py-1.5 text-xs font-bold text-white hover:bg-[#1ebe5d] transition-colors"
                      >
                        <MessageCircle className="h-3.5 w-3.5 text-white" aria-hidden="true" />
                        <span>{isSi ? "WhatsApp" : "WhatsApp"}</span>
                      </a>
                      <a
                        href={mainBranch.maps.directionsUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="inline-flex min-h-[40px] items-center justify-center gap-1.5 rounded-xl border border-white/20 px-2.5 py-1.5 text-xs font-bold text-white hover:bg-white/10 transition-colors"
                      >
                        <Navigation className="h-3.5 w-3.5 text-[#F81E0E]" aria-hidden="true" />
                        <span>{isSi ? "මගපෙන්වීම" : "Directions"}</span>
                      </a>
                    </div>
                  </div>
                </div>

                <div className="rounded-2xl glass-dark p-5">
                  <p className="font-mono text-[10px] font-bold uppercase tracking-wider text-[#6B85FF]">
                    {isSi ? "ගල්කිස්ස ශාඛාව" : "Mount Lavinia Branch"}
                  </p>
                  <p className="mt-1 font-display text-base font-bold text-white">{subBranch.name}</p>
                  <p className="mt-1 text-xs text-[#F5F2EB]/70">{subBranch.address.compact}</p>
                  <div className="mt-4 flex flex-col gap-2">
                    <a
                      href={subBranch.primaryPhone.telHref}
                      className="inline-flex min-h-[42px] items-center justify-center gap-2 rounded-xl bg-[#F81E0E] px-3 py-1.5 text-xs font-bold text-white hover:bg-[#D91608] transition-colors"
                    >
                      <Phone className="h-3.5 w-3.5 text-white" aria-hidden="true" />
                      <span>{subBranch.primaryPhone.display}</span>
                    </a>
                    <div className="grid grid-cols-2 gap-2">
                      <a
                        href={buildBranchWhatsAppUrl("mount-lavinia", lang)}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="inline-flex min-h-[40px] items-center justify-center gap-1.5 rounded-xl bg-[#25D366] px-2.5 py-1.5 text-xs font-bold text-white hover:bg-[#1ebe5d] transition-colors"
                      >
                        <MessageCircle className="h-3.5 w-3.5 text-white" aria-hidden="true" />
                        <span>{isSi ? "WhatsApp" : "WhatsApp"}</span>
                      </a>
                      <a
                        href={subBranch.maps.directionsUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="inline-flex min-h-[40px] items-center justify-center gap-1.5 rounded-xl border border-white/20 px-2.5 py-1.5 text-xs font-bold text-white hover:bg-white/10 transition-colors"
                      >
                        <Navigation className="h-3.5 w-3.5 text-[#F81E0E]" aria-hidden="true" />
                        <span>{isSi ? "මගපෙන්වීම" : "Directions"}</span>
                      </a>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </Reveal>
        </Container>
      </section>
    </div>
  );
}
