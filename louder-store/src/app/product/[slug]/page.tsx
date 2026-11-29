import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";
import { AddToCart } from "@/components/AddToCart";
import { ProductGrid } from "@/components/ProductGrid";
import { getProduct, products } from "@/lib/products";

type Props = { params: Promise<{ slug: string }> };

export const dynamicParams = false;

export function generateStaticParams() {
  return products.map((p) => ({ slug: p.slug }));
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { slug } = await params;
  const product = getProduct(slug);
  if (!product) return {};
  return {
    title: product.name,
    description: product.blurb,
  };
}

export default async function ProductPage({ params }: Props) {
  const { slug } = await params;
  const product = getProduct(slug);
  if (!product) notFound();

  const related = products
    .filter((p) => p.slug !== product.slug)
    .slice(0, 3);

  return (
    <div className="wrap pt-6 md:pt-8">
      <nav aria-label="Breadcrumb" className="text-xs text-ink/50">
        <Link href="/shop" className="link-underline hover:text-ink">
          Shop
        </Link>
        <span className="mx-2">/</span>
        <span className="text-ink/80">{product.name}</span>
      </nav>

      <div className="mt-5 grid gap-10 md:grid-cols-12 md:gap-12 lg:gap-16">
        <div className="md:col-span-7">
          <div className="grid gap-3 sm:grid-cols-2">
            <div className="relative aspect-[4/5] overflow-hidden bg-ink/5">
              <Image
                src={product.image}
                alt={`${product.name} in ${product.color}`}
                fill
                priority
                sizes="(max-width: 768px) 100vw, 45vw"
                className="object-cover"
              />
            </div>
            <div className="relative aspect-[4/5] overflow-hidden bg-ink/5 max-sm:hidden">
              <Image
                src={product.detail}
                alt={`${product.name} fabric and fit detail`}
                fill
                sizes="(max-width: 768px) 0px, 45vw"
                className="object-cover"
              />
            </div>
          </div>
          <p className="mt-3 text-xs text-ink/45">
            Shown in {product.color}. Oversized fit — the model is wearing a
            medium.
          </p>
        </div>

        <div className="md:col-span-5">
          <div className="md:sticky md:top-24">
            <div className="flex items-start justify-between gap-4">
              <h1 className="display text-[clamp(2.5rem,4.6vw,3.75rem)]">
                {product.name}
              </h1>
              <p className="shrink-0 pt-2 text-lg">${product.price}</p>
            </div>

            <p className="mt-1 text-sm text-ink/55">{product.color}</p>

            <p className="mt-5 max-w-[46ch] text-[15px] text-ink/75">
              {product.blurb}
            </p>

            <div className="mt-7">
              <AddToCart slug={product.slug} />
            </div>

            <div className="mt-9 border-t border-ink/15">
              <details className="group border-b border-ink/15 py-4">
                <summary className="flex cursor-pointer items-center justify-between text-sm">
                  Fit and fabric
                  <span className="text-ink/40 transition-transform group-open:rotate-45">
                    +
                  </span>
                </summary>
                <div className="mt-3 space-y-2 text-sm text-ink/60">
                  <p>{product.fit}</p>
                  <p>{product.fabric}</p>
                </div>
              </details>
              <details className="group border-b border-ink/15 py-4">
                <summary className="flex cursor-pointer items-center justify-between text-sm">
                  Shipping and returns
                  <span className="text-ink/40 transition-transform group-open:rotate-45">
                    +
                  </span>
                </summary>
                <div className="mt-3 space-y-2 text-sm text-ink/60">
                  <p>
                    Ships in 2–3 business days from Los Angeles. Free over $75,
                    otherwise $6 flat.
                  </p>
                  <p>
                    Returns accepted within 30 days if unworn and unwashed.
                    Wash cold, hang dry.
                  </p>
                </div>
              </details>
            </div>
          </div>
        </div>
      </div>

      <section className="mt-20 md:mt-28">
        <h2 className="display text-[clamp(2.25rem,4vw,3rem)]">
          Pairs well with
        </h2>
        <div className="mt-7">
          <ProductGrid products={related} columns={3} />
        </div>
      </section>
    </div>
  );
}
