import Link from "next/link";
import { NewsletterForm } from "./NewsletterForm";

export function Footer() {
  return (
    <footer className="mt-24 bg-ink text-chalk">
      <div className="wrap py-14 md:py-20">
        <div className="grid gap-12 border-b border-chalk/15 pb-14 md:grid-cols-12">
          <div className="md:col-span-5">
            <p className="display text-[clamp(3.5rem,9vw,7rem)] leading-[0.8]">
              Louder
            </p>
            <p className="mt-5 max-w-[36ch] text-sm text-chalk/60">
              Heavyweight hoodies cut for people who would rather not explain
              themselves. Made in small runs, shipped from Los Angeles.
            </p>
          </div>

          <div className="md:col-span-3 md:col-start-7">
            <h2 className="text-xs text-chalk/40">Shop</h2>
            <ul className="mt-4 space-y-2.5 text-sm">
              <li>
                <Link href="/shop" className="link-underline text-chalk/85 hover:text-chalk">
                  All pieces
                </Link>
              </li>
              <li>
                <Link href="/shop?category=hoodie" className="link-underline text-chalk/85 hover:text-chalk">
                  Hoodies
                </Link>
              </li>
              <li>
                <Link href="/shop?category=set" className="link-underline text-chalk/85 hover:text-chalk">
                  Sweatsuits
                </Link>
              </li>
              <li>
                <Link href="/lookbook" className="link-underline text-chalk/85 hover:text-chalk">
                  Lookbook
                </Link>
              </li>
            </ul>
          </div>

          <div className="md:col-span-3">
            <h2 className="text-xs text-chalk/40">The list</h2>
            <p className="mt-4 max-w-[30ch] text-sm text-chalk/60">
              One email per drop. First pick of sizes, nothing else.
            </p>
            <NewsletterForm />
          </div>
        </div>

        <div className="flex flex-col gap-3 pt-6 text-xs text-chalk/45 sm:flex-row sm:items-center sm:justify-between">
          <p>© 2026 Louder Supply Co.</p>
          <p>
            Photography from{" "}
            <a
              href="https://www.pexels.com"
              target="_blank"
              rel="noreferrer"
              className="underline underline-offset-4 hover:text-chalk"
            >
              Pexels
            </a>
            . Demo store — no orders are fulfilled.
          </p>
        </div>
      </div>
    </footer>
  );
}
