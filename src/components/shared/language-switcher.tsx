"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { cn } from "@/lib/utils";
import { isSinhalaPath, localizeHref } from "@/lib/i18n";

export default function LanguageSwitcher({
  variant = "header",
}: {
  variant?: "header" | "mobile";
}) {
  const pathname = usePathname() || "/";
  const isSi = isSinhalaPath(pathname);

  const enHref = localizeHref(pathname, "en");
  const siHref = localizeHref(pathname, "si");

  if (variant === "mobile") {
    return (
      <div
        className="flex items-center gap-1 rounded-xl border border-[#E2DED5] dark:border-white/15 bg-[#F5F2EB] dark:bg-[#232832] p-1 text-xs font-semibold"
        role="group"
        aria-label={isSi ? "භාෂාව තෝරන්න" : "Language switcher"}
      >
        <Link
          href={enHref}
          hrefLang="en"
          className={cn(
            "flex-1 rounded-lg px-3 py-1.5 text-center transition-colors",
            !isSi
              ? "bg-[#0302CF] text-[#FFFFFF]"
              : "text-[#5C646D] dark:text-[#A1AAB3] hover:text-[#17191C] dark:hover:text-white"
          )}
        >
          English
        </Link>
        <Link
          href={siHref}
          hrefLang="si"
          className={cn(
            "flex-1 rounded-lg px-3 py-1.5 text-center transition-colors",
            isSi
              ? "bg-[#0302CF] text-[#FFFFFF]"
              : "text-[#5C646D] dark:text-[#A1AAB3] hover:text-[#17191C] dark:hover:text-white"
          )}
        >
          සිංහල
        </Link>
      </div>
    );
  }

  return (
    <div
      className="inline-flex items-center gap-0.5 rounded-xl border border-[#E2DED5] dark:border-white/15 bg-[#F5F2EB] dark:bg-[#232832] p-0.5 text-[11px] font-semibold shrink-0"
      role="group"
      aria-label={isSi ? "භාෂාව තෝරන්න" : "Language switcher"}
    >
      <Link
        href={enHref}
        hrefLang="en"
        aria-label="Switch language to English"
        className={cn(
          "rounded-lg px-2 py-1 transition-colors",
          !isSi
            ? "bg-[#0302CF] text-[#FFFFFF] font-bold"
            : "text-[#5C646D] dark:text-[#A1AAB3] hover:text-[#17191C] dark:hover:text-white"
        )}
      >
        EN
      </Link>
      <Link
        href={siHref}
        hrefLang="si"
        aria-label="භාෂාව සිංහලට මාරු කරන්න"
        className={cn(
          "rounded-lg px-2 py-1 transition-colors",
          isSi
            ? "bg-[#0302CF] text-[#FFFFFF] font-bold"
            : "text-[#5C646D] dark:text-[#A1AAB3] hover:text-[#17191C] dark:hover:text-white"
        )}
      >
        සිංහල
      </Link>
    </div>
  );
}
