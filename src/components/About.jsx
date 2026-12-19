import { profile } from '../data/profile.js'

export default function About() {
  return (
    <section id="about" className="band">
      <div className="wrap split">
        <h2>About</h2>
        <div className="about-text">
          {profile.about.map((paragraph) => (
            <p key={paragraph}>{paragraph}</p>
          ))}
        </div>
      </div>
    </section>
  )
}
