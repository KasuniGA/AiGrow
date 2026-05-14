import { useParams, Link, Navigate } from 'react-router-dom'
import { PRODUCTS } from '../data/site'

export default function ProductDetail() {
  const { slug } = useParams()
  const all = PRODUCTS.flatMap((g) => g.items.map((i) => ({ ...i, group: g.group })))
  const product = all.find((p) => p.slug === slug)
  if (!product) return <Navigate to="/products" replace />
  const others = all.filter((p) => p.slug !== slug).slice(0, 3)

  const specs = [
    { l: 'Power', v: '12–24 V DC' },
    { l: 'Connectivity', v: 'Wi-Fi · LoRa · MQTT' },
    { l: 'Mobile app', v: 'iOS & Android' },
    { l: 'Warranty', v: '24 months' },
  ]
  const uses = ['Commercial greenhouses', 'Rooftop & urban farms', 'Hydroponic & substrate systems', 'Research facilities']

  return (
    <>
      {/* Split editorial hero */}
      <section className="grid lg:grid-cols-2 min-h-[520px]">
        <div className="bg-ink-900 text-white p-8 sm:p-16 flex flex-col justify-between relative overflow-hidden">
          <div className="absolute inset-0 grid-dots-light opacity-30" />
          <div className="relative">
            <Link to="/products" className="text-sm font-semibold text-slate-400 hover:text-white">← All products</Link>
            <span className="chip mt-6 !bg-white/10 !text-white !ring-white/20">{product.group}</span>
            <h1 className="mt-6 font-display text-5xl sm:text-7xl font-bold leading-[0.95] text-white">{product.title}</h1>
          </div>
          <div className="relative mt-10">
            <p className="text-lg text-slate-300 max-w-md">{product.desc}</p>
            <Link to="/contact" className="mt-6 inline-flex items-center gap-2 rounded-full bg-brand-400 text-ink-900 font-bold px-6 py-3 text-sm hover:bg-brand-300 transition">Request pricing →</Link>
          </div>
        </div>
        <div className="bg-brand-400 relative overflow-hidden grid place-items-center p-12">
          <div className="absolute h-72 w-72 bg-white/40 animate-blob" />
          <div className="relative text-[200px] leading-none">🌱</div>
        </div>
      </section>

      {/* Specs + uses */}
      <section className="section bg-cream-100">
        <div className="container-x grid lg:grid-cols-12 gap-12">
          <div className="lg:col-span-7">
            <span className="num text-5xl text-ink-900/25">01</span>
            <h2 className="mt-2 font-display text-3xl sm:text-5xl font-bold leading-tight">About this product</h2>
            <p className="mt-6 text-lg text-ink-900/70 leading-relaxed">
              {product.title} is part of AiGrow's integrated farming stack. It connects seamlessly with our
              other equipment and our mobile app so you can monitor and control your operation from anywhere —
              no specialist required.
            </p>

            <h3 className="mt-12 font-display text-2xl font-bold">Use cases</h3>
            <div className="mt-4 flex flex-wrap gap-2">
              {uses.map((u) => (<span key={u} className="chip !text-sm">{u}</span>))}
            </div>
          </div>

          <aside className="lg:col-span-5">
            <div className="rounded-3xl bg-white ring-1 ring-ink-900/10 overflow-hidden">
              <div className="bg-ink-900 text-white p-5">
                <span className="num text-3xl text-brand-400">02</span>
                <h3 className="mt-1 font-display text-xl font-bold text-white">Specifications</h3>
              </div>
              <dl className="divide-y divide-ink-900/10">
                {specs.map((s) => (
                  <div key={s.l} className="grid grid-cols-2 p-5">
                    <dt className="text-xs uppercase tracking-wider text-ink-900/50 font-bold">{s.l}</dt>
                    <dd className="font-display font-semibold text-ink-900 text-right">{s.v}</dd>
                  </div>
                ))}
              </dl>
            </div>
          </aside>
        </div>
      </section>

      <section className="pb-24 bg-cream-100">
        <div className="container-x">
          <span className="eyebrow">You might also like</span>
          <div className="mt-6 grid sm:grid-cols-3 gap-4">
            {others.map((o, i) => (
              <Link key={o.slug} to={`/products/${o.slug}`} className="card group">
                <div className="flex items-center justify-between">
                  <span className="num text-2xl text-ink-900/20">{String(i + 1).padStart(2, '0')}</span>
                  <span className="text-2xl">🌿</span>
                </div>
                <h4 className="mt-4 font-display text-lg font-bold">{o.title}</h4>
                <p className="mt-1 text-sm text-ink-900/60 line-clamp-2">{o.desc}</p>
              </Link>
            ))}
          </div>
        </div>
      </section>
    </>
  )
}
