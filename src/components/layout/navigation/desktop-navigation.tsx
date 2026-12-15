"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { cn } from "@/lib/utils";
import { getMainNavigation, isSinhalaPath, type Locale } from "@/lib/i18n";

export default function DesktopNavigation({ lang = "en" }: { lang?: Locale }) {
  const pathname = usePathname() || "/";
  const activeLang: Locale = isSinhalaPath(pathname) ? "si" : lang;
  const navItems = getMainNavigation(activeLang);

  return (
    <nav
      aria-label={activeLang === "si" ? "ප්‍රධාන මෙනුව" : "Primary navigation"}
      className="hidden xl:block min-w-0"
    >
      <ul
        className="flex items-center gap-0.5 rounded-2xl border border-[#E2DED5] dark:border-white/15 bg-[#F5F2EB]/80 dark:bg-[#232832]/80 p-1"
        role="list"
      >
        {navItems.map((item) => {
          const isHome = item.href === "/" || item.href === "/si";
          const isBranches = item.href.endsWith("/branches") || item.href.includes("/branches/");
          const isActive = isHome
            ? pathname === item.href
            : isBranches
              ? pathname === "/branches" ||
                pathname === "/si/branches" ||
                pathname.includes("/branches/")
              : pathname === item.href || pathname.startsWith(`${item.href}/`);

          return (
            <li key={item.href} className="shrink-0">
              <Link
                href={item.href}
                className={cn(
                  "relative inline-flex items-center whitespace-nowrap rounded-xl px-2.5 2xl:px-3 py-1.5 text-[12.5px] 2xl:text-[13px] tracking-tight transition-all duration-200",
                  isActive
                    ? "bg-[#FFFFFF] dark:bg-[#1A1D24] font-bold text-[#17191C] dark:text-[#F5F2EB] shadow-xs"
                    : "font-medium text-[#5C646D] dark:text-[#A1AAB3] hover:text-[#17191C] dark:hover:text-white"
                )}
              >
                {isActive && (
                  <span
                    className="mr-1.5 h-1.5 w-1.5 rounded-full bg-[#F81E0E]"
                    aria-hidden="true"
                  />
                )}
                <span>{item.label}</span>
              </Link>
            </li>
          );
        })}
      </ul>
    </nav>
  );
}
