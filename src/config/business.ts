export type BranchId = "moratuwa" | "mount-lavinia";

export interface BranchConfig {
  id: BranchId;
  name: string;
  shortName: string;
  relationshipLabel: string;
  relationshipLabelSi: string;
  isMainBranch: boolean;
  address: {
    street: string;
    locality: string;
    postalCode?: string;
    country: string;
    countryCode: string;
    compact: string;
    full: string;
    isVerified: boolean;
    verificationNote?: string;
  };
  phones: readonly {
    display: string;
    raw: string;
    telHref: string;
    label?: string;
  }[];
  primaryPhone: {
    display: string;
    raw: string;
    telHref: string;
  };
  whatsapp: {
    display: string;
    raw: string;
    defaultMessageEn: string;
    defaultMessageSi: string;
  };
  hours: {
    isVerified: boolean;
    weekdayDisplayEn: string;
    sundayDisplayEn: string;
    weekdayDisplaySi: string;
    sundayDisplaySi: string;
    compactEn: string;
    compactSi: string;
    unverifiedNoteEn?: string;
    unverifiedNoteSi?: string;
  };
  maps: {
    searchUrl: string;
    directionsUrl: string;
  };
  routePathEn: string;
  routePathSi: string;
}

export interface BusinessConfig {
  displayName: string;
  shortName: string;
  legalName: string;
  taglineEn: string;
  taglineSi: string;
  privacyPhone: string;
  privacyTelHref: string;
  facebookPageName: string;
  facebookUrl: string;
  privacyEmail?: string;

  whatsapp: {
    display: string;
    raw: string;
    internationalDisplay: string;
    baseUrl: string;
  };
  address: {
    street: string;
    locality: string;
    postalCode: string;
    country: string;
    countryCode: string;
    landmark: string;
    compact: string;
    full: string;
  };
  contact: {
    phoneDisplay: string;
    phoneRaw: string;
    telHref: string;
    whatsappDisplay: string;
    whatsappRaw: string;
    whatsappHref: string;
  };
  hours: {
    shopDisplay: string;
    shopCompact: string;
    opens: string;
    closes: string;
    timezone: string;
    emergencyService: string;
  };
  google: {
    placeId: string;
    mapsUrl: string;
    reviewsUrl: string;
    directionsUrl: string;
  };
  pricing: {
    contactNote: string;
    variationNote: string;
    whatsappCtaLabel: string;
  };
  branches: Record<BranchId, BranchConfig>;
  branchList: readonly BranchConfig[];
  services: readonly string[];
}

const WHATSAPP_RAW = "94777438888";
const WHATSAPP_DISPLAY = "077-7438888";
const WHATSAPP_INTL = "+94 77 743 8888";

const moratuwaAddressFull = "No. 05, Old Galle Road, Moratuwa 10400, Sri Lanka";
const mountLaviniaAddressFull = "No. 227, Templers Road, Mount Lavinia, Sri Lanka";

