import { anlagen } from '../data/content.js'

export default function EnergySources({ withHead = true, compact = false }) {
  return (
    <section className="section" id="anlagen">
      <div className="container">
        {withHead && (
          <div className="section__head">
            <p className="eyebrow">Anlagentypen</p>
            <h2>Wir betreuen erneuerbare Energie in all ihren Formen</h2>
            <p className="section__sub">
              Ob Sonne, Wind, Speicher oder Biogas — wir bringen technische
              Betriebsführung, Vermarktung und Handel für jede Erzeugungsart
              unter ein Dach.
            </p>
          </div>
        )}
        <div className="energy">
          {anlagen.map(a => (
            <a className="energy__card" href={`#/anlagentypen/${a.id}`} key={a.id}>
              <span className="energy__icon" aria-hidden="true">{a.icon}</span>
              <h3>{a.title}</h3>
              <p>{a.text}</p>
              {!compact && (
                <ul className="energy__facts">
                  {a.facts.map(f => <li key={f}>{f}</li>)}
                </ul>
              )}
              <span className="energy__more">Mehr erfahren →</span>
            </a>
          ))}
        </div>
        {compact && (
          <div className="section__cta">
            <a className="btn btn--ghost" href="#/anlagentypen">Mehr zu den Anlagentypen</a>
          </div>
        )}
      </div>
    </section>
  )
}
