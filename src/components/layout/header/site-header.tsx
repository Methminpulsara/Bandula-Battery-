"use client";

import { useState, useEffect, useCallback, useRef } from "react";
import Link from "next/link";
import Image from "next/image";
import { usePathname } from "next/navigation";
import { Phone, MessageCircle, Menu } from "lucide-react";
import Container from "@/components/shared/container";
import LanguageSwitcher from "@/components/shared/language-switcher";
import DesktopNavigation from "@/components/layout/navigation/desktop-navigation";
import MobileNavigation from "@/components/layout/mobile-navigation/mobile-navigation";
import { businessConfig } from "@/config/business";
import { buildBranchWhatsAppUrl } from "@/lib/whatsapp";
import { cn } from "@/lib/utils";
import {
  isSinhalaPath,
  localizeHref,
  type Locale,
} from "@/lib/i18n";

const FOOTER_ID = "site-footer";

export default function SiteHeader({ lang = "en" }: { lang?: Locale }) {
  const pathname = usePathname() || "/";
  const activeLang: Locale = isSinhalaPath(pathname) ? "si" : lang;
  const isSi = activeLang === "si";
  const mainBranch = businessConfig.branches.moratuwa;
  const whatsappUrl = buildBranchWhatsAppUrl("moratuwa", activeLang);

  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
  const [isScrolled, setIsScrolled] = useState(false);
  const [isFooterAtHeader, setIsFooterAtHeader] = useState(false);
  const menuButtonRef = useRef<HTMLButtonElement>(null);
  const headerRef = useRef<HTMLElement>(null);

  const toggleMobileMenu = useCallback(() => {
    setIsMobileMenuOpen((prev) => !prev);
  }, []);

  const closeMobileMenu = useCallback(() => {
    setIsMobileMenuOpen(false);
  }, []);

  useEffect(() => {
    function handleScroll() {
      setIsScrolled(window.scrollY > 10);
    }
    window.addEventListener("scroll", handleScroll, { passive: true });
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  useEffect(() => {
    const footer = document.getElementById(FOOTER_ID);
    const header = headerRef.current;
    if (!footer || !header || typeof IntersectionObserver === "undefined") return;

    let observer: IntersectionObserver | undefined;
    let resizeTimer: ReturnType<typeof setTimeout> | undefined;

    const observeFooter = () => {
      observer?.disconnect();
      const headerHeight = header.offsetHeight;
      const viewportHeight = document.documentElement.clientHeight;
      const bottomInset = Math.max(viewportHeight - headerHeight, 0);

      observer = new IntersectionObserver(
        ([entry]) => setIsFooterAtHeader(entry.isIntersecting),
        { rootMargin: `0px 0px -${bottomInset}px 0px`, threshold: 0 }
      );
      observer.observe(footer);
    };

    const handleResize = () => {
      clearTimeout(resizeTimer);
      resizeTimer = setTimeout(observeFooter, 120);
    };

    observeFooter();
    window.addEventListener("resize", handleResize);
    return () => {
      clearTimeout(resizeTimer);
      observer?.disconnect();
      window.removeEventListener("resize", handleResize);
    };
  }, []);

  const isHeaderHidden = isFooterAtHeader && !isMobileMenuOpen;

  return (
    <>
      <header
        ref={headerRef}
        className={cn(
          "animate-nav-in sticky top-0 z-40 w-full bg-[#FFFFFF]/95 backdrop-blur-md border-b border-[#E2DED5] transition-[transform,visibility,box-shadow] duration-300 ease-out motion-reduce:transition-none",
          isScrolled ? "shadow-[0_4px_20px_-4px_rgba(23,25,28,0.08)]" : "",
          isHeaderHidden && "invisible -translate-y-full"
        )}
      >
        <Container>
          <div className="flex h-16 lg:h-[72px] items-center justify-between gap-2 xl:gap-4">
            {/* Brand Logo & Wordmark */}
            <Link
              href={localizeHref("/", activeLang)}
              className="group flex items-center gap-2.5 rounded-sm focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#F05A28] shrink-0 min-w-0"
              aria-label={
                isSi
                  ? "බන්දුල බැටරි සේල්ස් ඇන්ඩ් සර්විස් — මුල් පිටුව"
                  : "Bandula Battery Sales And Service — Home"
              }
            >
              <div className="relative h-8 w-10 min-[360px]:h-9 min-[360px]:w-12 sm:h-10 sm:w-14 shrink-0 overflow-hidden rounded-sm border border-[#E2DED5] bg-white p-0.5 transition-transform duration-200 group-hover:scale-[1.02]">
                <Image
                  src="/logo.jpeg"
                  alt="Bandula Battery Sales And Service logo"
                  width={56}
                  height={40}
                  priority
                  className="h-full w-full object-contain"
                />
              </div>
              <div className="flex flex-col justify-center min-w-0">
                <span className="font-display text-[12px] min-[360px]:text-[13px] sm:text-[15px] font-bold tracking-tight text-[#17191C] leading-none truncate">
                  BANDULA BATTERY
                </span>
                <span className="font-mono text-[8.5px] min-[360px]:text-[9px] sm:text-[10px] uppercase tracking-[0.12em] text-[#77818A] mt-1 truncate">
                  {isSi ? "සේල්ස් ඇන්ඩ් සර්විස්" : "Sales And Service"}
                </span>
              </div>
            </Link>

            {/* Clean Horizontal Desktop Navigation */}
            <DesktopNavigation lang={activeLang} />

            {/* Desktop Language Switcher + Orange Call CTA + Green WhatsApp CTA */}
            <div className="hidden lg:flex items-center gap-2 shrink-0">
              <LanguageSwitcher variant="header" />

              <a
                href={mainBranch.primaryPhone.telHref}
                className="inline-flex min-h-[38px] items-center gap-1.5 rounded-sm bg-[#F05A28] px-3.5 py-1.5 text-xs font-bold text-white hover:bg-[#d94d1e] active:scale-[0.99] transition-all whitespace-nowrap"
              >
                <Phone className="h-3.5 w-3.5" aria-hidden="true" />
                <span>{isSi ? "අමතන්න" : "Call Now"}</span>
              </a>

              <a
                href={whatsappUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex min-h-[38px] items-center gap-1.5 rounded-sm bg-[#25D366] px-3.5 py-1.5 text-xs font-bold text-[#17191C] hover:bg-[#1EC05B] active:scale-[0.99] transition-all whitespace-nowrap"
              >
                <MessageCircle className="h-3.5 w-3.5" aria-hidden="true" />
                <span>WhatsApp</span>
              </a>
            </div>

            {/* Compact Mobile & Tablet Actions (Call + WhatsApp + Hamburger) */}
            <div className="flex items-center gap-1 min-[360px]:gap-1.5 lg:hidden shrink-0">
              <a
                href={mainBranch.primaryPhone.telHref}
                aria-label={
                  isSi
                    ? `අමතන්න ${mainBranch.primaryPhone.display}`
                    : `Call Moratuwa branch ${mainBranch.primaryPhone.display}`
                }
                className="inline-flex h-8 w-8 min-[360px]:h-9 min-[360px]:w-auto min-[360px]:px-2.5 items-center justify-center gap-1 rounded-sm bg-[#F05A28] text-[11px] font-bold text-white hover:bg-[#d94d1e] transition-colors whitespace-nowrap"
              >
                <Phone className="h-3.5 w-3.5" aria-hidden="true" />
                <span className="hidden min-[360px]:inline">{isSi ? "අමතන්න" : "Call"}</span>
              </a>

              <a
                href={whatsappUrl}
                target="_blank"
                rel="noopener noreferrer"
                aria-label="WhatsApp Bandula Battery Sales And Service"
                className="inline-flex h-8 w-8 min-[360px]:h-9 min-[360px]:w-9 items-center justify-center rounded-sm bg-[#25D366] text-[#17191C] hover:bg-[#1EC05B] transition-colors"
              >
                <MessageCircle className="h-4 w-4" aria-hidden="true" />
              </a>

              <button
                ref={menuButtonRef}
                type="button"
                onClick={toggleMobileMenu}
                className="inline-flex h-8 w-8 min-[360px]:h-9 min-[360px]:w-9 items-center justify-center rounded-sm border border-[#E2DED5] bg-[#F5F2EB] text-[#17191C] hover:bg-[#E2DED5] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#F05A28] touch-manipulation"
                aria-label={
                  isSi
                    ? isMobileMenuOpen
                      ? "මෙනුව වසන්න"
                      : "මෙනුව විවෘත කරන්න"
                    : isMobileMenuOpen
                      ? "Close mobile navigation menu"
                      : "Open mobile navigation menu"
                }
                aria-expanded={isMobileMenuOpen}
                aria-controls="mobile-navigation-drawer"
              >
                <Menu className="h-4 w-4" aria-hidden="true" />
              </button>
            </div>
          </div>
        </Container>
      </header>

      <MobileNavigation
        lang={activeLang}
        isOpen={isMobileMenuOpen}
        onClose={closeMobileMenu}
        returnFocusTo={menuButtonRef}
      />
    </>
  );
}
