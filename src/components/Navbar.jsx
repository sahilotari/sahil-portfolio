import { useEffect, useState } from 'react'
import { profile } from '../data/profile.js'

const sections = ['about', 'experience', 'projects', 'skills', 'education', 'contact']

export default function Navbar() {
  const [active, setActive] = useState('')

  // Highlight whichever section is crossing the upper part of the screen.
  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) {
          if (entry.isIntersecting) setActive(entry.target.id)
        }
      },
      { rootMargin: '-30% 0px -65% 0px' },
    )
    document.querySelectorAll('main section[id]').forEach((section) => observer.observe(section))
    return () => observer.disconnect()
  }, [])

  return (
    <header className="navbar">
      <div className="wrap">
        <a href="#top" className="brand">{profile.name}</a>
        <nav aria-label="Sections">
          {sections.map((id) => (
            <a key={id} href={`#${id}`} aria-current={active === id ? 'true' : undefined}>{id}</a>
          ))}
        </nav>
      </div>
    </header>
  )
}
