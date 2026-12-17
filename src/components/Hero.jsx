import { useState } from 'react'
import { motion, useReducedMotion } from 'framer-motion'
import { ArrowDown, ArrowDownToLine, ArrowUpRight, ExternalLink } from 'lucide-react'

export default function Hero() {
  const reduce = useReducedMotion()
  const [imageError, setImageError] = useState(false)
  const [resumeNotice, setResumeNotice] = useState('')

  const checkResume = async (event) => {
    event.preventDefault()
    try {
      const response = await fetch('/resume/sunita-resume.pdf', { method: 'HEAD' })
      if (response.ok) window.location.href = '/resume/sunita-resume.pdf'
      else setResumeNotice('Resume PDF not added yet. Place it at public/resume/sunita-resume.pdf')
    } catch {
      setResumeNotice('Resume PDF not added yet. Place it at public/resume/sunita-resume.pdf')
    }
  }

  return (
    <header id="home" className="hero shell">
      <motion.div className="hero-copy"
        initial={reduce ? false : { opacity: 0, y: 24 }}
        animate={{ opacity: 1, y: 0 }} transition={{ duration: reduce ? 0 : 0.75 }}>
        <p className="hello"><span>01</span> Hello, I'm</p>
        <h1><span>Sunita</span><br /><em>Malashetti</em></h1>
        <p className="hero-role">BCA Student <i /> Aspiring Full Stack Developer</p>
        <p className="tagline">“Learning, Building and Growing Through Technology.”</p>
        <p className="intro">I’m passionate about technology and web development, learning through hands-on projects and creating responsive digital experiences.</p>
        <div className="hero-actions">
          <a className="cta cta-dark" href="#projects">Explore my work <ArrowDown size={17} /></a>
          <a className="cta cta-line" href="#contact">Let’s connect <ArrowUpRight size={17} /></a>
        </div>
        <div className="hero-social">
          <a href="https://github.com/sunitamalashetti10-blip" target="_blank" rel="noreferrer">GitHub <ExternalLink size={13} /></a>
          <a href="https://www.linkedin.com/in/sunita-malashetti-895937329" target="_blank" rel="noreferrer">LinkedIn <ExternalLink size={13} /></a>
          <button type="button" onClick={checkResume}>Resume <ArrowDownToLine size={14} /></button>
        </div>
        {resumeNotice && <p className="resume-note" role="status">{resumeNotice}</p>}
      </motion.div>

      <motion.div className="portrait-area"
        initial={reduce ? false : { opacity: 0, x: 30 }}
        animate={{ opacity: 1, x: 0 }} transition={{ duration: reduce ? 0 : 0.85, delay: 0.12 }}>
        <div className="portrait-frame">
          {imageError ? (
            <div className="portrait-placeholder" role="img" aria-label="Sunita Malashetti profile placeholder">SM</div>
          ) : (
            <img src="/images/sunita-profile.jpg" alt="Sunita Malashetti"
              onError={() => setImageError(true)} />
          )}
        </div>
        <p className="portrait-caption"><span>Creative developer</span><b>in progress</b></p>
        <a className="scroll-mark" href="#about" aria-label="Scroll to about section">
          <ArrowDown size={18} />
        </a>
      </motion.div>
    </header>
  )
}
