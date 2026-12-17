import { useState } from 'react'
import { Menu, Moon, Sun, X } from 'lucide-react'

export default function Navbar({ theme, toggleTheme }) {
  const [open, setOpen] = useState(false)
  const links = ['About', 'Skills', 'Projects', 'Education', 'Contact']
  return (
    <nav className="nav" aria-label="Primary navigation">
      <a className="monogram" href="#home" aria-label="Sunita Malashetti home">SM<span>.</span></a>
      <button className="nav-menu" type="button" onClick={() => setOpen(!open)}
        aria-expanded={open} aria-label={open ? 'Close menu' : 'Open menu'}>
        {open ? <X size={20} /> : <Menu size={20} />}
      </button>
      <div className={`nav-links ${open ? 'open' : ''}`}>
        {links.map((label) => (
          <a key={label} href={`#${label.toLowerCase()}`} onClick={() => setOpen(false)}>
            {label}
          </a>
        ))}
      </div>
      <button className="theme-toggle" type="button" onClick={toggleTheme}
        aria-label={`Switch to ${theme === 'light' ? 'dark' : 'light'} theme`}>
        {theme === 'light' ? <Moon size={17} /> : <Sun size={17} />}
      </button>
    </nav>
  )
}
