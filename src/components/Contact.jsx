import { profile } from '../data/profile.js'

export default function Contact() {
  const { github, email, linkedin } = profile.links
  return (
    <section id="contact" className="band contact">
      <div className="wrap">
        <h2>Want to work together, or just say hi?</h2>
        <div className="actions">
          {email && <a className="button" href={`mailto:${email}`}>{email}</a>}
          {linkedin && <a className="button" href={linkedin} target="_blank" rel="noreferrer">LinkedIn</a>}
          {github && <a className="button" href={github} target="_blank" rel="noreferrer">GitHub</a>}
        </div>
      </div>
    </section>
  )
}
