import Nav from './components/Nav'
import Hero from './components/Hero'
import Projects from './components/Projects'
import About from './components/About'
import Skills from './components/Skills'
import Education from './components/Education'
import Contact from './components/Contact'
import BackToTop from './components/BackToTop'
import './components/mobile.css'

function App() {
  return (
    <main className="container">
      <Nav />
      <Hero />
      <Projects />
      <About />
      <Skills />
      <Education />
      <Contact />
      <BackToTop />
    </main>
  )
}

export default App