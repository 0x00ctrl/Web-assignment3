import type { Metadata } from "next";
import Link from "next/link";

export const metadata: Metadata = {
  title: "Page not found",
  description: "That page isn't part of the store.",
};

export default function NotFound() {
  return (
    <div className="wrap flex min-h-[65vh] flex-col justify-center py-20">
      <p className="text-xs text-ink/50">Error 404</p>
      <h1 className="display mt-3 text-[clamp(3rem,9vw,7rem)]">
        Nothing here.
      </h1>
      <p className="mt-4 max-w-[44ch] text-ink/60">
        This page either sold out or never existed. The hoodies are still where
        you left them.
      </p>
      <div className="mt-8 flex flex-wrap gap-3">
        <Link href="/shop" className="btn">
          Shop all pieces
        </Link>
        <Link href="/" className="btn btn-ghost">
          Back home
        </Link>
      </div>
    </div>
  );
}
