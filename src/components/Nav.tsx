import ThemeToggle from './ThemeToggle'
import './a11y.css'

function Nav() {
  return (
    <nav className="nav">
      <a className="brand" href="#">Vinit Tiwari</a>
      <div>
        <a href="#projects">Projects</a>
        <a href="#about">About</a>
        <a href="#skills">Skills</a>
        <a href="#education">Education</a>
        <a href="#contact">Contact</a>
        <ThemeToggle />
      </div>
    </nav>
  )
}

export default Nav