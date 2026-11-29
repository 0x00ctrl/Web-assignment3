import type { Metadata } from "next";
import Link from "next/link";
import { Suspense } from "react";
import { ProductGrid } from "@/components/ProductGrid";
import { categories, products, type Category } from "@/lib/products";

export const metadata: Metadata = {
  title: "Shop",
  description:
    "Heavyweight hoodies, one crewneck, a sweatsuit and a tee. Sizes XS–3XL.",
};

const valid = new Set(categories.map((c) => c.id));

async function ShopResults({
  searchParams,
}: {
  searchParams: Promise<{ category?: string }>;
}) {
  const { category } = await searchParams;
  const filter = (category && valid.has(category as Category)
    ? category
    : "all") as "all" | Category;

  const visible =
    filter === "all" ? products : products.filter((p) => p.category === filter);

  return (
    <>
      <nav
        aria-label="Filter by category"
        className="mt-6 flex flex-wrap items-center gap-2"
      >
        {categories.map((cat) => {
          const active = filter === cat.id;
          return (
            <Link
              key={cat.id}
              href={cat.id === "all" ? "/shop" : `/shop?category=${cat.id}`}
              aria-current={active ? "page" : undefined}
              className={`flex h-9 items-center px-4 text-xs transition-colors ${
                active
                  ? "bg-ink text-chalk"
                  : "border border-ink/20 text-ink/70 hover:border-ink hover:text-ink"
              }`}
            >
              {cat.label}
            </Link>
          );
        })}
        <span className="ml-auto text-xs text-ink/45" aria-live="polite">
          {visible.length} {visible.length === 1 ? "piece" : "pieces"}
        </span>
      </nav>

      <div className="mt-8 pb-16">
        <ProductGrid products={visible} priorityCount={3} columns={3} />
      </div>
    </>
  );
}

export default async function ShopPage({
  searchParams,
}: {
  searchParams: Promise<{ category?: string }>;
}) {
  return (
    <div className="wrap pt-8 md:pt-12">
      <div className="flex flex-col gap-4 border-b border-ink/15 pb-8 md:flex-row md:items-end md:justify-between">
        <h1 className="display text-[clamp(3.5rem,8vw,6.5rem)]">All pieces</h1>
        <p className="max-w-[40ch] pb-1 text-sm text-ink/55">
          Everything in the line, in one place. Oversized by default — check the
          fit notes on each piece before you size down.
        </p>
      </div>

      <Suspense
        fallback={
          <div className="mt-6 h-9 w-full max-w-md bg-ink/5" aria-hidden="true" />
        }
      >
        <ShopResults searchParams={searchParams} />
      </Suspense>
    </div>
  );
}
