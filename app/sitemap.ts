import type { MetadataRoute } from "next";
import { caseStudies } from "./data/caseStudies";
import { siteUrl } from "./data/siteMetadata";

// Public pages only: the home page and one entry per case study.
export default function sitemap(): MetadataRoute.Sitemap {
  return [
    { url: siteUrl },
    ...caseStudies.map((study) => ({
      url: `${siteUrl}/projects/${study.slug}`,
    })),
  ];
}
