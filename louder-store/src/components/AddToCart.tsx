"use client";

import { useState } from "react";
import { sizes } from "@/lib/products";
import { useCart } from "./CartProvider";

export interface AddToCartProps {
  slug: string;
}

export function AddToCart({ slug }: AddToCartProps) {
  const { add } = useCart();
  const [size, setSize] = useState<string | null>(null);
  const [error, setError] = useState(false);

  return (
    <div>
      <div className="flex items-baseline justify-between">
        <p className="text-sm">Size</p>
        <button className="text-xs text-ink/50 underline underline-offset-4 hover:text-ink">
          Size guide
        </button>
      </div>
      <div className="mt-3 grid grid-cols-4 gap-2 sm:grid-cols-7">
        {sizes.map((s) => {
          const active = size === s;
          return (
            <button
              key={s}
              onClick={() => {
                setSize(s);
                setError(false);
              }}
              aria-pressed={active}
              className={`h-11 border text-xs transition-colors ${
                active
                  ? "border-ink bg-ink text-chalk"
                  : "border-ink/25 hover:border-ink"
              }`}
            >
              {s}
            </button>
          );
        })}
      </div>

      <button
        onClick={() => {
          if (!size) {
            setError(true);
            return;
          }
          add(slug, size);
        }}
        className="btn btn-block mt-5"
      >
        Add to bag
      </button>
      {error && (
        <p className="mt-2 text-xs text-signal" role="alert">
          Pick a size first.
        </p>
      )}
      <p className="mt-3 text-xs text-ink/50">
        Free shipping over $75. Returns accepted within 30 days, unworn.
      </p>
    </div>
  );
}
