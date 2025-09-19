import { ExternalLink } from 'lucide-react'

export default function ProjectCard({title, description, stack=[], highlights=[], links={}}){
  return (
    <article className="card p-6">
      <div className="flex flex-wrap items-center justify-between gap-3">
        <h3 className="text-xl font-semibold">{title}</h3>
        <div className="flex gap-2 text-xs text-slate-300">
          {stack.map((s,i)=>(<span key={i} className="badge">{s}</span>))}
        </div>
      </div>
      <p className="mt-3 text-slate-300 max-w-prose">{description}</p>
      {highlights?.length>0 && (
        <ul className="mt-4 list-disc list-inside text-slate-300 space-y-1">
          {highlights.map((h,i)=>(<li key={i}>{h}</li>))}
        </ul>
      )}
      {(links.github || links.demo) && (
        <div className="mt-4 flex gap-3">
          {links.github && <a className="btn" href={links.github} target="_blank" rel="noreferrer"><ExternalLink size={16}/> Code</a>}
          {links.demo && <a className="btn" href={links.demo} target="_blank" rel="noreferrer"><ExternalLink size={16}/> Demo</a>}
        </div>
      )}
    </article>
  )
}
