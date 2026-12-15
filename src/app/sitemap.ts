import { MetadataRoute } from "next";
import { siteConfig } from "@/config/site";
import { batteryCategories } from "@/data/battery-categories";
import { batteries } from "@/data/batteries";

export default function sitemap(): MetadataRoute.Sitemap {
  const base = siteConfig.url;

  const staticPages: MetadataRoute.Sitemap = [
    { url: `${base}` },
    { url: `${base}/battery-repair` },
    { url: `${base}/battery-charging` },
    { url: `${base}/branches` },
    { url: `${base}/branches/moratuwa` },
    { url: `${base}/branches/mount-lavinia` },
    { url: `${base}/batteries` },
    { url: `${base}/vehicle-types` },
    { url: `${base}/brands` },
    { url: `${base}/about` },
    { url: `${base}/contact` },
    { url: `${base}/privacy-policy` },
  ];

  const dynamicCategoryPages: MetadataRoute.Sitemap = batteryCategories.map((cat) => ({
    url: `${base}/batteries/${cat.slug}`,
  }));

  const dynamicProductPages: MetadataRoute.Sitemap = batteries.map((battery) => ({
    url: `${base}/batteries/products/${battery.slug}`,
  }));

  const sinhalaPages: MetadataRoute.Sitemap = [
    { url: `${base}/si` },
    { url: `${base}/si/battery-repair` },
    { url: `${base}/si/battery-charging` },
    { url: `${base}/si/branches` },
    { url: `${base}/si/branches/moratuwa` },
    { url: `${base}/si/branches/mount-lavinia` },
    { url: `${base}/si/batteries` },
    { url: `${base}/si/brands` },
    { url: `${base}/si/about` },
    { url: `${base}/si/contact` },
    { url: `${base}/si/vehicle-types` },
    { url: `${base}/si/privacy-policy` },
    ...batteryCategories.map((cat) => ({
      url: `${base}/si/batteries/${cat.slug}`,
    })),
    ...batteries.map((battery) => ({
      url: `${base}/si/batteries/products/${battery.slug}`,
    })),
  ];

  return [
    ...staticPages,
    ...dynamicCategoryPages,
    ...dynamicProductPages,
    ...sinhalaPages,
  ];
}
