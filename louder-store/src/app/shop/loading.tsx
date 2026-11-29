export default function ShopLoading() {
  return (
    <div className="wrap pt-8 md:pt-12" aria-busy="true" aria-label="Loading the shop">
      <div className="border-b border-ink/15 pb-8">
        <div className="h-[clamp(3.5rem,8vw,6.5rem)] w-2/3 max-w-md bg-ink/[0.07]" />
        <div className="mt-4 h-4 w-full max-w-sm bg-ink/[0.05]" />
      </div>
      <div className="mt-6 flex gap-2">
        {[72, 88, 104, 72, 64].map((w, i) => (
          <div key={i} className="h-9 bg-ink/[0.06]" style={{ width: w }} />
        ))}
      </div>
      <div className="mt-8 grid grid-cols-2 gap-x-4 gap-y-9 pb-16 md:grid-cols-3 md:gap-x-6 md:gap-y-12">
        {Array.from({ length: 6 }).map((_, i) => (
          <div key={i}>
            <div className="aspect-[4/5] bg-ink/[0.06]" />
            <div className="mt-3 h-3.5 w-2/3 bg-ink/[0.07]" />
            <div className="mt-2 h-3 w-1/3 bg-ink/[0.05]" />
          </div>
        ))}
      </div>
    </div>
  );
}
