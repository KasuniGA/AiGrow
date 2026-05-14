export default function Marquee({ items }) {
  const row = [...items, ...items]
  return (
    <div className="overflow-hidden border-y border-ink-900/10 bg-cream-50">
      <div className="flex animate-marquee whitespace-nowrap py-5">
        {row.map((t, i) => (
          <span key={i} className="mx-8 inline-flex items-center gap-3 text-ink-900/80">
            <span className="h-2 w-2 rounded-full bg-brand-500" />
            <span className="font-display font-semibold tracking-tight">{t}</span>
          </span>
        ))}
      </div>
    </div>
  )
}
