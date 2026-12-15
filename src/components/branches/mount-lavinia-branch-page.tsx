import Link from "next/link";
import {
  MapPin,
  Phone,
  MessageCircle,
  Clock,
  Navigation,
  Wrench,
  BatteryCharging,
  ArrowRight,
  Info,
} from "lucide-react";
import Container from "@/components/shared/container";
import Breadcrumb from "@/components/shared/breadcrumb";
import Reveal from "@/components/shared/reveal";
import { businessConfig } from "@/config/business";
import { buildBranchWhatsAppUrl } from "@/lib/whatsapp";
import { localizeHref, type Locale } from "@/lib/i18n";

export function getMountLaviniaFaqs(lang: Locale) {
  if (lang === "si") {
    return [
      {
        q: "චන්දුල බැටරි සේල්ස් ඇන්ඩ් සර්විස් සහ බන්දුල බැටරි සේල්ස් ඇන්ඩ් සර්විස් අතර සම්බන්ධය කුමක්ද?",
        a: "චන්දුල බැටරි සේල්ස් ඇන්ඩ් සර්විස් යනු මොරටුව බන්දුල බැටරි සේල්ස් ඇන්ඩ් සර්විස් ආයතනයේ ගල්කිස්ස ශාඛාවයි.",
      },
      {
        q: "ගල්කිස්ස චන්දුල බැටරි සේල්ස් ඇන්ඩ් සර්විස් ශාඛාව සම්බන්ධ කර ගන්නේ කෙසේද?",
        a: "011-4374432 දුරකථන අංකයෙන් ගල්කිස්ස ශාඛාවට සෘජුවම ඇමතිය හැකි අතර, 077-7438888 අංකයෙන් WhatsApp මගින්ද විමසිය හැකිය.",
      },
      {
        q: "ගල්කිස්ස ශාඛාවේ විවෘත වේලාවන් තහවුරු කර ගන්නේ කෙසේද?",
        a: "පැමිණීමට පෙර 011-4374432 අමතා ගල්කිස්ස ශාඛාවේ විවෘත වේලාවන් තහවුරු කර ගන්න.",
      },
    ];
  }
  return [
    {
      q: "Is Chandula Battery Sales & Service part of Bandula Battery Sales And Service?",
      a: "Yes. Chandula Battery Sales & Service is the Mount Lavinia branch of Bandula Battery Sales And Service.",
    },
    {
      q: "How can I contact Chandula Battery Sales & Service in Mount Lavinia?",
      a: "You can call the Mount Lavinia branch directly on 011-4374432, or message our shared WhatsApp number 077-7438888.",
    },
    {
      q: "What are the opening hours for the Mount Lavinia branch?",
      a: "Please call 011-4374432 to confirm the Mount Lavinia branch opening hours before visiting.",
    },
  ];
}

