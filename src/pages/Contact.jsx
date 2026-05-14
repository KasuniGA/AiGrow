import { useState } from 'react'
import { CONTACT } from '../data/site'

const TOPICS = ['General enquiry', 'Greenhouse project', 'Indoor farm', 'Product pricing', 'Fresh produce', 'Service & support']

export default function Contact() {
  const [topic, setTopic] = useState(TOPICS[0])
  const [sent, setSent] = useState(false)

  const submit = (e) => {
    e.preventDefault()
    setSent(true)
  }

  return (
    <section className="grid lg:grid-cols-2 min-h-[calc(100vh-4rem)]">
      {/* LEFT — editorial */}
      <div className="bg-ink-900 text-white p-8 sm:p-16 flex flex-col justify-between relative overflow-hidden">
        <div className="absolute inset-0 grid-dots-light opacity-30 pointer-events-none" />
        <div className="absolute -bottom-32 -right-32 h-[420px] w-[420px] rounded-full bg-brand-500/20 blur-3xl" />

        <div className="relative">
          <span className="eyebrow !text-brand-300">Contact</span>
          <h1 className="mt-4 font-display text-5xl sm:text-6xl lg:text-7xl font-bold leading-[0.95] text-white">
            Let's grow <span className="serif italic font-medium text-brand-400">something</span> together.
          </h1>
          <p className="mt-6 text-lg text-slate-300 max-w-md">
            Tell us about your project — our team will get back to you within one working day.
          </p>
        </div>

        <div className="relative mt-12 grid sm:grid-cols-2 gap-4">
          <div className="rounded-2xl bg-white/5 ring-1 ring-white/10 p-5">
            <span className="num text-2xl text-brand-400">01</span>
            <div className="mt-2 text-xs uppercase tracking-wider text-slate-400">Visit</div>
            <p className="mt-1 text-sm">{CONTACT.address}</p>
          </div>
          <div className="rounded-2xl bg-white/5 ring-1 ring-white/10 p-5">
            <span className="num text-2xl text-brand-400">02</span>
            <div className="mt-2 text-xs uppercase tracking-wider text-slate-400">Call</div>
            <a className="mt-1 block text-sm hover:text-brand-300" href={`tel:${CONTACT.phoneTel}`}>{CONTACT.phone}</a>
          </div>
          <div className="rounded-2xl bg-white/5 ring-1 ring-white/10 p-5">
            <span className="num text-2xl text-brand-400">03</span>
            <div className="mt-2 text-xs uppercase tracking-wider text-slate-400">Email</div>
            <a className="mt-1 block text-sm hover:text-brand-300" href={`mailto:${CONTACT.email}`}>{CONTACT.email}</a>
          </div>
          <div className="rounded-2xl bg-white/5 ring-1 ring-white/10 p-5">
            <span className="num text-2xl text-brand-400">04</span>
            <div className="mt-2 text-xs uppercase tracking-wider text-slate-400">Follow</div>
            <div className="mt-2 flex flex-wrap gap-1.5 text-xs">
              <a href={CONTACT.social.facebook} target="_blank" rel="noreferrer" className="px-2 py-1 rounded-full bg-white/10 hover:bg-white/20">Facebook</a>
              <a href={CONTACT.social.instagram} target="_blank" rel="noreferrer" className="px-2 py-1 rounded-full bg-white/10 hover:bg-white/20">Instagram</a>
              <a href={CONTACT.social.whatsapp} target="_blank" rel="noreferrer" className="px-2 py-1 rounded-full bg-white/10 hover:bg-white/20">WhatsApp</a>
            </div>
          </div>
        </div>
      </div>

      {/* RIGHT — form */}
      <div className="bg-cream-100 p-8 sm:p-16">
        {sent ? (
          <div className="h-full flex flex-col items-center justify-center text-center">
            <div className="text-6xl mb-4">🌱</div>
            <h3 className="font-display text-4xl font-bold">Thanks — we will be in touch.</h3>
            <p className="mt-3 text-ink-900/60">Your message is on the way to our team.</p>
          </div>
        ) : (
          <form onSubmit={submit} className="space-y-6 max-w-xl">
            <div>
              <label className="eyebrow">What is this about?</label>
              <div className="mt-3 flex flex-wrap gap-2">
                {TOPICS.map((t) => (
                  <button type="button" key={t} onClick={() => setTopic(t)}
                    className={`px-3.5 py-1.5 rounded-full text-xs font-semibold ring-1 transition ${topic === t ? 'bg-ink-900 text-white ring-ink-900' : 'bg-white text-ink-900 ring-ink-900/15 hover:ring-ink-900/40'}`}>
                    {t}
                  </button>
                ))}
              </div>
            </div>

            <div className="grid sm:grid-cols-2 gap-4">
              <Field label="Name" placeholder="Your name" required />
              <Field label="Email" type="email" placeholder="you@email.com" required />
              <Field label="Phone" placeholder="+94 ..." />
              <Field label="Location" placeholder="City / District" />
            </div>

            <div>
              <label className="eyebrow">Tell us about your project</label>
              <textarea required rows="5" className="mt-2 w-full bg-transparent border-0 border-b border-ink-900/20 px-1 py-3 text-base focus:outline-none focus:border-ink-900 placeholder:text-ink-900/30" placeholder="Site size, crop, timeline, anything we should know..."></textarea>
            </div>

            <button type="submit" className="btn-primary !bg-ink-900 hover:!bg-brand-600">Send message →</button>
          </form>
        )}
      </div>
    </section>
  )
}

function Field({ label, type = 'text', placeholder, required }) {
  return (
    <div>
      <label className="eyebrow">{label}</label>
      <input type={type} required={required} placeholder={placeholder}
        className="mt-2 w-full bg-transparent border-0 border-b border-ink-900/20 px-1 py-3 text-base focus:outline-none focus:border-ink-900 placeholder:text-ink-900/30" />
    </div>
  )
}
