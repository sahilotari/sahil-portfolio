import { codingProfiles } from '../data/resume.js'

export default function CodingProfiles() {
  return (
    <section id="coding" className="band">
      <div className="wrap">
        <h2>Coding profiles</h2>
        <ul className="profiles">
          {codingProfiles.map(({ site, handle, url, detail }) => (
            <li key={site}>
              <a href={url} target="_blank" rel="noreferrer">
                <strong>{site}</strong>
                <span>{detail}</span>
                <span className="handle">{handle}</span>
              </a>
            </li>
          ))}
        </ul>
      </div>
    </section>
  )
}
