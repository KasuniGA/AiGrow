import { Link } from 'react-router-dom'
import { PRODUCTS } from '../data/site'

export default function Products() {
  return (
    <>
      <section className="relative bg-ink-900 text-white pt-20 pb-16 overflow-hidden">
        <div className="absolute inset-0 grid-dots-light opacity-30 pointer-events-none" />
        <div className="absolute -bottom-32 -right-32 h-[480px] w-[480px] rounded-full bg-brand-500/20 blur-3xl" />
        <div className="container-x relative">
          <span className="eyebrow !text-brand-300">Products / {PRODUCTS.flatMap(g => g.items).length} units</span>
          <h1 className="mt-4 font-display text-5xl sm:text-7xl lg:text-8xl font-bold leading-[0.92] tracking-tight text-white">
            Equipment built for <span className="serif italic font-medium text-brand-400">modern growers.</span>
          </h1>
          <p className="mt-6 max-w-2xl text-lg text-slate-300">
            Sensor units, automation controllers, fertigation and irrigation — engineered to talk to each other, and to you.
          </p>
        </div>
      </section>

      {/* Each category as horizontal rail */}
      {PRODUCTS.map((g, gi) => (
        <section key={g.group} className={`${gi % 2 === 0 ? 'bg-cream-100' : 'bg-white'} py-20`}>
          <div className="container-x flex flex-wrap items-end justify-between gap-6 mb-10">
            <div>
              <span className="num text-5xl text-ink-900/25">{String(gi + 1).padStart(2, '0')}</span>
              <h2 className="mt-2 font-display text-3xl sm:text-5xl font-bold leading-tight max-w-2xl">{g.group}</h2>
            </div>
            <div className="text-sm text-ink-900/60">{g.items.length} product{g.items.length > 1 ? 's' : ''}</div>
          </div>

          <div className="flex gap-5 overflow-x-auto no-scrollbar scroll-rail px-5 sm:px-8 pb-4">
            {g.items.map((p, i) => (
              <Link key={p.slug} to={`/products/${p.slug}`}
                className="group shrink-0 w-[300px] sm:w-[360px] rounded-3xl bg-white ring-1 ring-ink-900/10 hover:ring-ink-900/30 hover:-translate-y-1 transition overflow-hidden">
                <div className="h-44 relative bg-gradient-to-br from-brand-100 to-cream-50 flex items-center justify-center">
                  <span className="num absolute top-4 left-5 text-3xl text-ink-900/20">{String(i + 1).padStart(2, '0')}</span>
                  <span className="text-6xl">🌿</span>
                </div>
                <div className="p-6">
                  <h3 className="font-display text-xl font-bold leading-tight">{p.title}</h3>
                  <p className="mt-2 text-sm text-ink-900/60 line-clamp-3">{p.desc}</p>
                  <div className="mt-4 inline-flex items-center gap-1 text-sm font-semibold text-ink-900 group-hover:gap-2 transition-all">View product →</div>
                </div>
              </Link>
            ))}
            <div className="shrink-0 w-4" />
          </div>
        </section>
      ))}
    </>
  )
}
