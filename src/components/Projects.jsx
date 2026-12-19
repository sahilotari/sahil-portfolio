import { projects } from '../data/projects.js'

export default function Projects() {
  return (
    <section id="projects">
      <h2 className="section-title">Projects</h2>
      <div className="grid">
        {projects.map((project) => (
          <article key={project.name} className="card">
            <h3>{project.name}</h3>
            <p>{project.description}</p>
            {project.tags.length > 0 && (
              <ul className="tags">
                {project.tags.map((tag) => (
                  <li key={tag}>{tag}</li>
                ))}
              </ul>
            )}
            <div className="card-links">
              {project.repo && (
                <a href={project.repo} target="_blank" rel="noreferrer">Code</a>
              )}
              {project.demo && (
                <a href={project.demo} target="_blank" rel="noreferrer">Live demo</a>
              )}
            </div>
          </article>
        ))}
      </div>
    </section>
  )
}
