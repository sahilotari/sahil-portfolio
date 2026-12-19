import { projects } from '../data/projects.js'
import ProjectArt from './ProjectArt.jsx'

function ProjectLinks({ project }) {
  if (!project.repo && !project.demo) return null
  return (
    <p className="project-links">
      {project.repo && (
        <a href={project.repo} target="_blank" rel="noreferrer" aria-label={`${project.name} code`}>View code</a>
      )}
      {project.demo && (
        <a href={project.demo} target="_blank" rel="noreferrer" aria-label={`${project.name} live demo`}>Live demo</a>
      )}
    </p>
  )
}

export default function Projects() {
  const featured = projects.filter((project) => project.art)
  const others = projects.filter((project) => !project.art)
  return (
    <section id="projects" className="band projects">
      <div className="wrap">
        <h2>Projects</h2>
        <div className="featured">
          {featured.map((project) => (
            <article key={project.name}>
              <ProjectArt name={project.art} />
              <div className="featured-body">
                <h3>{project.name}</h3>
                <p>{project.description}</p>
                <p className="stack">{project.tags.join(', ')}</p>
                <ProjectLinks project={project} />
              </div>
            </article>
          ))}
        </div>
        <div className="others">
          {others.map((project) => (
            <article key={project.name}>
              <h3>{project.name}</h3>
              <div>
                <p>{project.description}</p>
                <p className="stack">{project.tags.join(', ')}</p>
              </div>
              <ProjectLinks project={project} />
            </article>
          ))}
        </div>
      </div>
    </section>
  )
}
