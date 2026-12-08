import { siOpenjdk, siPython, siFastapi, siMongodb, siSwagger, siNodedotjs, siExpress, siPostgresql, siJavascript, siReact, siNextdotjs, siTailwindcss, siDocker, siGit, siLangchain } from 'simple-icons'

// Brand logos come from the `simple-icons` package (inlined SVG, no network requests).
const BRAND = { 'Java': siOpenjdk, 'Python': siPython, 'FastAPI': siFastapi, 'MongoDB': siMongodb, 'Swagger UI': siSwagger, 'Node.js': siNodedotjs, 'Express.js': siExpress, 'Postgres': siPostgresql, 'JavaScript': siJavascript, 'React.js': siReact, 'Next.js': siNextdotjs, 'Tailwind CSS': siTailwindcss, 'Docker': siDocker, 'Git / GitHub': siGit, 'LangChain': siLangchain }
// Skills without a brand mark in the package get a simple line icon.
const LINE = {
  'AI': <path d="M12 3l1.8 5.2L19 10l-5.2 1.8L12 17l-1.8-5.2L5 10l5.2-1.8z M19 16l.7 1.8L21.5 18.5l-1.8.7L19 21l-.7-1.8-1.8-.7 1.8-.7z" fill="currentColor" stroke="none" />,
  'REST APIs': <path d="M9 4C7 4 7 6 7 8s0 4-3 4c3 0 3 2 3 4s0 4 2 4M15 4c2 0 2 2 2 4s0 4 3 4c-3 0-3 2-3 4s0 4-2 4" />,
  'AWS': <path d="M7 18a4 4 0 0 1-.5-7.97A5.5 5.5 0 0 1 17 8.5 4.5 4.5 0 0 1 17.5 18z" />,
}
const LINE_COLOR = { 'AI': '#a9a6ff', 'REST APIs': '#5ab9ff', 'AWS': '#ff9900' }
const lum = hex => { const [r, g, b] = [0, 2, 4].map(i => parseInt(hex.slice(i, i + 2), 16) / 255); return 0.2126 * r + 0.7152 * g + 0.0722 * b }

export default function SkillIcon({ name }) {
  const b = BRAND[name]
  if (b) return <svg viewBox="0 0 24 24" aria-hidden="true" fill={lum(b.hex) < 0.25 ? '#dfe6f5' : '#' + b.hex}><path d={b.path} /></svg>
  const l = LINE[name]
  if (!l) return null
  return <svg viewBox="0 0 24 24" aria-hidden="true" fill="none" stroke={LINE_COLOR[name]} strokeWidth="1.7" strokeLinecap="round" strokeLinejoin="round">{l}</svg>
}
