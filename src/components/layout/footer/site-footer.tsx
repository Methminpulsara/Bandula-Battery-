import Link from "next/link";
import Image from "next/image";
import type { ComponentProps, ReactNode } from "react";
import {
  MapPin,
  Clock,
  Phone,
  MessageCircle,
  Navigation,
  ArrowUpRight,
} from "lucide-react";
import Container from "@/components/shared/container";
import { CookiePreferencesButton } from "@/components/shared/CookieConsent";
import { FacebookIcon } from "@/components/shared/facebook-icon";
import { businessConfig } from "@/config/business";
import CurrentYear from "@/components/shared/current-year";
import { buildBranchWhatsAppUrl } from "@/lib/whatsapp";
import {
  getFooterBranchLinks,
  getFooterServiceLinks,
  localizeHref,
  type Locale,
} from "@/lib/i18n";

type NavItem = { href: ComponentProps<typeof Link>["href"]; label: string };

const legalLinkClass =
  "inline-flex min-h-[32px] items-center whitespace-nowrap transition-colors hover:text-[#F4F1EA]";

function FooterHeading({ children }: { children: ReactNode }) {
  return (
    <h3 className="mb-3 font-mono text-[10px] font-bold uppercase tracking-[0.18em] text-[#D87943]">
      {children}
    </h3>
  );
}

function FooterLinkList({
  items,
  label,
}: {
  items: readonly NavItem[];
  label: string;
}) {
  return (
    <nav aria-label={label}>
      <ul className="space-y-1 text-sm" role="list">
        {items.map((item) => (
          <li key={String(item.href)}>
            <Link
              href={item.href}
              className="group inline-flex min-h-[32px] items-center gap-1.5 py-0.5 text-[13px] text-[#F4F1EA]/75 transition-colors hover:text-[#FFFFFF]"
            >
              <span>{item.label}</span>
              <ArrowUpRight
                className="h-3 w-3 opacity-0 -translate-x-1 transition-all group-hover:opacity-100 group-hover:translate-x-0 text-[#D87943]"
                aria-hidden="true"
              />
            </Link>
          </li>
        ))}
      </ul>
    </nav>
  );
}

