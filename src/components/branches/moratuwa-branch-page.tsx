import Link from "next/link";
import Image from "next/image";
import {
  MapPin,
  Phone,
  MessageCircle,
  Clock,
  Navigation,
  Wrench,
  BatteryCharging,
  ArrowRight,
} from "lucide-react";
import Container from "@/components/shared/container";
import Breadcrumb from "@/components/shared/breadcrumb";
import Reveal from "@/components/shared/reveal";
import { businessConfig } from "@/config/business";
import { buildBranchWhatsAppUrl } from "@/lib/whatsapp";
import { localizeHref, type Locale } from "@/lib/i18n";

export function getMoratuwaFaqs(lang: Locale) {
  if (lang === "si") {
    return [
      {
        q: "මොරටුව බන්දුල බැටරි ප්‍රධාන ශාඛාව පිහිටා ඇත්තේ කොහේද?",
        a: "නො. 05, පැරණි ගාලු පාර, මොරටුව 10400 ලිපිනයේ අපගේ ප්‍රධාන ශාඛාව පිහිටා ඇත.",
      },
      {
        q: "මොරටුව ශාඛාව විවෘතව තබන වේලාවන් මොනවාද?",
        a: "සඳුදා සිට සෙනසුරාදා දක්වා පෙ.ව. 8:30 සිට ප.ව. 6:00 දක්වාත්, ඉරිදා පෙ.ව. 8:30 සිට ප.ව. 12:00 දක්වාත් විවෘතව පවතී.",
      },
      {
        q: "මොරටුව ශාඛාවෙන් බැටරි අලුත්වැඩියාව සහ චාජ් කිරීම ලබා ගත හැකිද?",
        a: "ඔව්. බැටරි පරීක්ෂාව, බැටරි චාජ් කිරීම, සුදුසු බැටරි අලුත්වැඩියාව සහ නව බැටරි සවිකිරීම යන සියලු සේවාවන් ලබා ගත හැකිය.",
      },
    ];
  }
  return [
    {
      q: "Where is Bandula Battery Sales & Service located in Moratuwa?",
      a: "Our main branch is located at No. 05, Old Galle Road, Moratuwa 10400, Sri Lanka.",
    },
    {
      q: "What are the opening hours for the Moratuwa branch?",
      a: "We are open Monday to Saturday from 8:30 AM to 6:00 PM, and Sunday from 8:30 AM to 12:00 PM.",
    },
    {
      q: "What services are available at the Moratuwa main branch?",
      a: "We provide battery testing and diagnosis, battery charging, battery repair where suitable, and replacement battery sales and fitment.",
    },
  ];
}

