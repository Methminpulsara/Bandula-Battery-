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
    <nav aria-label={activeLang === "si" ? "ප්‍රධාන මෙනුව" : "Primary navigation"} className="hidden lg:block">
      <ul className="flex items-center gap-0.5 xl:gap-1" role="list">
        {navItems.map((item) => {
          const isHome = item.href === "/" || item.href === "/si";
          const isBranches = item.href.includes("/branches/");
          const isActive = isHome
            ? pathname === item.href
            : isBranches
              ? pathname.includes("/branches/")
              : pathname === item.href || pathname.startsWith(`${item.href}/`);

          return (
            <li key={item.href} className="shrink-0">
              <Link
                href={item.href}
                className={cn(
                  "group relative inline-flex items-center whitespace-nowrap rounded-sm px-2.5 xl:px-3 py-2 text-[13px] tracking-tight transition-colors duration-200",
                  isActive
                    ? "font-bold text-[#17191C]"
                    : "font-medium text-[#77818A] hover:text-[#17191C]"
                )}
              >
                <span>{item.label}</span>
                <span
                  className={cn(
                    "absolute inset-x-2.5 -bottom-[1px] h-[2px] rounded-full transition-all duration-200",
                    isActive
                      ? "bg-[#F05A28] opacity-100 scale-x-100"
                      : "bg-[#17191C]/30 opacity-0 scale-x-0 group-hover:opacity-100 group-hover:scale-x-100"
                  )}
                  aria-hidden="true"
                />
              </Link>
            </li>
          );
        })}
      </ul>
    </nav>
  );
}
