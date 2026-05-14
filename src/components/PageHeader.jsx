export default function PageHeader({ eyebrow, title, sub, children }) {
  return (
    <section className="relative bg-ink-900 text-white overflow-hidden">
      <div className="absolute inset-0 opacity-30 pointer-events-none"
           style={{ backgroundImage: 'radial-gradient(circle at 1px 1px, rgba(190,242,100,0.25) 1px, transparent 0)', backgroundSize: '24px 24px' }} />
      <div className="absolute -top-40 -right-40 h-[420px] w-[420px] rounded-full bg-brand-500/15 blur-3xl" />
      <div className="container-x relative py-20 sm:py-24">
        {eyebrow && <p className="text-xs font-bold tracking-[0.2em] uppercase text-brand-400">{eyebrow}</p>}
        <h1 className="mt-3 font-display text-4xl sm:text-5xl font-bold text-white max-w-3xl">{title}</h1>
        {sub && <p className="mt-4 max-w-2xl text-slate-300 text-lg">{sub}</p>}
        {children && <div className="mt-6">{children}</div>}
      </div>
    </section>
  )
}
