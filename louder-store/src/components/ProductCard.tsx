import Image from "next/image";
import Link from "next/link";
import type { Product } from "@/lib/products";

export interface ProductCardProps {
  product: Product;
  priority?: boolean;
}

export function ProductCard({ product, priority = false }: ProductCardProps) {
  return (
    <article className="card group">
      <Link
        href={`/product/${product.slug}`}
        className="block focus-visible:outline-offset-4"
      >
        <div className="card-media relative aspect-[4/5] overflow-hidden bg-ink/[0.06]">
          <Image
            src={product.image}
            alt={`${product.name} in ${product.color}`}
            fill
            priority={priority}
            sizes="(max-width: 640px) 50vw, (max-width: 1024px) 33vw, 25vw"
            className="object-cover"
          />
          {product.badge && (
            <span className="absolute left-3 top-3 bg-chalk px-2 py-1 text-[11px] font-medium leading-none">
              {product.badge}
            </span>
          )}
          <span className="absolute inset-x-0 bottom-0 flex translate-y-full items-center justify-center bg-ink/90 py-3 text-xs text-chalk transition-transform duration-300 ease-out group-hover:translate-y-0 group-focus-visible:translate-y-0">
            View details
          </span>
        </div>

        <div className="flex items-start justify-between gap-3 pt-3">
          <div>
            <h3 className="text-sm font-medium leading-snug">
              {product.name}
            </h3>
            <p className="mt-0.5 text-xs text-ink/50">{product.color}</p>
          </div>
          <p className="text-sm">${product.price}</p>
        </div>
      </Link>
    </article>
  );
}
