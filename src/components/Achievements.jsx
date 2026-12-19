import { achievements, responsibilities } from '../data/resume.js'

function DetailList({ id, title, items }) {
  return (
    <div id={id}>
      <h2>{title}</h2>
      <ul className="details">
        {items.map((item) => (
          <li key={item.title}>
            <h3>{item.title}</h3>
            <p>{item.detail}</p>
          </li>
        ))}
      </ul>
    </div>
  )
}

export default function Achievements() {
  return (
    <section className="band achievements">
      <div className="wrap columns">
        <DetailList id="achievements" title="Achievements" items={achievements} />
        <DetailList id="responsibilities" title="Responsibilities" items={responsibilities} />
      </div>
    </section>
  )
}
