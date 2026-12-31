import './sections.css'

const groups = [
  { title: 'Frontend', items: ['React', 'TypeScript', 'Tailwind CSS'] },
  { title: 'Backend', items: ['Node.js', 'Express', 'REST APIs', 'JWT'] },
  { title: 'Database and tools', items: ['MongoDB', 'MySQL', 'Git', 'GitHub'] },
]

function Skills() {
  return (
    <section id="skills" className="section">
      <h2>Skills</h2>
      <div>
        {groups.map((group) => (
          <div className="skill-row" key={group.title}>
            <h3>{group.title}</h3>
            <ul>
              {group.items.map((item) => (
                <li key={item}>{item}</li>
              ))}
            </ul>
          </div>
        ))}
      </div>
    </section>
  )
}

export default Skills