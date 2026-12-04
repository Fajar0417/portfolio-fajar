
import type { MetadataRoute } from "next";

const BASE_URL = "https://www.fajarportfolio.my.id";

export default function sitemap(): MetadataRoute.Sitemap {
  return [
    {
      url: `${BASE_URL}/id`,
      lastModified: new Date(),
      changeFrequency: "monthly",
      priority: 1,
      alternates: {
        languages: {
          id: `${BASE_URL}/id`,
          en: `${BASE_URL}/en`,
        },
      },
    },
    {
      url: `${BASE_URL}/en`,
      lastModified: new Date(),
      changeFrequency: "monthly",
      priority: 0.9,
      alternates: {
        languages: {
          id: `${BASE_URL}/id`,
          en: `${BASE_URL}/en`,
        },
      },
    },
  ];
}
