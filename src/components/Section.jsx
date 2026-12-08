import { useReveal } from '../hooks.js'
export default function Section({ id, title, wide, children }) {
  const [ref, shown] = useReveal()
  return (
    <section id={id} ref={ref} className={`section reveal${wide ? ' wide' : ''}${shown ? ' in' : ''}`}>
      <h2>{title}</h2>
      {children}
    </section>
  )
}
