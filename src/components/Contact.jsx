import { useState } from 'react'
import { ArrowUpRight, ExternalLink, Mail } from 'lucide-react'
import SectionTitle from './SectionTitle'

export default function Contact() {
  const [values, setValues] = useState({ name: '', email: '', subject: '', message: '' })
  const [errors, setErrors] = useState({})
  const [notice, setNotice] = useState('')

  const change = (event) => setValues({ ...values, [event.target.name]: event.target.value })
  const submit = (event) => {
    event.preventDefault()
    const next = {}
    if (!values.name.trim()) next.name = 'Enter your name.'
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(values.email)) next.email = 'Enter a valid email.'
    if (!values.subject.trim()) next.subject = 'Enter a subject.'
    if (!values.message.trim()) next.message = 'Enter a message.'
    setErrors(next)
    if (!Object.keys(next).length) {
      setNotice('The form is not connected yet. Please use email or LinkedIn until a delivery service is configured.')
    }
  }

  return (
    <section id="contact" className="contact shell">
      <SectionTitle number="06" label="Start a conversation" title="Let's Connect." />
      <div className="contact-grid">
        <aside className="contact-aside">
          <p>Interested in my work or have an opportunity to discuss? I’d be glad to hear from you.</p>
          <a href="mailto:your-email@example.com"><Mail size={17} /><span><small>Email</small>your-email@example.com</span></a>
          <a href="https://github.com/sunitamalashetti10-blip" target="_blank" rel="noreferrer"><ExternalLink size={17} /><span><small>GitHub</small>GitHub profile</span></a>
          <a href="https://www.linkedin.com/in/sunita-malashetti-895937329" target="_blank" rel="noreferrer"><ExternalLink size={17} /><span><small>LinkedIn</small>LinkedIn profile</span></a>
        </aside>
        <form className="contact-form" onSubmit={submit} noValidate>
          <div className="form-row">
            <label>Name<input name="name" value={values.name} onChange={change} aria-invalid={!!errors.name} /></label>
            <label>Email<input name="email" type="email" value={values.email} onChange={change} aria-invalid={!!errors.email} /></label>
          </div>
          {errors.name && <span className="error">{errors.name}</span>}
          {errors.email && <span className="error">{errors.email}</span>}
          <label>Subject<input name="subject" value={values.subject} onChange={change} aria-invalid={!!errors.subject} /></label>
          {errors.subject && <span className="error">{errors.subject}</span>}
          <label>Message<textarea name="message" rows="5" value={values.message} onChange={change} aria-invalid={!!errors.message} /></label>
          {errors.message && <span className="error">{errors.message}</span>}
          <button className="cta cta-dark" type="submit">Send message <ArrowUpRight size={17} /></button>
          {notice && <p className="form-notice" role="status">{notice}</p>}
        </form>
      </div>
    </section>
  )
}
