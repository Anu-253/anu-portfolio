import { useEffect, useState } from 'react'
import { prefersReducedMotion } from '../hooks.js'
// Types each phrase, pauses, deletes, then moves on. Static first phrase if reduced motion.
export default function TypedRole({ phrases }) {
  const [text, setText] = useState(prefersReducedMotion() ? phrases[0] : '')
  useEffect(() => {
    if (prefersReducedMotion()) return
    let i = 0, n = 0, del = false, t
    const tick = () => {
      const full = phrases[i]
      n += del ? -1 : 1
      setText(full.slice(0, n))
      let wait = del ? 28 : 55
      if (!del && n === full.length) { del = true; wait = 1800 }
      else if (del && n === 0) { del = false; i = (i + 1) % phrases.length; wait = 350 }
      t = setTimeout(tick, wait)
    }
    t = setTimeout(tick, 900)
    return () => clearTimeout(t)
  }, [phrases])
  return (
    <p className="role" aria-label={phrases[0]}>
      <span aria-hidden="true">{text}</span><span className="caret" aria-hidden="true" />
    </p>
  )
}
