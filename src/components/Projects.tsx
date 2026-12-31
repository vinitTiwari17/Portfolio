import { projects } from '../data/projects'

function Projects() {
  return (
    <section id="projects" className="projects">
      <h2>Selected work</h2>
      <div className="grid">
        {projects.map((project) => (
          <article key={project.id}>
            <a className={`preview ${project.id}`} href={project.live} target="_blank" rel="noreferrer" aria-label={`Open ${project.name}`}>
              {project.preview.map((line) => (
                <span key={line}>{line}</span>
              ))}
            </a>
            <h3>{project.name}</h3>
            <p>{project.text}</p>
            <a href={project.live} target="_blank" rel="noreferrer">Live site ↗</a>
            <a href={project.code} target="_blank" rel="noreferrer">Code ↗</a>
          </article>
        ))}
      </div>
    </section>
  )
}

export default Projects