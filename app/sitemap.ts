import type { MetadataRoute } from "next";
import { projects } from "@/content/projects";
import { studio } from "@/content/studio";

const base = `https://${studio.domain}`;

export default function sitemap(): MetadataRoute.Sitemap {
  const staticPages = ["", "/projetos", "/sobre", "/contato"].map((path) => ({
    url: `${base}${path}`,
    lastModified: new Date(),
  }));

  const projectPages = projects.map((project) => ({
    url: `${base}/projetos/${project.slug}`,
    lastModified: new Date(),
  }));

  return [...staticPages, ...projectPages];
}
