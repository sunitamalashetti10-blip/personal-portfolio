import { motion, useReducedMotion } from 'framer-motion'
import SectionTitle from './SectionTitle'
import { skillGroups } from '../data/skills'

export default function Skills() {
  const reduce = useReducedMotion()
  return (
    <motion.section id="skills" className="skills shell"
      initial={reduce ? false : { opacity: 0, y: 25 }} whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.15 }} transition={{ duration: reduce ? 0 : 0.65 }}>
      <SectionTitle number="02" label="The toolkit" title="Technologies I Work With." />
      <div className="skills-list">
        {skillGroups.map((group) => (
          <article className="skill-row" key={group.title}>
            <span className="skill-letter">{group.number}</span>
            <h3>{group.title}</h3>
            <div className="skill-items">
              {group.items.map((skill) => (
                <motion.span whileHover={reduce ? undefined : { y: -3 }} key={skill}>{skill}</motion.span>
              ))}
            </div>
          </article>
        ))}
      </div>
    </motion.section>
  )
}
