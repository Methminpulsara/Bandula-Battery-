import Link from "next/link";
import Image from "next/image";
import {
  BatteryCharging,
  AlertCircle,
  CheckCircle2,
  Phone,
  MessageCircle,
  ArrowRight,
  MapPin,
} from "lucide-react";
import Container from "@/components/shared/container";
import Breadcrumb from "@/components/shared/breadcrumb";
import Reveal from "@/components/shared/reveal";
import { businessConfig } from "@/config/business";
import { buildServiceWhatsAppUrl } from "@/lib/whatsapp";
import { localizeHref, type Locale } from "@/lib/i18n";

export function getBatteryChargingFaqs(lang: Locale) {
  if (lang === "si") {
    return [
      {
        q: "බැටරි චාජ් කිරීමෙන් සෑම දුර්වල බැටරියක්ම යථා තත්ත්වයට පත් වේද?",
        a: "නැත. බැටරිය අභ්‍යන්තරව හානි වී හෝ ආයු කාලය අවසන් වී ඇත්නම් චාජ් කිරීමෙන් පමණක් එය යථා තත්ත්වයට පත් කළ නොහැක. චාජ් කිරීමට පෙර අපි බැටරියේ තත්ත්වය පරීක්ෂා කරන්නෙමු.",
      },
      {
        q: "මගේ වාහනයෙන් බැටරිය ගලවා ගෙනැවිත් චාජ් කළ හැකිද?",
        a: "ඔව්. මොරටුව බන්දුල බැටරි ප්‍රධාන ශාඛාවට හෝ ගල්කිස්ස චන්දුල බැටරි ශාඛාවට බැටරිය ගෙනැවිත් පරීක්ෂා කර චාජ් කර ගත හැකිය.",
      },
      {
        q: "චාජ් කිරීමට පෙර බැටරිය පරීක්ෂා කරන්නේ ඇයි?",
        a: "බැටරියේ වර්ගය (MF, AGM, EFB හෝ Standard) සහ තත්ත්වය අනුව නිවැරදි ආරෝපණ ක්‍රමය තෝරා ගැනීමටත්, හානි වූ බැටරි ආරක්ෂිතව හඳුනා ගැනීමටත් පරීක්ෂාව අත්‍යවශ්‍ය වේ.",
      },
    ];
  }
  return [
    {
      q: "Will charging restore every dead or weak battery?",
      a: "No. Charging can recharge a discharged battery that is still healthy, but it cannot restore a battery with damaged internal cells or one that has reached the end of its service life.",
    },
    {
      q: "Can I bring a loose battery to your shop for charging?",
      a: "Yes. You can bring your battery or vehicle to either our Moratuwa main branch or Chandula Battery in Mount Lavinia for condition checking and charging.",
    },
    {
      q: "Why do you check the battery condition before charging?",
      a: "Different battery types (standard, MF, EFB, AGM) require appropriate charging care, and damaged or leaking batteries should not be placed on a charger.",
    },
  ];
}

