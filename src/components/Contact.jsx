import { profile } from '../data/profile.js'

export default function Contact() {
  const { github, email, linkedin } = profile.links
  return (
    <section id="contact">
      <h2 className="section-title">Contact</h2>
      <p>Want to work together or just say hi? Reach out:</p>
      <ul className="contact-links">
        {email && (
          <li><a href={`mailto:${email}`}>{email}</a></li>
        )}
        {github && (
          <li><a href={github} target="_blank" rel="noreferrer">GitHub</a></li>
        )}
        {linkedin && (
          <li><a href={linkedin} target="_blank" rel="noreferrer">LinkedIn</a></li>
        )}
      </ul>
    </section>
  )
}
