const projects = [
  {
    id: 'bugtrail',
    name: 'BugTrail',
    text: 'An error tracker with a dashboard. React, TypeScript, Node, Express and MongoDB.',
    live: 'https://bugtrail-xi.vercel.app',
    code: 'https://github.com/vinitTiwari17/Bugtrail',
    preview: ['TypeError · 12 events', 'NetworkError · 4 events', 'RangeError · 1 event'],
  },
  {
    id: 'kindlink',
    name: 'KindLink',
    text: 'A community platform.',
    live: 'https://kindlink-eta.vercel.app',
    code: 'https://github.com/vinitTiwari17/kindlink',
    preview: ['Community', 'People', 'Connect'],
  },
  {
    id: 'easyreserve',
    name: 'EasyReserve',
    text: 'A reservation app.',
    live: 'https://easyreserve-ashen.vercel.app',
    code: 'https://github.com/vinitTiwari17/easyreserve',
    preview: ['Pick a date', 'Choose a time', 'Reserve'],
  },
]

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