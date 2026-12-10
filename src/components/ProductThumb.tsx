import Image from "next/image";
import type { Product } from "@/lib/data";
import ProductArt from "./ProductArt";

/** Real product photo when available; otherwise the CSS bottle illustration. */
export default function ProductThumb({
  p,
  tone,
  alt,
  sizes = "120px",
  className,
}: {
  p: Product;
  tone?: string;
  alt?: boolean;
  fill?: boolean;
  sizes?: string;
  className?: string;
}) {
  const img = p.images?.[0];
  if (img) {
    return (
      <Image
        className={className}
        src={img.src}
        alt={img.alt || p.name}
        width={800}
        height={960}
        sizes={sizes}
        style={{ width: "100%", height: "100%", objectFit: "cover", display: "block" }}
      />
    );
  }
  return <ProductArt p={p} tone={tone} alt={alt} />;
}
