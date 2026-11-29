"use client";

import {
  createContext,
  useCallback,
  useContext,
  useEffect,
  useMemo,
  useState,
  useSyncExternalStore,
} from "react";
import { getProduct, type Product } from "@/lib/products";

export type CartLine = { slug: string; size: string; qty: number };
export type CartLineWithProduct = CartLine & { product: Product };

const STORAGE_KEY = "louder-bag";
const empty: CartLine[] = [];
const listeners = new Set<() => void>();

function readStorage(): CartLine[] {
  try {
    const raw = window.localStorage.getItem(STORAGE_KEY);
    if (!raw) return empty;
    const parsed = JSON.parse(raw);
    if (!Array.isArray(parsed)) return empty;
    return parsed.filter(
      (l): l is CartLine =>
        l &&
        typeof l.slug === "string" &&
        typeof l.size === "string" &&
        typeof l.qty === "number" &&
        Boolean(getProduct(l.slug)),
    );
  } catch {
    return empty;
  }
}

// Read storage once on the client; the server renders the empty snapshot and
// useSyncExternalStore swaps in this value after hydration.
let snapshot: CartLine[] =
  typeof window === "undefined" ? empty : readStorage();

function emit() {
  listeners.forEach((listener) => listener());
}

function commit(next: CartLine[]) {
  snapshot = next;
  try {
    window.localStorage.setItem(STORAGE_KEY, JSON.stringify(next));
  } catch {
    // Storage can be full or blocked; the bag still works for this session.
  }
  emit();
}

function subscribe(listener: () => void) {
  listeners.add(listener);
  return () => {
    listeners.delete(listener);
  };
}

function getSnapshot() {
  return snapshot;
}

function getServerSnapshot() {
  return empty;
}

function addLine(slug: string, size: string) {
  const existing = snapshot.find((l) => l.slug === slug && l.size === size);
  commit(
    existing
      ? snapshot.map((l) =>
          l.slug === slug && l.size === size ? { ...l, qty: l.qty + 1 } : l,
        )
      : [...snapshot, { slug, size, qty: 1 }],
  );
}

function removeLine(slug: string, size: string) {
  commit(snapshot.filter((l) => !(l.slug === slug && l.size === size)));
}

function setLineQty(slug: string, size: string, qty: number) {
  commit(
    snapshot.flatMap((l) => {
      if (l.slug !== slug || l.size !== size) return [l];
      if (qty < 1) return [];
      return [{ ...l, qty: Math.min(qty, 99) }];
    }),
  );
}

type CartContextValue = {
  lines: CartLineWithProduct[];
  count: number;
  subtotal: number;
  isOpen: boolean;
  add: (slug: string, size: string) => void;
  remove: (slug: string, size: string) => void;
  setQty: (slug: string, size: string, qty: number) => void;
  openCart: () => void;
  closeCart: () => void;
};

const CartContext = createContext<CartContextValue | null>(null);

export interface CartProviderProps {
  children: React.ReactNode;
}

export function CartProvider({ children }: CartProviderProps) {
  const items = useSyncExternalStore(subscribe, getSnapshot, getServerSnapshot);
  const [isOpen, setIsOpen] = useState(false);

  // Keep other tabs in sync with this one.
  useEffect(() => {
    const onStorage = (e: StorageEvent) => {
      if (e.key !== STORAGE_KEY) return;
      snapshot = readStorage();
      emit();
    };
    window.addEventListener("storage", onStorage);
    return () => window.removeEventListener("storage", onStorage);
  }, []);

  useEffect(() => {
    document.body.style.overflow = isOpen ? "hidden" : "";
    return () => {
      document.body.style.overflow = "";
    };
  }, [isOpen]);

  const add = useCallback((slug: string, size: string) => {
    addLine(slug, size);
    setIsOpen(true);
  }, []);

  const value = useMemo<CartContextValue>(() => {
    const lines = items.flatMap((line) => {
      const product = getProduct(line.slug);
      return product ? [{ ...line, product }] : [];
    });
    return {
      lines,
      count: lines.reduce((n, l) => n + l.qty, 0),
      subtotal: lines.reduce((n, l) => n + l.qty * l.product.price, 0),
      isOpen,
      add,
      remove: removeLine,
      setQty: setLineQty,
      openCart: () => setIsOpen(true),
      closeCart: () => setIsOpen(false),
    };
  }, [items, isOpen, add]);

  return <CartContext.Provider value={value}>{children}</CartContext.Provider>;
}

export function useCart() {
  const ctx = useContext(CartContext);
  if (!ctx) throw new Error("useCart must be used inside CartProvider");
  return ctx;
}
