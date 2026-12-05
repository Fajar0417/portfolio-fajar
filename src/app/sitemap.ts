import type { MetadataRoute } from "next";
import { projects } from "@/data/projects";

const BASE_URL = "https://www.fajarportfolio.my.id";
const locales = ["id", "en"] as const;

const staticRoutes = [
  "",
  "/about",
  "/creations",
  "/achievements",
  "/projects",
  "/dashboard",
  "/guestbook",
  "/contact",
  "/links",
];

const routes = [
  ...staticRoutes,
  ...projects.map((project) => `/projects/${project.slug}`),
];

export default function sitemap(): MetadataRoute.Sitemap {
  return routes.flatMap((route) =>
    locales.map((locale) => ({
      url: `${BASE_URL}/${locale}${route}`,
      lastModified: new Date(),
      changeFrequency: "monthly" as const,
      priority: route === "" ? (locale === "id" ? 1 : 0.9) : 0.7,
      alternates: {
        languages: {
          id: `${BASE_URL}/id${route}`,
          en: `${BASE_URL}/en${route}`,
        },
      },
    }))
  );
}