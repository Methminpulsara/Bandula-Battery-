import { businessConfig } from "@/config/business";
import {
  batteryCategoryNav,
  branchNavigation,
  footerBranchLinks,
  footerServiceLinks,
  mainNavigation,
  topBarAnnouncement,
  type NavLink,
} from "@/config/navigation";

export type Locale = "en" | "si";

export function isSinhalaPath(pathname: string | null | undefined): boolean {
  if (!pathname) return false;
  return pathname === "/si" || pathname.startsWith("/si/");
}

export function localizeHref(href: string, lang: Locale): string {
  if (!href) return lang === "si" ? "/si" : "/";
  if (
    href.startsWith("http://") ||
    href.startsWith("https://") ||
    href.startsWith("tel:") ||
    href.startsWith("mailto:") ||
    href.startsWith("#")
  ) {
    return href;
  }

  if (lang === "en") {
    if (href === "/si") return "/";
    if (href.startsWith("/si/")) return href.slice(3) || "/";
    if (href.startsWith("/si#")) return "/" + href.slice(3);
    return href;
  }

  if (href === "/si" || href.startsWith("/si/") || href.startsWith("/si#")) {
    return href;
  }
  if (href === "/") return "/si";
  if (href.startsWith("/#")) return `/si${href.slice(1)}`;
  return href.startsWith("/") ? `/si${href}` : `/si/${href}`;
}

const NAV_LABELS_SI: Record<string, string> = {
  "/": "මුල් පිටුව",
  "/battery-repair": "බැටරි අලුත්වැඩියාව",
  "/battery-charging": "බැටරි චාජ් කිරීම",
  "/branches/moratuwa": "අපගේ ශාඛා",
  "/batteries": "බැටරි නිෂ්පාදන",
  "/contact": "සම්බන්ධ වන්න",
};

const BRANCH_LABELS_SI: Record<string, { label: string; description: string; badge: string }> = {
  "/branches/moratuwa": {
    label: "බන්දුල බැටරි සේල්ස් ඇන්ඩ් සර්විස් — මොරටුව",
    description: "නො. 05, පැරණි ගාලු පාර, මොරටුව",
    badge: "ප්‍රධාන ශාඛාව",
  },
  "/branches/mount-lavinia": {
    label: "චන්දුල බැටරි සේල්ස් ඇන්ඩ් සර්විස් — ගල්කිස්ස",
    description: "නො. 227, ටෙම්ප්ලර්ස් පාර, ගල්කිස්ස",
    badge: "ගල්කිස්ස ශාඛාව",
  },
};

const CATEGORY_LABELS_SI: Record<string, { label: string; description: string }> = {
  "/batteries/car-batteries": {
    label: "කාර් සහ හයිබ්‍රිඩ් බැටරි",
    description: "මෝටර් රථ සහ හයිබ්‍රිඩ් වාහන සඳහා Maintenance-free, JIS, DIN සහ AGM බැටරි",
  },
  "/batteries/three-wheeler-batteries": {
    label: "ත්‍රීරෝද රථ බැටරි",
    description: "Bajaj, TVS සහ Piaggio ත්‍රීරෝද රථ සඳහා කම්පන-ප්‍රතිරෝධී බැටරි",
  },
  "/batteries/motorcycle-batteries": {
    label: "යතුරුපැදි බැටරි",
    description: "යතුරුපැදි සහ ස්කූටර් සඳහා සීල් කළ ජෙල් සහ Maintenance-free බැටරි",
  },
};

const FOOTER_SERVICE_SI: Record<string, string> = {
  "/battery-repair": "බැටරි අලුත්වැඩියා සේවාව",
  "/battery-charging": "බැටරි චාජ් කිරීමේ සේවාව",
  "/batteries": "බැටරි නිෂ්පාදන",
  "/brands": "විශ්වාසදායී බැටරි වෙළඳ නාම",
  "/vehicle-types": "වාහන වර්ග අනුව බැටරි",
};

const FOOTER_BRANCH_SI: Record<string, string> = {
  "/branches/moratuwa": "මොරටුව ප්‍රධාන ශාඛාව",
  "/branches/mount-lavinia": "චන්දුල බැටරි සේල්ස් ඇන්ඩ් සර්විස්",
  "/contact": "සම්බන්ධ වන්න සහ මගපෙන්වීම",
  "/about": "අප පිළිබඳව",
  "/privacy-policy": "පෞද්ගලිකත්ව ප්‍රතිපත්තිය",
};

export function getMainNavigation(lang: Locale): NavLink[] {
  return mainNavigation.map((item) => ({
    ...item,
    label: lang === "si" ? NAV_LABELS_SI[item.href] || item.label : item.label,
    href: localizeHref(item.href, lang),
  }));
}

export function getBranchNavigation(lang: Locale): NavLink[] {
  return branchNavigation.map((item) => {
    const si = BRANCH_LABELS_SI[item.href];
    return {
      ...item,
      label: lang === "si" && si ? si.label : item.label,
      description: lang === "si" && si ? si.description : item.description,
      badge: lang === "si" && si ? si.badge : item.badge,
      href: localizeHref(item.href, lang),
    };
  });
}

export function getBatteryCategoryNav(lang: Locale): NavLink[] {
  return batteryCategoryNav.map((cat) => {
    const si = CATEGORY_LABELS_SI[cat.href];
    return {
      ...cat,
      label: lang === "si" && si ? si.label : cat.label,
      description: lang === "si" && si ? si.description : cat.description,
      href: localizeHref(cat.href, lang),
    };
  });
}

export function getFooterServiceLinks(lang: Locale): NavLink[] {
  return footerServiceLinks.map((item) => ({
    ...item,
    label: lang === "si" ? FOOTER_SERVICE_SI[item.href] || item.label : item.label,
    href: localizeHref(item.href, lang),
  }));
}

export function getFooterBranchLinks(lang: Locale): NavLink[] {
  return footerBranchLinks.map((item) => ({
    ...item,
    label: lang === "si" ? FOOTER_BRANCH_SI[item.href] || item.label : item.label,
    href: localizeHref(item.href, lang),
  }));
}

export function getTopBarAnnouncement(lang: Locale) {
  if (lang === "si") {
    return {
      location: "බන්දුල බැටරි සේල්ස් ඇන්ඩ් සර්විස් (මොරටුව) | චන්දුල බැටරි සේල්ස් ඇන්ඩ් සර්විස් (ගල්කිස්ස)",
      tagline: "බැටරි අලුත්වැඩියාව · බැටරි චාජ් කිරීම · බැටරි පරීක්ෂාව",
      hours: businessConfig.branches.moratuwa.hours.compactSi,
    };
  }
  return {
    location: topBarAnnouncement.location,
    tagline: topBarAnnouncement.tagline,
    hours: businessConfig.branches.moratuwa.hours.compactEn,
  };
}
