import { profile } from '../data/profile.js'

export default function Skills() {
  return (
    <section id="skills" className="band">
      <div className="wrap">
        <h2>Skills</h2>
        <dl className="skills">
          {profile.skills.map(({ group, items }) => (
            <div key={group} className="split">
              <dt>{group}</dt>
              <dd>{items.join(', ')}</dd>
            </div>
          ))}
        </dl>
      </div>
    </section>
  )
}
