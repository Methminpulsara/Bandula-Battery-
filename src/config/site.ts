import type { SiteConfig } from "@/types";
import { businessConfig } from "@/config/business";

const rawSiteUrl = (process.env.NEXT_PUBLIC_SITE_URL ?? "").trim().replace(/\/+$/, "");

export const isProductionDomainConfigured = Boolean(
  rawSiteUrl &&
    !rawSiteUrl.includes("localhost") &&
    !rawSiteUrl.includes("127.0.0.1") &&
    !rawSiteUrl.includes("tdautomotive")
);

const resolvedSiteUrl = isProductionDomainConfigured ? rawSiteUrl : "http://localhost:3000";

const mainBranch = businessConfig.branches.moratuwa;

export const siteConfig: SiteConfig = {
  name: businessConfig.displayName,
  legalName: businessConfig.legalName,
  tagline: businessConfig.taglineEn,
  shortDescription:
    "Professional battery repair, charging and battery care services from Bandula Battery Sales And Service (Moratuwa) and Chandula Battery Sales & Service (Mount Lavinia).",
  description:
    "Bandula Battery Sales And Service in Moratuwa (No. 05, Old Galle Road) and our Mount Lavinia branch Chandula Battery Sales & Service (No. 227, Templers Road) specialize in automotive battery repair, battery charging, battery testing, and battery replacement.",
  url: resolvedSiteUrl,
  phone: mainBranch.primaryPhone.raw,
  displayPhone: mainBranch.primaryPhone.display,
  whatsapp: businessConfig.whatsapp.raw,
  displayWhatsapp: businessConfig.whatsapp.display,
  email: null,
  address: mainBranch.address.street,
  addressLocality: mainBranch.address.locality,
  city: mainBranch.address.locality,
  postalCode: mainBranch.address.postalCode || "10400",
  country: mainBranch.address.country,
  countryCode: mainBranch.address.countryCode,
  geo: {
    latitude: 0,
    longitude: 0,
  },
  openingHours: {
    weekday: mainBranch.hours.weekdayDisplayEn,
    weekend: mainBranch.hours.sundayDisplayEn,
  },
  locale: "en_LK",
  keywords: [
    "Bandula Battery Sales And Service",
    "Chandula Battery Sales & Service",
    "Battery Repair Moratuwa",
    "Battery Charging Moratuwa",
    "Battery Repair Mount Lavinia",
    "Battery Charging Mount Lavinia",
    "car battery repair Moratuwa",
    "car battery charging Moratuwa",
    "battery testing Moratuwa",
    "car battery charging Mount Lavinia",
  ],
  socialLinks: {
    ...(businessConfig.facebookUrl ? { facebook: businessConfig.facebookUrl } : {}),
    googleMaps: mainBranch.maps.searchUrl,
  },
  googlePlaceId: null,
};
