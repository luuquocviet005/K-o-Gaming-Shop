import type { MetadataRoute } from "next";
import { categories, products, tatCaTrangHang } from "@/lib/products";
import { site } from "@/lib/site";
import { tatCaBaiViet } from "@/lib/bai-viet";

export const dynamic = "force-static";

export default function sitemap(): MetadataRoute.Sitemap {
  const dsBai = tatCaBaiViet();
  const staticPages = ["", "/danh-muc", "/lien-he", "/chinh-sach", ...(dsBai.length ? ["/bai-viet"] : [])];

  return [
    ...staticPages.map((path) => ({
      url: `${site.url}${path}/`,
      changeFrequency: "weekly" as const,
      priority: path === "" ? 1 : 0.8,
    })),
    ...categories.map((c) => ({
      url: `${site.url}/danh-muc/${c.slug}/`,
      changeFrequency: "weekly" as const,
      priority: 0.7,
    })),
    ...tatCaTrangHang()
      .filter((t) => t.duMon)
      .map((t) => ({
        url: `${site.url}/hang/${t.slug}/`,
        changeFrequency: "weekly" as const,
        priority: 0.7,
      })),
    ...products.map((p) => ({
      url: `${site.url}/san-pham/${p.slug}/`,
      changeFrequency: "weekly" as const,
      priority: 0.6,
    })),
    ...dsBai.map((b) => ({
      url: `${site.url}/bai-viet/${b.slug}/`,
      lastModified: b.updated ?? b.date,
      changeFrequency: "monthly" as const,
      priority: 0.6,
    })),
  ];
}
