import { Link } from 'react-router-dom'
import { useMemo, useState } from 'react'
import { SERVICES, PRODUCTS, ADVANTAGES, PROJECTS } from '../data/site'
import Marquee from '../components/Marquee'

// ─── Bento Hero ────────────────────────────────────────────────────────────
function Hero() {
  return (
    <section className="relative bg-cream-100 pt-10 pb-16 sm:pt-16">
      <div className="container-x">
        <div className="grid grid-cols-12 gap-3 sm:gap-4 auto-rows-[minmax(120px,_auto)]">
          {/* Headline tile */}
          <div className="col-span-12 lg:col-span-8 row-span-2 rounded-3xl bg-ink-900 text-white p-8 sm:p-12 relative overflow-hidden">
            <div className="absolute inset-0 grid-dots-light opacity-50 pointer-events-none" />
            <div className="absolute -bottom-32 -right-32 h-[420px] w-[420px] rounded-full bg-brand-500/30 blur-3xl" />
            <div className="relative">
              <span className="chip !bg-white/10 !text-white !ring-white/20">
                <span className="h-2 w-2 rounded-full bg-brand-400 animate-pulse" />
                Smart agriculture · Sri Lanka
              </span>
              <h1 className="mt-8 font-display text-5xl sm:text-6xl lg:text-7xl font-bold leading-[0.95] tracking-tight">
                We're here to <span className="serif italic font-medium text-brand-400">help you</span> grow.
              </h1>
              <p className="mt-6 max-w-xl text-slate-300 text-lg">
                Climate-controlled greenhouses, indoor farms and AI-driven automation —
                designed and built in Sri Lanka, for Sri Lankan conditions.
              </p>
              <div className="mt-8 flex flex-wrap gap-3">
                <Link to="/services" className="inline-flex items-center gap-2 rounded-full bg-brand-400 px-6 py-3 text-sm font-bold text-ink-900 hover:bg-brand-300 transition">Explore solutions →</Link>
                <Link to="/projects" className="inline-flex items-center gap-2 rounded-full border border-white/20 px-6 py-3 text-sm font-semibold text-white hover:bg-white/10 transition">See projects</Link>
              </div>
            </div>
          </div>

          {/* Live monitor tile */}
          <div className="col-span-12 sm:col-span-6 lg:col-span-4 rounded-3xl overflow-hidden ring-1 ring-ink-900/10 relative min-h-[280px]"
               style={{
                 backgroundImage: 'linear-gradient(160deg, rgba(14,26,20,0.0), rgba(14,26,20,0.85)), url(https://images.unsplash.com/photo-1530836369250-ef72a3f5cda8?auto=format&fit=crop&w=800&q=70)',
                 backgroundSize: 'cover', backgroundPosition: 'center',
               }}>
            <div className="absolute inset-x-0 bottom-0 p-5 text-white">
              <div className="text-[10px] font-bold tracking-[0.2em] uppercase text-brand-300">Live · greenhouse #07</div>
              <div className="mt-2 grid grid-cols-3 gap-2">
                {[
                  { l: 'Temp', v: '24.6°' }, { l: 'Hum', v: '68%' }, { l: 'CO₂', v: '820' },
                ].map((m) => (
                  <div key={m.l} className="rounded-xl bg-white/10 backdrop-blur p-2 ring-1 ring-white/15 text-center">
                    <div className="text-[9px] uppercase tracking-wider text-slate-300">{m.l}</div>
                    <div className="font-display font-bold">{m.v}</div>
                  </div>
                ))}
              </div>
            </div>
          </div>

          {/* Big number stat */}
          <div className="col-span-6 sm:col-span-3 lg:col-span-2 rounded-3xl bg-brand-400 p-5 flex flex-col justify-between">
            <span className="eyebrow !text-ink-900">Yield uplift</span>
            <div className="num text-6xl font-bold text-ink-900 leading-none">+40<span className="text-3xl">%</span></div>
          </div>

          {/* Tagline tile */}
          <div className="col-span-6 sm:col-span-3 lg:col-span-2 rounded-3xl bg-white p-5 ring-1 ring-ink-900/10 flex flex-col justify-between">
            <span className="eyebrow">Since</span>
            <div className="num text-6xl font-bold text-ink-900 leading-none">'19</div>
          </div>

          {/* Wide CTA tile */}
          <div className="col-span-12 sm:col-span-6 lg:col-span-4 rounded-3xl bg-ink-900 text-white p-6 relative overflow-hidden">
            <div className="absolute -bottom-10 -right-10 h-40 w-40 rounded-full bg-brand-400/30 blur-2xl" />
            <span className="eyebrow !text-brand-300">Price calculator</span>
            <h3 className="mt-3 font-display text-xl font-bold leading-tight">Get a ballpark estimate in 10 seconds.</h3>
            <Link to="#calc" className="mt-4 inline-flex items-center gap-2 text-sm font-semibold text-brand-300 hover:text-brand-200">Try it ↓</Link>
          </div>
        </div>
      </div>
    </section>
  )
}

