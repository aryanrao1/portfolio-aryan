import Section from '../components/Section.jsx'
import SkillBadge from '../components/SkillBadge.jsx'
import { skills } from '../data/profile.js'

export default function Skills(){
  return (
    <main>
      <Section title="Technical Skills" subtitle="Tools and technologies I use to build reliable, scalable software.">
        {Object.entries(skills).map(([group,list])=> (
          <div key={group} className="card p-6">
            <h3 className="text-lg font-semibold mb-3">{group.replace('_',' & ')}</h3>
            <div className="flex flex-wrap gap-2">
              {list.map((s)=>(<SkillBadge key={s} label={s} />))}
            </div>
          </div>
        ))}
      </Section>
    </main>
  )
}
