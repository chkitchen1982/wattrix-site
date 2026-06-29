import { services } from '../data/services.js'

export default function Services({ withHead = true }) {
  return (
    <section className="section" id="services">
      <div className="container">
        {withHead && (
          <div className="section__head">
            <p className="eyebrow">Leistungen</p>
            <h2>Ein Partner entlang der gesamten Wertschöpfungskette</h2>
            <p className="section__sub">
              Von der technischen Betriebsführung über die Direktvermarktung bis zum
              unabhängigen Stromhandel und PPA — alle Leistungen aus einer Hand,
              modular kombinierbar und mit messbaren Ergebnissen.
            </p>
          </div>
        )}
        <div className="cards">
          {services.map(s => (
            <article className={`card ${s.featured ? 'card--featured' : ''}`} key={s.id} id={s.id}>
              <div className="card__icon" aria-hidden="true">{s.icon}</div>
              <h3>{s.title}</h3>
              <p>{s.text}</p>
              <ul className="card__list">
                {s.points.map(p => <li key={p}>{p}</li>)}
              </ul>
              <a className="card__link" href={`#/leistungen/${s.id}`}>Mehr erfahren →</a>
            </article>
          ))}
        </div>
      </div>
    </section>
  )
}
