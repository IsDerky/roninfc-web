import type { MetadataRoute } from "next";

const SITE_URL = "https://roninfc.digital";

export default function sitemap(): MetadataRoute.Sitemap {
  const lastModified = new Date();

  return [
    { url: `${SITE_URL}/`, lastModified, changeFrequency: "weekly", priority: 1 },
    { url: `${SITE_URL}/partidos`, lastModified, changeFrequency: "daily", priority: 0.9 },
    { url: `${SITE_URL}/clasificacion`, lastModified, changeFrequency: "daily", priority: 0.9 },
    { url: `${SITE_URL}/plantilla`, lastModified, changeFrequency: "weekly", priority: 0.8 },
    { url: `${SITE_URL}/noticias`, lastModified, changeFrequency: "daily", priority: 0.8 },
    { url: `${SITE_URL}/club/historia`, lastModified, changeFrequency: "monthly", priority: 0.7 },
    { url: `${SITE_URL}/club/directo`, lastModified, changeFrequency: "weekly", priority: 0.6 },
    { url: `${SITE_URL}/legal`, lastModified, changeFrequency: "yearly", priority: 0.3 },
  ];
}
