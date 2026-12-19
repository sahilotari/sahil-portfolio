import { profile } from '../data/profile.js'

export default function About() {
  return (
    <section id="about">
      <h2 className="section-title">About</h2>
      {profile.about.map((paragraph, i) => (
        <p key={i}>{paragraph}</p>
      ))}
      <ul className="skills">
        {profile.skills.map((skill) => (
          <li key={skill}>{skill}</li>
        ))}
      </ul>
    </section>
  )
}
