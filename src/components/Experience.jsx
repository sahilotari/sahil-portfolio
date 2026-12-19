import { experience } from '../data/resume.js'

export default function Experience() {
  return (
    <section id="experience" className="band">
      <div className="wrap">
        <h2>Experience</h2>
        {experience.map((job) => (
          <article key={`${job.company} ${job.dates}`} className="split job">
            <div className="job-when">
              <p>{job.dates}</p>
              {job.location && <p>{job.location}</p>}
            </div>
            <div>
              <h3>{job.company}</h3>
              <p className="job-role">{job.role}</p>
              {job.tags.length > 0 && <p className="stack">{job.tags.join(', ')}</p>}
            </div>
          </article>
        ))}
      </div>
    </section>
  )
}
