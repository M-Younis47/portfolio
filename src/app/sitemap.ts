import type { MetadataRoute } from "next";
import { PROJECTS } from "@/lib/projects";
import { SITE } from "@/lib/site";

export const dynamic = "force-static";

/** Every page: the home page, then one page per project. */
export default function sitemap(): MetadataRoute.Sitemap {
  const paths = ["/", ...PROJECTS.map((p) => `/work/${p.slug}/`)];
  return paths.map((path) => ({ url: new URL(path, SITE.url).toString() }));
}