export default function MountLaviniaBranchPage({ lang = "en" }: { lang?: Locale }) {
  const isSi = lang === "si";
  const branch = businessConfig.branches["mount-lavinia"];
  const mainBranch = businessConfig.branches.moratuwa;
  const whatsappUrl = buildBranchWhatsAppUrl("mount-lavinia", lang);
  const faqs = getMountLaviniaFaqs(lang);

  return (
    <div className="bg-[#F5F2EB] text-[#17191C]">
      {/* Distinct Editorial Header for Mount Lavinia Branch */}
      <section className="border-b border-white/10 bg-[#252A2E] py-10 sm:py-14 text-white">
        <Container>
          <Breadcrumb
            items={[
              { label: isSi ? "මුල් පිටුව" : "Home", href: localizeHref("/", lang) },
              { label: isSi ? "චන්දුල බැටරි සේල්ස් ඇන්ඩ් සර්විස්" : "Chandula Battery Sales & Service" },
            ]}
          />
          <div className="mt-5 grid grid-cols-1 gap-8 lg:grid-cols-[1.2fr_0.8fr] lg:items-center">
            <div>
              <span className="inline-block rounded-xs border border-[#285B50] bg-[#285B50]/25 px-3 py-1 font-mono text-[11px] font-bold uppercase tracking-wider text-[#F5F2EB]">
                {isSi ? branch.relationshipLabelSi : branch.relationshipLabel}
              </span>
              <h1 className="mt-3 font-display text-3xl font-bold tracking-tight sm:text-4xl">
                {isSi
                  ? "ගල්කිස්ස බැටරි අලුත්වැඩියා සහ චාජ් කිරීම | චන්දුල බැටරි සේල්ස් ඇන්ඩ් සර්විස්"
                  : "Battery Repair & Charging in Mount Lavinia | Chandula Battery Sales & Service"}
              </h1>
              <p className="mt-3 text-sm sm:text-base text-[#F5F2EB]/85 leading-relaxed">
                {isSi
                  ? "බන්දුල බැටරි සේල්ස් ඇන්ඩ් සර්විස් හි ගල්කිස්ස ශාඛාව වන චන්දුල බැටරි සේල්ස් ඇන්ඩ් සර්විස් වෙතින් ගල්කිස්ස සහ දෙහිවල අවට රියදුරන්ට බැටරි පරීක්ෂාව, චාජ් කිරීම සහ අලුත්වැඩියා සේවා."
                  : "Chandula Battery Sales & Service is the Mount Lavinia branch of Bandula Battery Sales And Service, serving motorists in Mount Lavinia, Dehiwala, and Ratmalana with battery testing, charging, and repair assistance."}
              </p>

              <div className="mt-6 flex flex-wrap gap-3">
                <a
                  href={branch.primaryPhone.telHref}
                  className="inline-flex min-h-[44px] items-center gap-2 rounded-sm bg-[#F05A28] px-4 py-2.5 text-xs sm:text-sm font-bold text-white hover:bg-[#d94d1e]"
                >
                  <Phone className="h-4 w-4" aria-hidden="true" />
                  <span>{isSi ? `අමතන්න (${branch.primaryPhone.display})` : `Call ${branch.primaryPhone.display}`}</span>
                </a>
                <a
                  href={whatsappUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex min-h-[44px] items-center gap-2 rounded-sm bg-[#25D366] px-4 py-2.5 text-xs sm:text-sm font-bold text-[#17191C] hover:bg-[#1EC05B]"
                >
                  <MessageCircle className="h-4 w-4" aria-hidden="true" />
                  <span>{isSi ? "WhatsApp ගල්කිස්ස" : "WhatsApp Mount Lavinia"}</span>
                </a>
                <a
                  href={branch.maps.directionsUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex min-h-[44px] items-center gap-2 rounded-sm border border-white/25 bg-white/10 px-4 py-2.5 text-xs sm:text-sm font-bold text-white hover:bg-white/20"
                >
                  <Navigation className="h-4 w-4 text-[#F05A28]" aria-hidden="true" />
                  <span>{isSi ? "මගපෙන්වීම" : "Get Directions"}</span>
                </a>
              </div>
            </div>

            {/* Structured Branch Summary Panel */}
            <div className="rounded-sm border border-white/15 bg-[#17191C] p-6 space-y-3 text-sm">
              <p className="font-mono text-[11px] font-bold uppercase tracking-[0.15em] text-[#F05A28]">
                {isSi ? "ශාඛා තොරතුරු" : "Branch Quick Facts"}
              </p>
              <p className="flex items-start gap-2.5 text-[#F4F1EA]">
                <MapPin className="mt-0.5 h-4 w-4 shrink-0 text-[#D87943]" aria-hidden="true" />
                <span>{branch.address.full}</span>
              </p>
              <p className="flex items-center gap-2.5 text-[#F4F1EA]">
                <Phone className="h-4 w-4 shrink-0 text-[#25D366]" aria-hidden="true" />
                <a href={branch.primaryPhone.telHref} className="font-bold hover:underline">
                  {branch.primaryPhone.display}
                </a>
              </p>
              <p className="flex items-start gap-2.5 text-xs text-[#F4F1EA]/80">
                <Clock className="mt-0.5 h-4 w-4 shrink-0 text-[#D87943]" aria-hidden="true" />
                <span>{isSi ? branch.hours.unverifiedNoteSi : branch.hours.unverifiedNoteEn}</span>
              </p>
            </div>
          </div>
        </Container>
      </section>

      {/* Parent Relationship + Services */}
      <section className="border-b border-[#D9DED9] bg-[#FFFFFF] py-12 sm:py-16">
        <Container>
          <Reveal>
            <div className="grid grid-cols-1 gap-6 lg:grid-cols-2">
              <div className="rounded-lg border border-[#D9DED9] bg-[#F4F1EA] p-6">
                <h2 className="text-xl font-black text-[#171B20]">
                  {isSi ? "ලිපිනය සහ පැමිණීමට පෙර තහවුරු කිරීම" : "Address & Visit Confirmation"}
                </h2>
                <p className="mt-3 text-sm text-[#171B20]">
                  <strong>{isSi ? "ලිපිනය:" : "Owner-Provided Address:"}</strong> {branch.address.full}
                </p>
                <div className="mt-4 flex items-start gap-2.5 rounded border border-[#D87943]/40 bg-white p-3.5 text-xs text-[#68736F]">
                  <Info className="mt-0.5 h-4 w-4 shrink-0 text-[#D87943]" aria-hidden="true" />
                  <span>
                    {isSi
                      ? "පැමිණීමට පෙර 011-4374432 අමතා ගල්කිස්ස ශාඛාවේ විවෘත වේලාවන් සහ ස්ථානය තහවුරු කර ගන්න."
                      : "Please call 011-4374432 to confirm Mount Lavinia branch opening hours and directions before visiting."}
                  </span>
                </div>
              </div>

              <div className="rounded-lg border border-[#D9DED9] bg-[#F4F1EA] p-6">
                <h2 className="text-xl font-black text-[#171B20]">
                  {isSi ? "සේවාවන් සහ ප්‍රධාන ශාඛාව" : "Services & Parent Branch"}
                </h2>
                <div className="mt-4 space-y-2.5">
                  <Link
                    href={localizeHref("/battery-repair", lang)}
                    className="flex items-center justify-between rounded border border-[#D9DED9] bg-white p-3.5 hover:border-[#105452]"
                  >
                    <span className="flex items-center gap-2 text-sm font-bold text-[#171B20]">
                      <Wrench className="h-4 w-4 text-[#D87943]" aria-hidden="true" />
                      {isSi ? "බැටරි අලුත්වැඩියාව" : "Battery Repair & Reconditioning"}
                    </span>
                    <ArrowRight className="h-4 w-4 text-[#68736F]" aria-hidden="true" />
                  </Link>
                  <Link
                    href={localizeHref("/battery-charging", lang)}
                    className="flex items-center justify-between rounded border border-[#D9DED9] bg-white p-3.5 hover:border-[#105452]"
                  >
                    <span className="flex items-center gap-2 text-sm font-bold text-[#171B20]">
                      <BatteryCharging className="h-4 w-4 text-[#105452]" aria-hidden="true" />
                      {isSi ? "බැටරි චාජ් කිරීම" : "Battery Charging Service"}
                    </span>
                    <ArrowRight className="h-4 w-4 text-[#68736F]" aria-hidden="true" />
                  </Link>
                  <Link
                    href={localizeHref("/branches/moratuwa", lang)}
                    className="flex items-center justify-between rounded border border-[#D9DED9] bg-white p-3.5 hover:border-[#105452]"
                  >
                    <span className="text-xs font-bold text-[#105452]">
                      {isSi
                        ? `ප්‍රධාන ශාඛාව: ${mainBranch.name} (මොරටුව)`
                        : `Parent Main Branch: ${mainBranch.name} (Moratuwa)`}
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
              {isSi ? "ගල්කිස්ස ශාඛාව පිළිබඳ නිතර අසන ප්‍රශ්න" : "Mount Lavinia Branch FAQs"}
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