// ─── Marquee ───────────────────────────────────────────────────────────────
const MARQUEE_ITEMS = [
  'Smart Climate Control', 'Pesticide-free', 'Remote monitoring', 'AI-driven automation',
  'Water efficient', 'Built in Sri Lanka', 'Real-time feedback', 'Higher yield',
]

// ─── Magazine Services ─────────────────────────────────────────────────────
function ServicesMagazine() {
  const flat = SERVICES.flatMap((g) => g.items)
  return (
    <section className="section bg-cream-100">
      <div className="container-x">
        <div className="grid lg:grid-cols-12 gap-8 mb-16 items-end">
          <div className="lg:col-span-7">
            <span className="eyebrow">01 — What we do</span>
            <h2 className="mt-4 font-display text-4xl sm:text-6xl font-bold leading-[1.02] tracking-tight">
              A full-stack approach to <span className="serif italic font-medium">modern farming.</span>
            </h2>
          </div>
          <div className="lg:col-span-5">
            <p className="text-lg text-ink-900/70">
              Greenhouses, indoor farms and home gardens — designed, built, and automated.
              We handle the agronomy, the engineering, and the software, so you only deal with growing.
            </p>
            <Link to="/services" className="btn-ghost mt-6">All services →</Link>
          </div>
        </div>

        {/* Asymmetric tile grid */}
        <div className="grid grid-cols-6 gap-4">
          {flat.slice(0, 6).map((s, i) => {
            const spans = ['col-span-6 sm:col-span-3 lg:col-span-4', 'col-span-6 sm:col-span-3 lg:col-span-2', 'col-span-6 sm:col-span-3 lg:col-span-2', 'col-span-6 sm:col-span-3 lg:col-span-4', 'col-span-6 sm:col-span-3 lg:col-span-3', 'col-span-6 sm:col-span-3 lg:col-span-3']
            const dark = [0, 4].includes(i)
            return (
              <Link key={s.slug} to={`/services/${s.slug}`}
                className={`${spans[i]} group relative overflow-hidden rounded-3xl p-7 transition min-h-[220px] flex flex-col justify-between ${dark ? 'bg-ink-900 text-white hover:bg-ink-800' : 'bg-white ring-1 ring-ink-900/10 hover:ring-ink-900/30'}`}>
                <div className="flex items-start justify-between">
                  <span className={`chip ${dark ? '!bg-white/10 !text-white !ring-white/20' : ''}`}>{s.type}</span>
                  <span className={`num text-2xl ${dark ? 'text-brand-400' : 'text-ink-900/30'}`}>0{i + 1}</span>
                </div>
                <div>
                  <h3 className={`font-display text-2xl font-bold leading-tight ${dark ? 'text-white' : ''}`}>{s.title}</h3>
                  <p className={`mt-2 text-sm ${dark ? 'text-slate-300' : 'text-ink-900/60'} line-clamp-2`}>{s.desc}</p>
                  <span className={`mt-4 inline-block text-sm font-semibold ${dark ? 'text-brand-300' : 'text-ink-900'} group-hover:translate-x-1 transition`}>Read more →</span>
                </div>
              </Link>
            )
          })}
        </div>
      </div>
    </section>
  )
}

