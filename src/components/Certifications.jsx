import { ArrowUpRight } from 'lucide-react'
import SectionTitle from './SectionTitle'

export default function Certifications() {
  const certifications = ['Frontend Development', 'Backend Development', 'UI/UX Design']
  return (
    <section id="certifications" className="certifications shell">
      <SectionTitle number="05" label="Continuous learning" title="Learning & Certifications." />
      <div className="certificate-list">
        {certifications.map((name, index) => (
          <article key={name}>
            <span>0{index + 1}</span>
            <h3>{name}</h3>
            <p>Certificate details to be added.</p>
            <ArrowUpRight size={20} />
          </article>
        ))}
      </div>
    </section>
  )
}
