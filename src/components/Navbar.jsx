import { profile } from '../data/profile.js'

const sections = ['about', 'projects', 'contact']

export default function Navbar() {
  return (
    <header className="navbar">
      <a href="#top" className="brand">{profile.name}</a>
      <nav>
        {sections.map((id) => (
          <a key={id} href={`#${id}`}>{id}</a>
        ))}
      </nav>
    </header>
  )
}
