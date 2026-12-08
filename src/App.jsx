import Nav from './components/Nav.jsx'
import Hero from './components/Hero.jsx'
import Section from './components/Section.jsx'
import GitHubActivity from './components/GitHubActivity.jsx'
import SkillIcon from './icons.jsx'
import ProjectCard from './components/ProjectCard.jsx'
import { profile, experience, education, skills, projects, certifications, milestones } from './data.js'

export default function App() {
  const { links } = profile
  return (
    <>
      <Nav />
      <main>
        <Hero />
        <Section id="about" title="About me"><p className="lead">{profile.about}</p></Section>
        <Section id="github" title="GitHub activity"><GitHubActivity user={profile.github} url={links.github} /></Section>
        <Section id="experience" title="Work experience">
          {experience.map(e => (
            <article className="entry box" key={e.company}>
              <header><div><h3>{e.company}</h3><p className="sub">{e.role}</p></div><span className="meta">{e.period}</span></header>
              <ul>{e.points.map(p => <li key={p}>{p}</li>)}</ul>
            </article>))}
        </Section>
        <Section id="education" title="Education">
          {education.map(e => (
            <article className="entry box" key={e.college}>
              <header><div><h3>{e.college}</h3><p className="degree">{e.degree}</p><p className="sub">{e.university}</p></div><span className="meta">{e.period}<br />{e.score}</span></header>
            </article>))}
        </Section>
        <Section id="skills" title="Technical skills">
          <ul className="chips">{skills.map(s => <li key={s}><SkillIcon name={s} />{s}</li>)}</ul>
        </Section>
        <Section id="projects" title="Featured projects" wide>
          <div className="grid">{projects.map(p => <ProjectCard key={p.title} {...p} />)}</div>
        </Section>
        <Section id="certifications" title="Certifications">
          <div className="grid">
            {certifications.map(c => (
              <article className="card pad cert" key={c.title}>
                <span className="meta">{c.year}</span><h3>{c.title}</h3><p className="sub">{c.issuer}</p><p className="muted">{c.detail}</p>
              </article>))}
          </div>
        </Section>
        <Section id="milestones" title="Milestones">
          <ol className="milestones">
            {milestones.map(t => (
              <li key={t.title}><span className="meta">{t.year}</span><h3>{t.title}</h3><p className="sub">{t.place}</p><p className="muted">{t.detail}</p></li>))}
          </ol>
        </Section>
        <Section id="contact" title="Get in touch">
          <div className="contact card pad">
            <p className="lead">Based in {profile.location}. Always happy to connect, talk tech and explore interesting ideas.</p>
            <div className="actions">
              <a className="btn" href={`mailto:${links.email}`}>Email</a>
              <a className="btn" href={links.linkedin} target="_blank" rel="noreferrer">LinkedIn</a>
              <a className="btn" href={links.github} target="_blank" rel="noreferrer">GitHub</a>
            </div>
          </div>
        </Section>
      </main>
      <footer>© {new Date().getFullYear()} {profile.name}</footer>
    </>
  )
}
