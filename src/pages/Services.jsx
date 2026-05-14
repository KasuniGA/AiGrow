import { Link } from 'react-router-dom'
import { useState } from 'react'
import { SERVICES } from '../data/site'

export default function Services() {
  const all = SERVICES.flatMap((g, gi) => g.items.map((i) => ({ ...i, group: g.group, gi })))
  const groups = ['All', ...SERVICES.map((g) => g.group)]
  const [filter, setFilter] = useState('All')
  const filtered = filter === 'All' ? all : all.filter((s) => s.group === filter)

  return (
    <>
      {/* Editorial hero */}
      <section className="relative bg-cream-100 pt-16 pb-12 sm:pt-24">
        <div className="container-x">
          <div className="grid lg:grid-cols-12 gap-8 items-end">
            <div className="lg:col-span-8">
              <span className="eyebrow">Services / {filtered.length} solutions</span>
              <h1 className="mt-4 font-display text-5xl sm:text-7xl lg:text-8xl font-bold leading-[0.92] tracking-tight">
                A solution for <span className="serif italic font-medium">every scale</span> of grower.
              </h1>
            </div>
            <div className="lg:col-span-4">
              <p className="text-lg text-ink-900/70">
                From large commercial greenhouses to rooftop hobby gardens —
                AiGrow designs, builds and automates the whole stack.
              </p>
            </div>
          </div>

          {/* Filter pills */}
          <div className="mt-12 flex flex-wrap gap-2">
            {groups.map((g) => (
              <button key={g} onClick={() => setFilter(g)}
                className={`px-4 py-2 rounded-full text-sm font-semibold ring-1 transition ${filter === g ? 'bg-ink-900 text-white ring-ink-900' : 'bg-white text-ink-900 ring-ink-900/15 hover:ring-ink-900/40'}`}>
                {g}
              </button>
            ))}
          </div>
        </div>
      </section>

      {/* Editorial list */}
      <section className="bg-cream-100 pb-24">
        <div className="container-x">
          <div className="border-t border-ink-900/10">
            {filtered.map((s, i) => (
              <Link key={s.slug} to={`/services/${s.slug}`}
                className="group grid grid-cols-12 gap-4 items-center py-8 border-b border-ink-900/10 hover:bg-white px-2 sm:px-4 transition">
                <div className="col-span-2 sm:col-span-1 num text-3xl sm:text-5xl text-ink-900/25 group-hover:text-brand-600 transition">{String(i + 1).padStart(2, '0')}</div>
                <div className="col-span-10 sm:col-span-5">
                  <h3 className="font-display text-2xl sm:text-3xl font-bold leading-tight">{s.title}</h3>
                  <span className="chip mt-2">{s.type} · {s.group}</span>
                </div>
                <div className="col-span-12 sm:col-span-5 text-ink-900/70">{s.desc}</div>
                <div className="hidden sm:flex sm:col-span-1 justify-end text-2xl text-ink-900/30 group-hover:text-ink-900 group-hover:translate-x-1 transition">→</div>
              </Link>
            ))}
          </div>
        </div>
      </section>
    </>
  )
}
