import { profile } from '../data/profile.js'

export default function Hero() {
  return (
    <section id="top" className="hero">
      <p className="eyebrow">Hi, I&apos;m</p>
      <h1>{profile.name}</h1>
      <h2>{profile.title}</h2>
      <p className="tagline">{profile.tagline}</p>
      <div className="actions">
        <a className="button" href="#projects">View my work</a>
        <a className="button ghost" href="#contact">Get in touch</a>
      </div>
    </section>
  )
}
