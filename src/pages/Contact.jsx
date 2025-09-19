  import { profile } from '../data/profile.js'
  import Section from '../components/Section.jsx'
  import { Mail, Phone, Github, Linkedin, MapPin } from 'lucide-react'
  import { useState } from 'react'

  export default function Contact(){
    const [status, setStatus] = useState('')

    const handleSubmit = (e) => {
      e.preventDefault()
      const form = new FormData(e.currentTarget)
      const subject = encodeURIComponent(`Portfolio contact from ${form.get('name')}`)
      const body = encodeURIComponent(`${form.get('message')}

— ${form.get('name')} (${form.get('email')})`)
      window.location.href = `mailto:${profile.email}?subject=${subject}&body=${body}`
      setStatus('Opening your email client…')
    }

    return (
      <main>
        <Section title="Contact Me" subtitle="Open to roles in backend, full‑stack, and AI/ML engineering.">
          <div className="grid lg:grid-cols-2 gap-6">
            <div className="card p-6">
              <h3 className="text-lg font-semibold">Reach me directly</h3>
              <ul className="mt-4 space-y-3 text-slate-300">
                <li className="flex items-center gap-2"><Mail size={16}/><a className="hover:underline" href={`mailto:${profile.email}`}>{profile.email}</a></li>
                <li className="flex items-center gap-2"><Phone size={16}/><a className="hover:underline" href={`tel:${profile.phone}`}>{profile.phone}</a></li>
                <li className="flex items-center gap-2"><Linkedin size={16}/><a className="hover:underline" href={profile.linkedin} target="_blank" rel="noreferrer">LinkedIn</a></li>
                <li className="flex items-center gap-2"><Github size={16}/><a className="hover:underline" href={profile.github} target="_blank" rel="noreferrer">GitHub</a></li>
                <li className="flex items-center gap-2"><MapPin size={16}/><span>{profile.location}</span></li>
              </ul>
            </div>
            <form className="card p-6" onSubmit={handleSubmit}>
              <h3 className="text-lg font-semibold">Quick message</h3>
              <div className="mt-4 grid gap-4">
                <label className="grid gap-1">
                  <span className="text-sm text-slate-300">Name</span>
                  <input className="rounded-xl bg-slate-900/60 ring-1 ring-white/10 px-3 py-2" name="name" required />
                </label>
                <label className="grid gap-1">
                  <span className="text-sm text-slate-300">Email</span>
                  <input className="rounded-xl bg-slate-900/60 ring-1 ring-white/10 px-3 py-2" type="email" name="email" required />
                </label>
                <label className="grid gap-1">
                  <span className="text-sm text-slate-300">Message</span>
                  <textarea className="rounded-xl bg-slate-900/60 ring-1 ring-white/10 px-3 py-2" name="message" rows="5" required />
                </label>
                <button className="btn w-fit" type="submit">Send Email</button>
                {status && <p className="text-sm text-slate-400">{status}</p>}
              </div>
            </form>
          </div>
        </Section>
      </main>
    )
  }
