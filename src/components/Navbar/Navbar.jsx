import './Navbar.css'
import { useState } from 'react'

export const Navbar = () => {
  const [open, setOpen] = useState(false)

  const toggleTheme = () => {
    const cur = document.documentElement.getAttribute('data-theme') || 'dark'
    const next = cur === 'dark' ? 'light' : 'dark'
    document.documentElement.setAttribute('data-theme', next)
    localStorage.setItem('theme', next)
  }

  return (
    <header className="navbar">
      <div className="nav-inner container">
        <div className="brand">Amit.dev</div>
        <nav className={`nav ${open ? 'open' : ''}`}>
          <a href="#hero" onClick={() => setOpen(false)}>Home</a>
          <a href="#about" onClick={() => setOpen(false)}>About</a>
          <a href="#skills" onClick={() => setOpen(false)}>Skills</a>
          <a href="#projects" onClick={() => setOpen(false)}>Projects</a>
          <a href="#contact" onClick={() => setOpen(false)}>Contact</a>
        </nav>
        <div className="actions">
          <button className="theme-btn" onClick={toggleTheme} aria-label="Toggle theme">🌓</button>
          <button className="hamburger" onClick={() => setOpen(!open)} aria-label="Menu">☰</button>
        </div>
      </div>
    </header>
  )
}
