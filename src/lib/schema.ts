import { businessConfig } from "@/config/business";
import { siteConfig } from "@/config/site";
import type { BreadcrumbItem, Battery } from "@/types";

export function buildLocalBusinessSchema() {
  const mainBranch = businessConfig.branches.moratuwa;
  const subBranch = businessConfig.branches["mount-lavinia"];

  return {
    "@context": "https://schema.org",
    "@type": "AutomotiveBusiness",
    "@id": `${siteConfig.url}/#business`,
    name: businessConfig.displayName,
    legalName: businessConfig.legalName,
    description: siteConfig.description,
    url: siteConfig.url,
    image: `${siteConfig.url}/images/bandula/moratuwa-storefront.jpg`,
    logo: `${siteConfig.url}/logo.jpeg`,
    hasMap: mainBranch.maps.searchUrl,
    ...(businessConfig.facebookUrl ? { sameAs: [businessConfig.facebookUrl] } : {}),
    telephone: mainBranch.primaryPhone.raw,
    address: {
      "@type": "PostalAddress",
      streetAddress: mainBranch.address.street,
      addressLocality: mainBranch.address.locality,
      postalCode: mainBranch.address.postalCode,
      addressCountry: mainBranch.address.countryCode,
    },
    openingHoursSpecification: [
      {
        "@type": "OpeningHoursSpecification",
        dayOfWeek: [
          "Monday",
          "Tuesday",
          "Wednesday",
          "Thursday",
          "Friday",
          "Saturday",
        ],
        opens: "08:30",
        closes: "18:00",
      },
      {
        "@type": "OpeningHoursSpecification",
        dayOfWeek: ["Sunday"],
        opens: "08:30",
        closes: "12:00",
      },
    ],
    department: [
      {
        "@type": "AutomotiveBusiness",
        name: subBranch.name,
        description: subBranch.relationshipLabel,
        telephone: subBranch.primaryPhone.raw,
        url: `${siteConfig.url}${subBranch.routePathEn}`,
        address: {
          "@type": "PostalAddress",
          streetAddress: subBranch.address.street,
          addressLocality: subBranch.address.locality,
          addressCountry: subBranch.address.countryCode,
        },
      },
    ],
    areaServed: [
      { "@type": "City", name: "Moratuwa" },
      { "@type": "City", name: "Mount Lavinia" },
      { "@type": "AdministrativeArea", name: "Western Province" },
      { "@type": "Country", name: "Sri Lanka" },
    ],
  };
}

export function buildWebSiteSchema() {
  return {
    "@context": "https://schema.org",
    "@type": "WebSite",
    "@id": `${siteConfig.url}/#website`,
    name: siteConfig.legalName,
    url: siteConfig.url,
    publisher: {
      "@id": `${siteConfig.url}/#business`,
    },
  };
}

export function buildBreadcrumbSchema(items: BreadcrumbItem[]) {
  return {
    "@context": "https://schema.org",
    "@type": "BreadcrumbList",
    itemListElement: items.map((item, index) => ({
      "@type": "ListItem",
      position: index + 1,
      name: item.label,
      item: item.href ? `${siteConfig.url}${item.href}` : undefined,
    })),
  };
}

export function buildCollectionPageSchema(params: {
  name: string;
  description: string;
  path: string;
}) {
  return {
    "@context": "https://schema.org",
    "@type": "CollectionPage",
    name: params.name,
    description: params.description,
    url: `${siteConfig.url}${params.path}`,
    isPartOf: {
      "@type": "WebSite",
      name: siteConfig.name,
      url: siteConfig.url,
    },
  };
}

export function buildProductListSchema(batteries: Battery[]) {
  return {
    "@context": "https://schema.org",
    "@type": "ItemList",
    itemListElement: batteries.map((b, index) => ({
      "@type": "ListItem",
      position: index + 1,
      url: `${siteConfig.url}/batteries/products/${b.slug}`,
      item: {
        "@type": "Product",
        "@id": `${siteConfig.url}/batteries/products/${b.slug}#product`,
        name: b.name,
        url: `${siteConfig.url}/batteries/products/${b.slug}`,
        ...(b.image ? { image: `${siteConfig.url}${b.image}` } : {}),
        mpn: b.modelCode,
        brand: {
          "@type": "Brand",
          name: b.brand,
        },
        description: b.shortDescription,
        category: b.category,
      },
    })),
  };
}

export function buildProductSchema(battery: Battery) {
  return {
    "@context": "https://schema.org",
    "@type": "Product",
    "@id": `${siteConfig.url}/batteries/products/${battery.slug}#product`,
    name: battery.name,
    url: `${siteConfig.url}/batteries/products/${battery.slug}`,
    ...(battery.image ? { image: `${siteConfig.url}${battery.image}` } : {}),
    mpn: battery.modelCode,
    sku: battery.id,
    brand: {
      "@type": "Brand",
      name: battery.brand,
    },
    description: battery.shortDescription,
    category: battery.category,
    additionalProperty: [
      { "@type": "PropertyValue", name: "Voltage", value: battery.voltage },
      { "@type": "PropertyValue", name: "Capacity", value: battery.capacityAh },
      ...(battery.cca
        ? [{ "@type": "PropertyValue", name: "Cold Cranking Amps (CCA)", value: battery.cca }]
        : []),
      { "@type": "PropertyValue", name: "Maintenance Type", value: battery.maintenanceType },
    ],
  };
}

export function buildFaqSchema(faqs: { q: string; a: string }[]) {
  return {
    "@context": "https://schema.org",
    "@type": "FAQPage",
    mainEntity: faqs.map((faq) => ({
      "@type": "Question",
      name: faq.q,
      acceptedAnswer: {
        "@type": "Answer",
        text: faq.a,
      },
    })),
  };
}
