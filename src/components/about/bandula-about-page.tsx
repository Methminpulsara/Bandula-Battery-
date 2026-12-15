import Link from "next/link";
import Image from "next/image";
import {
  MapPin,
  Phone,
  MessageCircle,
  Navigation,
  Clock,
  ArrowRight,
  Wrench,
  BatteryCharging,
  Activity,
  CheckCircle2,
} from "lucide-react";
import Container from "@/components/shared/container";
import Breadcrumb from "@/components/shared/breadcrumb";
import Reveal from "@/components/shared/reveal";
import { businessConfig } from "@/config/business";
import { buildBranchWhatsAppUrl } from "@/lib/whatsapp";
import { localizeHref, type Locale } from "@/lib/i18n";

export default function BandulaAboutPage({ lang = "en" }: { lang?: Locale }) {
  const isSi = lang === "si";
  const mainBranch = businessConfig.branches.moratuwa;
  const subBranch = businessConfig.branches["mount-lavinia"];

  return (
    <div className="bg-[#F5F2EB] text-[#17191C]">
      {/* 1. DISTINCTIVE ABOUT US HERO WITH 1991 HIGHLIGHT */}
      <section className="border-b border-[#E2DED5] bg-[#17191C] py-12 sm:py-16 lg:py-20 text-white">
        <Container>
          <Breadcrumb
            items={[
              { label: isSi ? "මුල් පිටුව" : "Home", href: localizeHref("/", lang) },
              { label: isSi ? "අප ගැන" : "About Us" },
            ]}
          />

          <div className="mt-6 grid grid-cols-1 items-center gap-10 lg:grid-cols-12 lg:gap-12">
            <div className="lg:col-span-7">
              <div className="animate-hero-in inline-flex items-center gap-3 border border-white/15 bg-[#252A2E] px-3.5 py-1.5 rounded-sm">
                <span className="h-2 w-2 rounded-full bg-[#F05A28]" aria-hidden="true" />
                <span className="font-mono text-xs font-bold uppercase tracking-[0.16em] text-[#F05A28]">
                  {isSi ? "1991 සිට විශ්වාසයෙන් පිරි බැටරි සේවාව" : "ESTABLISHED IN 1991"}
                </span>
              </div>

              <h1 className="animate-hero-in-delay-1 mt-5 font-display text-4xl font-bold tracking-tight text-white sm:text-5xl lg:text-[54px] leading-[1.06]">
                {isSi
                  ? "1991 සිට විශ්වාසයෙන් පිරි බැටරි සේවාව"
                  : "Serving Drivers Since 1991"}
              </h1>

              <p className="animate-hero-in-delay-2 mt-4 font-display text-lg font-medium text-[#F5F2EB]/90 sm:text-xl">
                {isSi
                  ? "දශක තුනකට අධික කාලයක් මොරටුව සහ අවට රියදුරන්ට වෘත්තීය බැටරි අලුත්වැඩියා, චාජ් කිරීම සහ රැකවරණ සේවා."
                  : "More than three decades of battery service, charging and automotive battery care."}
              </p>

              <p className="animate-hero-in-delay-2 mt-3 max-w-2xl text-sm leading-relaxed text-[#77818A] sm:text-base">
                {isSi
                  ? "මොරටුව පදනම් කරගත් බන්දුල බැටරි සේල්ස් ඇන්ඩ් සර්විස් ආයතනය සහ ගල්කිස්සේ පිහිටි චන්දුල බැටරි සේල්ස් ඇන්ඩ් සර්විස් ශාඛාව එක්ව රියදුරන්ට අවංක පරීක්ෂාව සහ විශ්වාසනීය බැටරි සේවා සපයයි."
                  : "Rooted in Moratuwa, Bandula Battery Sales And Service—together with our Mount Lavinia branch, Chandula Battery Sales & Service—focuses on practical battery diagnostics, repair where suitable, and controlled charging."}
              </p>

              {/* Prominent 1991 Stat Strip */}
              <div className="animate-hero-in-delay-2 mt-8 grid grid-cols-2 gap-4 border-t border-white/15 pt-6 sm:grid-cols-3">
                <div>
                  <span className="font-mono text-3xl font-bold text-[#F05A28] sm:text-4xl">
                    1991
                  </span>
                  <p className="mt-1 text-xs text-[#F5F2EB]/75">
                    {isSi ? "ආරම්භක වර්ෂය (මොරටුව)" : "Established in Moratuwa"}
                  </p>
                </div>
                <div>
                  <span className="font-mono text-3xl font-bold text-white sm:text-4xl">
                    02
                  </span>
                  <p className="mt-1 text-xs text-[#F5F2EB]/75">
                    {isSi ? "මොරටුව සහ ගල්කිස්ස ශාඛා" : "Moratuwa & Mount Lavinia"}
                  </p>
                </div>
                <div className="col-span-2 sm:col-span-1">
                  <span className="font-mono text-3xl font-bold text-[#25D366] sm:text-4xl">
                    12V
                  </span>
                  <p className="mt-1 text-xs text-[#F5F2EB]/75">
                    {isSi ? "අලුත්වැඩියා · චාජ් · පරීක්ෂාව" : "Repair · Charging · Testing"}
                  </p>
                </div>
              </div>
            </div>

            <div className="animate-hero-image lg:col-span-5">
              <div className="overflow-hidden rounded-sm border border-white/15 bg-[#252A2E]">
                <div className="relative aspect-[4/3] w-full">
                  <Image
                    src="/images/bandula/moratuwa-storefront.jpg"
                    alt={
                      isSi
                        ? "මොරටුව බන්දුල බැටරි සේල්ස් ඇන්ඩ් සර්විස් ප්‍රධාන ශාඛාව"
                        : "Bandula Battery Sales And Service main location on Old Galle Road, Moratuwa"
                    }
                    fill
                    priority
                    sizes="(max-width: 1024px) 100vw, 40vw"
                    className="object-cover"
                  />
                </div>
                <div className="flex items-center justify-between px-4 py-3 text-xs border-t border-white/10">
                  <span className="font-mono uppercase tracking-wider text-[#F05A28]">
                    {isSi ? "මොරටුව ප්‍රධාන ශාඛාව" : "MORATUWA MAIN LOCATION"}
                  </span>
                  <span className="text-[#F5F2EB]/70">No. 05, Old Galle Road</span>
                </div>
              </div>
            </div>
          </div>
        </Container>
      </section>

      {/* 2. ORIGINS, MORATUWA ROOTS & DEVELOPMENT */}
      <section className="border-b border-[#E2DED5] bg-[#FFFFFF] py-14 sm:py-20">
        <Container>
          <div className="grid grid-cols-1 gap-10 lg:grid-cols-12 lg:gap-12 items-center">
            <div className="lg:col-span-6">
              <Reveal variant="image-clip">
                <div className="overflow-hidden rounded-sm border border-[#E2DED5] bg-[#17191C]">
                  <div className="relative aspect-[4/3] w-full">
                    <Image
                      src="/images/bandula/moratuwa-workshop-interior.jpeg"
                      alt={
                        isSi
                          ? "බන්දුල බැටරි සේල්ස් ඇන්ඩ් සර්විස් වැඩපොළ අභ්‍යන්තරය"
                          : "Bandula Battery Sales And Service workshop interior in Moratuwa"
                      }
                      fill
                      sizes="(max-width: 1024px) 100vw, 48vw"
                      className="object-cover"
                    />
                  </div>
                </div>
              </Reveal>
            </div>

            <div className="lg:col-span-6">
              <Reveal variant="fade-up" delayMs={60}>
                <p className="font-mono text-[11px] font-bold uppercase tracking-[0.16em] text-[#F05A28]">
                  {isSi ? "අපේ ආරම්භය සහ ගමන් මග" : "MORATUWA ROOTS · SINCE 1991"}
                </p>
                <h2 className="mt-2 font-display text-3xl font-bold tracking-tight text-[#17191C] sm:text-4xl">
                  {isSi
                    ? "මොරටුවෙන් ඇරඹි විශ්වාසනීය බැටරි සේවාව"
                    : "Rooted in Moratuwa, Built Around Practical Battery Care"}
                </h2>

                <div className="mt-4 space-y-4 text-sm sm:text-base leading-relaxed text-[#77818A]">
                  <p>
                    {isSi
                      ? "බන්දුල බැටරි සේල්ස් ඇන්ඩ් සර්විස් 1991 වසරේදී මොරටුව ප්‍රදේශයේ ආරම්භ වූ අතර, එදා සිට අද දක්වා වාහන හිමියන්ට ප්‍රායෝගික හා අවංක බැටරි සේවාවක් සැපයීම අපගේ මූලික අරමුණ වී ඇත."
                      : "Bandula Battery Sales And Service was established in 1991 with its roots in Moratuwa, Sri Lanka. From the beginning, our focus has been straightforward: help motorists keep their vehicles starting reliably through careful battery inspection, charging, and repair."}
                  </p>
                  <p>
                    {isSi
                      ? "වර්තමානයේ මොරටුව පැරණි ගාලු පාරේ (නො. 05) පිහිටි ප්‍රධාන ආයතනය මගින් මෝටර් රථ, හයිබ්‍රිඩ්, ත්‍රීරෝද රථ සහ යතුරුපැදි සඳහා බැටරි පරීක්ෂාව, චාජ් කිරීම, අලුත්වැඩියාව සහ අවශ්‍ය විටෙක නව බැටරි සවිකිරීම සිදු කෙරේ."
                      : "Today, from our main workshop at No. 05, Old Galle Road, Moratuwa, we serve daily drivers, commercial vehicles, three-wheelers, and motorcycles across Moratuwa, Panadura, Piliyandala, Ratmalana, and surrounding areas."}
                  </p>
                </div>
              </Reveal>
            </div>
          </div>
        </Container>
      </section>

      {/* 3. IMPORTANCE OF BATTERY REPAIR, CHARGING & HONEST INSPECTION */}
      <section className="border-b border-[#E2DED5] bg-[#F5F2EB] py-14 sm:py-20">
        <Container>
          <Reveal variant="fade-up">
            <div className="max-w-2xl">
              <p className="font-mono text-[11px] font-bold uppercase tracking-[0.16em] text-[#285B50]">
                {isSi ? "අපගේ සේවා ප්‍රතිපත්තිය" : "OUR SERVICE PHILOSOPHY"}
              </p>
              <h2 className="mt-2 font-display text-3xl font-bold tracking-tight text-[#17191C] sm:text-4xl">
                {isSi
                  ? "අලුත් බැටරියක් මාරු කිරීමට පෙර නිවැරදි පරීක්ෂාව"
                  : "Why Repair & Charging Come Before Replacement"}
              </h2>
            </div>
          </Reveal>

          <div className="mt-8 grid grid-cols-1 gap-6 lg:grid-cols-3">
            <Reveal variant="fade-up" delayMs={40}>
              <div className="h-full border-t-2 border-[#F05A28] bg-[#FFFFFF] p-6 border-x border-b border-[#E2DED5]">
                <Activity className="h-6 w-6 text-[#F05A28]" aria-hidden="true" />
                <h3 className="mt-4 font-display text-lg font-bold text-[#17191C]">
                  {isSi ? "1. නිවැරදි තත්ත්ව පරීක්ෂාව" : "1. Honest Inspection First"}
                </h3>
                <p className="mt-2 text-sm leading-relaxed text-[#77818A]">
                  {isSi
                    ? "සෑම දුර්වල බැටරියක්ම ඉවත දැමීමට අවශ්‍ය නොවේ. පළමුව වෝල්ටීයතාවය, ටර්මිනල් සහ බැටරි ආවරණය පරීක්ෂා කර සැබෑ තත්ත්වය ඔබට පැහැදිලි කරමු."
                    : "Not every weak battery needs immediate replacement. We inspect physical condition, terminals, and voltage behaviour first so you understand what your battery actually needs."}
                </p>
              </div>
            </Reveal>

            <Reveal variant="fade-up" delayMs={100}>
              <div className="h-full border-t-2 border-[#285B50] bg-[#FFFFFF] p-6 border-x border-b border-[#E2DED5]">
                <BatteryCharging className="h-6 w-6 text-[#285B50]" aria-hidden="true" />
                <h3 className="mt-4 font-display text-lg font-bold text-[#17191C]">
                  {isSi ? "2. ආරක්ෂිත බැටරි චාජ් කිරීම" : "2. Condition-Checked Charging"}
                </h3>
                <p className="mt-2 text-sm leading-relaxed text-[#77818A]">
                  {isSi
                    ? "කෙටි ගමන් හෝ විදුලි පහන් දැල්වී තිබීම නිසා බැස ගිය බැටරියක් අභ්‍යන්තරව හොඳ තත්ත්වයේ පවතී නම්, නිවැරදි චාජ් කිරීමෙන් නැවත භාවිතයට ගත හැකිය."
                    : "When a battery is simply discharged but internally sound, controlled charging matched to its chemistry can restore reliable starting—without unnecessary replacement."}
                </p>
              </div>
            </Reveal>

            <Reveal variant="fade-up" delayMs={160}>
              <div className="h-full border-t-2 border-[#17191C] bg-[#FFFFFF] p-6 border-x border-b border-[#E2DED5]">
                <Wrench className="h-6 w-6 text-[#17191C]" aria-hidden="true" />
                <h3 className="mt-4 font-display text-lg font-bold text-[#17191C]">
                  {isSi ? "3. ආරක්ෂිත අලුත්වැඩියාව" : "3. Honest Repair Limits"}
                </h3>
                <p className="mt-2 text-sm leading-relaxed text-[#77818A]">
                  {isSi
                    ? "සුදුසු බැටරි පමණක් අලුත්වැඩියා කෙරේ. ඉදිමුණු, කාන්දු වන හෝ අභ්‍යන්තර තහඩු හානි වූ බැටරි අලුත්වැඩියා කළ නොහැකි බැවින් ආරක්ෂිතව මාරු කිරීම නිර්දේශ කෙරේ."
                    : "Repairability depends on battery type and condition. Swollen, cracked, leaking, or internally failed batteries cannot be safely repaired, and we tell you upfront when replacement is the safer choice."}
                </p>
              </div>
            </Reveal>
          </div>
        </Container>
      </section>

      {/* 4. RELATIONSHIP BETWEEN BANDULA & CHANDULA + TWO LOCATIONS */}
      <section className="border-b border-white/10 bg-[#252A2E] py-14 sm:py-20 text-white">
        <Container>
          <Reveal variant="fade-up">
            <div className="max-w-3xl">
              <p className="font-mono text-[11px] font-bold uppercase tracking-[0.16em] text-[#F05A28]">
                {isSi ? "අපගේ ව්‍යාපාරික ජාලය" : "MAIN BUSINESS & MOUNT LAVINIA BRANCH"}
              </p>
              <h2 className="mt-2 font-display text-3xl font-bold tracking-tight text-white sm:text-4xl">
                {isSi
                  ? "බන්දුල බැටරි සහ චන්දුල බැටරි අතර සම්බන්ධය"
                  : "Bandula Battery Sales And Service & Chandula Battery Sales & Service"}
              </h2>
              <p className="mt-3 text-sm sm:text-base leading-relaxed text-[#F5F2EB]/80">
                {isSi
                  ? "බන්දුල බැටරි සේල්ස් ඇන්ඩ් සර්විස් යනු මොරටුව ප්‍රධාන ව්‍යාපාරයයි. චන්දුල බැටරි සේල්ස් ඇන්ඩ් සර්විස් යනු ගල්කිස්ස සහ දෙහිවල අවට පාරිභෝගිකයින්ට සේවය සැපයීම සඳහා ක්‍රියාත්මක වන අපගේ ගල්කිස්ස ශාඛාවයි."
                  : "Bandula Battery Sales And Service in Moratuwa is our main business location. Chandula Battery Sales & Service is our Mount Lavinia branch, extending the same straightforward battery testing, charging, and repair assistance to drivers in Mount Lavinia and Dehiwala."}
              </p>
            </div>
          </Reveal>

          <div className="mt-8 grid grid-cols-1 gap-6 lg:grid-cols-2">
            {/* Main Location */}
            <Reveal variant="fade-up" delayMs={60}>
              <article className="flex h-full flex-col justify-between rounded-sm border border-white/15 bg-[#17191C] p-6">
                <div>
                  <span className="inline-block rounded-xs bg-[#F05A28] px-2.5 py-0.5 font-mono text-[10px] font-bold uppercase tracking-wider text-white">
                    {isSi ? "ප්‍රධාන ව්‍යාපාරික ස්ථානය — මොරටුව" : "Main Business Location — Moratuwa"}
                  </span>
                  <h3 className="mt-3 font-display text-2xl font-bold text-white">
                    {mainBranch.name}
                  </h3>
                  <div className="mt-4 space-y-2.5 text-xs sm:text-sm text-[#F5F2EB]/80">
                    <p className="flex items-start gap-2">
                      <MapPin className="mt-0.5 h-4 w-4 shrink-0 text-[#F05A28]" aria-hidden="true" />
                      <span>{mainBranch.address.full}</span>
                    </p>
                    <div className="flex items-start gap-2">
                      <Phone className="mt-0.5 h-4 w-4 shrink-0 text-[#F05A28]" aria-hidden="true" />
                      <div className="flex flex-wrap gap-x-3 gap-y-1 font-bold text-white">
                        {mainBranch.phones.map((p) => (
                          <a key={p.raw} href={p.telHref} className="hover:text-[#F05A28] hover:underline">
                            {p.display}
                          </a>
                        ))}
                      </div>
                    </div>
                    <p className="flex items-start gap-2">
                      <Clock className="mt-0.5 h-4 w-4 shrink-0 text-[#285B50]" aria-hidden="true" />
                      <span>{isSi ? mainBranch.hours.compactSi : mainBranch.hours.compactEn}</span>
                    </p>
                  </div>
                </div>

                <div className="mt-6 flex flex-wrap gap-2.5 border-t border-white/10 pt-4">
                  <a
                    href={mainBranch.primaryPhone.telHref}
                    className="inline-flex min-h-[40px] items-center gap-1.5 rounded-sm bg-[#F05A28] px-4 py-2 text-xs font-bold text-white hover:bg-[#d94d1e]"
                  >
                    <Phone className="h-3.5 w-3.5" aria-hidden="true" />
                    <span>{mainBranch.primaryPhone.display}</span>
                  </a>
                  <a
                    href={buildBranchWhatsAppUrl("moratuwa", lang)}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex min-h-[40px] items-center gap-1.5 rounded-sm bg-[#25D366] px-4 py-2 text-xs font-bold text-[#17191C] hover:bg-[#1EC05B]"
                  >
                    <MessageCircle className="h-3.5 w-3.5" aria-hidden="true" />
                    <span>WhatsApp</span>
                  </a>
                  <a
                    href={mainBranch.maps.directionsUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex min-h-[40px] items-center gap-1.5 rounded-sm border border-white/20 px-4 py-2 text-xs font-bold text-white hover:bg-white/10"
                  >
                    <Navigation className="h-3.5 w-3.5 text-[#F05A28]" aria-hidden="true" />
                    <span>{isSi ? "මගපෙන්වීම" : "Directions"}</span>
                  </a>
                </div>
              </article>
            </Reveal>

            {/* Mount Lavinia Branch */}
            <Reveal variant="fade-up" delayMs={120}>
              <article className="flex h-full flex-col justify-between rounded-sm border border-white/15 bg-[#17191C] p-6">
                <div>
                  <span className="inline-block rounded-xs border border-[#285B50] bg-[#285B50]/25 px-2.5 py-0.5 font-mono text-[10px] font-bold uppercase tracking-wider text-[#F5F2EB]">
                    {isSi ? "ගල්කිස්ස ශාඛාව" : "Mount Lavinia Branch"}
                  </span>
                  <h3 className="mt-3 font-display text-2xl font-bold text-white">
                    {subBranch.name}
                  </h3>
                  <p className="mt-1 text-xs text-[#77818A]">
                    {isSi ? subBranch.relationshipLabelSi : subBranch.relationshipLabel}
                  </p>
                  <div className="mt-4 space-y-2.5 text-xs sm:text-sm text-[#F5F2EB]/80">
                    <p className="flex items-start gap-2">
                      <MapPin className="mt-0.5 h-4 w-4 shrink-0 text-[#F05A28]" aria-hidden="true" />
                      <span>{subBranch.address.full}</span>
                    </p>
                    <p className="flex items-center gap-2 font-bold text-white">
                      <Phone className="h-4 w-4 shrink-0 text-[#F05A28]" aria-hidden="true" />
                      <a href={subBranch.primaryPhone.telHref} className="hover:text-[#F05A28] hover:underline">
                        {subBranch.primaryPhone.display}
                      </a>
                    </p>
                    <p className="flex items-start gap-2">
                      <Clock className="mt-0.5 h-4 w-4 shrink-0 text-[#285B50]" aria-hidden="true" />
                      <span>{isSi ? subBranch.hours.compactSi : subBranch.hours.compactEn}</span>
                    </p>
                  </div>
                </div>

                <div className="mt-6 flex flex-wrap gap-2.5 border-t border-white/10 pt-4">
                  <a
                    href={subBranch.primaryPhone.telHref}
                    className="inline-flex min-h-[40px] items-center gap-1.5 rounded-sm bg-[#F05A28] px-4 py-2 text-xs font-bold text-white hover:bg-[#d94d1e]"
                  >
                    <Phone className="h-3.5 w-3.5" aria-hidden="true" />
                    <span>{subBranch.primaryPhone.display}</span>
                  </a>
                  <a
                    href={buildBranchWhatsAppUrl("mount-lavinia", lang)}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex min-h-[40px] items-center gap-1.5 rounded-sm bg-[#25D366] px-4 py-2 text-xs font-bold text-[#17191C] hover:bg-[#1EC05B]"
                  >
                    <MessageCircle className="h-3.5 w-3.5" aria-hidden="true" />
                    <span>WhatsApp</span>
                  </a>
                  <a
                    href={subBranch.maps.directionsUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex min-h-[40px] items-center gap-1.5 rounded-sm border border-white/20 px-4 py-2 text-xs font-bold text-white hover:bg-white/10"
                  >
                    <Navigation className="h-3.5 w-3.5 text-[#F05A28]" aria-hidden="true" />
                    <span>{isSi ? "මගපෙන්වීම" : "Directions"}</span>
                  </a>
                </div>
              </article>
            </Reveal>
          </div>

          <div className="mt-10 flex flex-wrap items-center justify-between gap-4 border-t border-white/15 pt-8">
            <div className="flex items-center gap-2 text-xs sm:text-sm text-[#F5F2EB]/80">
              <CheckCircle2 className="h-4 w-4 text-[#25D366] shrink-0" aria-hidden="true" />
              <span>
                {isSi
                  ? "බැටරි අලුත්වැඩියාව, චාජ් කිරීම හෝ බැටරි මාරු කිරීම සඳහා අදම විමසන්න."
                  : "Need battery repair, charging, or a replacement check? Visit or message either branch."}
              </span>
            </div>
            <div className="flex flex-wrap gap-3">
              <Link
                href={localizeHref("/battery-repair", lang)}
                className="inline-flex items-center gap-1.5 rounded-sm border border-white/20 px-4 py-2 text-xs font-bold text-white hover:bg-white/10"
              >
                <span>{isSi ? "බැටරි අලුත්වැඩියාව" : "Battery Repair"}</span>
                <ArrowRight className="h-3.5 w-3.5" aria-hidden="true" />
              </Link>
              <Link
                href={localizeHref("/contact", lang)}
                className="inline-flex items-center gap-1.5 rounded-sm bg-[#F05A28] px-4 py-2 text-xs font-bold text-white hover:bg-[#d94d1e]"
              >
                <span>{isSi ? "සම්බන්ධ වන්න" : "Contact Us"}</span>
                <ArrowRight className="h-3.5 w-3.5" aria-hidden="true" />
              </Link>
            </div>
          </div>
        </Container>
      </section>
    </div>
  );
}