export default function BatteryChargingPage({ lang = "en" }: { lang?: Locale }) {
  const isSi = lang === "si";
  const mainBranch = businessConfig.branches.moratuwa;
  const subBranch = businessConfig.branches["mount-lavinia"];
  const faqs = getBatteryChargingFaqs(lang);

  return (
    <div className="bg-[#F4F1EA] text-[#171B20]">
      {/* Hero */}
      <section className="border-b border-[#D9DED9] bg-[#171B20] py-10 sm:py-14 text-[#F4F1EA]">
        <Container>
          <Breadcrumb
            items={[
              { label: isSi ? "මුල් පිටුව" : "Home", href: localizeHref("/", lang) },
              { label: isSi ? "බැටරි චාජ් කිරීම" : "Battery Charging" },
            ]}
          />
          <div className="mt-5 grid grid-cols-1 items-center gap-8 lg:grid-cols-[1.15fr_0.85fr]">
            <div>
              <div className="inline-flex items-center gap-2 border-l-2 border-[#D87943] pl-3 text-xs font-bold uppercase tracking-[0.16em] text-[#D87943]">
                <BatteryCharging className="h-3.5 w-3.5" aria-hidden="true" />
                <span>{isSi ? "ප්‍රධාන සේවාව 02" : "Primary Service 02"}</span>
              </div>
              <h1 className="mt-3 text-3xl font-black tracking-tight text-white sm:text-4xl">
                {isSi
                  ? "වෘත්තීය බැටරි චාජ් කිරීමේ සේවාව"
                  : "Battery Charging & Assessment Service"}
              </h1>
              <p className="mt-3 text-sm sm:text-base text-[#F4F1EA]/80 leading-relaxed max-w-2xl">
                {isSi
                  ? "මොරටුව සහ ගල්කිස්ස ශාඛාවලදී මෝටර් රථ, ත්‍රීරෝද රථ සහ යතුරුපැදි බැටරි ඒවායේ වර්ගය හා තත්ත්වය අනුව ආරක්ෂිතව චාජ් කර දෙනු ලැබේ."
                  : "Safe, condition-checked battery charging in Moratuwa and Mount Lavinia for cars, three-wheelers, and motorcycles."}
              </p>

              <div className="mt-6 flex flex-wrap gap-3">
                <a
                  href={mainBranch.primaryPhone.telHref}
                  className="inline-flex min-h-[44px] items-center gap-2 rounded bg-[#D87943] px-4 py-2.5 text-xs sm:text-sm font-bold text-[#171B20] hover:bg-[#B95F2D] hover:text-white transition-colors"
                >
                  <Phone className="h-4 w-4" aria-hidden="true" />
                  <span>
                    {isSi
                      ? `මොරටුව අමතන්න (${mainBranch.primaryPhone.display})`
                      : `Call Moratuwa (${mainBranch.primaryPhone.display})`}
                  </span>
                </a>
                <a
                  href={buildServiceWhatsAppUrl({ service: "charging", branchId: "moratuwa", lang })}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex min-h-[44px] items-center gap-2 rounded bg-[#25D366] px-4 py-2.5 text-xs sm:text-sm font-bold text-[#171B20] hover:bg-[#1EC05B] transition-colors"
                >
                  <MessageCircle className="h-4 w-4" aria-hidden="true" />
                  <span>{isSi ? "WhatsApp මගින් විමසන්න" : "WhatsApp Enquiry"}</span>
                </a>
              </div>
            </div>

            <div className="relative aspect-[4/3] w-full overflow-hidden rounded-lg border border-white/15">
              <Image
                src="/images/bandula/yuasa-efb-start-stop-batteries.jpg"
                alt={
                  isSi
                    ? "වාහන බැටරි පරීක්ෂාව සහ චාජ් කිරීමේ සේවාව"
                    : "Automotive battery charging and condition assessment"
                }
                fill
                priority
                sizes="(max-width: 1024px) 100vw, 40vw"
                className="object-cover"
              />
            </div>
          </div>
        </Container>
      </section>

      {/* Discharged vs Permanently Deteriorated */}
      <section className="border-b border-[#D9DED9] bg-[#FFFFFF] py-12 sm:py-16">
        <Container>
          <Reveal>
            <div className="grid grid-cols-1 gap-8 lg:grid-cols-2">
              <div className="rounded-lg border border-[#D9DED9] bg-[#F4F1EA] p-6">
                <p className="text-xs font-bold uppercase tracking-[0.14em] text-[#105452]">
                  {isSi ? "චාජ් කිරීම සුදුසු අවස්ථා" : "Discharged vs. Deteriorated"}
                </p>
                <h2 className="mt-1.5 text-xl font-black text-[#171B20]">
                  {isSi ? "විදුලිය බැස ගිය සෞඛ්‍ය සම්පන්න බැටරි" : "When Charging Helps"}
                </h2>
                <ul className="mt-4 space-y-3 text-sm text-[#171B20]">
                  {[
                    isSi
                      ? "විදුලි පහන් දැල්වී තිබීම හෝ වාහනය දිගු කලක් නවතා තිබීම නිසා විදුලිය බැස ගිය බැටරි."
                      : "Batteries drained by lights left on or infrequent short-trip driving.",
                    isSi
                      ? "චාජ් කිරීමට පෙර බැටරි වර්ගය (Standard, MF, EFB, AGM) පරීක්ෂා කිරීම."
                      : "Pre-charge check of battery type (Standard, MF, EFB, AGM) and casing safety.",
                    isSi
                      ? "චාජ් කිරීමෙන් පසු බැටරිය චාජ් රඳවා ගන්නේද යන්න පරීක්ෂා කිරීම."
                      : "Post-charge check to verify the battery is holding charge properly.",
                  ].map((item) => (
                    <li key={item} className="flex items-start gap-2.5">
                      <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-[#105452]" aria-hidden="true" />
                      <span>{item}</span>
                    </li>
                  ))}
                </ul>
              </div>

              <div className="rounded-lg border border-[#D87943]/50 bg-[#FFFFFF] p-6">
                <div className="flex items-center gap-2 text-[#D87943]">
                  <AlertCircle className="h-5 w-5 shrink-0" aria-hidden="true" />
                  <p className="text-xs font-bold uppercase tracking-[0.14em]">
                    {isSi ? "වැදගත් කරුණක්" : "Suitability Notice"}
                  </p>
                </div>
                <h2 className="mt-1.5 text-xl font-black text-[#171B20]">
                  {isSi ? "සෑම බැටරියක්ම චාජ් කිරීමෙන් සුව නොවේ" : "Charging Cannot Fix Internal Failure"}
                </h2>
                <p className="mt-3 text-sm leading-relaxed text-[#68736F]">
                  {isSi
                    ? "බැටරිය අභ්‍යන්තරව හානි වී ඇත්නම් හෝ එහි සේවා කාලය අවසන් වී ඇත්නම්, චාජ් කිරීමෙන් පමණක් එය නැවත ක්‍රියාත්මක තත්ත්වයට පත් කළ නොහැක. පරීක්ෂාවෙන් පසු බැටරිය චාජ් රඳවා නොගන්නේ නම් අපි ඒ බව ඔබට පැහැදිලිව දන්වන්නෙමු."
                    : "A permanently deteriorated battery with worn-out internal cells will not hold a charge even after charging. We always check condition first so you get an honest answer rather than wasted time."}
                </p>
              </div>
            </div>
          </Reveal>
        </Container>
      </section>

      {/* Branches & Related Service */}
      <section className="border-b border-[#D9DED9] bg-[#F4F1EA] py-12 sm:py-16">
        <Container>
          <Reveal>
            <h2 className="text-2xl font-black text-[#171B20]">
              {isSi ? "බැටරි චාජ් කර ගැනීමට පිවිසිය හැකි ශාඛා" : "Visit Either Branch for Charging"}
            </h2>
            <div className="mt-6 grid grid-cols-1 gap-6 md:grid-cols-2">
              {[mainBranch, subBranch].map((branch) => (
                <div key={branch.id} className="rounded-lg border border-[#D9DED9] bg-[#FFFFFF] p-6">
                  <p className="text-[11px] font-bold uppercase tracking-wider text-[#105452]">
                    {isSi ? branch.relationshipLabelSi : branch.relationshipLabel}
                  </p>
                  <h3 className="mt-1 text-lg font-black text-[#171B20]">{branch.name}</h3>
                  <p className="mt-1.5 flex items-start gap-2 text-xs text-[#68736F]">
                    <MapPin className="mt-0.5 h-3.5 w-3.5 shrink-0 text-[#D87943]" aria-hidden="true" />
                    <span>{branch.address.full}</span>
                  </p>
                  <div className="mt-4 flex flex-wrap gap-2">
                    <a
                      href={branch.primaryPhone.telHref}
                      className="inline-flex min-h-[40px] items-center gap-1.5 rounded bg-[#171B20] px-3.5 py-2 text-xs font-bold text-white hover:bg-[#105452]"
                    >
                      <Phone className="h-3.5 w-3.5 text-[#D87943]" aria-hidden="true" />
                      <span>{branch.primaryPhone.display}</span>
                    </a>
                    <a
                      href={buildServiceWhatsAppUrl({ service: "charging", branchId: branch.id, lang })}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex min-h-[40px] items-center gap-1.5 rounded bg-[#25D366] px-3.5 py-2 text-xs font-bold text-[#171B20] hover:bg-[#1EC05B]"
                    >
                      <MessageCircle className="h-3.5 w-3.5" aria-hidden="true" />
                      <span>WhatsApp</span>
                    </a>
                    <Link
                      href={localizeHref(`/branches/${branch.id}`, lang)}
                      className="inline-flex min-h-[40px] items-center gap-1 rounded border border-[#D9DED9] px-3.5 py-2 text-xs font-bold text-[#171B20] hover:bg-[#F4F1EA]"
                    >
                      <span>{isSi ? "ශාඛා විස්තර" : "Branch Details"}</span>
                      <ArrowRight className="h-3.5 w-3.5" aria-hidden="true" />
                    </Link>
                  </div>
                </div>
              ))}
            </div>

            <div className="mt-8 rounded-lg border border-[#D9DED9] bg-[#FFFFFF] p-5 flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
              <div>
                <p className="text-sm font-bold text-[#171B20]">
                  {isSi ? "බැටරි අලුත්වැඩියා සේවාව ගැන දැනගැනීමට අවශ්‍යද?" : "Need Battery Repair Inspection?"}
                </p>
                <p className="text-xs text-[#68736F] mt-0.5">
                  {isSi
                    ? "බැටරි අලුත්වැඩියා සහ පුනරුත්ථාපන සේවාව පිළිබඳ විස්තර බලන්න."
                    : "Learn how we assess whether a battery can be repaired or reconditioned."}
                </p>
              </div>
              <Link
                href={localizeHref("/battery-repair", lang)}
                className="inline-flex min-h-[42px] shrink-0 items-center gap-1.5 rounded bg-[#105452] px-4 py-2 text-xs font-bold text-white hover:bg-[#0B3D3B]"
              >
                <span>{isSi ? "බැටරි අලුත්වැඩියා සේවාව" : "View Battery Repair"}</span>
                <ArrowRight className="h-3.5 w-3.5" aria-hidden="true" />
              </Link>
            </div>
          </Reveal>
        </Container>
      </section>

      {/* FAQs */}
      <section className="bg-[#FFFFFF] py-12 sm:py-16">
        <Container>
          <Reveal>
            <h2 className="text-2xl font-black text-[#171B20]">
              {isSi ? "බැටරි චාජ් කිරීම පිළිබඳ නිතර අසන ප්‍රශ්න" : "Battery Charging FAQs"}
            </h2>
            <div className="mt-6 grid grid-cols-1 gap-4 md:grid-cols-3">
              {faqs.map((faq) => (
                <div key={faq.q} className="rounded-lg border border-[#D9DED9] bg-[#F4F1EA] p-5">
                  <h3 className="text-sm font-bold text-[#171B20]">{faq.q}</h3>
                  <p className="mt-2 text-xs leading-relaxed text-[#68736F]">{faq.a}</p>
                </div>
              ))}
            </div>
          </Reveal>
        </Container>
      </section>
    </div>
  );
}
