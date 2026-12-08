import portrait from '../assets/portrait.webp'
import { profile } from '../data.js'
import TypedRole from './TypedRole.jsx'
export default function Hero() {
  return (
    <section id="top" className="hero-stage">
      <div className="hero">
        <div className="hero-text">
          <p className="avail"><span className="dot" aria-hidden="true" />{profile.availability}</p>
          <h1>{profile.name}</h1>
          <TypedRole phrases={profile.roles} />
          <p className="lead">{profile.intro}</p>
          <div className="actions">
            <a className="btn primary" href="#projects">View my work</a>
            <a className="btn" href="#contact">Contact me</a>
            <a className="btn cv" href={import.meta.env.BASE_URL + profile.resume.file} download={profile.resume.downloadName}>
              <svg viewBox="0 0 16 16" width="15" height="15" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true"><path d="M8 2v8M4.5 6.8 8 10.2l3.5-3.4M2.5 13.5h11" /></svg>
              Download CV
            </a>
          </div>
        </div>
        <div className="portrait-wrap">
          <img className="portrait" src={portrait} alt={`Portrait of ${profile.name}`} width="591" height="625" fetchpriority="high" />
        </div>
      </div>
    </section>
  )
}
