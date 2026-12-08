import { useState } from 'react'
import { profile } from '../data.js'
const items = [['about','About'],['experience','Experience'],['skills','Skills'],['projects','Projects'],['certifications','Certifications'],['milestones','Milestones'],['contact','Contact']]
export default function Nav() {
  const [open, setOpen] = useState(false)
  return (
    <header className="nav">
      <a className="brand" href="#top" onClick={() => setOpen(false)}>{profile.name}</a>
      <nav className={open ? 'open' : ''}>
        {items.map(([id, label]) => <a key={id} href={`#${id}`} onClick={() => setOpen(false)}>{label}</a>)}
      </nav>
      <div className="nav-cta">
        <a className="hire" href="#contact" onClick={() => setOpen(false)}>Hire me</a>
        <button className="burger" aria-expanded={open} aria-label="Toggle menu" onClick={() => setOpen(o => !o)}><span /><span /></button>
      </div>
    </header>
  )
}
