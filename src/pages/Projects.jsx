import Section from '../components/Section.jsx'
import ProjectCard from '../components/ProjectCard.jsx'
import { projects } from '../data/profile.js'

export default function Projects(){
  return (
    <main>
      <Section title="Projects" subtitle="Selected work that showcases systems thinking, scale, and UX.">
        <div className="grid md:grid-cols-2 gap-6">
          {projects.map((p,i)=>(<ProjectCard key={i} {...p}/>))}
        </div>
      </Section>
    </main>
  )
}