const moratuwaBranch: BranchConfig = {
  id: "moratuwa",
  name: "Bandula Battery Sales And Service",
  shortName: "Bandula Battery — Moratuwa",
  relationshipLabel: "Moratuwa Main Branch",
  relationshipLabelSi: "ප්‍රධාන ශාඛාව — මොරටුව",
  isMainBranch: true,
  address: {
    street: "No. 05, Old Galle Road",
    locality: "Moratuwa",
    postalCode: "10400",
    country: "Sri Lanka",
    countryCode: "LK",
    compact: "No. 05, Old Galle Road, Moratuwa",
    full: moratuwaAddressFull,
    isVerified: true,
  },
  phones: [
    { display: "011-2641053", raw: "+94112641053", telHref: "tel:+94112641053", label: "Landline" },
    { display: "077-2538789", raw: "+94772538789", telHref: "tel:+94772538789", label: "Mobile" },
    { display: "077-7438888", raw: "+94777438888", telHref: "tel:+94777438888", label: "Hotline / WhatsApp" },
  ],
  primaryPhone: {
    display: "011-2641053",
    raw: "+94112641053",
    telHref: "tel:+94112641053",
  },
  whatsapp: {
    display: WHATSAPP_DISPLAY,  
    raw: WHATSAPP_RAW,
    defaultMessageEn:
      "Hello Bandula Battery Sales And Service, I would like to enquire about battery repair or charging at the Moratuwa branch.",
    defaultMessageSi:
      "ආයුබෝවන් බන්දුල බැටරි සේල්ස් ඇන්ඩ් සර්විස්, මොරටුව ශාඛාවේ බැටරි අලුත්වැඩියාව හෝ චාජ් කිරීම පිළිබඳව විමසීමට කැමැත්තෙමි.",
  },
  hours: {
    isVerified: true,
    weekdayDisplayEn: "Monday – Saturday: 8:30 AM – 6:00 PM",
    sundayDisplayEn: "Sunday: 8:30 AM – 12:00 PM",
    weekdayDisplaySi: "සඳුදා – සෙනසුරාදා: පෙ.ව. 8:30 – ප.ව. 6:00",
    sundayDisplaySi: "ඉරිදා: පෙ.ව. 8:30 – ප.ව. 12:00",
    compactEn: "Mon–Sat: 8:30 AM – 6:00 PM | Sun: 8:30 AM – 12:00 PM",
    compactSi: "සඳු–සෙන: පෙ.ව. 8:30 – ප.ව. 6:00 | ඉරිදා: පෙ.ව. 8:30 – ප.ව. 12:00",
  },
  maps: {
    searchUrl: `https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(
      `Bandula Battery Sales And Service, ${moratuwaAddressFull}`
    )}`,
    directionsUrl: `https://www.google.com/maps/dir/?api=1&destination=${encodeURIComponent(
      moratuwaAddressFull
    )}`,
  },
  routePathEn: "/branches/moratuwa",
  routePathSi: "/si/branches/moratuwa",
};

const mountLaviniaBranch: BranchConfig = {
  id: "mount-lavinia",
  name: "Chandula Battery Sales & Service",
  shortName: "Chandula Battery — Mount Lavinia",
  relationshipLabel: "Mount Lavinia Branch of Bandula Battery Sales And Service",
  relationshipLabelSi: "බන්දුල බැටරි සේල්ස් ඇන්ඩ් සර්විස් හි ගල්කිස්ස ශාඛාව",
  isMainBranch: false,
  address: {
    street: "No. 227, Templers Road",
    locality: "Mount Lavinia",
    country: "Sri Lanka",
    countryCode: "LK",
    compact: "No. 227, Templers Road, Mount Lavinia",
    full: mountLaviniaAddressFull,
    isVerified: false,
    verificationNote:
      "Owner-provided address (No. 227, Templers Road, Mount Lavinia). Please call 011-4374432 to confirm before visiting if needed.",
  },
  phones: [
    { display: "011-4374432", raw: "+94114374432", telHref: "tel:+94114374432", label: "Branch Landline" },
  ],
  primaryPhone: {
    display: "011-4374432",
    raw: "+94114374432",
    telHref: "tel:+94114374432",
  },
  whatsapp: {
    display: WHATSAPP_DISPLAY,
    raw: WHATSAPP_RAW,
    defaultMessageEn:
      "Hello Chandula Battery Sales & Service, I would like to enquire about battery repair or charging at the Mount Lavinia branch.",
    defaultMessageSi:
      "ආයුබෝවන් චන්දුල බැටරි සේල්ස් ඇන්ඩ් සර්විස්, ගල්කිස්ස ශාඛාවේ බැටරි අලුත්වැඩියාව හෝ චාජ් කිරීම පිළිබඳව විමසීමට කැමැත්තෙමි.",
  },
  hours: {
    isVerified: false,
    weekdayDisplayEn: "Call 011-4374432 to confirm branch hours",
    sundayDisplayEn: "Call ahead for Sunday availability",
    weekdayDisplaySi: "ශාඛා වේලාවන් තහවුරු කර ගැනීමට 011-4374432 අමතන්න",
    sundayDisplaySi: "ඉරිදා විවෘත වේලාවන් සඳහා පෙර ඇමතුමක් ලබා දෙන්න",
    compactEn: "Call 011-4374432 to confirm hours",
    compactSi: "වේලාවන් සඳහා 011-4374432 අමතන්න",
    unverifiedNoteEn: "Please call 011-4374432 to confirm Mount Lavinia branch opening hours.",
    unverifiedNoteSi: "ගල්කිස්ස ශාඛාවේ විවෘත වේලාවන් තහවුරු කිරීමට 011-4374432 අමතන්න.",
  },
  maps: {
    searchUrl: `https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(
      `Chandula Battery Sales & Service, ${mountLaviniaAddressFull}`
    )}`,
    directionsUrl: `https://www.google.com/maps/dir/?api=1&destination=${encodeURIComponent(
      mountLaviniaAddressFull
    )}`,
  },
  routePathEn: "/branches/mount-lavinia",
  routePathSi: "/si/branches/mount-lavinia",
};

