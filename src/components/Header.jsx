import { useState } from 'react'
import { Link, NavLink } from 'react-router-dom'
import { Github, Linkedin, Mail, Phone } from 'lucide-react'
import { profile } from '../data/profile.js'

const NavItem = ({ to, children }) => (
  <NavLink
    to={to}
    className={({isActive}) =>
      `px-3 py-2 rounded-xl ring-1 ring-white/10 hover:bg-white/10 transition ${isActive ? 'bg-white/10' : ''}`
    }
  >
    {children}
  </NavLink>
)

export default function Header(){
  const [open, setOpen] = useState(false)
  return (
    <header className="sticky top-0 z-50 backdrop-blur supports-[backdrop-filter]:bg-slate-950/60 border-b border-white/5">
      <div className="mx-auto max-w-6xl px-4 py-3 flex items-center gap-3">
        <Link to="/" className="font-semibold text-lg tracking-tight">
          <span className="text-cyan-300">Aryan</span> <span className="text-indigo-300">Rao</span>
          <span className="text-slate-400"> • Portfolio</span>
        </Link>
        <div className="ml-auto hidden md:flex items-center gap-2">
          <NavItem to="/">Home</NavItem>
          <NavItem to="/projects">Projects</NavItem>
          <NavItem to="/skills">Technical Skills</NavItem>
          <NavItem to="/contact">Contact</NavItem>
        </div>
        <div className="ml-2 hidden md:flex items-center gap-2">
          <a href={profile.github} className="btn" target="_blank" rel="noreferrer" aria-label="GitHub"><Github size={18}/></a>
          <a href={profile.linkedin} className="btn" target="_blank" rel="noreferrer" aria-label="LinkedIn"><Linkedin size={18}/></a>
          <a href={`mailto:${profile.email}`} className="btn" aria-label="Email"><Mail size={18}/></a>
          <a href={`tel:${profile.phone}`} className="btn" aria-label="Phone"><Phone size={18}/></a>
        </div>
        <button className="ml-auto md:hidden btn" onClick={()=>setOpen(!open)} aria-expanded={open} aria-controls="mobile-menu">
          <span className="sr-only">Toggle navigation</span>
          ☰
        </button>
      </div>
      {open && (
        <nav id="mobile-menu" className="md:hidden border-t border-white/5 px-4 pb-4">
          <div className="flex flex-col gap-2">
            <NavItem to="/" onClick={()=>setOpen(false)}>Home</NavItem>
            <NavItem to="/projects" onClick={()=>setOpen(false)}>Projects</NavItem>
            <NavItem to="/skills" onClick={()=>setOpen(false)}>Technical Skills</NavItem>
            <NavItem to="/contact" onClick={()=>setOpen(false)}>Contact</NavItem>
          </div>
        </nav>
      )}
    </header>
  )
}
