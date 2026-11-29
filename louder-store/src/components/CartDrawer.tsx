"use client";

import Image from "next/image";
import Link from "next/link";
import { useEffect, useRef } from "react";
import { useCart } from "./CartProvider";

export function CartDrawer() {
  const { lines, subtotal, count, isOpen, closeCart, remove, setQty } = useCart();
  const panelRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (!isOpen) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") closeCart();
    };
    window.addEventListener("keydown", onKey);
    panelRef.current?.focus();
    return () => window.removeEventListener("keydown", onKey);
  }, [isOpen, closeCart]);

  return (
    <div
      aria-hidden={!isOpen}
      inert={!isOpen}
      className={`fixed inset-0 z-50 ${isOpen ? "" : "pointer-events-none"}`}
    >
      <div
        onClick={closeCart}
        aria-hidden="true"
        className={`absolute inset-0 bg-ink/45 transition-opacity duration-300 ${
          isOpen ? "opacity-100" : "opacity-0"
        }`}
      />
      <div
        ref={panelRef}
        role="dialog"
        aria-modal="true"
        aria-label="Your bag"
        tabIndex={-1}
        className={`absolute right-0 top-0 flex h-full w-full max-w-[440px] flex-col bg-chalk outline-none transition-transform duration-300 ease-out ${
          isOpen ? "translate-x-0" : "translate-x-full"
        }`}
      >
        <div className="flex items-center justify-between border-b border-ink/15 px-6 py-5">
          <h2 className="text-sm font-semibold">
            Your bag {count > 0 && <span className="text-ink/50">({count})</span>}
          </h2>
          <button
            onClick={closeCart}
            className="text-sm text-ink/60 transition-colors hover:text-ink"
          >
            Close
          </button>
        </div>

        {lines.length === 0 ? (
          <div className="flex flex-1 flex-col justify-center px-6">
            <p className="display text-4xl">Nothing in here.</p>
            <p className="mt-3 max-w-[28ch] text-ink/60">
              Start with a hoodie. Everything else follows.
            </p>
            <Link href="/shop" onClick={closeCart} className="btn mt-8 w-fit">
              Shop all pieces
            </Link>
          </div>
        ) : (
          <>
            <div className="flex-1 overflow-y-auto px-6">
              <ul className="divide-y divide-ink/12">
                {lines.map((line) => (
                  <li
                    key={`${line.slug}-${line.size}`}
                    className="flex gap-4 py-5"
                  >
                    <Link
                      href={`/product/${line.slug}`}
                      onClick={closeCart}
                      className="relative aspect-[4/5] w-24 shrink-0 overflow-hidden bg-ink/5"
                    >
                      <Image
                        src={line.product.image}
                        alt={line.product.name}
                        fill
                        sizes="96px"
                        className="object-cover"
                      />
                    </Link>
                    <div className="flex flex-1 flex-col">
                      <div className="flex justify-between gap-3">
                        <Link
                          href={`/product/${line.slug}`}
                          onClick={closeCart}
                          className="font-medium leading-snug"
                        >
                          {line.product.name}
                        </Link>
                        <span className="text-sm">${line.product.price * line.qty}</span>
                      </div>
                      <p className="mt-0.5 text-sm text-ink/55">
                        {line.product.color} / {line.size}
                      </p>
                      <div className="mt-auto flex items-center justify-between pt-3">
                        <div className="flex items-center border border-ink/20">
                          <button
                            onClick={() =>
                              setQty(line.slug, line.size, line.qty - 1)
                            }
                            aria-label={`Decrease quantity of ${line.product.name}`}
                            className="h-8 w-8 text-sm transition-colors hover:bg-ink hover:text-chalk"
                          >
                            −
                          </button>
                          <span className="w-8 text-center text-sm">{line.qty}</span>
                          <button
                            onClick={() =>
                              setQty(line.slug, line.size, line.qty + 1)
                            }
                            aria-label={`Increase quantity of ${line.product.name}`}
                            className="h-8 w-8 text-sm transition-colors hover:bg-ink hover:text-chalk"
                          >
                            +
                          </button>
                        </div>
                        <button
                          onClick={() => remove(line.slug, line.size)}
                          className="text-xs text-ink/50 underline underline-offset-4 transition-colors hover:text-signal"
                        >
                          Remove
                        </button>
                      </div>
                    </div>
                  </li>
                ))}
              </ul>
            </div>

            <div className="border-t border-ink/15 px-6 py-6">
              <div className="flex items-baseline justify-between">
                <span className="text-sm text-ink/60">Subtotal</span>
                <span className="text-lg font-medium">${subtotal}</span>
              </div>
              <p className="mt-1 text-xs text-ink/50">
                Shipping and taxes calculated at checkout.
              </p>
              <Link
                href="/checkout"
                onClick={closeCart}
                className="btn btn-block mt-5"
              >
                Checkout
              </Link>
              <button
                onClick={closeCart}
                className="mt-3 w-full text-center text-xs text-ink/55 underline underline-offset-4 hover:text-ink"
              >
                Keep shopping
              </button>
            </div>
          </>
        )}
      </div>
    </div>
  );
}
