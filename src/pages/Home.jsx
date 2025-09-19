import { profile, education } from '../data/profile.js'
import Section from '../components/Section.jsx'
import { MapPin, Mail, Phone, Linkedin } from 'lucide-react'

export default function Home(){
  return (
    <main>
      {/* Hero */}
      <section className="mx-auto max-w-6xl px-4 pt-12 pb-6">
        <div className="grid md:grid-cols-2 gap-8 items-center">
          <div>
            <h1 className="text-4xl md:text-5xl font-extrabold tracking-tight">
              {profile.name}
            </h1>
            <p className="mt-3 text-lg text-slate-300">{profile.title}</p>
            <p className="mt-6 text-slate-300 max-w-prose">{profile.summary}</p>
            <div className="mt-6 flex flex-wrap gap-3 text-sm text-slate-300">
              <span className="badge inline-flex items-center gap-2"><MapPin size={16}/>{profile.location}</span>
              <a className="badge inline-flex items-center gap-2" href={`mailto:${profile.email}`}><Mail size={16}/>{profile.email}</a>
              <a className="badge inline-flex items-center gap-2" href={`tel:${profile.phone}`}><Phone size={16}/>{profile.phone}</a>
              <a className="badge inline-flex items-center gap-2" href={profile.linkedin} target="_blank" rel="noreferrer"><Linkedin size={16}/>LinkedIn</a>
            </div>
          </div>
          <div className="card p-6">
            <div className="aspect-[4/3] w-full rounded-xl bg-gradient-to-br from-cyan-500/20 to-indigo-500/20 ring-1 ring-white/10 flex items-center justify-center">
              <span className="text-slate-300">✨ Building secure clinical platforms & AI systems</span>
            </div>
          </div>
        </div>
      </section>

      {/* Education */}
      <Section title="Education" subtitle="Academic foundation with a focus on algorithms, ML, and systems.">
        {education.map((ed,i)=>(
          <div key={i} className="card p-6">
            <div className="flex flex-wrap items-baseline justify-between gap-3">
              <div>
                <h3 className="text-xl font-semibold">{ed.school}</h3>
                <p className="text-slate-300">{ed.degree}</p>
              </div>
              <p className="text-slate-400">{ed.period}</p>
            </div>
            {ed.coursework?.length>0 && (
              <div className="mt-3 flex flex-wrap gap-2">
                {ed.coursework.map((c,j)=>(<span key={j} className="badge">{c}</span>))}
              </div>
            )}
          </div>
        ))}
      </Section>

      {/* Professional Summary */}
      <Section title="Professional Summary">
        <div className="card p-6 text-slate-300 max-w-prose">
          <ul className="list-disc list-inside space-y-2">
            <li>Experience across Django, FastAPI, Spring Boot, React; deployed on AWS and on‑prem.</li>
            <li>Specialized in RESTful APIs, CI/CD (Docker, Jenkins), and secure data platforms (HIPAA compliant).</li>
            <li>Built RAG systems with FAISS and fine‑tuned models (Q‑LoRA), cutting inference time by 70%.</li>
          </ul>
        </div>
      </Section>
    </main>
  )
}
