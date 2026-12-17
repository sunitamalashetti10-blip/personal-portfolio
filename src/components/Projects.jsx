import { motion, useReducedMotion } from 'framer-motion'
import { ArrowUpRight } from 'lucide-react'
import SectionTitle from './SectionTitle'
import { projects } from '../data/projects'

export default function Projects() {
  const reduce = useReducedMotion()
  return (
    <motion.section id="projects" className="projects shell"
      initial={reduce ? false : { opacity: 0, y: 25 }} whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.12 }} transition={{ duration: reduce ? 0 : 0.65 }}>
      <SectionTitle number="03" label="Selected work" title="Things I've Been Building." />
      <div className="project-showcase">
        {projects.map((project, index) => (
          <motion.article className={`project-item project-${index + 1}`} key={project.title}
            whileHover={reduce ? undefined : { x: 6 }}>
            <span className="project-index">{project.number}</span>
            <div className="project-info">
              <h3>{project.title}</h3>
              <p>{project.description}</p>
              <div className="project-tech">
                {project.tech.map((item) => <span key={item}>{item}</span>)}
              </div>
            </div>
            <div className="project-actions">
              {project.github ? (
                <a href={project.github} target="_blank" rel="noreferrer" title="Open GitHub repository">
                  Repository <ArrowUpRight size={14} />
                </a>
              ) : (
                <button type="button" disabled title="Repository link not provided">
                  Repository <span>soon</span>
                </button>
              )}
              <button type="button" disabled title="Deployed link not provided">
                Live demo <span>soon</span>
              </button>
            </div>
          </motion.article>
        ))}
      </div>
    </motion.section>
  )
}
