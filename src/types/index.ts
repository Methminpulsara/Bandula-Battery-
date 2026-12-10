export type VehicleCategorySlug =
  | "car"
  | "three-wheeler"
  | "e-bike"
  | "parts";

export interface VehicleCategory {
  id: string;
  slug: string;
  title: string;
  shortTitle: string;
  badge: string;
  description: string;
  typicalApplications: string[];
  icon: "Car" | "Zap" | "Bike" | "Settings" | "Truck";
}

export interface BatteryCategory {
  id: string;
  slug: string;
  title: string;
  shortTitle: string;
  badge: string;
  tagline: string;
  description: string;
  longDescription: string;
  voltage: string;
  ahRange: string;
  technology: string[];
  warrantyRange: string;
  commonApplications: string[];
  selectionTips: string[];
  maintenanceAdvice: string[];
  featuredModelsCount: number;
}

export interface Battery {
  id: string;
  name: string;
  modelCode: string;
  brand: string;
  brandSlug: string;
  category: string;
  categorySlug: string;
  voltage: string;
  capacityAh: string;
  cca?: string;
  reserveCapacity?: string;
  warrantyMonths?: number;
  warrantyLabel?: string;
  maintenanceType: "Maintenance Free (MF)" | "Sealed Maintenance Free (SMF)" | "Low Maintenance" | "Dry Charged" | "AGM / VRLA" | "Super MF Sealed Gel";
  indicativePrice?: string;
  isPopular?: boolean;
  shortDescription: string;
  detailedSpecs: {
    terminalType?: string;
    layout?: string;
    dimensionsMm?: string;
    weightKg?: string;
    madeIn?: string;
  };
  recommendedVehicles: string[];
  slug: string;
  image?: string;
  imageAlt?: string;
}

export interface GoogleReview {
  authorName: string;
  authorPhotoUrl?: string;
  rating: number;
  relativeTimeDescription: string;
  text: string;
  authorUrl?: string;
}

export interface VehicleFitmentRecord {
  id: string;
  vehicleType: string;
  make: string;
  model: string;
  year: string;
  engine: string;
  matchedBatteryIds: string[];
  fitmentNote?: string;
}

export interface VehicleTypeGuide {
  id: string;
  slug: string;
  title: string;
  headline: string;
  summary: string;
  sriLankanContext: string;
  recommendedBatteryTypes: string[];
  popularModels: string[];
  keyConsiderations: string[];
  maintenanceTip: string;
  badge: string;
}

export interface BrandInfo {
  id: string;
  name: string;
  slug: string;
  logoSrc?: string;
  countryOfOrigin: string;
  headline: string;
  description: string;
  warrantyHighlights: string;
  keyTechnologies: string[];
  recommendedFor: string[];
  popularSeries: string[];
  isAuthorizedDistributorStock: boolean;
}

export interface AutoPartCategory {
  id: string;
  name: string;
  slug: string;
  badge: string;
  shortDescription: string;
  commonItems: string[];
  brandsCarried: string[];
  enquiryTip: string;
}

export interface BreadcrumbItem {
  label: string;
  href?: string;
}

export interface SiteConfig {
  name: string;
  legalName: string;
  tagline: string;
  shortDescription: string;
  description: string;
  url: string;
  phone: string | null;
  displayPhone: string;
  whatsapp: string | null;
  displayWhatsapp: string;
  email: string | null;
  address: string | null;
  addressLocality: string;
  city: string;
  postalCode: string;
  country: string;
  countryCode: string;
  geo: {
    latitude: number;
    longitude: number;
  };
  openingHours: {
    weekday: string;
    weekend: string;
  };
  locale: string;
  keywords: string[];
  socialLinks: {
    facebook?: string;
    googleMaps?: string;
    googleReviews?: string;
  };
  googlePlaceId: string | null;
}

export interface BatteryFinderFormData {
  vehicleType: string;
  make: string;
  model: string;
  year: string;
  additionalNotes?: string;
}

export interface ContactFormData {
  name: string;
  phone: string;
  subject: string;
  vehicleDetails?: string;
  message: string;
}
