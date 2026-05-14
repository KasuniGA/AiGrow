import { Link } from 'react-router-dom'

export default function Logo({ light = false }) {
  return (
    <Link to="/" className="flex items-center gap-2 group">
      <span className="relative flex h-9 w-9 items-center justify-center rounded-xl bg-brand-600 text-white font-display font-bold shadow-soft">
        <svg viewBox="0 0 24 24" fill="none" className="h-5 w-5">
          <path d="M12 2C7 6 5 10 5 14a7 7 0 0014 0c0-4-2-8-7-12z" fill="currentColor" opacity=".95"/>
          <path d="M12 22V10" stroke="#0b1220" strokeWidth="1.5" strokeLinecap="round"/>
        </svg>
      </span>
      <span className={`font-display text-xl font-bold tracking-tight ${light ? 'text-white' : 'text-ink-900'}`}>
        Ai<span className="text-brand-500">Grow</span>
      </span>
    </Link>
  )
}
