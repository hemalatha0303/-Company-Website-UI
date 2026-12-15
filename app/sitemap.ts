import type { MetadataRoute } from "next";
import { company } from "@/lib/company";
import { services } from "@/lib/services";

export default function sitemap(): MetadataRoute.Sitemap {
  const lastModified = new Date("2026-12-15");
  const paths = [
    "",
    "/about",
    "/testimonials",
    "/services",
    "/contact",
    ...services.map((service) => `/services/${service.slug}`),
  ];
  return paths.map((path) => ({
    url: `${company.website}${path}`,
    lastModified,
    changeFrequency: "monthly",
    priority: path === "" ? 1 : 0.7,
  }));
}
