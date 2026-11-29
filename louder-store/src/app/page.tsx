import Image from "next/image";
import Link from "next/link";
import { Marquee } from "@/components/Marquee";
import { ProductGrid } from "@/components/ProductGrid";
import { products } from "@/lib/products";

export default function Home() {
  const newIn = products.slice(0, 4);
  const lookbook = [
    { src: "/images/editorial-doors.jpg", alt: "Three friends outside a building in tees and hoodies", caption: "Echo Park" },
    { src: "/images/editorial-plaid.jpg", alt: "Two people in layers on a street at night", caption: "After dark" },
    { src: "/images/editorial-red.jpg", alt: "Two people in red tracksuits against a warm wall", caption: "Signal, full fit" },
  ];

  return (
    <>
      <section className="wrap grid gap-9 pt-6 pb-12 md:grid-cols-12 md:items-stretch md:gap-10 md:pt-10 md:pb-16">
        <div className="order-2 flex flex-col justify-between md:order-1 md:col-span-6 md:py-2">
          <div>
            <h1 className="display text-[clamp(4rem,11vw,9.5rem)]">
              <span className="intro-line">Made</span>
              <span className="intro-line">heavy.</span>
              <span className="intro-line text-signal">Worn loud.</span>
            </h1>
            <p className="intro-fade mt-7 max-w-[38ch] text-base text-ink/70 md:text-lg">
              480 GSM fleece, cut oversized at the shoulder and squared at the
              body. Seven pieces, made in small runs in Los Angeles.
            </p>
          </div>

          <div className="mt-9 md:mt-12">
            <div className="flex flex-wrap items-center gap-3">
              <Link href="/shop" className="btn">
                Shop the drop
              </Link>
              <Link href="/lookbook" className="btn btn-ghost">
                See it worn
              </Link>
            </div>
            <dl className="hairline mt-10 grid grid-cols-3 gap-4 pt-5 text-xs">
              <div>
                <dt className="text-ink/45">Weight</dt>
                <dd className="mt-1 text-sm">480 GSM fleece</dd>
              </div>
              <div>
                <dt className="text-ink/45">Sizing</dt>
                <dd className="mt-1 text-sm">XS–3XL</dd>
              </div>
              <div>
                <dt className="text-ink/45">Returns</dt>
                <dd className="mt-1 text-sm">30 days, unworn</dd>
              </div>
            </dl>
          </div>
        </div>

        <div className="order-1 md:order-2 md:col-span-6">
          <div className="intro-media relative aspect-[4/5] w-full overflow-hidden bg-ink/5 md:h-full md:aspect-auto md:min-h-[560px]">
            <Image
              src="/images/hero-main.jpg"
              alt="Two people wearing the black and bone heavyweight hoodies"
              fill
              priority
              sizes="(max-width: 768px) 100vw, 50vw"
              className="object-cover"
            />
            <div className="absolute inset-x-0 bottom-0 flex items-center justify-between gap-4 bg-ink/90 px-5 py-3.5 text-chalk">
              <p className="text-xs">
                Bone and Abyss Navy, worn oversized
              </p>
              <Link
                href="/product/bone-hoodie"
                className="text-xs underline underline-offset-4 hover:text-signal"
              >
                Shop the pair
              </Link>
            </div>
          </div>
        </div>
      </section>

      <Marquee />

      <section className="wrap mt-16 md:mt-24">
        <div className="flex items-end justify-between gap-6">
          <div>
            <h2 className="display text-[clamp(2.75rem,6vw,4.5rem)]">New in</h2>
            <p className="mt-2 max-w-[42ch] text-sm text-ink/55">
              Drop 04: four hoodies, two new colors, same weight.
            </p>
          </div>
          <Link
            href="/shop"
            className="link-underline hidden shrink-0 text-sm sm:block"
          >
            All pieces
          </Link>
        </div>

        <div className="mt-8">
          <ProductGrid products={newIn} priorityCount={2} />
        </div>
      </section>

      <section className="mt-20 bg-ink text-chalk md:mt-28">
        <div className="wrap grid gap-10 py-14 md:grid-cols-12 md:items-center md:gap-14 md:py-20">
          <div className="md:col-span-6">
            <div className="relative aspect-[3/2] overflow-hidden">
              <Image
                src="/images/editorial-group.jpg"
                alt="Six friends together in streetwear"
                fill
                sizes="(max-width: 768px) 100vw, 50vw"
                className="object-cover"
              />
            </div>
          </div>
          <div className="md:col-span-6 md:pl-4">
            <h2 className="display text-[clamp(2.75rem,5.4vw,4.75rem)]">
              Seven things.
              <br />
              Done properly.
            </h2>
            <p className="mt-6 max-w-[46ch] text-chalk/65">
              We make hoodies, one crewneck, one set and one tee. Nothing is
              restocked in a different weight, and nothing is dropped just to
              hit a calendar. When it sells out, we take our time making more.
            </p>
            <dl className="mt-9 grid grid-cols-2 gap-6 border-t border-chalk/20 pt-6 text-sm">
              <div>
                <dt className="text-chalk/40">Made in</dt>
                <dd className="mt-1">Los Angeles, CA</dd>
              </div>
              <div>
                <dt className="text-chalk/40">Fabric</dt>
                <dd className="mt-1">480 GSM loopback cotton</dd>
              </div>
            </dl>
            <Link href="/shop" className="btn mt-9 bg-chalk text-ink hover:bg-signal hover:text-chalk hover:border-signal">
              Shop all pieces
            </Link>
          </div>
        </div>
      </section>

      <section className="wrap mt-16 md:mt-24">
        <div className="flex items-end justify-between gap-6">
          <h2 className="display text-[clamp(2.75rem,6vw,4.5rem)]">
            Out in it
          </h2>
          <Link
            href="/lookbook"
            className="link-underline hidden shrink-0 text-sm sm:block"
          >
            Full lookbook
          </Link>
        </div>
        <div className="mt-8 grid grid-cols-1 gap-4 sm:grid-cols-3 md:gap-6">
          {lookbook.map((shot, i) => (
            <figure key={shot.src} className={i === 1 ? "sm:mt-10" : ""}>
              <Link href="/lookbook" className="group block">
                <div className="relative aspect-[4/3] overflow-hidden bg-ink/5">
                  <Image
                    src={shot.src}
                    alt={shot.alt}
                    fill
                    sizes="(max-width: 640px) 100vw, 33vw"
                    className="object-cover transition-transform duration-500 ease-out group-hover:scale-[1.03]"
                  />
                </div>
                <figcaption className="mt-2 text-xs text-ink/50">
                  {shot.caption}
                </figcaption>
              </Link>
            </figure>
          ))}
        </div>
      </section>
    </>
  );
}
