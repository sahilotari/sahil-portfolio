import { profile } from '../data/profile.js'
import HuffmanTree from './HuffmanTree.jsx'

export default function Hero() {
  return (
    <section id="top" className="band hero">
      <div className="wrap">
        <div className="hero-main">
          <div>
            <h1>{profile.name}</h1>
            <p className="role">{profile.title}</p>
            <p className="tagline">{profile.tagline}</p>
            <div className="actions">
              <a className="button" href="#projects">View my work</a>
              <a className="button ghost" href="#contact">Get in touch</a>
            </div>
          </div>
          <HuffmanTree name="Sahilotari" />
        </div>
        <dl className="stats">
          {profile.stats.map(({ value, label }) => (
            <div key={label}>
              <dt>{label}</dt>
              <dd>{value}</dd>
            </div>
          ))}
        </dl>
      </div>
    </section>
  )
}
