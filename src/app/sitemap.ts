import type { MetadataRoute } from "next";
import { PRODUCTS, STAGES, catalogProducts } from "@/lib/data";

const base = process.env.NEXT_PUBLIC_SITE_URL ?? "http://localhost:3000";

export default function sitemap(): MetadataRoute.Sitemap {
  const live = [...new Set(catalogProducts().map((p) => p.id))];
  return [
    { url: base, priority: 1 },
    { url: `${base}/shop`, priority: 0.9 },
    ...Object.keys(STAGES).map((k) => ({ url: `${base}/shop?stage=${k}`, priority: 0.7 })),
    ...live.map((id) => ({ url: `${base}/products/${id}`, priority: 0.9 })),
    // Keep static routes for any archived product pages still in PRODUCTS
    ...PRODUCTS.filter((p) => !live.includes(p.id)).map((p) => ({ url: `${base}/products/${p.id}`, priority: 0.3 })),
    { url: `${base}/story`, priority: 0.5 },
    { url: `${base}/faq`, priority: 0.5 },
  ];
}
