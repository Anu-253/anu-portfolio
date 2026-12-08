import { useEffect, useState } from 'react'
// Live data from a public contributions API; falls back to a plain link if unavailable.
export default function GitHubActivity({ user, url }) {
  const [data, setData] = useState(null)
  const [state, setState] = useState('loading')
  useEffect(() => {
    const c = new AbortController()
    fetch(`https://github-contributions-api.jogruber.de/v4/${user}?y=last`, { signal: c.signal })
      .then(r => (r.ok ? r.json() : Promise.reject()))
      .then(d => { setData(d); setState('ready') })
      .catch(e => { if (e?.name !== 'AbortError') setState('error') })
    return () => c.abort()
  }, [user])
  const days = data?.contributions ?? []
  const pad = days.length ? new Date(days[0].date + 'T00:00').getDay() : 0
  return (
    <div className="card pad gh">
      {state === 'ready' ? (
        <>
          <p className="muted">{data.total?.lastYear ?? days.reduce((a, d) => a + d.count, 0)} contributions in the last year</p>
          <div className="heat" role="img" aria-label="GitHub contribution heatmap">
            {Array.from({ length: pad }, (_, i) => <i key={'p' + i} className="blank" />)}
            {days.map(d => <i key={d.date} className={`l${d.level}`} title={`${d.count} on ${d.date}`} />)}
          </div>
        </>
      ) : <p className="muted">{state === 'loading' ? 'Loading contributions…' : 'Contribution graph is unavailable right now.'}</p>}
      <a className="textlink" href={url} target="_blank" rel="noreferrer">View @{user} on GitHub ↗</a>
    </div>
  )
}