// ─── Products: Horizontal Rail ─────────────────────────────────────────────
function ProductsRail() {
  const all = PRODUCTS.flatMap((g) => g.items.map((i) => ({ ...i, group: g.group })))
  return (
    <section className="section bg-ink-900 text-white relative overflow-hidden">
      <div className="absolute inset-0 grid-dots-light opacity-30" />
      <div className="relative">
        <div className="container-x flex flex-wrap items-end justify-between gap-6 mb-12">
          <div>
            <span className="eyebrow !text-brand-300">02 — Products</span>
            <h2 className="mt-4 font-display text-4xl sm:text-6xl font-bold leading-[1.02] tracking-tight text-white">
              Smart equipment, <span className="serif italic font-medium text-brand-400">talking to itself.</span>
            </h2>
          </div>
          <Link to="/products" className="inline-flex items-center gap-2 rounded-full border border-white/20 px-6 py-3 text-sm font-semibold hover:bg-white/10 transition">All products →</Link>
        </div>

        <div className="flex gap-5 overflow-x-auto no-scrollbar scroll-rail px-5 sm:px-8 pb-4">
          {all.map((p, i) => (
            <Link key={p.slug} to={`/products/${p.slug}`}
              className="group shrink-0 w-[280px] sm:w-[320px] rounded-3xl bg-white text-ink-900 p-6 hover:-translate-y-1 transition">
              <div className="flex items-center justify-between">
                <span className="num text-3xl text-ink-900/20">{String(i + 1).padStart(2, '0')}</span>
                <span className="h-12 w-12 rounded-2xl bg-brand-100 grid place-items-center text-2xl">🌿</span>
              </div>
              <h3 className="mt-6 font-display text-xl font-bold leading-tight">{p.title}</h3>
              <p className="mt-2 text-sm text-ink-900/60 line-clamp-3">{p.desc}</p>
              <div className="mt-4 pt-4 border-t border-ink-900/10 text-xs font-semibold text-ink-900/50 uppercase tracking-wider">{p.group.split('/')[0].trim()}</div>
            </Link>
          ))}
          <div className="shrink-0 w-4" />
        </div>
      </div>
    </section>
  )
}

