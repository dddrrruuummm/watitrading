import type { MetadataRoute } from "next";
import { company, nav } from "@/lib/site";
export default function sitemap(): MetadataRoute.Sitemap {
  return [...nav.map((item) => item.href), "/privacy-policy", "/terms"].map(
    (path) => ({ url: company.url + path }),
  );
}
