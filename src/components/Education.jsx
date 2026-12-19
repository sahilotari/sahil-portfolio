import { education } from '../data/resume.js'

export default function Education() {
  return (
    <section id="education" className="band education">
      <div className="wrap">
        <h2>Education</h2>
        <div className="schools">
          {education.map((item) => (
            <article key={item.school}>
              <p className="score">{item.score}</p>
              <p>{item.scoreLabel}</p>
              <h3>{item.school}</h3>
              <p>{item.course}</p>
              <p>{item.location}, {item.dates}</p>
            </article>
          ))}
        </div>
      </div>
    </section>
  )
}
