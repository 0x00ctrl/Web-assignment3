"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useState } from "react";
import { useCart } from "./CartProvider";

const nav = [
  { href: "/shop", label: "Shop" },
  { href: "/lookbook", label: "Lookbook" },
];

export function Header() {
  const { count, openCart } = useCart();
  const pathname = usePathname();
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 12);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  return (
    <header
      className={`sticky top-0 z-40 bg-chalk/95 backdrop-blur-sm transition-colors ${
        scrolled ? "border-b border-ink/15" : "border-b border-transparent"
      }`}
    >
      <div className="wrap flex h-16 items-center justify-between md:h-[72px]">
        <Link
          href="/"
          aria-label="LOUDER home"
          className="display text-2xl tracking-tight md:text-[26px]"
        >
          Louder
        </Link>

        <nav aria-label="Main" className="flex items-center gap-6 md:gap-8">
          {nav.map((item) => {
            const active = pathname.startsWith(item.href);
            return (
              <Link
                key={item.href}
                href={item.href}
                className={`link-underline text-sm transition-opacity ${
                  active ? "opacity-100" : "opacity-70 hover:opacity-100"
                }`}
              >
                {item.label}
              </Link>
            );
          })}
          <button
            onClick={openCart}
            className="flex items-center gap-2 border border-ink/20 px-3 py-2 text-xs transition-colors hover:bg-ink hover:text-chalk"
            aria-label={`Open bag, ${count} ${count === 1 ? "item" : "items"}`}
          >
            Bag
            <span
              className={`grid h-4 min-w-4 place-items-center px-1 text-[10px] leading-none ${
                count > 0 ? "bg-signal text-chalk" : "bg-ink/10 text-ink/60"
              }`}
            >
              {count}
            </span>
          </button>
        </nav>
      </div>
    </header>
  );
}