export default function MoratuwaBranchPage({ lang = "en" }: { lang?: Locale }) {
  const isSi = lang === "si";
  const branch = businessConfig.branches.moratuwa;
  const subBranch = businessConfig.branches["mount-lavinia"];
  const whatsappUrl = buildBranchWhatsAppUrl("moratuwa", lang);
  const faqs = getMoratuwaFaqs(lang);

  return (
    <div className="bg-[#F5F2EB] text-[#17191C]">
      {/* Main Branch Split Hero */}
      <section className="border-b border-[#E2DED5] bg-[#17191C] py-10 sm:py-14 text-[#F5F2EB]">
        <Container>
          <Breadcrumb
            items={[
              { label: isSi ? "මුල් පිටුව" : "Home", href: localizeHref("/", lang) },
              { label: isSi ? "මොරටුව ප්‍රධාන ශාඛාව" : "Moratuwa Main Location" },
            ]}
          />
          <div className="mt-5 grid grid-cols-1 items-center gap-8 lg:grid-cols-[1.15fr_0.85fr]">
            <div>
              <span className="inline-block rounded-xs bg-[#F05A28] px-3 py-1 font-mono text-[11px] font-bold uppercase tracking-wider text-white">
                {isSi ? branch.relationshipLabelSi : branch.relationshipLabel}
              </span>
              <h1 className="mt-3 font-display text-3xl font-bold tracking-tight text-white sm:text-4xl">
                {isSi
                  ? "මොරටුව බැටරි අලුත්වැඩියා සහ චාජ් කිරීම — බන්දුල බැටරි සේල්ස් ඇන්ඩ් සර්විස්"
                  : "Battery Repair & Charging in Moratuwa | Bandula Battery Sales And Service"}
              </h1>
              <p className="mt-3 text-sm sm:text-base text-[#F5F2EB]/80 leading-relaxed">
                {isSi
                  ? "1991 සිට මොරටුව පැරණි ගාලු පාරේ පිහිටි බන්දුල බැටරි සේල්ස් ඇන්ඩ් සර්විස් ප්‍රධාන ආයතනයෙන් මොරටුව, පානදුර, පිළියන්දල සහ රත්මලාන අවට රියදුරන්ට බැටරි පරීක්ෂාව, චාජ් කිරීම, අලුත්වැඩියාව සහ බැටරි සවිකිරීම."
                  : "Visit Bandula Battery Sales And Service — our main location on Old Galle Road, Moratuwa — serving drivers from Moratuwa, Panadura, Piliyandala, and Ratmalana with battery repair, battery charging, testing, and replacement."}
              </p>

              <div className="mt-5 space-y-2 text-sm text-[#F4F1EA]/90">
                <p className="flex items-start gap-2">
                  <MapPin className="mt-0.5 h-4 w-4 shrink-0 text-[#D87943]" aria-hidden="true" />
                  <span>{branch.address.full}</span>
                </p>
                <p className="flex items-start gap-2">
                  <Clock className="mt-0.5 h-4 w-4 shrink-0 text-[#D87943]" aria-hidden="true" />
                  <span>
                    {isSi
                      ? `${branch.hours.weekdayDisplaySi} | ${branch.hours.sundayDisplaySi}`
                      : `${branch.hours.weekdayDisplayEn} | ${branch.hours.sundayDisplayEn}`}
                  </span>
                </p>
              </div>

              <div className="mt-6 flex flex-wrap gap-3">
                <a
                  href={branch.primaryPhone.telHref}
                  className="inline-flex min-h-[44px] items-center gap-2 rounded bg-[#105452] px-4 py-2.5 text-xs sm:text-sm font-bold text-white hover:bg-[#0B3D3B]"
                >
                  <Phone className="h-4 w-4 text-[#D87943]" aria-hidden="true" />
                  <span>{isSi ? `අමතන්න (${branch.primaryPhone.display})` : `Call ${branch.primaryPhone.display}`}</span>
                </a>
                <a
                  href={whatsappUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex min-h-[44px] items-center gap-2 rounded bg-[#25D366] px-4 py-2.5 text-xs sm:text-sm font-bold text-[#171B20] hover:bg-[#1EC05B]"
                >
                  <MessageCircle className="h-4 w-4" aria-hidden="true" />
                  <span>{isSi ? "WhatsApp මොරටුව" : "WhatsApp Moratuwa"}</span>
                </a>
                <a
                  href={branch.maps.directionsUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex min-h-[44px] items-center gap-2 rounded border border-white/25 bg-white/5 px-4 py-2.5 text-xs sm:text-sm font-bold text-white hover:bg-white/15"
                >
                  <Navigation className="h-4 w-4 text-[#D87943]" aria-hidden="true" />
                  <span>{isSi ? "මගපෙන්වීම" : "Get Directions"}</span>
                </a>
              </div>
            </div>

            <div className="relative aspect-[4/3] w-full overflow-hidden rounded-lg border border-white/15">
              <Image
                src="/images/bandula/moratuwa-storefront.jpg"
                alt={
                  isSi
                    ? "මොරටුව බන්දුල බැටරි ප්‍රධාන ශාඛාව"
                    : "Bandula Battery Sales & Service Moratuwa main branch"
                }
                fill
                priority
                sizes="(max-width: 1024px) 100vw, 42vw"
                className="object-cover"
              />
            </div>
          </div>
        </Container>
      </section>

      {/* Contact Numbers & Services */}
      <section className="border-b border-[#D9DED9] bg-[#FFFFFF] py-12 sm:py-16">
        <Container>
          <Reveal>
            <div className="grid grid-cols-1 gap-6 lg:grid-cols-12">
              <div className="lg:col-span-7 rounded-lg border border-[#D9DED9] bg-[#F4F1EA] p-6">
                <h2 className="text-xl font-black text-[#171B20]">
                  {isSi ? "මොරටුව ශාඛා දුරකථන අංක" : "Moratuwa Direct Contact Numbers"}
                </h2>
                <div className="mt-4 grid grid-cols-1 gap-3 sm:grid-cols-3">
                  {branch.phones.map((p) => (
                    <a
                      key={p.raw}
                      href={p.telHref}
                      className="flex flex-col rounded border border-[#D9DED9] bg-white p-3.5 hover:border-[#105452] transition-colors"
                    >
                      <span className="text-[11px] font-semibold text-[#68736F]">{p.label}</span>
                      <span className="mt-1 text-sm font-black text-[#171B20]">{p.display}</span>
                    </a>
                  ))}
                </div>
              </div>

              <div className="lg:col-span-5 rounded-lg border border-[#D9DED9] bg-[#F4F1EA] p-6">
                <h2 className="text-xl font-black text-[#171B20]">
                  {isSi ? "ප්‍රධාන සේවාවන්" : "Services at Moratuwa"}
                </h2>
                <div className="mt-4 space-y-2.5">
                  <Link
                    href={localizeHref("/battery-repair", lang)}
                    className="flex items-center justify-between rounded border border-[#D9DED9] bg-white p-3.5 hover:border-[#105452]"
                  >
                    <span className="flex items-center gap-2 text-sm font-bold text-[#171B20]">
                      <Wrench className="h-4 w-4 text-[#D87943]" aria-hidden="true" />
                      {isSi ? "බැටරි අලුත්වැඩියාව" : "Battery Repair"}
                    </span>
                    <ArrowRight className="h-4 w-4 text-[#68736F]" aria-hidden="true" />
                  </Link>
                  <Link
                    href={localizeHref("/battery-charging", lang)}
                    className="flex items-center justify-between rounded border border-[#D9DED9] bg-white p-3.5 hover:border-[#105452]"
                  >
                    <span className="flex items-center gap-2 text-sm font-bold text-[#171B20]">
                      <BatteryCharging className="h-4 w-4 text-[#105452]" aria-hidden="true" />
                      {isSi ? "බැටරි චාජ් කිරීම" : "Battery Charging"}
                    </span>
                    <ArrowRight className="h-4 w-4 text-[#68736F]" aria-hidden="true" />
                  </Link>
                  <Link
                    href={localizeHref("/branches/mount-lavinia", lang)}
                    className="flex items-center justify-between rounded border border-[#D9DED9] bg-white p-3.5 hover:border-[#105452]"
                  >
                    <span className="text-xs font-bold text-[#105452]">
                      {isSi
                        ? `අනුබද්ධ ශාඛාව: ${subBranch.name} (ගල්කිස්ස)`
                        : `Sub-Branch: ${subBranch.name} (Mount Lavinia)`}
                    </span>
                    <ArrowRight className="h-4 w-4 text-[#68736F]" aria-hidden="true" />
                  </Link>
                </div>
              </div>
            </div>
          </Reveal>
        </Container>
      </section>

      {/* FAQs */}
      <section className="bg-[#F4F1EA] py-12 sm:py-16">
        <Container>
          <Reveal>
            <h2 className="text-2xl font-black text-[#171B20]">
              {isSi ? "මොරටුව ශාඛාව පිළිබඳ නිතර අසන ප්‍රශ්න" : "Moratuwa Branch FAQs"}
            </h2>
            <div className="mt-6 grid grid-cols-1 gap-4 md:grid-cols-3">
              {faqs.map((faq) => (
                <div key={faq.q} className="rounded-lg border border-[#D9DED9] bg-white p-5">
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