// ─── Numbered Advantages ───────────────────────────────────────────────────
function AdvantagesList() {
  return (
    <section className="section bg-cream-100">
      <div className="container-x">
        <div className="grid lg:grid-cols-12 gap-8 mb-12 items-end">
          <div className="lg:col-span-7">
            <span className="eyebrow">03 — Why AiGrow</span>
            <h2 className="mt-4 font-display text-4xl sm:text-6xl font-bold leading-[1.02] tracking-tight">
              Technology that <span className="serif italic font-medium">pays for itself.</span>
            </h2>
          </div>
        </div>

        <div className="divide-y divide-ink-900/10 border-y border-ink-900/10">
          {ADVANTAGES.map((a, i) => (
            <div key={a.title} className="group grid grid-cols-12 gap-4 items-center py-6 sm:py-8 hover:bg-white transition px-2">
              <div className="col-span-2 sm:col-span-1 num text-3xl sm:text-4xl text-ink-900/30 group-hover:text-brand-600 transition">{String(i + 1).padStart(2, '0')}</div>
              <div className="col-span-10 sm:col-span-4">
                <h3 className="font-display text-xl sm:text-2xl font-bold leading-tight">{a.title}</h3>
              </div>
              <div className="col-span-12 sm:col-span-6 text-ink-900/70">{a.desc}</div>
              <div className="hidden sm:flex sm:col-span-1 justify-end text-2xl opacity-0 group-hover:opacity-100 transition">→</div>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}

// ─── Projects Mosaic ───────────────────────────────────────────────────────
const IMG = [
  'photo-1592878904946-b3cd9bce4f3a','photo-1530836369250-ef72a3f5cda8','photo-1416879595882-3373a0480b5b',
  'photo-1574943320219-553eb213f72d','photo-1574263867128-a3d5c1b1deae','photo-1500595046743-cd271d694d30',
]
function ProjectsMosaic() {
  return (
    <section className="section bg-cream-100">
      <div className="container-x">
        <div className="flex flex-wrap items-end justify-between gap-6 mb-12">
          <div>
            <span className="eyebrow">04 — Projects</span>
            <h2 className="mt-4 font-display text-4xl sm:text-6xl font-bold leading-[1.02] tracking-tight">
              Built across <span className="serif italic font-medium">Sri Lanka.</span>
            </h2>
          </div>
          <Link to="/projects" className="btn-ghost">View gallery →</Link>
        </div>

        <div className="grid grid-cols-6 gap-4">
          {PROJECTS.slice(0, 5).map((p, i) => {
            const spans = ['col-span-6 lg:col-span-4 lg:row-span-2 min-h-[420px]', 'col-span-6 sm:col-span-3 lg:col-span-2 min-h-[200px]', 'col-span-6 sm:col-span-3 lg:col-span-2 min-h-[200px]', 'col-span-6 sm:col-span-3 lg:col-span-3 min-h-[260px]', 'col-span-6 sm:col-span-3 lg:col-span-3 min-h-[260px]']
            return (
              <div key={p.title} className={`${spans[i]} group relative overflow-hidden rounded-3xl ring-1 ring-ink-900/5`}>
                <div className="absolute inset-0 transition duration-500 group-hover:scale-105"
                     style={{
                       backgroundImage: `linear-gradient(180deg, rgba(14,26,20,0.0) 30%, rgba(14,26,20,0.85)), url(https://images.unsplash.com/${IMG[i % IMG.length]}?auto=format&fit=crop&w=900&q=60)`,
                       backgroundSize: 'cover', backgroundPosition: 'center',
                     }}/>
                <div className="absolute inset-x-0 bottom-0 p-5 text-white">
                  <span className="chip !bg-white/15 !text-white !ring-white/20">{p.tag}</span>
                  <h3 className="mt-2 font-display text-xl font-bold text-white">{p.title}</h3>
                  <p className="text-xs text-slate-200">{p.location} · {p.size}</p>
                </div>
              </div>
            )
          })}
        </div>
      </div>
    </section>
  )
}

// ─── Price Calculator ──────────────────────────────────────────────────────
function PriceCalc() {
  const [solution, setSolution] = useState('fully-enclosed')
  const [area, setArea] = useState(500)
  const [auto, setAuto] = useState(true)

  const rates = { 'fully-enclosed': 28000, 'naturally-ventilated': 14000, 'sawtooth': 18000, 'rooftop': 22000, 'garden-hobby': 9000, 'mushroom': 16000, 'container': 65000 }
  const estimate = useMemo(() => rates[solution] * area + (auto ? 4500 * area : 0), [solution, area, auto])
  const fmt = (n) => 'LKR ' + n.toLocaleString('en-LK', { maximumFractionDigits: 0 })

  return (
    <section id="calc" className="section bg-brand-400">
      <div className="container-x grid lg:grid-cols-12 gap-10 items-center">
        <div className="lg:col-span-5">
          <span className="eyebrow !text-ink-900">05 — Estimate</span>
          <h2 className="mt-4 font-display text-4xl sm:text-6xl font-bold leading-[1.02] tracking-tight text-ink-900">
            Get a <span className="serif italic font-medium">ballpark</span> in 10 seconds.
          </h2>
          <p className="mt-6 text-ink-900/80 text-lg max-w-md">
            Pick a solution and an area — we'll give you an indicative price.
            For an exact quote, our team will visit your site.
          </p>
          <Link to="/contact" className="btn-primary mt-6">Request full quote →</Link>
        </div>

        <div className="lg:col-span-7 rounded-3xl bg-ink-900 text-white p-8 sm:p-10">
          <label className="block text-xs font-bold tracking-[0.2em] uppercase text-brand-300">Solution type</label>
          <select
            value={solution}
            onChange={(e) => setSolution(e.target.value)}
            className="mt-2 w-full rounded-2xl bg-white/5 ring-1 ring-white/15 px-4 py-3 text-sm focus:outline-none focus:ring-brand-400 text-white"
          >
            <option className="text-ink-900" value="fully-enclosed">Fully Enclosed Greenhouse</option>
            <option className="text-ink-900" value="naturally-ventilated">Naturally Ventilated Greenhouse</option>
            <option className="text-ink-900" value="sawtooth">Sawtooth Greenhouse</option>
            <option className="text-ink-900" value="rooftop">Rooftop Greenhouse</option>
            <option className="text-ink-900" value="garden-hobby">Garden Hobby Greenhouse</option>
            <option className="text-ink-900" value="mushroom">Mushroom Farm</option>
            <option className="text-ink-900" value="container">Container Farm</option>
          </select>

          <div className="mt-6 flex items-center justify-between">
            <label className="text-xs font-bold tracking-[0.2em] uppercase text-brand-300">Area</label>
            <span className="num text-2xl text-brand-400">{area} <span className="text-sm">m²</span></span>
          </div>
          <input type="range" min="20" max="5000" step="20" value={area} onChange={(e) => setArea(parseInt(e.target.value, 10))} className="mt-2 w-full accent-brand-400" />

          <label className="mt-6 flex items-center gap-3 text-sm">
            <input type="checkbox" checked={auto} onChange={(e) => setAuto(e.target.checked)} className="h-4 w-4 accent-brand-400" />
            Include smart automation & monitoring
          </label>

          <div className="mt-8 flex items-baseline justify-between border-t border-white/10 pt-6">
            <div className="text-xs uppercase tracking-wider text-slate-400">Estimated total</div>
            <div className="num text-4xl sm:text-5xl font-bold text-brand-400">{fmt(estimate)}</div>
          </div>
          <div className="text-[10px] text-slate-500 mt-1 text-right">Indicative · excludes site prep & taxes</div>
        </div>
      </div>
    </section>
  )
}

export default function Home() {
  return (
    <>
      <Hero />
      <Marquee items={MARQUEE_ITEMS} />
      <ServicesMagazine />
      <ProductsRail />
      <AdvantagesList />
      <ProjectsMosaic />
      <PriceCalc />
    </>
  )
}
