import type { MetadataRoute } from "next";
import { SERVICES } from "@/lib/content";
import { PROJECTS } from "@/lib/projects";
import { SITE } from "@/lib/site";

export const dynamic = "force-static";

/** Every page: the home page, About, Contact, one page per service and one per project. */
export default function sitemap(): MetadataRoute.Sitemap {
  const paths = [
    "/",
    "/about/",
    "/contact/",
    ...SERVICES.map((s) => `/services/${s.slug}/`),
    ...PROJECTS.map((p) => `/work/${p.slug}/`),
  ];
  return paths.map((path) => ({ url: new URL(path, SITE.url).toString() }));
}
