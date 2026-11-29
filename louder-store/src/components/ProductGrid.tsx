import type { Product } from "@/lib/products";
import { ProductCard } from "./ProductCard";

export interface ProductGridProps {
  products: Product[];
  priorityCount?: number;
  columns?: 3 | 4;
}

export function ProductGrid({
  products,
  priorityCount = 0,
  columns = 4,
}: ProductGridProps) {
  const gridCols =
    columns === 3
      ? "md:grid-cols-3"
      : "md:grid-cols-4";

  return (
    <div
      className={`grid grid-cols-2 ${gridCols} gap-x-4 gap-y-9 md:gap-x-6 md:gap-y-12`}
    >
      {products.map((product, i) => (
        <ProductCard
          key={product.slug}
          product={product}
          priority={i < priorityCount}
        />
      ))}
    </div>
  );
}
