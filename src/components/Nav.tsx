import { useEffect, useState } from 'react'
import ThemeToggle from './ThemeToggle'
import './a11y.css'
import './nav.css'

const links = [
  { id: 'projects', label: 'Projects' },
  { id: 'about', label: 'About' },
  { id: 'skills', label: 'Skills' },
  { id: 'education', label: 'Education' },
  { id: 'contact', label: 'Contact' },
]

function Nav() {
  const [open, setOpen] = useState(false)
  const [active, setActive] = useState('')

  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          const id = entry.target.id
          if (entry.isIntersecting) setActive(id)
          else setActive((current) => (current === id ? '' : current))
        })
      },
      { rootMargin: '-50% 0px -45% 0px' },
    )

    links.forEach((link) => {
      const section = document.getElementById(link.id)
      if (section) observer.observe(section)
    })

    return () => observer.disconnect()
  }, [])

  return (
    <nav className="nav">
      <a className="brand" href="#">Vinit Tiwari</a>
      <button
        type="button"
        className="menu-button"
        aria-expanded={open}
        onClick={() => setOpen(!open)}
      >
        {open ? 'Close' : 'Menu'}
      </button>
      <div className={open ? 'nav-links open' : 'nav-links'}>
        {links.map((link) => (
          <a
            key={link.id}
            href={`#${link.id}`}
            className={active === link.id ? 'active' : ''}
            onClick={() => setOpen(false)}
          >
            {link.label}
          </a>
        ))}
        <ThemeToggle />
      </div>
    </nav>
  )
}

export default Nav