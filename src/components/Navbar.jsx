import { useState, useEffect } from 'react'
import { Link, NavLink, useLocation } from 'react-router-dom'
import { NAV } from '../data/site'
import Logo from './Logo'

export default function Navbar() {
  const [open, setOpen] = useState(false)
  const [scrolled, setScrolled] = useState(false)
  const [activeMenu, setActiveMenu] = useState(null)
  const { pathname } = useLocation()

  useEffect(() => { setOpen(false); setActiveMenu(null) }, [pathname])
  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 10)
    window.addEventListener('scroll', onScroll)
    return () => window.removeEventListener('scroll', onScroll)
  }, [])

  return (
    <header className={`sticky top-0 z-50 transition ${scrolled ? 'bg-white/90 backdrop-blur border-b border-slate-200' : 'bg-white'}`}>
      <div className="container-x flex h-16 items-center justify-between">
        <Logo />

        <nav className="hidden lg:flex items-center gap-1" onMouseLeave={() => setActiveMenu(null)}>
          {NAV.map((item) => (
            <div
              key={item.label}
              className="relative"
              onMouseEnter={() => item.columns && setActiveMenu(item.label)}
            >
              <NavLink
                to={item.to}
                end={item.to === '/'}
                className={({ isActive }) =>
                  `px-4 py-2 text-sm font-semibold rounded-full transition ${
                    isActive ? 'text-brand-700' : 'text-ink-900 hover:text-brand-600'
                  }`
                }
              >
                {item.label}
                {item.columns && <span className="ml-1 text-xs">▾</span>}
              </NavLink>

              {item.columns && activeMenu === item.label && (
                <div className="absolute left-1/2 top-full -translate-x-1/2 pt-3">
                  <div className="rounded-2xl bg-white shadow-soft ring-1 ring-slate-200 p-6 grid gap-6"
                       style={{ gridTemplateColumns: `repeat(${item.columns.length}, minmax(220px, 1fr))` }}>
                    {item.columns.map((col) => (
                      <div key={col.title}>
                        <h4 className="text-xs font-bold tracking-[0.18em] uppercase text-brand-600 mb-3">{col.title}</h4>
                        <ul className="space-y-2">
                          {col.links.map((l) => (
                            <li key={l.to}>
                              <Link to={l.to} className="text-sm text-slate-700 hover:text-brand-700 hover:translate-x-1 transition inline-block">
                                {l.label}
                              </Link>
                            </li>
                          ))}
                        </ul>
                      </div>
                    ))}
                  </div>
                </div>
              )}
            </div>
          ))}
        </nav>

        <div className="hidden lg:flex items-center gap-3">
          <Link to="/contact" className="btn-primary">Get a quote</Link>
        </div>

        <button
          onClick={() => setOpen((o) => !o)}
          aria-label="Toggle menu"
          className="lg:hidden inline-flex h-10 w-10 items-center justify-center rounded-full ring-1 ring-slate-200"
        >
          <span className="text-lg">{open ? '✕' : '☰'}</span>
        </button>
      </div>

      {/* Mobile menu */}
      {open && (
        <div className="lg:hidden border-t border-slate-200 bg-white">
          <div className="container-x py-4 space-y-2">
            {NAV.map((item) => (
              <details key={item.label} className="group rounded-xl ring-1 ring-slate-200 px-4 py-3">
                <summary className="flex items-center justify-between cursor-pointer text-sm font-semibold text-ink-900">
                  <Link to={item.to}>{item.label}</Link>
                  {item.columns && <span className="text-xs text-slate-400 group-open:rotate-180 transition">▾</span>}
                </summary>
                {item.columns && (
                  <div className="mt-3 space-y-3">
                    {item.columns.map((col) => (
                      <div key={col.title}>
                        <div className="text-[10px] font-bold tracking-[0.18em] uppercase text-brand-600 mb-1">{col.title}</div>
                        <ul className="space-y-1 pl-1">
                          {col.links.map((l) => (
                            <li key={l.to}>
                              <Link to={l.to} className="text-sm text-slate-700">{l.label}</Link>
                            </li>
                          ))}
                        </ul>
                      </div>
                    ))}
                  </div>
                )}
              </details>
            ))}
            <Link to="/contact" className="btn-primary w-full">Get a quote</Link>
          </div>
        </div>
      )}
    </header>
  )
}
