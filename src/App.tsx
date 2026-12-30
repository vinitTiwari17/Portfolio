import Nav from './components/Nav'
import Hero from './components/Hero'
import Projects from './components/Projects'
import About from './components/About'
import Skills from './components/Skills'

function App() {
  return (
    <main className="container">
      <Nav />
      <Hero />
      <Projects />
      <About />
      <Skills />
    </main>
  )
}

export default App