export const businessConfig: BusinessConfig = {
  displayName: "Bandula Battery Sales And Service",
  shortName: "Bandula Battery",
  legalName: "Bandula Battery Sales And Service",
  taglineEn: "Battery Repair & Charging Specialists",
  taglineSi: "බැටරි අලුත්වැඩියා සහ චාජ් කිරීමේ විශේෂඥයෝ",
  privacyPhone: "011-2641053",
  privacyTelHref: "tel:+94112641053",
  facebookPageName: "Bandula Battery Sales And Service",
  facebookUrl: process.env.NEXT_PUBLIC_FACEBOOK_URL || "",
  whatsapp: {
    display: WHATSAPP_DISPLAY,
    raw: WHATSAPP_RAW,
    internationalDisplay: WHATSAPP_INTL,
    baseUrl: `https://wa.me/${WHATSAPP_RAW}`,
  },
  address: {
    street: moratuwaBranch.address.street,
    locality: moratuwaBranch.address.locality,
    postalCode: moratuwaBranch.address.postalCode || "10400",
    country: moratuwaBranch.address.country,
    countryCode: moratuwaBranch.address.countryCode,
    landmark: "Old Galle Road, Moratuwa",
    compact: moratuwaBranch.address.compact,
    full: moratuwaBranch.address.full,
  },
  contact: {
    phoneDisplay: moratuwaBranch.primaryPhone.display,
    phoneRaw: moratuwaBranch.primaryPhone.raw,
    telHref: moratuwaBranch.primaryPhone.telHref,
    whatsappDisplay: WHATSAPP_DISPLAY,
    whatsappRaw: WHATSAPP_RAW,
    whatsappHref: `https://wa.me/${WHATSAPP_RAW}`,
  },
  hours: {
    shopDisplay: `${moratuwaBranch.hours.weekdayDisplayEn} | ${moratuwaBranch.hours.sundayDisplayEn}`,
    shopCompact: moratuwaBranch.hours.compactEn,
    opens: "08:30",
    closes: "18:00",
    timezone: "Asia/Colombo",
    emergencyService: "Call 011-2641053 for Moratuwa battery assistance",
  },
  google: {
    placeId: "",
    mapsUrl: moratuwaBranch.maps.searchUrl,
    reviewsUrl: moratuwaBranch.maps.searchUrl,
    directionsUrl: moratuwaBranch.maps.directionsUrl,
  },
  pricing: {
    contactNote: "Contact us for current service and battery availability.",
    variationNote: "Battery repair and charging suitability depends on inspection.",
    whatsappCtaLabel: "WhatsApp Us",
  },
  branches: {
    moratuwa: moratuwaBranch,
    "mount-lavinia": mountLaviniaBranch,
  },
  branchList: [moratuwaBranch, mountLaviniaBranch],
  services: [
    "Battery repair & reconditioning (subject to inspection)",
    "Battery charging",
    "Battery testing & condition diagnosis",
    "Battery replacement",
    "Battery installation",
  ],
};
