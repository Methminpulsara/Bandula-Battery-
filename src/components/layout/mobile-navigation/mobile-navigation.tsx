"use client";

import { useEffect, useRef } from "react";
import Link from "next/link";
import Image from "next/image";
import { usePathname } from "next/navigation";
import { X, Phone, MessageCircle, MapPin, ArrowUpRight, Clock } from "lucide-react";
import { businessConfig } from "@/config/business";
import { buildBranchWhatsAppUrl } from "@/lib/whatsapp";
import { cn } from "@/lib/utils";
import LanguageSwitcher from "@/components/shared/language-switcher";
import {
  getBranchNavigation,
  getMainNavigation,
  isSinhalaPath,
  type Locale,
} from "@/lib/i18n";

interface MobileNavigationProps {
  lang?: Locale;
  isOpen: boolean;
  onClose: () => void;
  returnFocusTo?: React.RefObject<HTMLButtonElement | null>;
}

export default function MobileNavigation({
  lang = "en",
  isOpen,
  onClose,
  returnFocusTo,
}: MobileNavigationProps) {
  const pathname = usePathname() || "/";
  const activeLang: Locale = isSinhalaPath(pathname) ? "si" : lang;
  const isSi = activeLang === "si";
  const navItems = getMainNavigation(activeLang);
  const branchItems = getBranchNavigation(activeLang);
  const mainBranch = businessConfig.branches.moratuwa;
  const subBranch = businessConfig.branches["mount-lavinia"];
  const whatsappUrl = buildBranchWhatsAppUrl("moratuwa", activeLang);

  const prevPathnameRef = useRef(pathname);
  const closeButtonRef = useRef<HTMLButtonElement>(null);

  useEffect(() => {
    if (prevPathnameRef.current !== pathname) {
      prevPathnameRef.current = pathname;
      onClose();
    }
  }, [pathname, onClose]);

  useEffect(() => {
    if (!isOpen) return;

    const timer = setTimeout(() => {
      closeButtonRef.current?.focus({ preventScroll: true });
    }, 50);

    function handleKeyDown(e: KeyboardEvent) {
      if (e.key === "Escape") {
        onClose();
        returnFocusTo?.current?.focus({ preventScroll: true });
      }
    }

    window.addEventListener("keydown", handleKeyDown);
    return () => {
      clearTimeout(timer);
      window.removeEventListener("keydown", handleKeyDown);
    };
  }, [isOpen, onClose, returnFocusTo]);

  useEffect(() => {
    if (!isOpen) return;

    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";

    return () => {
      document.body.style.overflow = previousOverflow;
    };
  }, [isOpen]);

  const handleClose = () => {
    onClose();
    returnFocusTo?.current?.focus({ preventScroll: true });
  };

  return (
    <div
      id="mobile-navigation-drawer"
      className={cn(
        "fixed inset-0 z-50 xl:hidden transition-visibility duration-300",
        isOpen ? "visible pointer-events-auto" : "invisible pointer-events-none"
      )}
      aria-modal="true"
      role="dialog"
      aria-hidden={!isOpen}
      aria-label={isSi ? "ජංගම මෙනුව" : "Mobile navigation"}
    >
      {/* Backdrop */}
      <div
        className={cn(
          "fixed inset-0 bg-[#111317]/75 backdrop-blur-xs transition-opacity duration-300 ease-out",
          isOpen ? "opacity-100" : "opacity-0"
        )}
        onClick={handleClose}
        aria-hidden="true"
      />

      {/* Slide-in Drawer */}
      <div
        className={cn(
          "fixed inset-y-0 right-0 flex w-full max-w-[360px] flex-col bg-[#F5F2EB] dark:bg-[#111317] text-[#17191C] dark:text-[#F5F2EB] shadow-2xl transition-transform duration-300 ease-[cubic-bezier(0.22,1,0.36,1)] motion-reduce:transition-none",
          isOpen ? "translate-x-0" : "translate-x-full"
        )}
      >
        {/* Drawer Header */}
        <div className="flex h-16 items-center justify-between border-b border-white/10 bg-[#17191C] px-4 text-white shrink-0">
          <div className="flex items-center gap-2.5 min-w-0">
            <div className="relative h-9 w-12 shrink-0 overflow-hidden rounded-xl bg-white p-0.5">
              <Image
                src="/logo.jpeg"
                alt="Bandula Battery Sales And Service logo"
                width={48}
                height={36}
                className="h-full w-full object-contain"
              />
            </div>
            <div className="flex flex-col min-w-0">
              <span className="font-display text-sm font-bold tracking-tight text-white leading-none truncate">
                BANDULA BATTERY
              </span>
              <span className="font-mono text-[9px] uppercase tracking-[0.14em] text-[#F81E0E] mt-1 truncate">
                {isSi ? "මොරටුව · ගල්කිස්ස" : "MORATUWA · MOUNT LAVINIA"}
              </span>
            </div>
          </div>

          <button
            ref={closeButtonRef}
            type="button"
            onClick={handleClose}
            className="inline-flex h-10 w-10 items-center justify-center rounded-xl border border-white/15 bg-white/5 text-white hover:bg-white/15 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#F81E0E] touch-manipulation"
            aria-label={isSi ? "මෙනුව වසන්න" : "Close navigation menu"}
          >
            <X className="h-5 w-5" aria-hidden="true" />
          </button>
        </div>

        {/* Language Switcher */}
        <div className="border-b border-[#E2DED5] dark:border-white/10 bg-[#FFFFFF] dark:bg-[#1A1D24] px-4 py-2.5 shrink-0">
          <LanguageSwitcher variant="mobile" />
        </div>

        {/* Scrollable links */}
        <nav
          className="flex-1 overflow-y-auto px-4 py-4"
          aria-label={isSi ? "ජංගම මෙනු සබැඳි" : "Mobile menu links"}
        >
          <p className="mb-2 font-mono text-[10px] font-bold uppercase tracking-[0.16em] text-[#5C646D] dark:text-[#A1AAB3]">
            {isSi ? "ප්‍රධාන මෙනුව" : "Navigation"}
          </p>
          <ul className="divide-y divide-[#E2DED5] dark:divide-white/10" role="list">
            {navItems.map((item, idx) => {
              const isHome = item.href === "/" || item.href === "/si";
              const isBranches = item.href.endsWith("/branches") || item.href.includes("/branches/");
              const isActive = isHome
                ? pathname === item.href
                : isBranches
                  ? pathname === "/branches" || pathname === "/si/branches" || pathname.includes("/branches/")
                  : pathname === item.href || pathname.startsWith(`${item.href}/`);

              return (
                <li key={item.href}>
                  <Link
                    href={item.href}
                    onClick={onClose}
                    className={cn(
                      "flex min-h-[48px] items-center justify-between py-2.5 text-[15px] transition-colors",
                      isActive
                        ? "font-bold text-[#F81E0E]"
                        : "font-medium text-[#17191C] dark:text-[#F5F2EB] hover:text-[#F81E0E]"
                    )}
                  >
                    <div className="flex items-center gap-3">
                      <span className="font-mono text-[11px] text-[#0302CF] dark:text-[#6B85FF]">
                        0{idx + 1}
                      </span>
                      <span>{item.label}</span>
                    </div>
                    <ArrowUpRight className="h-4 w-4 text-[#5C646D] dark:text-[#A1AAB3]" aria-hidden="true" />
                  </Link>
                </li>
              );
            })}
          </ul>

          {/* Our Two Branches */}
          <div className="mt-5 border-t border-[#E2DED5] dark:border-white/10 pt-4">
            <p className="mb-2.5 font-mono text-[10px] font-bold uppercase tracking-[0.16em] text-[#0302CF] dark:text-[#6B85FF]">
              {isSi ? "අපගේ ශාඛා දෙක" : "Our Branches"}
            </p>
            <ul className="space-y-2" role="list">
              {branchItems.map((branch) => (
                <li key={branch.href}>
                  <Link
                    href={branch.href}
                    onClick={onClose}
                    className="flex items-center justify-between rounded-xl border border-[#E2DED5] dark:border-white/10 bg-[#FFFFFF] dark:bg-[#1A1D24] p-3 transition-colors hover:border-[#F81E0E]"
                  >
                    <div className="min-w-0 pr-2">
                      <span className="block text-xs font-bold text-[#17191C] dark:text-[#F5F2EB]">
                        {branch.label}
                      </span>
                      <span className="mt-0.5 block text-[11px] text-[#5C646D] dark:text-[#A1AAB3]">
                        {branch.description}
                      </span>
                    </div>
                    <ArrowUpRight className="h-4 w-4 shrink-0 text-[#F81E0E]" aria-hidden="true" />
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Branch Hours */}
          <div className="mt-4 space-y-2 border-t border-[#E2DED5] dark:border-white/10 pt-4 text-xs text-[#5C646D] dark:text-[#A1AAB3]">
            <div className="flex items-start gap-2">
              <MapPin className="mt-0.5 h-3.5 w-3.5 shrink-0 text-[#F81E0E]" aria-hidden="true" />
              <span>
                <strong className="text-[#17191C] dark:text-[#F5F2EB]">
                  {isSi ? "මොරටුව: " : "Moratuwa: "}
                </strong>
                {mainBranch.address.compact}
              </span>
            </div>
            <div className="flex items-start gap-2">
              <MapPin className="mt-0.5 h-3.5 w-3.5 shrink-0 text-[#0302CF] dark:text-[#6B85FF]" aria-hidden="true" />
              <span>
                <strong className="text-[#17191C] dark:text-[#F5F2EB]">
                  {isSi ? "චන්දුල (ගල්කිස්ස): " : "Chandula (Mt. Lavinia): "}
                </strong>
                {subBranch.address.compact}
              </span>
            </div>
            <div className="flex items-center gap-2">
              <Clock className="h-3.5 w-3.5 shrink-0 text-[#0302CF] dark:text-[#6B85FF]" aria-hidden="true" />
              <span>{isSi ? mainBranch.hours.compactSi : mainBranch.hours.compactEn}</span>
            </div>
          </div>
        </nav>

        {/* Action Buttons footer */}
        <div className="shrink-0 border-t border-[#E2DED5] dark:border-white/10 bg-[#FFFFFF] dark:bg-[#1A1D24] p-4 pb-[max(1rem,env(safe-area-inset-bottom))] space-y-2">
          <div className="grid grid-cols-2 gap-2">
            <a
              href={mainBranch.primaryPhone.telHref}
              className="flex min-h-[44px] items-center justify-center gap-1.5 rounded-xl bg-[#F81E0E] px-2 py-2 text-xs font-bold text-white hover:bg-[#D91608] transition-colors"
            >
              <Phone className="h-3.5 w-3.5 text-white" aria-hidden="true" />
              <span>{isSi ? "මොරටුව අමතන්න" : "Call Moratuwa"}</span>
            </a>
            <a
              href={subBranch.primaryPhone.telHref}
              className="flex min-h-[44px] items-center justify-center gap-1.5 rounded-xl border border-[#0302CF] dark:border-[#6B85FF] bg-white dark:bg-[#232832] px-2 py-2 text-xs font-bold text-[#0302CF] dark:text-[#F5F2EB] hover:bg-[#F5F2EB] dark:hover:bg-white/10 transition-colors"
            >
              <Phone className="h-3.5 w-3.5 text-[#F81E0E]" aria-hidden="true" />
              <span>{isSi ? "ගල්කිස්ස අමතන්න" : "Call Mt. Lavinia"}</span>
            </a>
          </div>

          <a
            href={whatsappUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="flex min-h-[44px] w-full items-center justify-center gap-2 rounded-xl bg-[#25D366] py-2.5 text-sm font-bold text-white shadow-sm hover:bg-[#1ebe5d] transition-colors"
          >
            <MessageCircle className="h-4 w-4 text-white" aria-hidden="true" />
            <span>
              {isSi
                ? `WhatsApp කරන්න (${businessConfig.whatsapp.display})`
                : `WhatsApp (${businessConfig.whatsapp.display})`}
            </span>
          </a>
        </div>
      </div>
    </div>
  );
}
