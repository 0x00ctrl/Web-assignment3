import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";

export const metadata: Metadata = {
  title: "Lookbook",
  description: "Drop 04 shot around Los Angeles.",
};

const shots = [
  {
    src: "/images/editorial-doors.jpg",
    alt: "Three friends outside a building in tees and hoodies",
    title: "Bone, olive, cement",
    place: "Sunset Junction",
    span: "sm:col-span-7",
    ratio: "aspect-[3/2]",
    product: "bone-hoodie",
  },
  {
    src: "/images/editorial-court.jpg",
    alt: "Person in an oversized hoodie mid-step on a court",
    title: "Wide sleeve, wide mood",
    place: "Elysian Park",
    span: "sm:col-span-5",
    ratio: "aspect-[4/5]",
    product: "olive-oversized-hoodie",
  },
  {
    src: "/images/editorial-plaid.jpg",
    alt: "Two people layered up on a street at night",
    title: "Layers, after dark",
    place: "Broadway",
    span: "sm:col-span-5",
    ratio: "aspect-[4/5]",
    product: "marl-sweat-set",
  },
  {
    src: "/images/editorial-dusk.jpg",
    alt: "Silhouette in a hoodie against an empty field at dusk",
    title: "The hood stays up",
    place: "Rio de Janeiro",
    span: "sm:col-span-7",
    ratio: "aspect-[3/2]",
    product: "relic-hoodie",
  },
  {
    src: "/images/editorial-pink.jpg",
    alt: "Portrait of a person in a pink hoodie outdoors",
    title: "Pink is not a soft color",
    place: "Koreatown",
    span: "sm:col-span-4",
    ratio: "aspect-[4/5]",
    product: "pink-noise-hoodie",
  },
  {
    src: "/images/editorial-red.jpg",
    alt: "Two people in full red tracksuits against a warm wall",
    title: "Signal, head to toe",
    place: "Fairfax",
    span: "sm:col-span-4",
    ratio: "aspect-[4/5]",
    product: "signal-hoodie",
  },
  {
    src: "/images/editorial-group.jpg",
    alt: "Group of six friends in streetwear",
    title: "The group chat, in person",
    place: "Downtown LA",
    span: "sm:col-span-4",
    ratio: "aspect-[4/5]",
    product: "off-duty-tee",
  },
];

export default function LookbookPage() {
  return (
    <div className="wrap pt-8 md:pt-12">
      <div className="border-b border-ink/15 pb-8">
        <h1 className="display text-[clamp(3.5rem,10vw,8rem)]">
          Out in it
        </h1>
        <div className="mt-4 flex flex-col gap-3 text-sm text-ink/55 md:flex-row md:items-end md:justify-between">
          <p className="max-w-[52ch]">
            Drop 04, shot on a Saturday in Los Angeles with no stylist and no
            retouching beyond a crop. Everyone is wearing their usual size.
          </p>
          <p className="text-xs">Winter 2026</p>
        </div>
      </div>

      <div className="mt-8 grid grid-cols-1 gap-x-5 gap-y-10 sm:grid-cols-12 sm:gap-y-14">
        {shots.map((shot) => (
          <figure key={shot.src} className={shot.span}>
            <div className={`relative overflow-hidden bg-ink/5 ${shot.ratio}`}>
              <Image
                src={shot.src}
                alt={shot.alt}
                fill
                sizes="(max-width: 640px) 100vw, 55vw"
                className="object-cover"
              />
            </div>
            <figcaption className="mt-3 flex items-start justify-between gap-4 text-xs">
              <span>
                <span className="block text-sm">{shot.title}</span>
                <span className="mt-0.5 block text-ink/45">{shot.place}</span>
              </span>
              <Link
                href={`/product/${shot.product}`}
                className="link-underline shrink-0 text-ink/70 hover:text-ink"
              >
                Shop the piece
              </Link>
            </figcaption>
          </figure>
        ))}
      </div>

      <div className="mt-16 flex flex-col items-start justify-between gap-5 border-t border-ink/15 pt-8 sm:flex-row sm:items-center">
        <p className="display text-[clamp(2rem,4vw,3rem)]">
          See the whole line
        </p>
        <Link href="/shop" className="btn">
          Shop all pieces
        </Link>
      </div>
    </div>
  );
}