export default function SiteFooter({ lang = "en" }: { lang?: Locale }) {
  const isSi = lang === "si";
  const serviceLinks = getFooterServiceLinks(lang);
  const branchLinks = getFooterBranchLinks(lang);
  const mainBranch = businessConfig.branches.moratuwa;
  const subBranch = businessConfig.branches["mount-lavinia"];
  const moratuwaWhatsapp = buildBranchWhatsAppUrl("moratuwa", lang);
  const mountLaviniaWhatsapp = buildBranchWhatsAppUrl("mount-lavinia", lang);

  return (
    <footer
      id="site-footer"
      className="border-t border-white/10 bg-[#111418] text-[#F4F1EA]"
      aria-label={isSi ? "වෙබ් අඩවි පාදම" : "Site footer"}
    >
      <Container>
        {/* Top Brand Identity Bar */}
        <div className="flex flex-col gap-5 border-b border-white/10 py-8 sm:flex-row sm:items-center sm:justify-between">
          <div className="flex flex-col gap-3 sm:flex-row sm:items-center sm:gap-5">
            <Link
              href={localizeHref("/", lang)}
              className="inline-flex items-center gap-3 rounded-sm focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#D87943]"
              aria-label={
                isSi
                  ? "බන්දුල බැටරි සේල්ස් ඇන්ඩ් සර්විස් — මුල් පිටුව"
                  : "Bandula Battery Sales & Service — Home"
              }
            >
              <div className="relative h-10 w-14 shrink-0 overflow-hidden rounded-sm border border-white/15 bg-white p-0.5">
                <Image
                  src="/logo.jpeg"
                  alt="Bandula Battery Sales & Service logo"
                  width={56}
                  height={40}
                  className="h-full w-full object-contain"
                />
              </div>
              <div className="flex flex-col justify-center">
                <span className="font-display text-base font-bold leading-none tracking-tight text-white">
                  BANDULA BATTERY
                </span>
                <span className="mt-1 font-mono text-[10px] uppercase leading-none tracking-[0.16em] text-[#D87943]">
                  {isSi ? "සේල්ස් ඇන්ඩ් සර්විස්" : "Sales & Service"}
                </span>
              </div>
            </Link>

            <span className="hidden h-8 w-px bg-white/10 sm:inline-block" aria-hidden="true" />

            <p className="max-w-sm text-xs leading-relaxed text-[#F4F1EA]/70">
              {isSi
                ? "මොරටුව සහ ගල්කිස්ස ප්‍රදේශවල වෘත්තීය බැටරි අලුත්වැඩියා, චාජ් කිරීම, පරීක්ෂාව සහ බැටරි විකුණුම් සේවා."
                : "Specialist automotive battery repair, controlled charging, testing, and replacement in Moratuwa & Mount Lavinia."}
            </p>
          </div>

          <div className="flex flex-wrap items-center gap-2">
            <a
              href={moratuwaWhatsapp}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex min-h-[38px] items-center gap-1.5 rounded-sm bg-[#25D366] px-3.5 py-1.5 text-xs font-bold text-[#171B20] hover:bg-[#1EC05B] transition-colors"
            >
              <MessageCircle className="h-3.5 w-3.5" aria-hidden="true" />
              <span>WhatsApp: {businessConfig.whatsapp.display}</span>
            </a>

            {businessConfig.facebookUrl && (
              <a
                href={businessConfig.facebookUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex min-h-[38px] items-center gap-1.5 rounded-sm border border-white/15 bg-white/5 px-3 py-1.5 text-xs font-semibold text-[#F4F1EA] hover:bg-white/10 transition-colors"
              >
                <FacebookIcon className="h-3.5 w-3.5 text-[#38BDF8]" />
                <span>Facebook</span>
              </a>
            )}
          </div>
        </div>

        {/* Middle Editorial Grid: Two Branches + Service & Info Navigation */}
        <div className="grid grid-cols-1 gap-8 py-8 lg:grid-cols-12 lg:gap-10">
          {/* Two Branches Side by Side */}
          <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:col-span-7">
            {/* Moratuwa Main Branch */}
            <div className="flex flex-col justify-between rounded-sm border border-white/10 bg-[#171B20] p-4">
              <div>
                <span className="font-mono text-[10px] font-bold uppercase tracking-wider text-[#D87943]">
                  {isSi ? "ප්‍රධාන ශාඛාව — මොරටුව" : "Main Branch — Moratuwa"}
                </span>
                <p className="mt-1 font-display text-sm font-bold text-white">{mainBranch.name}</p>
                <p className="mt-2 flex items-start gap-1.5 text-xs text-[#F4F1EA]/75">
                  <MapPin className="mt-0.5 h-3.5 w-3.5 shrink-0 text-[#D87943]" aria-hidden="true" />
                  <span>{mainBranch.address.full}</span>
                </p>
                <div className="mt-2 flex flex-wrap items-center gap-x-2.5 gap-y-1 text-xs">
                  <Phone className="h-3 w-3 shrink-0 text-[#25D366]" aria-hidden="true" />
                  {mainBranch.phones.map((p) => (
                    <a
                      key={p.raw}
                      href={p.telHref}
                      className="font-semibold text-[#F4F1EA] hover:text-[#D87943] hover:underline"
                    >
                      {p.display}
                    </a>
                  ))}
                </div>
                <p className="mt-2 flex items-start gap-1.5 text-[11px] text-[#F4F1EA]/65">
                  <Clock className="mt-0.5 h-3 w-3 shrink-0 text-[#D87943]" aria-hidden="true" />
                  <span>{isSi ? mainBranch.hours.compactSi : mainBranch.hours.compactEn}</span>
                </p>
              </div>

              <div className="mt-4 flex flex-wrap gap-2 border-t border-white/10 pt-3">
                <a
                  href={mainBranch.maps.directionsUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1 text-[11px] font-bold text-[#F4F1EA]/85 hover:text-[#D87943]"
                >
                  <Navigation className="h-3 w-3 text-[#D87943]" aria-hidden="true" />
                  <span>{isSi ? "මගපෙන්වීම" : "Directions"}</span>
                </a>
                <span className="text-white/20">·</span>
                <a
                  href={moratuwaWhatsapp}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1 text-[11px] font-bold text-[#25D366] hover:underline"
                >
                  <MessageCircle className="h-3 w-3" aria-hidden="true" />
                  <span>WhatsApp</span>
                </a>
              </div>
            </div>

            {/* Chandula Battery Mount Lavinia */}
            <div className="flex flex-col justify-between rounded-sm border border-white/10 bg-[#171B20] p-4">
              <div>
                <span className="font-mono text-[10px] font-bold uppercase tracking-wider text-[#F4F1EA]/65">
                  {isSi ? "ගල්කිස්ස අනුබද්ධ ශාඛාව" : "Mount Lavinia Sub-Branch"}
                </span>
                <p className="mt-1 font-display text-sm font-bold text-white">{subBranch.name}</p>
                <p className="mt-2 flex items-start gap-1.5 text-xs text-[#F4F1EA]/75">
                  <MapPin className="mt-0.5 h-3.5 w-3.5 shrink-0 text-[#D87943]" aria-hidden="true" />
                  <span>{subBranch.address.full}</span>
                </p>
                <p className="mt-2 flex items-center gap-1.5 text-xs">
                  <Phone className="h-3 w-3 shrink-0 text-[#25D366]" aria-hidden="true" />
                  <a
                    href={subBranch.primaryPhone.telHref}
                    className="font-semibold text-[#F4F1EA] hover:text-[#D87943] hover:underline"
                  >
                    {subBranch.primaryPhone.display}
                  </a>
                </p>
                <p className="mt-2 flex items-start gap-1.5 text-[11px] text-[#F4F1EA]/65">
                  <Clock className="mt-0.5 h-3 w-3 shrink-0 text-[#D87943]" aria-hidden="true" />
                  <span>{isSi ? subBranch.hours.compactSi : subBranch.hours.compactEn}</span>
                </p>
              </div>

              <div className="mt-4 flex flex-wrap gap-2 border-t border-white/10 pt-3">
                <a
                  href={subBranch.maps.directionsUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1 text-[11px] font-bold text-[#F4F1EA]/85 hover:text-[#D87943]"
                >
                  <Navigation className="h-3 w-3 text-[#D87943]" aria-hidden="true" />
                  <span>{isSi ? "මගපෙන්වීම" : "Directions"}</span>
                </a>
                <span className="text-white/20">·</span>
                <a
                  href={mountLaviniaWhatsapp}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1 text-[11px] font-bold text-[#25D366] hover:underline"
                >
                  <MessageCircle className="h-3 w-3" aria-hidden="true" />
                  <span>WhatsApp</span>
                </a>
              </div>
            </div>
          </div>

          {/* Service & Branch Navigation */}
          <div className="grid grid-cols-2 gap-6 lg:col-span-5">
            <div className="min-w-0">
              <FooterHeading>{isSi ? "ප්‍රධාන සේවාවන්" : "Services"}</FooterHeading>
              <FooterLinkList
                items={serviceLinks}
                label={isSi ? "ප්‍රධාන සේවාවන්" : "Battery services"}
              />
            </div>

            <div className="min-w-0">
              <FooterHeading>{isSi ? "ශාඛා සහ තොරතුරු" : "Branches & Info"}</FooterHeading>
              <FooterLinkList
                items={branchLinks}
                label={isSi ? "ශාඛා සහ තොරතුරු" : "Branches and info"}
              />
            </div>
          </div>
        </div>

        {/* Bottom Legal Bar */}
        <div className="border-t border-white/10 pb-20 pt-4 text-xs text-[#F4F1EA]/60 sm:py-5">
          <div className="flex flex-col items-center gap-3 text-center sm:flex-row sm:justify-between sm:gap-4 sm:text-left">
            <p>
              &copy; <CurrentYear /> {businessConfig.legalName}.{" "}
              {isSi ? "සියලුම හිමිකම් ඇවිරිණි." : "All rights reserved."}
            </p>

            <div className="flex flex-wrap items-center justify-center gap-x-4 gap-y-1 sm:justify-end">
              <Link href={localizeHref("/privacy-policy", lang)} className={legalLinkClass}>
                {isSi ? "පෞද්ගලිකත්ව ප්‍රතිපත්තිය" : "Privacy Policy"}
              </Link>
              <span aria-hidden="true" className="hidden sm:inline">
                &middot;
              </span>
              <CookiePreferencesButton lang={lang} className={legalLinkClass} />
              <span aria-hidden="true" className="hidden sm:inline">
                &middot;
              </span>
              <Link href={localizeHref("/contact", lang)} className={legalLinkClass}>
                {isSi ? "සම්බන්ධ වන්න" : "Contact"}
              </Link>
            </div>
          </div>
        </div>
      </Container>
    </footer>
  );
}
