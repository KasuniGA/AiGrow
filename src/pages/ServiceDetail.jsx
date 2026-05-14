import { useParams, Link, Navigate } from 'react-router-dom'
import { SERVICES } from '../data/site'

const CHAPTERS = [
  { id: 'overview', label: '01 Overview' },
  { id: 'included', label: '02 Included' },
  { id: 'process', label: '03 Process' },
  { id: 'contact', label: '04 Get in touch' },
]

export default function ServiceDetail() {
  const { slug } = useParams()
  const all = SERVICES.flatMap((g) => g.items.map((i) => ({ ...i, group: g.group })))
  const svc = all.find((s) => s.slug === slug)
  if (!svc) return <Navigate to="/services" replace />
  const others = all.filter((s) => s.slug !== slug).slice(0, 4)

  return (
    <>
      {/* Split hero */}
      <section className="bg-cream-100 pt-12 sm:pt-20 pb-12">
        <div className="container-x grid lg:grid-cols-12 gap-8 items-end">
          <div className="lg:col-span-7">
            <Link to="/services" className="text-sm font-semibold text-ink-900/60 hover:text-ink-900">← All services</Link>
            <span className="chip mt-4">{svc.group} · {svc.type}</span>
            <h1 className="mt-6 font-display text-5xl sm:text-7xl font-bold leading-[0.95] tracking-tight">{svc.title}</h1>
            <p className="mt-6 text-xl text-ink-900/70 max-w-2xl">{svc.desc}</p>
          </div>
          <div className="lg:col-span-5 rounded-3xl bg-ink-900 text-white p-8 relative overflow-hidden min-h-[280px]"
               style={{
                 backgroundImage: 'linear-gradient(160deg, rgba(14,26,20,0.4), rgba(14,26,20,0.85)), url(https://images.unsplash.com/photo-1530836369250-ef72a3f5cda8?auto=format&fit=crop&w=800&q=70)',
                 backgroundSize: 'cover', backgroundPosition: 'center',
               }}>
            <div className="relative h-full flex flex-col justify-end">
              <p className="text-xs uppercase tracking-[0.2em] font-bold text-brand-300">Ready to talk?</p>
              <Link to="/contact" className="mt-3 inline-flex items-center gap-2 rounded-full bg-brand-400 text-ink-900 font-bold px-5 py-3 text-sm hover:bg-brand-300 transition w-fit">Request a quote →</Link>
            </div>
          </div>
        </div>
      </section>

      {/* Body with sticky chapter nav */}
      <section className="bg-cream-100 pb-24">
        <div className="container-x grid lg:grid-cols-12 gap-10">
          <aside className="lg:col-span-3">
            <div className="lg:sticky lg:top-24 space-y-1">
              <div className="eyebrow mb-3">Contents</div>
              {CHAPTERS.map((c) => (
                <a key={c.id} href={`#${c.id}`} className="block py-1.5 text-sm font-semibold text-ink-900/60 hover:text-ink-900 transition">{c.label}</a>
              ))}
            </div>
          </aside>

          <div className="lg:col-span-9 space-y-20">
            <div id="overview">
              <span className="num text-5xl text-ink-900/25">01</span>
              <h2 className="mt-2 font-display text-3xl sm:text-5xl font-bold leading-tight">Overview</h2>
              <p className="mt-6 text-lg text-ink-900/70 leading-relaxed">
                AiGrow's <strong>{svc.title}</strong> solution is engineered for {svc.type.toLowerCase()} growers
                who want maximum yield with minimal hands-on management. Every system is custom-fit
                to the site, the crop and the climate — so your farm runs on autopilot.
              </p>
            </div>

            <div id="included">
              <span className="num text-5xl text-ink-900/25">02</span>
              <h2 className="mt-2 font-display text-3xl sm:text-5xl font-bold leading-tight">What's included</h2>
              <div className="mt-8 grid sm:grid-cols-2 gap-4">
                {['Structural design & build', 'Smart climate control', 'Irrigation & fertigation', 'Sensor network', 'Mobile dashboard', 'Training & support'].map((x, i) => (
                  <div key={x} className="rounded-2xl bg-white p-5 ring-1 ring-ink-900/10 flex items-start gap-4">
                    <span className="num text-2xl text-brand-600">{String(i + 1).padStart(2, '0')}</span>
                    <span className="font-semibold text-ink-900">{x}</span>
                  </div>
                ))}
              </div>
            </div>

            <div id="process">
              <span className="num text-5xl text-ink-900/25">03</span>
              <h2 className="mt-2 font-display text-3xl sm:text-5xl font-bold leading-tight">Our process</h2>
              <ol className="mt-8 relative border-l-2 border-ink-900/10 space-y-8 pl-6">
                {['Site visit & feasibility assessment', 'Custom design & cost proposal', 'Construction & commissioning', 'Operator training & handover', 'Ongoing remote support'].map((s, i) => (
                  <li key={s} className="relative">
                    <span className="absolute -left-[33px] grid place-items-center h-7 w-7 rounded-full bg-ink-900 text-white text-xs font-bold">{i + 1}</span>
                    <h4 className="font-display text-xl font-bold">{s}</h4>
                  </li>
                ))}
              </ol>
            </div>

            <div id="contact" className="rounded-3xl bg-ink-900 text-white p-8 sm:p-12">
              <span className="num text-5xl text-brand-400">04</span>
              <h2 className="mt-2 font-display text-3xl sm:text-4xl font-bold text-white">Let's design yours.</h2>
              <p className="mt-3 text-slate-300 max-w-xl">Our team will visit your site, understand your conditions and design a solution that fits.</p>
              <Link to="/contact" className="mt-6 inline-flex items-center gap-2 rounded-full bg-brand-400 text-ink-900 font-bold px-6 py-3 text-sm hover:bg-brand-300 transition">Get a quote →</Link>
            </div>

            <div>
              <span className="eyebrow">You might also need</span>
              <div className="mt-4 grid sm:grid-cols-2 gap-4">
                {others.map((o) => (
                  <Link key={o.slug} to={`/services/${o.slug}`} className="card group flex items-center justify-between">
                    <div>
                      <h4 className="font-display text-lg font-bold">{o.title}</h4>
                      <span className="chip mt-1">{o.type}</span>
                    </div>
                    <span className="text-xl text-ink-900/30 group-hover:translate-x-1 group-hover:text-ink-900 transition">→</span>
                  </Link>
                ))}
              </div>
            </div>
          </div>
        </div>
      </section>
    </>
  )
}
