import { useState } from 'react'
import { PROJECTS } from '../data/site'

const TAGS = ['All', ...Array.from(new Set(PROJECTS.map((p) => p.tag)))]
const IMG = [
  'photo-1592878904946-b3cd9bce4f3a','photo-1530836369250-ef72a3f5cda8','photo-1416879595882-3373a0480b5b',
  'photo-1574943320219-553eb213f72d','photo-1574263867128-a3d5c1b1deae','photo-1500595046743-cd271d694d30',
]
// Asymmetric span pattern repeats every 6 items
const SPANS = [
  'col-span-12 lg:col-span-7 row-span-2 min-h-[480px]',
  'col-span-12 sm:col-span-6 lg:col-span-5 min-h-[230px]',
  'col-span-12 sm:col-span-6 lg:col-span-5 min-h-[230px]',
  'col-span-12 sm:col-span-6 lg:col-span-4 min-h-[280px]',
  'col-span-12 sm:col-span-6 lg:col-span-4 min-h-[280px]',
  'col-span-12 sm:col-span-12 lg:col-span-4 min-h-[280px]',
]

export default function Projects() {
  const [tag, setTag] = useState('All')
  const filtered = tag === 'All' ? PROJECTS : PROJECTS.filter((p) => p.tag === tag)

  return (
    <>
      <section className="bg-cream-100 pt-20 pb-12">
        <div className="container-x">
          <div className="grid lg:grid-cols-12 gap-8 items-end">
            <div className="lg:col-span-8">
              <span className="eyebrow">Projects / {filtered.length} of {PROJECTS.length}</span>
              <h1 className="mt-4 font-display text-5xl sm:text-7xl lg:text-8xl font-bold leading-[0.92] tracking-tight">
                Real farms. <span className="serif italic font-medium">Real results.</span>
              </h1>
            </div>
            <div className="lg:col-span-4">
              <p className="text-lg text-ink-900/70">A selection of greenhouses, indoor farms and rooftop installs delivered by AiGrow across Sri Lanka.</p>
            </div>
          </div>

          <div className="mt-12 flex flex-wrap gap-2">
            {TAGS.map((t) => (
              <button key={t} onClick={() => setTag(t)}
                className={`px-4 py-2 rounded-full text-sm font-semibold ring-1 transition ${tag === t ? 'bg-ink-900 text-white ring-ink-900' : 'bg-white text-ink-900 ring-ink-900/15 hover:ring-ink-900/40'}`}>
                {t}
              </button>
            ))}
          </div>
        </div>
      </section>

      <section className="bg-cream-100 pb-24">
        <div className="container-x">
          <div className="grid grid-cols-12 gap-4">
            {filtered.map((p, i) => (
              <div key={p.title} className={`${SPANS[i % SPANS.length]} group relative overflow-hidden rounded-3xl ring-1 ring-ink-900/5`}>
                <div className="absolute inset-0 transition duration-500 group-hover:scale-105"
                     style={{
                       backgroundImage: `linear-gradient(180deg, rgba(14,26,20,0.0) 30%, rgba(14,26,20,0.85)), url(https://images.unsplash.com/${IMG[i % IMG.length]}?auto=format&fit=crop&w=900&q=60)`,
                       backgroundSize: 'cover', backgroundPosition: 'center',
                     }} />
                <div className="absolute top-5 left-5 num text-3xl text-white/70">{String(i + 1).padStart(2, '0')}</div>
                <div className="absolute inset-x-0 bottom-0 p-6 text-white">
                  <span className="chip !bg-white/15 !text-white !ring-white/20">{p.tag}</span>
                  <h3 className="mt-2 font-display text-2xl font-bold text-white">{p.title}</h3>
                  <p className="text-sm text-slate-200">{p.location} · {p.size}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>
    </>
  )
}
