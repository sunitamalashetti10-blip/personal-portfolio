import { motion, useReducedMotion } from 'framer-motion'
import SectionTitle from './SectionTitle'

export default function About() {
  const reduce = useReducedMotion()
  return (
    <motion.section id="about" className="about shell"
      initial={reduce ? false : { opacity: 0, y: 25 }} whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.15 }} transition={{ duration: reduce ? 0 : 0.65 }}>
      <SectionTitle number="01" label="The person" title="A Little About Me." />
      <div className="about-grid">
        <p className="about-opening">I’m Sunita Malashetti, a <mark>BCA student</mark> exploring technology and software development.</p>
        <div className="about-copy">
          <p>I enjoy exploring frontend and backend development, learning modern technologies, and building practical web applications.</p>
          <p>My learning journey focuses on improving my programming skills, understanding real-world development concepts, and transforming ideas into useful digital experiences.</p>
          <p>My goal is to become a Full Stack Developer and continuously grow as a technology professional.</p>
        </div>
      </div>
    </motion.section>
  )
}
