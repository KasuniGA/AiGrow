import { Link, Outlet, NavLink } from 'react-router-dom'

export default function About() {
  return (
    <>
      <section className="bg-cream-100 pt-20 pb-12">
        <div className="container-x grid lg:grid-cols-12 gap-8 items-end">
          <div className="lg:col-span-8">
            <span className="eyebrow">About</span>
            <h1 className="mt-4 font-display text-5xl sm:text-7xl lg:text-8xl font-bold leading-[0.92] tracking-tight">
              The team helping <span className="serif italic font-medium">Sri Lanka</span> grow smarter.
            </h1>
          </div>
          <div className="lg:col-span-4">
            <p className="text-lg text-ink-900/70">We started AiGrow with a simple belief: agriculture deserves the same care and technology we pour into every other industry.</p>
          </div>
        </div>

        <div className="container-x mt-12 border-b border-ink-900/10 -mb-px">
          <nav className="flex flex-wrap gap-2">
            {[
              { to: '/about/our-story', label: '01 Our Story' },
              { to: '/about/news', label: '02 News' },
              { to: '/about/blog', label: '03 Blog' },
            ].map((l) => (
              <NavLink key={l.to} to={l.to}
                className={({ isActive }) =>
                  `px-5 py-3 text-sm font-semibold border-b-2 transition ${isActive ? 'border-ink-900 text-ink-900' : 'border-transparent text-ink-900/50 hover:text-ink-900'}`
                }>
                {l.label}
              </NavLink>
            ))}
          </nav>
        </div>
      </section>

      <section className="section bg-cream-100">
        <div className="container-x">
          <Outlet />
        </div>
      </section>
    </>
  )
}

export function OurStory() {
  const chapters = [
    { num: '01', title: 'A simple belief', body: 'AiGrow was born from the idea that the future of farming should be local, sustainable, and tech-enabled. We did not see why an industry as essential as agriculture should be the last to feel the touch of modern engineering.' },
    { num: '02', title: 'How we work', body: 'We design, build and automate greenhouses and indoor farms across Sri Lanka. We work with smallholders, hobbyists and large commercial estates — bringing together agronomy, electronics, software and old-fashioned hands-on farming experience.' },
    { num: '03', title: 'Where we are going', body: 'Our mission is to revolutionise agriculture with advanced technology while staying grounded in what every farmer cares about — yield, cost, water, energy, and the quality of what comes out of the soil.' },
  ]
  return (
    <div className="space-y-16">
      {chapters.map((c) => (
        <div key={c.num} className="grid lg:grid-cols-12 gap-8 items-start">
          <div className="lg:col-span-3">
            <div className="num text-7xl text-ink-900/25">{c.num}</div>
          </div>
          <div className="lg:col-span-9 max-w-3xl">
            <h2 className="font-display text-3xl sm:text-4xl font-bold leading-tight">{c.title}</h2>
            <p className="mt-4 text-lg text-ink-900/70 leading-relaxed">{c.body}</p>
          </div>
        </div>
      ))}
    </div>
  )
}

export function News() {
  const items = [
    { title: 'AiGrow opens new fabrication facility in Colombo', date: '2026-04-12', tag: 'Company' },
    { title: 'Partnering with Highland farms for tomato season', date: '2026-03-22', tag: 'Project' },
    { title: 'New Smart Dripper launching this quarter', date: '2026-02-08', tag: 'Product' },
  ]
  return (
    <div className="divide-y divide-ink-900/10 border-y border-ink-900/10">
      {items.map((i, idx) => (
        <article key={i.title} className="grid grid-cols-12 gap-4 items-center py-8 hover:bg-white transition px-2 group">
          <div className="col-span-2 num text-3xl text-ink-900/25">{String(idx + 1).padStart(2, '0')}</div>
          <div className="col-span-10 sm:col-span-7">
            <span className="chip">{i.tag}</span>
            <h3 className="mt-2 font-display text-xl sm:text-2xl font-bold leading-tight">{i.title}</h3>
          </div>
          <time className="hidden sm:block sm:col-span-3 text-right text-sm font-semibold text-ink-900/50">{i.date}</time>
        </article>
      ))}
    </div>
  )
}

export function Blog() {
  const posts = [
    { title: 'Why CO₂ is the lever you did not know you had', read: '5 min', tag: 'Agronomy' },
    { title: 'Hydroponics vs substrate: what we picked and why', read: '7 min', tag: 'Systems' },
    { title: 'A practical guide to greenhouse cooling in the tropics', read: '6 min', tag: 'Climate' },
  ]
  return (
    <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-5">
      {posts.map((p, i) => (
        <article key={p.title} className="group rounded-3xl bg-white ring-1 ring-ink-900/10 overflow-hidden hover:ring-ink-900/30 transition">
          <div className="aspect-[4/3] bg-gradient-to-br from-brand-300 to-brand-100 grid place-items-center relative">
            <span className="num absolute top-4 left-5 text-3xl text-ink-900/30">{String(i + 1).padStart(2, '0')}</span>
            <span className="chip">{p.tag}</span>
          </div>
          <div className="p-6">
            <h3 className="font-display text-xl font-bold leading-tight">{p.title}</h3>
            <div className="mt-4 flex items-center justify-between text-sm">
              <span className="text-ink-900/50">{p.read} read</span>
              <Link to="#" className="font-semibold text-ink-900 group-hover:translate-x-1 transition">Read →</Link>
            </div>
          </div>
        </article>
      ))}
    </div>
  )
}
