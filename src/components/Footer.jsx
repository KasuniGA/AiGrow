import { Link } from 'react-router-dom'
import Logo from './Logo'
import { CONTACT, NAV } from '../data/site'

export default function Footer() {
  return (
    <footer className="bg-ink-900 text-slate-300 mt-20">
      <div className="container-x py-16 grid gap-12 md:grid-cols-4">
        <div className="md:col-span-2">
          <Logo light />
          <p className="mt-4 max-w-sm text-sm leading-relaxed text-slate-400">
            AiGrow blends innovative technology with sustainable practices to reshape the future of farming.
            We're here to help you grow.
          </p>
          <div className="mt-6 space-y-2 text-sm">
            <p>📍 {CONTACT.address}</p>
            <p>📞 <a className="hover:text-brand-300" href={`tel:${CONTACT.phoneTel}`}>{CONTACT.phone}</a></p>
            <p>✉️  <a className="hover:text-brand-300" href={`mailto:${CONTACT.email}`}>{CONTACT.email}</a></p>
          </div>
        </div>

        <div>
          <h4 className="text-white text-sm font-bold tracking-wider uppercase mb-4">Explore</h4>
          <ul className="space-y-2 text-sm">
            {NAV.map((n) => (
              <li key={n.label}><Link to={n.to} className="hover:text-brand-300">{n.label}</Link></li>
            ))}
          </ul>
        </div>

        <div>
          <h4 className="text-white text-sm font-bold tracking-wider uppercase mb-4">Follow</h4>
          <ul className="space-y-2 text-sm">
            <li><a href={CONTACT.social.facebook} target="_blank" rel="noreferrer" className="hover:text-brand-300">Facebook</a></li>
            <li><a href={CONTACT.social.instagram} target="_blank" rel="noreferrer" className="hover:text-brand-300">Instagram</a></li>
            <li><a href={CONTACT.social.whatsapp} target="_blank" rel="noreferrer" className="hover:text-brand-300">WhatsApp</a></li>
          </ul>
        </div>
      </div>
      <div className="border-t border-white/10">
        <div className="container-x py-6 flex flex-col sm:flex-row items-center justify-between gap-3 text-xs text-slate-500">
          <p>© {new Date().getFullYear()} AiGrow. All rights reserved.</p>
          <p>We're here to help you grow. 🌱</p>
        </div>
      </div>
    </footer>
  )
}
