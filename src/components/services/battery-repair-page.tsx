import Link from "next/link";
import Image from "next/image";
import {
  Wrench,
  AlertTriangle,
  CheckCircle2,
  XCircle,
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

export function getBatteryRepairFaqs(lang: Locale) {
  if (lang === "si") {
    return [
      {
        q: "සෑම කාර් බැටරියක්ම අලුත්වැඩියා කළ හැකිද?",
        a: "නැත. බැටරියේ වර්ගය, වයස සහ අභ්‍යන්තර තත්ත්වය මත එය තීරණය වේ. ඉදිමුණු, පැළුණු හෝ කාන්දු වන බැටරි ආරක්ෂිතව අලුත්වැඩියා කළ නොහැක.",
      },
      {
        q: "බැටරි අලුත්වැඩියාවට පෙර පරීක්ෂාවක් සිදු කරන්නේද?",
        a: "ඔව්. අලුත්වැඩියා කිරීමට හෝ චාජ් කිරීමට සුදුසුද යන්න තහවුරු කිරීම සඳහා මුලින්ම බැටරියේ වෝල්ටීයතාවය සහ භෞතික තත්ත්වය පරීක්ෂා කෙරේ.",
      },
      {
        q: "මොරටුව සහ ගල්කිස්ස ශාඛා දෙකෙන්ම මෙම සේවාව ලබා ගත හැකිද?",
        a: "ඔව්. මොරටුව බන්දුල බැටරි ප්‍රධාන ශාඛාවෙන් සහ ගල්කිස්ස චන්දුල බැටරි ශාඛාවෙන් බැටරි පරීක්ෂා සහ අලුත්වැඩියා උපදෙස් ලබා ගත හැකිය.",
      },
    ];
  }
  return [
    {
      q: "Can every faulty battery be repaired?",
      a: "No. Repair suitability depends on the battery type, age, and inspection results. Swollen, leaking, cracked, or internally shorted batteries cannot be safely repaired.",
    },
    {
      q: "Do you inspect the battery before attempting repair?",
      a: "Yes. Every battery is inspected first for physical condition, terminal integrity, and voltage/charge response before recommending repair, charging, or replacement.",
    },
    {
      q: "Which branch provides battery repair?",
      a: "Both Bandula Battery Sales & Service (Moratuwa Main Branch) and Chandula Battery (Mount Lavinia Sub-Branch) can inspect your battery and advise on repair suitability.",
    },
  ];
}

export default function BatteryRepairPage({ lang = "en" }: { lang?: Locale }) {
  const isSi = lang === "si";
  const mainBranch = businessConfig.branches.moratuwa;
  const subBranch = businessConfig.branches["mount-lavinia"];
  const faqs = getBatteryRepairFaqs(lang);

  return (
    <div className="bg-[#F4F1EA] text-[#171B20]">
      {/* Editorial Hero */}
      <section className="border-b border-[#D9DED9] bg-[#171B20] py-10 sm:py-14 text-[#F4F1EA]">
        <Container>
          <Breadcrumb
            items={[
              { label: isSi ? "මුල් පිටුව" : "Home", href: localizeHref("/", lang) },
              { label: isSi ? "බැටරි අලුත්වැඩියාව" : "Battery Repair" },
            ]}
          />
          <div className="mt-5 grid grid-cols-1 items-center gap-8 lg:grid-cols-[1.15fr_0.85fr]">
            <div>
              <div className="inline-flex items-center gap-2 border-l-2 border-[#D87943] pl-3 text-xs font-bold uppercase tracking-[0.16em] text-[#D87943]">
                <Wrench className="h-3.5 w-3.5" aria-hidden="true" />
                <span>{isSi ? "ප්‍රධාන සේවාව 01" : "Primary Service 01"}</span>
              </div>
              <h1 className="mt-3 text-3xl font-black tracking-tight text-white sm:text-4xl">
                {isSi
                  ? "බැටරි අලුත්වැඩියාව සහ පුනරුත්ථාපනය"
                  : "Battery Repair & Reconditioning"}
              </h1>
              <p className="mt-3 text-sm sm:text-base text-[#F4F1EA]/80 leading-relaxed max-w-2xl">
                {isSi
                  ? "මොරටුව බන්දුල බැටරි සේල්ස් ඇන්ඩ් සර්විස් සහ ගල්කිස්ස චන්දුල බැටරි ශාඛාවේදී, බැටරියේ වර්ගය හා තත්ත්වය අනුව සුදුසු බැටරි සඳහා වෘත්තීය පරීක්ෂාව සහ අලුත්වැඩියා සේවා."
                  : "Thorough battery condition inspection and repair services in Moratuwa and Mount Lavinia, performed only where the battery type and physical condition permit."}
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
                  href={buildServiceWhatsAppUrl({ service: "repair", branchId: "moratuwa", lang })}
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
                src="/images/bandula/moratuwa-workshop-interior.jpeg"
                alt={
                  isSi
                    ? "බන්දුල බැටරි අලුත්වැඩියා සහ පරීක්ෂණ වැඩපොළ"
                    : "Bandula Battery Sales & Service workshop for battery inspection and repair"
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

      {/* What Battery Repair Means + Serviceable vs Non-Serviceable */}
      <section className="border-b border-[#D9DED9] bg-[#FFFFFF] py-12 sm:py-16">
        <Container>
          <Reveal>
            <div className="grid grid-cols-1 gap-8 lg:grid-cols-2">
              <div className="rounded-lg border border-[#D9DED9] bg-[#F4F1EA] p-6">
                <p className="text-xs font-bold uppercase tracking-[0.14em] text-[#105452]">
                  {isSi ? "අලුත්වැඩියාවට සුදුසු අවස්ථා" : "When Repair May Be Suitable"}
                </p>
                <h2 className="mt-1.5 text-xl font-black text-[#171B20]">
                  {isSi ? "පරීක්ෂාවෙන් පසු සේවා කළ හැකි ගැටලු" : "Problems That May Be Serviceable"}
                </h2>
                <ul className="mt-4 space-y-3 text-sm text-[#171B20]">
                  {[
                    isSi
                      ? "ටර්මිනල් මලකඩ කෑම, ලිහිල් සම්බන්ධතා හෝ බාහිර පිරිසිදු කිරීම්."
                      : "Terminal corrosion, poor contact, or external connection issues.",
                    isSi
                      ? "නඩත්තු කළ හැකි බැටරි වල ජල මට්ටම හා තත්ත්වය පරීක්ෂා කර සේවා කිරීම."
                      : "Electrolyte/condition servicing on maintainable battery types where casing is intact.",
                    isSi
                      ? "අභ්‍යන්තර හානියක් නොමැතිව දුර්වල වූ බැටරි පරීක්ෂා කර නැවත සක්‍රීය කිරීම."
                      : "Recoverable discharge issues verified through controlled inspection.",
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
                  <AlertTriangle className="h-5 w-5 shrink-0" aria-hidden="true" />
                  <p className="text-xs font-bold uppercase tracking-[0.14em]">
                    {isSi ? "ආරක්ෂිත සීමාවන්" : "When Repair Is Not Suitable"}
                  </p>
                </div>
                <h2 className="mt-1.5 text-xl font-black text-[#171B20]">
                  {isSi ? "අලුත්වැඩියා කළ නොහැකි බැටරි" : "Batteries That Should Be Replaced"}
                </h2>
                <ul className="mt-4 space-y-3 text-sm text-[#68736F]">
                  {[
                    isSi
                      ? "ඉදිමුණු හෝ විකෘති වූ බැටරි ආවරණ."
                      : "Swollen, bulged, or heat-deformed battery casings.",
                    isSi
                      ? "ඇසිඩ් කාන්දු වන හෝ පැළුණු බැටරි."
                      : "Leaking or physically cracked battery housings.",
                    isSi
                      ? "අභ්‍යන්තර තහඩු කැඩුණු හෝ සෛල සම්පූර්ණයෙන්ම අක්‍රීය වූ බැටරි."
                      : "Internally shorted cells or batteries at the end of their service life.",
                  ].map((item) => (
                    <li key={item} className="flex items-start gap-2.5">
                      <XCircle className="mt-0.5 h-4 w-4 shrink-0 text-[#D87943]" aria-hidden="true" />
                      <span>{item}</span>
                    </li>
                  ))}
                </ul>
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
              {isSi ? "මෙම සේවාව ලබා ගත හැකි ශාඛා" : "Available at Both Branches"}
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
                      href={buildServiceWhatsAppUrl({ service: "repair", branchId: branch.id, lang })}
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
                  {isSi ? "බැටරිය චාජ් කර ගැනීමට අවශ්‍යද?" : "Need Battery Charging Instead?"}
                </p>
                <p className="text-xs text-[#68736F] mt-0.5">
                  {isSi
                    ? "අපගේ වෘත්තීය බැටරි චාජ් කිරීමේ සේවාව පිළිබඳ විස්තර බලන්න."
                    : "Read how we test and charge discharged batteries safely."}
                </p>
              </div>
              <Link
                href={localizeHref("/battery-charging", lang)}
                className="inline-flex min-h-[42px] shrink-0 items-center gap-1.5 rounded bg-[#105452] px-4 py-2 text-xs font-bold text-white hover:bg-[#0B3D3B]"
              >
                <span>{isSi ? "බැටරි චාජ් කිරීමේ සේවාව" : "View Battery Charging"}</span>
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
              {isSi ? "බැටරි අලුත්වැඩියාව පිළිබඳ නිතර අසන ප්‍රශ්න" : "Battery Repair FAQs"}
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
